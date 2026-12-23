import { useEffect, useRef } from 'react';
import {
  Compass,
  Lightbulb,
  ListChecks,
  ShieldAlert,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { AiMarksFormat, StudentSettings } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { AiTutorLogo } from './AiTutorLogo';
import { TutorChatPanel } from './TutorChatPanel';
import {
  TutorAttachment,
  TutorDeepLinkRequest,
  TutorMessage,
  TutorSubjectScope,
} from '../utils/tutorChat';

export type { TutorSubjectScope, TutorDeepLinkRequest };

interface SyllabusAITutorProps {
  settings: StudentSettings;
  onUpdateSettings: (next: StudentSettings) => void;
  messages: TutorMessage[];
  onClearMessages: () => void;
  isLoading: boolean;
  subjectScope: TutorSubjectScope;
  onChangeSubjectScope: (scope: TutorSubjectScope) => void;
  questionInput: string;
  onChangeQuestionInput: (val: string) => void;
  attachment: TutorAttachment | null;
  onChangeAttachment: (att: TutorAttachment | null) => void;
  onSubmitQuestion: (
    rawQuestion: string,
    scopeOverride?: TutorSubjectScope,
    modeOverride?: 'step_by_step' | 'hint',
    marksOverride?: AiMarksFormat,
    attachmentOverride?: TutorAttachment | null
  ) => void;
  initialPrompt?: TutorDeepLinkRequest | null;
  onClearInitialPrompt?: () => void;
}

const SUBJECT_FILTERS: { id: TutorSubjectScope; label: string }[] = [
  { id: 'all', label: 'सभी विषय' },
  { id: 'maths', label: 'गणित' },
  { id: 'science', label: 'विज्ञान' },
  { id: 'sst', label: 'सामाजिक विज्ञान' },
  { id: 'hindi', label: 'हिंदी' },
  { id: 'english', label: 'अंग्रेजी' },
];

const MARKS_OPTIONS: { id: AiMarksFormat; label: string }[] = [
  { id: 'auto', label: 'ऑटो' },
  { id: '2', label: '2 अंक' },
  { id: '3', label: '3 अंक' },
  { id: '5', label: '5 अंक' },
];

const SAMPLE_QUESTIONS: {
  subject: TutorSubjectScope;
  tag: string;
  question: string;
}[] = [
  {
    subject: 'maths',
    tag: 'गणित · अध्याय 1',
    question: 'सिद्ध कीजिए कि √2 एक अपरिमेय संख्या है।',
  },
  {
    subject: 'maths',
    tag: 'गणित · अध्याय 5',
    question: 'AP: 3, 8, 13, 18, ... का कौन-सा पद 78 है?',
  },
  {
    subject: 'science',
    tag: 'विज्ञान · अध्याय 9',
    question:
      'एक अवतल दर्पण की फोकस दूरी 15 cm है। दर्पण से 30 cm दूरी पर रखी वस्तु का प्रतिबिंब कहाँ और कैसा बनेगा?',
  },
  {
    subject: 'science',
    tag: 'विज्ञान · अध्याय 2',
    question: 'प्लास्टर ऑफ पेरिस क्या है? जिप्सम से इसे बनाने का रासायनिक समीकरण और 2 उपयोग लिखिए।',
  },
  {
    subject: 'sst',
    tag: 'इतिहास · अध्याय 1',
    question: 'गांधीजी ने असहयोग आंदोलन क्यों शुरू किया और फरवरी 1922 में वापस क्यों लिया?',
  },
  {
    subject: 'english',
    tag: 'English · First Flight',
    question: 'Why did the postmaster decide to reply to Lencho’s letter and send money?',
  },
];

export function SyllabusAITutor({
  settings,
  onUpdateSettings,
  messages,
  onClearMessages,
  isLoading,
  subjectScope,
  onChangeSubjectScope,
  questionInput,
  onChangeQuestionInput,
  attachment,
  onChangeAttachment,
  onSubmitQuestion,
  initialPrompt = null,
  onClearInitialPrompt,
}: SyllabusAITutorProps) {
  const { tc } = useI18n();
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const isStepByStep = settings.aiBoardStepByStep !== false;
  const marksFormat: AiMarksFormat = settings.aiDefaultMarksFormat || 'auto';

  useEffect(() => {
    if (!initialPrompt?.question) return;
    if (initialPrompt.subjectHint) {
      onChangeSubjectScope(initialPrompt.subjectHint);
    }
    onChangeQuestionInput(initialPrompt.question);
    if (initialPrompt.autoSubmit) {
      onSubmitQuestion(
        initialPrompt.question,
        initialPrompt.subjectHint || 'all',
        isStepByStep ? 'step_by_step' : 'hint',
        marksFormat,
        null
      );
    } else {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
    onClearInitialPrompt?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt?.nonce]);

  const toggleBoardStepByStep = (enableStepByStep: boolean) => {
    onUpdateSettings({
      ...settings,
      aiBoardStepByStep: enableStepByStep,
    });
  };

  const handleMarksFormatChange = (fmt: AiMarksFormat) => {
    onUpdateSettings({
      ...settings,
      aiDefaultMarksFormat: fmt,
    });
  };

  return (
    <div className="bg-zinc-950 min-h-[calc(100dvh-7rem)]">
      {/* Compact Header Strip */}
      <section className="bg-zinc-900/50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <AiTutorLogo size={46} className="shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-amber-400 tracking-wide">
                  {tc('कक्षा 10वीं NCERT विशेष · फोटो, PDF एवं टेक्स्ट हल')}
                </p>
                <h1
                  className="text-lg sm:text-2xl font-bold text-white tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {tc('कक्षा 10 NCERT AI हल एवं संकेत सहायक')}
                </h1>
              </div>
            </div>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={onClearMessages}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                <span>{tc('नई चर्चा शुरू करें')}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Two-Zone Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Right/Top on Mobile: Fixed-Height Internally Scrollable Chat Box */}
          <div className="lg:col-span-8 lg:order-2">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl h-[500px] sm:h-[580px] lg:h-[calc(100dvh-13.5rem)] lg:min-h-[480px] lg:max-h-[670px] flex flex-col overflow-hidden">
              {/* Fixed Box Top Bar */}
              <div className="shrink-0 px-4 sm:px-5 py-2.5 border-b border-zinc-800 bg-zinc-950/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-zinc-300 min-w-0">
                  <span className="font-semibold text-white truncate">
                    {tc('चर्चा बॉक्स (बॉक्स के अंदर ही स्क्रॉल करें)')}
                  </span>
                  {messages.length > 0 && (
                    <>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-zinc-400 tabular-nums shrink-0">
                        {messages.filter((m) => m.role === 'user').length} {tc('प्रश्न')}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleBoardStepByStep(!isStepByStep)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                      isStepByStep
                        ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300'
                        : 'bg-amber-950/60 border-amber-600/60 text-amber-300'
                    }`}
                  >
                    {isStepByStep ? tc('स्टेप-बाय-स्टेप') : tc('संकेत (Hint)')}
                  </button>
                </div>
              </div>

              <TutorChatPanel
                variant="full"
                messages={messages}
                isLoading={isLoading}
                subjectScope={subjectScope}
                settings={settings}
                questionInput={questionInput}
                onChangeQuestionInput={onChangeQuestionInput}
                attachment={attachment}
                onChangeAttachment={onChangeAttachment}
                onSubmit={onSubmitQuestion}
                textareaRef={inputRef}
              />
            </div>
          </div>

          {/* Left Zone: AI Settings & Class 10th Syllabus Scope */}
          <aside className="lg:col-span-4 lg:order-1 space-y-4">
            {/* AI Answer Style & NCERT Board Settings */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3.5">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2.5">
                <SlidersHorizontal className="w-4 h-4 text-amber-400 shrink-0" />
                <h2 className="text-sm font-bold text-white">
                  {tc('AI उत्तर व बोर्ड प्रारूप सेटिंग्स')}
                </h2>
              </div>

              {/* Setting 1: Step-by-Step Board Exam Format vs Hint Mode */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-zinc-300">
                  {tc('1. उत्तर देने का तरीका')}
                </p>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-zinc-950 border border-zinc-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => toggleBoardStepByStep(true)}
                    className={`min-h-[38px] px-2 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      isStepByStep
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <ListChecks className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tc('बोर्ड स्टेप-बाय-स्टेप')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBoardStepByStep(false)}
                    className={`min-h-[38px] px-2 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      !isStepByStep
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tc('केवल संकेत (Hint)')}</span>
                  </button>
                </div>
              </div>

              {/* Setting 2: Board Marks Pattern */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-zinc-300">
                  {tc('2. बोर्ड परीक्षा अंक प्रारूप')}
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {MARKS_OPTIONS.map((opt) => {
                    const active = marksFormat === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleMarksFormatChange(opt.id)}
                        className={`min-h-[36px] px-2 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                          active
                            ? 'bg-sky-600 border-sky-500 text-white'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                        }`}
                      >
                        {tc(opt.label)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Setting 3: Subject Scope */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-zinc-300">
                  {tc('3. विषय चुनें (कक्षा 10)')}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECT_FILTERS.map((subj) => {
                    const active = subjectScope === subj.id;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => onChangeSubjectScope(subj.id)}
                        className={`min-h-[34px] px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-amber-500 border-amber-400 text-zinc-950'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white'
                        }`}
                      >
                        {tc(subj.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Strict Class 10th Syllabus Scope Rule Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-bold text-white">
                  {tc('सख्त कक्षा 10 सिलेबस नियम')}
                </h3>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {tc(
                  'टेक्स्ट हो या फोटो/PDF फ़ाइल — यह AI केवल कक्षा 10वीं NCERT (गणित, विज्ञान, सामाजिक विज्ञान, हिंदी व अंग्रेजी) के प्रश्नों का ही जवाब देता है। किसी अन्य कक्षा या अन्य विषय के प्रश्न को तुरंत मना कर दिया जाता है।'
                )}
              </p>
            </div>

            {/* Quick Class 10th Sample Questions */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-sky-400 shrink-0" />
                <h3 className="text-sm font-bold text-white">
                  {tc('उदाहरण प्रश्न पूछें')}
                </h3>
              </div>
              <div className="space-y-1.5 max-h-[240px] overflow-y-auto overscroll-contain pr-1">
                {SAMPLE_QUESTIONS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isLoading}
                    onClick={() => {
                      onChangeSubjectScope(item.subject);
                      onSubmitQuestion(item.question, item.subject);
                    }}
                    className="w-full p-2.5 text-start rounded-xl bg-zinc-950 border border-zinc-800 hover:border-sky-500/70 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <p className="text-[11px] font-medium text-sky-400">
                      {tc(item.tag)}
                    </p>
                    <p className="text-xs text-zinc-200 leading-snug mt-0.5 line-clamp-2">
                      {item.question}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
