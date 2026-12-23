import { ChangeEvent, ClipboardEvent, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  ImagePlus,
  Lightbulb,
  Paperclip,
  Plus,
  Send,
  ShieldAlert,
  X,
} from 'lucide-react';
import { AiMarksFormat, StudentSettings } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { StudyLoader } from './StudyLoader';
import { AiTutorLogo } from './AiTutorLogo';
import {
  fileToTutorAttachment,
  formatBoardAnswerForCopy,
  TutorApiResult,
  TutorAttachment,
  TutorMessage,
  TutorSubjectScope,
} from '../utils/tutorChat';

interface TutorChatPanelProps {
  variant?: 'full' | 'compact';
  messages: TutorMessage[];
  isLoading: boolean;
  subjectScope: TutorSubjectScope;
  settings: StudentSettings;
  questionInput: string;
  onChangeQuestionInput: (val: string) => void;
  attachment: TutorAttachment | null;
  onChangeAttachment: (att: TutorAttachment | null) => void;
  onSubmit: (
    rawQuestion: string,
    scopeOverride?: TutorSubjectScope,
    modeOverride?: 'step_by_step' | 'hint',
    marksOverride?: AiMarksFormat,
    attachmentOverride?: TutorAttachment | null
  ) => void;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
}

export function TutorChatPanel({
  variant = 'full',
  messages,
  isLoading,
  subjectScope,
  settings,
  questionInput,
  onChangeQuestionInput,
  attachment,
  onChangeAttachment,
  onSubmit,
  textareaRef,
}: TutorChatPanelProps) {
  const { tc } = useI18n();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [attachMenuOpen, setAttachMenuOpen] = useState(false);
  const [attachError, setAttachError] = useState<string | null>(null);

  const feedScrollRef = useRef<HTMLDivElement | null>(null);
  const plusMenuRef = useRef<HTMLDivElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const docInputRef = useRef<HTMLInputElement | null>(null);

  const isStepByStep = settings.aiBoardStepByStep !== false;
  const marksFormat: AiMarksFormat = settings.aiDefaultMarksFormat || 'auto';
  const isCompact = variant === 'compact';

  // Scroll strictly inside the inner message box (never scrolling the outer page)
  useEffect(() => {
    const el = feedScrollRef.current;
    if (!el) return;
    window.requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: 'smooth',
      });
    });
  }, [messages.length, isLoading]);

  // Close the + upload menu on outside click
  useEffect(() => {
    if (!attachMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (plusMenuRef.current && !plusMenuRef.current.contains(e.target as Node)) {
        setAttachMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    return () => window.removeEventListener('pointerdown', handleOutside);
  }, [attachMenuOpen]);

  const handleFileSelected = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    setAttachMenuOpen(false);
    if (!file) return;
    setAttachError(null);
    try {
      const converted = await fileToTutorAttachment(file);
      onChangeAttachment(converted);
    } catch (err) {
      setAttachError(
        err instanceof Error
          ? err.message
          : tc('फ़ाइल पढ़ने में समस्या आई। कृपया दूसरी फोटो या PDF चुनें।')
      );
    }
  };

  const handlePaste = async (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          setAttachError(null);
          try {
            const converted = await fileToTutorAttachment(file);
            onChangeAttachment(converted);
          } catch (err) {
            setAttachError(
              err instanceof Error ? err.message : tc('फोटो पेस्ट नहीं हो सकी।')
            );
          }
          break;
        }
      }
    }
  };

  const handleCopyAnswer = async (msgId: string, question: string, res: TutorApiResult) => {
    try {
      await navigator.clipboard.writeText(formatBoardAnswerForCopy(question, res));
      setCopiedId(msgId);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === msgId ? null : curr));
      }, 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const canSend = !isLoading && (questionInput.trim().length >= 2 || Boolean(attachment));

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Strictly Internal Scrollable Message Feed */}
      <div
        ref={feedScrollRef}
        className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${
          isCompact ? 'px-3 py-3 space-y-3.5' : 'px-4 sm:px-5 py-4 space-y-5'
        }`}
      >
        {messages.length === 0 ? (
          <div
            className={`h-full flex flex-col items-center justify-center text-center mx-auto ${
              isCompact ? 'py-5 px-2 max-w-xs space-y-2.5' : 'py-8 px-4 max-w-xl space-y-3.5'
            }`}
          >
            <AiTutorLogo size={isCompact ? 48 : 56} />
            <div className="space-y-1.5">
              <h2
                className={`${
                  isCompact ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
                } font-bold text-white`}
              >
                {tc('अपना कक्षा 10वीं का कोई भी प्रश्न लिखें या फोटो भेजें')}
              </h2>
              <p
                className={`${
                  isCompact ? 'text-xs' : 'text-xs sm:text-sm'
                } text-zinc-400 leading-relaxed`}
              >
                {tc(
                  'नीचे "+" बटन दबाकर प्रश्न की फोटो या PDF जोड़ें, या प्रश्न टाइप करें। केवल कक्षा 10वीं NCERT सिलेबस के ही उत्तर स्टेप-बाय-स्टेप दिए जाएँगे।'
                )}
              </p>
            </div>
            {!isCompact && (
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-400 pt-1">
                <span>{tc('गणित (14 अध्याय)')}</span>
                <span aria-hidden="true">·</span>
                <span>{tc('विज्ञान (13 अध्याय)')}</span>
                <span aria-hidden="true">·</span>
                <span>{tc('सामाजिक विज्ञान')}</span>
                <span aria-hidden="true">·</span>
                <span>{tc('हिंदी एवं अंग्रेजी')}</span>
              </div>
            )}
          </div>
        ) : (
          <>
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div
                      className={`max-w-[90%] sm:max-w-[82%] rounded-2xl bg-sky-600/20 border border-sky-500/40 ${
                        isCompact ? 'px-3 py-2 text-xs sm:text-sm' : 'px-4 py-3 text-sm'
                      } text-white leading-relaxed space-y-2`}
                    >
                      <p className="text-[11px] font-semibold text-sky-300">
                        {tc('आपका प्रश्न')}
                      </p>
                      {msg.attachment && (
                        <div className="rounded-xl overflow-hidden border border-sky-500/30 bg-zinc-950/70">
                          {msg.attachment.previewUrl ? (
                            <img
                              src={msg.attachment.previewUrl}
                              alt={msg.attachment.fileName}
                              className={`${
                                isCompact ? 'max-h-36' : 'max-h-52'
                              } w-auto max-w-full object-contain`}
                            />
                          ) : (
                            <div className="px-2.5 py-2 flex items-center gap-2 text-xs text-sky-200">
                              <FileText className="w-4 h-4 shrink-0 text-amber-400" />
                              <span className="truncate max-w-[200px]">
                                {msg.attachment.fileName}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}
                    </div>
                  </div>
                );
              }

              if (msg.role === 'error') {
                return (
                  <div
                    key={msg.id}
                    className="rounded-2xl bg-rose-950/40 border border-rose-700/60 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{msg.text}</span>
                  </div>
                );
              }

              const res = msg.result;
              if (!res) return null;

              // Out of syllabus / Class 9 / Class 11-12 / Other Subject Refusal Card
              if (!res.inSyllabus) {
                return (
                  <div
                    key={msg.id}
                    className={`rounded-2xl bg-amber-950/30 border border-amber-600/60 ${
                      isCompact ? 'p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-3'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-amber-300 font-semibold">
                          <span>{tc('कक्षा 10वीं सिलेबस से बाहर')}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {res.classification === 'class_9_or_lower'
                              ? tc('कक्षा 9वीं या निचली कक्षा स्तर')
                              : res.classification === 'class_11_or_12'
                                ? tc('कक्षा 11वीं / 12वीं स्तर')
                                : tc('अन्य विषय / पाठ्यक्रम से बाहर')}
                          </span>
                        </div>
                        <p className={`${isCompact ? 'text-xs sm:text-sm' : 'text-sm'} text-zinc-100 leading-relaxed`}>
                          {res.refusalMessage}
                        </p>
                      </div>
                    </div>

                    {res.suggestedClass10Topics && res.suggestedClass10Topics.length > 0 && (
                      <div className="pt-2.5 border-t border-amber-800/40 space-y-2">
                        <p className="text-xs font-semibold text-amber-300">
                          {tc('कक्षा 10वीं सिलेबस से जुड़े कुछ प्रश्न आज़माएँ:')}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {res.suggestedClass10Topics.map((topic, tIdx) => (
                            <button
                              key={tIdx}
                              type="button"
                              disabled={isLoading}
                              onClick={() =>
                                onSubmit(
                                  `${topic} को बोर्ड परीक्षा के स्टेप-बाय-स्टेप प्रारूप में समझाइए।`
                                )
                              }
                              className="px-2.5 py-1.5 text-xs font-medium text-amber-200 bg-zinc-950 border border-amber-700/50 hover:border-amber-400 rounded-lg transition-colors text-start cursor-pointer"
                            >
                              {topic}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const b = res.boardAnswer;
              if (!b) return null;

              return (
                <div
                  key={msg.id}
                  className={`rounded-2xl bg-zinc-950 border border-zinc-800 ${
                    isCompact ? 'p-3.5 space-y-3.5' : 'p-4 sm:p-5 space-y-4'
                  }`}
                >
                  {/* Top Metadata + Copy */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
                      <span className="font-semibold text-emerald-400">
                        {res.subject}
                      </span>
                      {res.chapter && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-zinc-300">{res.chapter}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>
                        {res.answerModeUsed === 'hint'
                          ? tc('संकेत मोड')
                          : tc('NCERT बोर्ड स्टेप-बाय-स्टेप')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyAnswer(msg.id, msg.questionText || '', res)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors cursor-pointer"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300">{tc('कॉपी हुआ')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{tc('कॉपी करें')}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Given / Intro */}
                  {b.givenOrIntro && (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-sky-400">
                        {tc('1. दिया गया है / मुख्य बिंदु')}
                      </p>
                      <p className={`${isCompact ? 'text-xs sm:text-sm' : 'text-sm'} text-zinc-200 leading-relaxed whitespace-pre-wrap`}>
                        {b.givenOrIntro}
                      </p>
                    </div>
                  )}

                  {/* Formula / Principle */}
                  {b.formulaOrPrinciple && (
                    <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-3 space-y-1">
                      <p className="text-xs font-semibold text-amber-400">
                        {tc('2. प्रयुक्त सूत्र / NCERT नियम')}
                      </p>
                      <p className={`${isCompact ? 'text-xs sm:text-sm' : 'text-sm'} font-mono text-amber-200 leading-relaxed whitespace-pre-wrap`}>
                        {b.formulaOrPrinciple}
                      </p>
                    </div>
                  )}

                  {/* Step-by-Step Solution */}
                  {b.steps.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-emerald-400">
                        {res.answerModeUsed === 'hint'
                          ? tc('3. हल करने के चरणबद्ध संकेत')
                          : tc('3. चरणबद्ध हल (NCERT बोर्ड प्रारूप)')}
                      </p>
                      <ol className="space-y-2">
                        {b.steps.map((step, sIdx) => (
                          <li
                            key={sIdx}
                            className="rounded-xl bg-zinc-900/70 border border-zinc-800/90 p-3 flex items-start gap-2.5"
                          >
                            <span className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                              {sIdx + 1}
                            </span>
                            <div className="min-w-0 space-y-0.5">
                              <p className="text-xs sm:text-sm font-bold text-white">
                                {step.stepTitle}
                              </p>
                              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Final Answer */}
                  {b.finalAnswer && (
                    <div className="rounded-xl bg-emerald-950/35 border border-emerald-600/50 p-3.5 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-xs font-bold text-emerald-300">
                          {tc('अंतिम उत्तर (बोर्ड निष्कर्ष)')}
                        </p>
                        <p className={`${isCompact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} font-semibold text-white leading-relaxed whitespace-pre-wrap`}>
                          {b.finalAnswer}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Board Exam Tip & Hints */}
                  {(b.boardExamTip || b.hints.length > 0) && (
                    <div className={`grid grid-cols-1 ${isCompact ? '' : 'md:grid-cols-2'} gap-2.5`}>
                      {b.boardExamTip && (
                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-3 space-y-1">
                          <p className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 shrink-0" />
                            <span>{tc('बोर्ड परीक्षा विशेष टिप्पणी')}</span>
                          </p>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            {b.boardExamTip}
                          </p>
                        </div>
                      )}

                      {b.hints.length > 0 && (
                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-3 space-y-1">
                          <p className="text-xs font-semibold text-sky-400 flex items-center gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                            <span>{tc('याद रखने योग्य संकेत')}</span>
                          </p>
                          <ul className="space-y-1 text-xs text-zinc-300 list-disc pl-4">
                            {b.hints.map((h, hIdx) => (
                              <li key={hIdx}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Quick Follow-Up Actions */}
                  <div className="pt-2 border-t border-zinc-800 flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        onSubmit(
                          `पिछले प्रश्न "${msg.questionText || 'फोटो प्रश्न'}" के प्रत्येक चरण को और अधिक सरल भाषा में समझाइए।`
                        )
                      }
                      className="px-2.5 py-1 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-sky-500 rounded-lg transition-colors cursor-pointer"
                    >
                      {tc('और सरल समझाएँ')}
                    </button>
                    {res.answerModeUsed === 'hint' && (
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() =>
                          onSubmit(
                            msg.questionText || 'पिछले प्रश्न का पूरा हल दिखाएँ',
                            subjectScope,
                            'step_by_step'
                          )
                        }
                        className="px-2.5 py-1 text-xs font-medium text-emerald-300 hover:text-white bg-emerald-950/40 border border-emerald-700/60 hover:border-emerald-400 rounded-lg transition-colors cursor-pointer"
                      >
                        {tc('पूरा स्टेप-बाय-स्टेप हल दिखाएँ')}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        onSubmit(
                          `इसी अध्याय से बोर्ड परीक्षा में आने वाला 1 और अभ्यास प्रश्न व उसका संकेत दीजिए।`
                        )
                      }
                      className="px-2.5 py-1 text-xs font-medium text-amber-300 hover:text-white bg-amber-950/30 border border-amber-700/50 hover:border-amber-400 rounded-lg transition-colors cursor-pointer"
                    >
                      {tc('1 अभ्यास प्रश्न पूछें')}
                    </button>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 flex items-center justify-center">
                <StudyLoader />
              </div>
            )}
          </>
        )}
      </div>

      {/* Pinned Bottom Composer (Never Scrolls Away) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSend) {
            onSubmit(questionInput, subjectScope, undefined, undefined, attachment);
          }
        }}
        className={`shrink-0 border-t border-zinc-800 bg-zinc-900/95 ${
          isCompact ? 'px-3 py-2.5 space-y-2' : 'px-4 sm:px-5 py-3.5 space-y-2.5'
        }`}
      >
        {/* Hidden File Inputs */}
        <input
          ref={photoInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={handleFileSelected}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelected}
        />
        <input
          ref={docInputRef}
          type="file"
          accept="application/pdf,text/plain,.pdf,.txt"
          className="hidden"
          onChange={handleFileSelected}
        />

        {/* Attachment Preview / Error Strip */}
        {attachError && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-rose-950/50 border border-rose-700/60 text-xs text-rose-200">
            <span className="truncate">{attachError}</span>
            <button
              type="button"
              onClick={() => setAttachError(null)}
              aria-label={tc('बंद करें')}
              className="p-0.5 text-rose-300 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {attachment && (
          <div className="flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-xl bg-zinc-950 border border-sky-500/40">
            <div className="flex items-center gap-2 min-w-0">
              {attachment.previewUrl ? (
                <img
                  src={attachment.previewUrl}
                  alt={attachment.fileName}
                  className="w-9 h-9 rounded-lg object-cover border border-zinc-700 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-amber-400" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {attachment.fileName}
                </p>
                <p className="text-[11px] text-zinc-400 tabular-nums">
                  {attachment.sizeLabel} · {tc('प्रश्न तैयार')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onChangeAttachment(null)}
              aria-label={tc('फ़ाइल हटाएँ')}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Mode Summary Row */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
          <span className="truncate">
            {isStepByStep
              ? tc('मोड: NCERT बोर्ड स्टेप-बाय-स्टेप')
              : tc('मोड: केवल संकेत (Hint)')}
            <span aria-hidden="true"> · </span>
            {marksFormat === 'auto' ? tc('ऑटो अंक') : `${marksFormat} ${tc('अंक')}`}
          </span>
          <span className="tabular-nums font-mono shrink-0">
            {questionInput.length}/1500
          </span>
        </div>

        {/* + Upload Button + Textbox + Send Button */}
        <div className="flex items-end gap-2">
          <div ref={plusMenuRef} className="relative shrink-0">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => setAttachMenuOpen((prev) => !prev)}
              aria-label={tc('फोटो या फ़ाइल जोड़ें')}
              aria-expanded={attachMenuOpen}
              title={tc('फोटो, कैमरा या PDF फ़ाइल अपलोड करें')}
              className={`inline-flex items-center justify-center ${
                isCompact ? 'w-10 h-10' : 'w-11 h-11'
              } rounded-xl border transition-colors cursor-pointer disabled:opacity-50 ${
                attachMenuOpen || attachment
                  ? 'bg-sky-600 border-sky-400 text-white'
                  : 'bg-zinc-950 border-zinc-700 text-amber-300 hover:border-amber-400 hover:text-white'
              }`}
            >
              <Plus className="w-5 h-5" />
            </button>

            {attachMenuOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-60 rounded-xl bg-zinc-900 border border-zinc-700 shadow-2xl p-1.5 z-50 space-y-1">
                <p className="px-2.5 py-1 text-[11px] font-semibold text-zinc-400 border-b border-zinc-800">
                  {tc('फोटो या फ़ाइल से प्रश्न पूछें')}
                </p>
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="w-full px-2.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 rounded-lg flex items-center gap-2.5 text-start cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{tc('फोटो / गैलरी अपलोड करें')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="w-full px-2.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 rounded-lg flex items-center gap-2.5 text-start cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{tc('कैमरा से फोटो खींचें')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => docInputRef.current?.click()}
                  className="w-full px-2.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 rounded-lg flex items-center gap-2.5 text-start cursor-pointer"
                >
                  <Paperclip className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{tc('PDF / नोट्स फ़ाइल जोड़ें')}</span>
                </button>
              </div>
            )}
          </div>

          <textarea
            ref={textareaRef}
            rows={isCompact ? 1 : 2}
            maxLength={1500}
            value={questionInput}
            onChange={(e) => onChangeQuestionInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (canSend) {
                  onSubmit(questionInput, subjectScope, undefined, undefined, attachment);
                }
              }
            }}
            placeholder={
              attachment
                ? tc('फोटो/फ़ाइल के बारे में कुछ लिखना चाहें तो लिखें, या सीधे भेजें...')
                : isCompact
                  ? tc('कक्षा 10वीं का प्रश्न लिखें या + से फोटो जोड़ें...')
                  : tc('कक्षा 10वीं का प्रश्न लिखें या "+" से फोटो / PDF अपलोड करें...')
            }
            className={`flex-1 w-full rounded-xl bg-zinc-950 border border-zinc-700/90 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-none ${
              isCompact ? 'min-h-[40px] max-h-24' : 'min-h-[54px] max-h-28'
            }`}
          />

          <button
            type="submit"
            disabled={!canSend}
            aria-label={tc('प्रश्न भेजें')}
            className={`inline-flex items-center justify-center gap-1.5 ${
              isCompact ? 'h-10 px-3.5' : 'h-11 px-4 sm:px-5'
            } rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed`}
          >
            <Send className="w-4 h-4 shrink-0" />
            <span className={isCompact ? 'hidden sm:inline' : ''}>
              {isLoading ? tc('प्रतीक्षा...') : tc('हल पाएँ')}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
