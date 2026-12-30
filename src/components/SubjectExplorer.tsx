import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Download,
  FileText,
  FlaskConical,
  HelpCircle,
  Maximize2,
  Minimize2,
  Search,
} from 'lucide-react';
import {
  exitBrowserFullscreen,
  requestBrowserFullscreen,
} from '../utils/fullscreen';
import {
  CHAPTERS,
  Chapter,
  SUBJECTS,
  SubjectId,
} from '../data/curriculum';
import {
  SCIENCE_EQUATION_CHAPTERS,
  SCIENCE_EQUATIONS,
} from '../data/equations/scienceEquations';
import {
  SCIENCE_SUBJECTIVE_CHAPTERS,
  SCIENCE_SUBJECTIVE_QUESTIONS,
} from '../data/subjective/scienceSubjective';
import {
  MATHS_SUBJECTIVE_QUESTIONS,
  MATHS_SUBJECTIVE_TOPICS,
} from '../data/subjective/mathsSubjective';
import { PYQ_PAPERS } from '../data/pyqPapers';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { getSubjectColor } from '../data/subjectColors';
import { useI18n } from '../i18n/I18nContext';
import { SCIENCE_ANSWER_KEY_PDF } from '../data/scienceChapters';
import {
  MATHS_APPENDIX_A1_PDF,
  MATHS_APPENDIX_A2_PDF,
  MATHS_INTRO_PDF,
} from '../data/mathsChapters';
import { SafeImage } from './SafeImage';
import { FastPdfPageReader } from './FastPdfPageReader';
import { type TutorSubjectScope } from './SyllabusAITutor';
import { downloadChapterOfflinePdf } from '../utils/offlineChapterPdf';

const hasChapterPdf = (ch: Pick<Chapter, 'pdfPagesDir' | 'pdfPages' | 'pdfUrl'>) =>
  Boolean((ch.pdfPagesDir && ch.pdfPages) || ch.pdfUrl);

export type SubjectSectionTab = 'chapters' | 'subjective' | 'equations' | 'pyq';
type HubExtraTab = 'none' | 'subjective' | 'maths-subjective' | 'equations' | 'pyq';

export interface SubjectDeepLinkRequest {
  subjectId: SubjectId | 'all';
  chapterId?: string | null;
  tab?: SubjectSectionTab;
  subChapterFilter?: string;
  questionId?: string;
  equationId?: string;
  pyqPaperId?: string;
  pyqQuestionIndex?: number;
  openAnswerKey?: boolean;
  openMathsIntro?: boolean;
  openMathsA1?: boolean;
  openMathsA2?: boolean;
  restoreScrollY?: number;
  focusSubjectId?: SubjectId;
  focusChapterId?: string;
  nonce: number;
}

interface SubjectExplorerProps {
  initialSubject?: SubjectId | 'all';
  viewNonce?: number;
  deepLinkRequest?: SubjectDeepLinkRequest | null;
  onExplorerOpenSubject?: (subjectId: SubjectId, scrollY: number) => void;
  onExplorerOpenChapter?: (
    subjectId: SubjectId,
    chapterId: string,
    tab: SubjectSectionTab,
    scrollY: number
  ) => void;
  onExplorerBack?: (
    from: 'chapter' | 'subject',
    currentId?: string | null
  ) => boolean;
  completedChapters: string[];
  onToggleComplete: (chapterId: string) => void;
  onPracticeSubject: (subjectId: SubjectId) => void;
  onOpenOpticsLab?: () => void;
  onAskAi?: (
    question: string,
    subjectId?: TutorSubjectScope,
    autoSubmit?: boolean
  ) => void;
}

export function SubjectExplorer({
  initialSubject = 'all',
  viewNonce = 0,
  deepLinkRequest = null,
  onExplorerOpenSubject,
  onExplorerOpenChapter,
  onExplorerBack,
  completedChapters,
  onToggleComplete,
  onPracticeSubject,
  onOpenOpticsLab,
  onAskAi,
}: SubjectExplorerProps) {
  const { t, tc, tSubject, tChapterTitle } = useI18n();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>(initialSubject);
  const [subjectTab, setSubjectTab] = useState<SubjectSectionTab>('chapters');
  const [hubExtraTab, setHubExtraTab] = useState<HubExtraTab>('none');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(0);
  const [sanskritMcqAnswers, setSanskritMcqAnswers] = useState<Record<string, number>>({});
  const [readerViewTab, setReaderViewTab] = useState<'pdf' | 'notes'>('pdf');
  const [subjectiveChapterFilter, setSubjectiveChapterFilter] = useState<string>('science-ch1');
  const [openSubjectiveId, setOpenSubjectiveId] = useState<string | null>(
    SCIENCE_SUBJECTIVE_QUESTIONS[0]?.id ?? null
  );
  const [mathsSubjectiveTopic, setMathsSubjectiveTopic] = useState<
    'all' | 'mch1-12' | 'mch1-13' | 'mch1-14'
  >('all');
  const [openMathsSubjectiveId, setOpenMathsSubjectiveId] = useState<string | null>(
    MATHS_SUBJECTIVE_QUESTIONS[0]?.id ?? null
  );
  const [equationChapterFilter, setEquationChapterFilter] = useState<string>('science-ch1');
  const [pyqSubjectFilter, setPyqSubjectFilter] = useState<'all' | 'maths' | 'science'>('all');
  const [activePyqPaperId, setActivePyqPaperId] = useState<string>(PYQ_PAPERS[0]?.id ?? '');
  const [openPyqQIndex, setOpenPyqQIndex] = useState<number | null>(0);
  const [isReaderFullscreen, setIsReaderFullscreen] = useState<boolean>(false);
  const [extraPdfMode, setExtraPdfMode] = useState<
    'none' | 'science-answers' | 'maths-intro' | 'maths-a1' | 'maths-a2'
  >('none');
  const [highlightedSubjectId, setHighlightedSubjectId] = useState<SubjectId | null>(null);
  const [highlightedChapterId, setHighlightedChapterId] = useState<string | null>(null);
  const [highlightedEquationId, setHighlightedEquationId] = useState<string | null>(null);
  const [pdfDownloadProgress, setPdfDownloadProgress] = useState<{
    chapterId: string;
    done: number;
    total: number;
  } | null>(null);

  const page1ScrollRef = useRef<number>(0);
  const page2ScrollRef = useRef<number>(0);
  const lastOpenedSubjectRef = useRef<SubjectId | null>(null);
  const lastOpenedChapterRef = useRef<string | null>(null);

  const restoreScrollAndFocus = (targetY: number, selector?: string) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (targetY > 0) {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        }
        if (selector) {
          const el = document.querySelector(selector) as HTMLElement | null;
          if (el) {
            const rect = el.getBoundingClientRect();
            const viewH = window.innerHeight || 800;
            if (targetY <= 0 || rect.top < 110 || rect.bottom > viewH - 56) {
              el.scrollIntoView({ behavior: 'auto', block: 'center' });
            }
          }
        }
      });
    });
  };

  const triggerSubjectHighlight = (subjectId: SubjectId | null) => {
    if (!subjectId) return;
    setHighlightedSubjectId(subjectId);
    window.setTimeout(() => {
      setHighlightedSubjectId((curr) => (curr === subjectId ? null : curr));
    }, 1800);
  };

  const triggerChapterHighlight = (chapterId: string | null) => {
    if (!chapterId) return;
    setHighlightedChapterId(chapterId);
    window.setTimeout(() => {
      setHighlightedChapterId((curr) => (curr === chapterId ? null : curr));
    }, 1800);
  };

  useEffect(() => {
    setSelectedSubject(initialSubject);
    setSubjectTab('chapters');
    setHubExtraTab('none');
    setActiveChapterId(null);
    setExtraPdfMode('none');
    setSearchQuery('');
    setIsReaderFullscreen(false);
    if (initialSubject === 'maths' || initialSubject === 'science') {
      setPyqSubjectFilter(initialSubject);
      const firstMatch = PYQ_PAPERS.find((p) => p.subjectId === initialSubject);
      if (firstMatch) {
        setActivePyqPaperId(firstMatch.id);
        setOpenPyqQIndex(0);
      }
    } else if (initialSubject === 'all') {
      setPyqSubjectFilter('all');
    }
  }, [initialSubject, viewNonce]);

  useEffect(() => {
    if (!deepLinkRequest) return;
    setSelectedSubject(deepLinkRequest.subjectId);
    setSubjectTab(deepLinkRequest.tab ?? 'chapters');
    setHubExtraTab('none');
    setSearchQuery('');
    const nextExtraMode = deepLinkRequest.openAnswerKey
      ? 'science-answers'
      : deepLinkRequest.openMathsIntro
      ? 'maths-intro'
      : deepLinkRequest.openMathsA1
      ? 'maths-a1'
      : deepLinkRequest.openMathsA2
      ? 'maths-a2'
      : 'none';
    setExtraPdfMode(nextExtraMode);

    if (deepLinkRequest.chapterId) {
      const target = CHAPTERS.find((c) => c.id === deepLinkRequest.chapterId);
      if (target) {
        const hasPdf = hasChapterPdf(target);
        lastOpenedSubjectRef.current = target.subjectId;
        lastOpenedChapterRef.current = target.id;
        setSelectedSubject(target.subjectId);
        setActiveChapterId(target.id);
        setOpenQuestionIndex(0);
        setReaderViewTab(hasPdf ? 'pdf' : 'notes');
        setIsReaderFullscreen(hasPdf);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
    }

    setActiveChapterId(null);
    setIsReaderFullscreen(false);

    if (nextExtraMode !== 'none') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (deepLinkRequest.tab === 'subjective' && deepLinkRequest.subChapterFilter) {
      if (deepLinkRequest.subjectId === 'maths' || deepLinkRequest.subChapterFilter.startsWith('maths-')) {
        setMathsSubjectiveTopic('all');
        if (deepLinkRequest.questionId) {
          setOpenMathsSubjectiveId(deepLinkRequest.questionId);
          restoreScrollAndFocus(0, `#maths-subjective-q-${deepLinkRequest.questionId}`);
          return;
        }
      } else {
        setSubjectiveChapterFilter(deepLinkRequest.subChapterFilter);
        if (deepLinkRequest.questionId) {
          setOpenSubjectiveId(deepLinkRequest.questionId);
          restoreScrollAndFocus(0, `#subjective-q-${deepLinkRequest.questionId}`);
          return;
        }
      }
    }

    if (deepLinkRequest.tab === 'equations' && deepLinkRequest.subChapterFilter) {
      setEquationChapterFilter(deepLinkRequest.subChapterFilter);
      if (deepLinkRequest.equationId) {
        setHighlightedEquationId(deepLinkRequest.equationId);
        restoreScrollAndFocus(0, `#equation-card-${deepLinkRequest.equationId}`);
        window.setTimeout(() => {
          setHighlightedEquationId((curr) =>
            curr === deepLinkRequest.equationId ? null : curr
          );
        }, 2000);
        return;
      }
    }

    if (deepLinkRequest.tab === 'pyq') {
      if (
        deepLinkRequest.subjectId === 'maths' ||
        deepLinkRequest.subjectId === 'science'
      ) {
        setPyqSubjectFilter(deepLinkRequest.subjectId);
      }
      if (deepLinkRequest.pyqPaperId) {
        setActivePyqPaperId(deepLinkRequest.pyqPaperId);
      }
      if (typeof deepLinkRequest.pyqQuestionIndex === 'number') {
        setOpenPyqQIndex(deepLinkRequest.pyqQuestionIndex);
        restoreScrollAndFocus(0, `#pyq-q-item-${deepLinkRequest.pyqQuestionIndex}`);
        return;
      }
    }

    // Back / Restore scroll focus on Subject List or Chapter List
    if (deepLinkRequest.focusChapterId) {
      const targetCh = deepLinkRequest.focusChapterId;
      const savedY = deepLinkRequest.restoreScrollY ?? page2ScrollRef.current;
      restoreScrollAndFocus(savedY, `[data-chapter-id="${targetCh}"]`);
      triggerChapterHighlight(targetCh);
      return;
    }

    if (deepLinkRequest.focusSubjectId) {
      const targetSubj = deepLinkRequest.focusSubjectId;
      const savedY = deepLinkRequest.restoreScrollY ?? page1ScrollRef.current;
      restoreScrollAndFocus(savedY, `[data-subject-id="${targetSubj}"]`);
      triggerSubjectHighlight(targetSubj);
      return;
    }

    if (typeof deepLinkRequest.restoreScrollY === 'number') {
      restoreScrollAndFocus(deepLinkRequest.restoreScrollY);
    }
  }, [deepLinkRequest]);

  useEffect(() => {
    if (!isReaderFullscreen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsReaderFullscreen(false);
        void exitBrowserFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReaderFullscreen]);

  const selectedSubjectMeta = useMemo(
    () =>
      selectedSubject === 'all'
        ? null
        : SUBJECTS.find((s) => s.id === selectedSubject) ?? null,
    [selectedSubject]
  );

  const subjectAllChapters = useMemo(() => {
    if (selectedSubject === 'all') return [];
    return CHAPTERS.filter((ch) => ch.subjectId === selectedSubject);
  }, [selectedSubject]);

  const filteredSubjectChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subjectAllChapters;
    return subjectAllChapters.filter((ch) => {
      const localizedTitle = tChapterTitle(ch.id, ch.title).toLowerCase();
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        localizedTitle.includes(q)
      );
    });
  }, [subjectAllChapters, searchQuery, tChapterTitle]);

  const activeChapter: Chapter | null = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapterId) ?? null,
    [activeChapterId]
  );

  const activeChapterSiblingList = useMemo(() => {
    if (!activeChapter) return [];
    return CHAPTERS.filter((c) => c.subjectId === activeChapter.subjectId);
  }, [activeChapter]);

  const activeChapterIndex = useMemo(
    () =>
      activeChapter
        ? activeChapterSiblingList.findIndex((c) => c.id === activeChapter.id)
        : -1,
    [activeChapter, activeChapterSiblingList]
  );

  const openSubjectPage = (subjectId: SubjectId) => {
    const currentY = window.scrollY;
    page1ScrollRef.current = currentY;
    lastOpenedSubjectRef.current = subjectId;
    onExplorerOpenSubject?.(subjectId, currentY);

    setSelectedSubject(subjectId);
    setSubjectTab('chapters');
    setActiveChapterId(null);
    setExtraPdfMode('none');
    setSearchQuery('');
    setIsReaderFullscreen(false);
    if (subjectId === 'maths' || subjectId === 'science') {
      setPyqSubjectFilter(subjectId);
      const firstMatch = PYQ_PAPERS.find((p) => p.subjectId === subjectId);
      if (firstMatch) {
        setActivePyqPaperId(firstMatch.id);
        setOpenPyqQIndex(0);
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToAllSubjects = () => {
    setIsReaderFullscreen(false);
    setExtraPdfMode('none');
    void exitBrowserFullscreen();

    const targetSubject =
      selectedSubject !== 'all' ? selectedSubject : lastOpenedSubjectRef.current;

    if (onExplorerBack?.('subject', targetSubject)) {
      return;
    }

    setActiveChapterId(null);
    setSelectedSubject('all');
    setSubjectTab('chapters');
    setSearchQuery('');
    restoreScrollAndFocus(
      page1ScrollRef.current,
      targetSubject ? `[data-subject-id="${targetSubject}"]` : undefined
    );
    triggerSubjectHighlight(targetSubject);
  };

  const openChapterPage = (chapterId: string) => {
    const target = CHAPTERS.find((c) => c.id === chapterId);
    if (!target) return;
    const wasOnChapterList = activeChapterId === null;
    if (wasOnChapterList) {
      const currentY = window.scrollY;
      page2ScrollRef.current = currentY;
      onExplorerOpenChapter?.(target.subjectId, chapterId, subjectTab, currentY);
    }
    lastOpenedSubjectRef.current = target.subjectId;
    lastOpenedChapterRef.current = chapterId;

    const hasPdf = hasChapterPdf(target);
    setExtraPdfMode('none');
    setSelectedSubject(target.subjectId);
    setActiveChapterId(chapterId);
    setOpenQuestionIndex(0);
    setReaderViewTab(hasPdf ? 'pdf' : 'notes');
    setIsReaderFullscreen(hasPdf);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToSubjectChapters = () => {
    setIsReaderFullscreen(false);
    void exitBrowserFullscreen();

    const targetChapter = activeChapterId ?? lastOpenedChapterRef.current;
    if (onExplorerBack?.('chapter', targetChapter)) {
      return;
    }

    setActiveChapterId(null);
    restoreScrollAndFocus(
      page2ScrollRef.current,
      targetChapter ? `[data-chapter-id="${targetChapter}"]` : undefined
    );
    triggerChapterHighlight(targetChapter);
  };

  const filteredSubjectiveQuestions = useMemo(
    () =>
      SCIENCE_SUBJECTIVE_QUESTIONS.filter(
        (q) =>
          subjectiveChapterFilter === 'all' || q.chapterId === subjectiveChapterFilter
      ),
    [subjectiveChapterFilter]
  );

  const filteredMathsSubjectiveQuestions = useMemo(
    () =>
      MATHS_SUBJECTIVE_QUESTIONS.filter(
        (q) => mathsSubjectiveTopic === 'all' || q.topicId === mathsSubjectiveTopic
      ),
    [mathsSubjectiveTopic]
  );

  const filteredEquations = useMemo(
    () =>
      SCIENCE_EQUATIONS.filter(
        (eq) => equationChapterFilter === 'all' || eq.chapterId === equationChapterFilter
      ),
    [equationChapterFilter]
  );

  const visiblePyqPapers = useMemo(
    () =>
      PYQ_PAPERS.filter(
        (p) => pyqSubjectFilter === 'all' || p.subjectId === pyqSubjectFilter
      ),
    [pyqSubjectFilter]
  );

  const selectedPyqPaper = useMemo(
    () =>
      visiblePyqPapers.find((p) => p.id === activePyqPaperId) ??
      visiblePyqPapers[0] ??
      null,
    [visiblePyqPapers, activePyqPaperId]
  );

  const renderSubjectiveBank = () => (
    <div id="subjective-bank" className="mt-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-400 mb-1">
            {tc('NCERT पाठगत व अभ्यास प्रश्नोत्तर')}
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {tc('विज्ञान सब्जेक्टिव प्रश्न-उत्तर (अध्याय 1–5)')}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {SCIENCE_SUBJECTIVE_CHAPTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSubjectiveChapterFilter(tab.id);
                const first = SCIENCE_SUBJECTIVE_QUESTIONS.find(
                  (q) => tab.id === 'all' || q.chapterId === tab.id
                );
                setOpenSubjectiveId(first?.id ?? null);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subjectiveChapterFilter === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800'
              }`}
            >
              {tc(tab.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {filteredSubjectiveQuestions.map((sq, idx) => {
          const isOpen = openSubjectiveId === sq.id;
          return (
            <div
              key={sq.id}
              id={`subjective-q-${sq.id}`}
              className="cv-auto border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/70"
            >
              <button
                type="button"
                onClick={() => setOpenSubjectiveId(isOpen ? null : sq.id)}
                aria-expanded={isOpen}
                className="w-full p-4 text-start flex items-start justify-between gap-4 hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono text-sky-400 block mb-1">
                    {t('subjQuestionWord')} {idx + 1} · {tc(sq.sourceTag)} · {tc(sq.marks)}
                  </span>
                  <span className="text-sm font-semibold text-white leading-snug">
                    {tc(sq.question)}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2.5 border-t border-zinc-800 bg-zinc-950 space-y-2.5">
                  <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
                    {tc(sq.answer)}
                  </p>
                  {sq.equation && (
                    <div
                      dir="ltr"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-emerald-300 overflow-x-auto"
                    >
                      {sq.equation}
                    </div>
                  )}
                  {onAskAi && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onAskAi(tc(sq.question), 'science', true)}
                        className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-violet-950/70 border border-violet-600/70 text-xs font-semibold text-violet-200 hover:bg-violet-900/70 transition-colors cursor-pointer"
                      >
                        <Bot className="w-3.5 h-3.5 shrink-0 text-violet-300" />
                        <span>{tc('AI से स्टेप-बाय-स्टेप बोर्ड हल पूछें')}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderMathsSubjectiveBank = () => (
    <div id="maths-subjective-bank" className="mt-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-400 mb-1">
            {tc('अध्याय 1 · वास्तविक संख्याएँ (अतिलघु एवं लघु उत्तरीय)')}
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {tc('गणित सब्जेक्टिव प्रश्न बैंक (Ch 1)')}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {MATHS_SUBJECTIVE_TOPICS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMathsSubjectiveTopic(tab.id);
                const first = MATHS_SUBJECTIVE_QUESTIONS.find(
                  (q) => tab.id === 'all' || q.topicId === tab.id
                );
                setOpenMathsSubjectiveId(first?.id ?? null);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mathsSubjectiveTopic === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800'
              }`}
            >
              {tc(tab.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {filteredMathsSubjectiveQuestions.map((mq, idx) => {
          const isOpen = openMathsSubjectiveId === mq.id;
          return (
            <div
              key={mq.id}
              id={`maths-subjective-q-${mq.id}`}
              className="cv-auto border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/70"
            >
              <button
                type="button"
                onClick={() => setOpenMathsSubjectiveId(isOpen ? null : mq.id)}
                aria-expanded={isOpen}
                className="w-full p-4 text-start flex items-start justify-between gap-4 hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-1">
                    <span className="text-sky-400">
                      {t('subjQuestionWord')} {idx + 1} · {tc(mq.sourceTag)} · {tc(mq.marks)}
                    </span>
                    {mq.examDate && (
                      <span
                        dir="ltr"
                        className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-950/75 border border-emerald-500/60 font-bold text-emerald-400 tabular-nums"
                      >
                        [{mq.examDate}]
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-white leading-snug block">
                    {tc(mq.question)}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2.5 border-t border-zinc-800 bg-zinc-950 space-y-2.5">
                  <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
                    {tc(mq.answer)}
                  </p>
                  {mq.formula && (
                    <div
                      dir="ltr"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-emerald-300 overflow-x-auto"
                    >
                      {mq.formula}
                    </div>
                  )}
                  {onAskAi && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onAskAi(tc(mq.question), 'maths', true)}
                        className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-violet-950/70 border border-violet-600/70 text-xs font-semibold text-violet-200 hover:bg-violet-900/70 transition-colors cursor-pointer"
                      >
                        <Bot className="w-3.5 h-3.5 shrink-0 text-violet-300" />
                        <span>{tc('AI से स्टेप-बाय-स्टेप बोर्ड हल पूछें')}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderEquationsBank = () => (
    <div id="equations-bank" className="mt-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-400 mb-1">
            {tc('अध्यायवार रासायनिक एवं जैव समीकरण')}
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {tc('विज्ञान समीकरण पुस्तिका (अध्याय 1–5)')}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {SCIENCE_EQUATION_CHAPTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setEquationChapterFilter(tab.id)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                equationChapterFilter === tab.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800'
              }`}
            >
              {tc(tab.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredEquations.map((eq) => (
          <div
            key={eq.id}
            id={`equation-card-${eq.id}`}
            className={`cv-auto bg-zinc-900 border ${
              highlightedEquationId === eq.id
                ? 'border-emerald-400 ring-2 ring-emerald-400/75 shadow-[0_0_22px_rgba(16,185,129,0.28)]'
                : 'border-zinc-800'
            } rounded-xl p-4 flex flex-col justify-between gap-2.5 transition-all`}
          >
            <div>
              <p className="text-[11px] font-medium text-emerald-400 mb-1">
                {tc(eq.chapterLabel)} · {tc(eq.type)}
              </p>
              <h4 className="text-sm sm:text-base font-bold text-white leading-snug mb-2">
                {tc(eq.title)}
              </h4>
              <div
                dir="ltr"
                className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-sky-300 overflow-x-auto"
              >
                {eq.equation}
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed pt-2 border-t border-zinc-800/80">
              {eq.condition ? `${tc(eq.condition)} · ` : ''}
              {tc(eq.observation)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPyqBank = () => (
    <div id="pyq-papers" className="mt-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-400 mb-1">
            {t('subjPyqKicker')}
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {t('subjPyqTitle')}
          </h3>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg self-start"
          role="tablist"
          aria-label={t('subjPyqTitle')}
        >
          {(
            [
              { id: 'all', label: t('subjPyqAllPapers'), activeBg: 'bg-indigo-600 text-white' },
              { id: 'maths', label: tSubject('maths').name, activeBg: 'bg-blue-600 text-white' },
              { id: 'science', label: tSubject('science').name, activeBg: 'bg-emerald-600 text-white' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={pyqSubjectFilter === tab.id}
              onClick={() => {
                setPyqSubjectFilter(tab.id);
                const nextPaper = PYQ_PAPERS.find(
                  (p) => tab.id === 'all' || p.subjectId === tab.id
                );
                if (nextPaper) {
                  setActivePyqPaperId(nextPaper.id);
                  setOpenPyqQIndex(0);
                }
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pyqSubjectFilter === tab.id
                  ? tab.activeBg
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          {visiblePyqPapers.map((paper) => {
            const isSelectedPaper = selectedPyqPaper?.id === paper.id;
            const pClr = getSubjectColor(paper.subjectId);
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => {
                  setActivePyqPaperId(paper.id);
                  setOpenPyqQIndex(0);
                }}
                className={`w-full p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                  isSelectedPaper
                    ? `bg-zinc-900 ${pClr.border} ring-1 ${pClr.ring}`
                    : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <p className={`text-xs font-mono ${pClr.text} mb-0.5`}>
                  {paper.year} · {paper.paperCode}
                </p>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  {tSubject(paper.subjectId).name}
                </h4>
                <p className="text-xs text-zinc-400 mt-1 tabular-nums">
                  {tc(paper.totalMarks)} · {tc(paper.duration)}
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5">
          {selectedPyqPaper && (() => {
            const activePClr = getSubjectColor(selectedPyqPaper.subjectId);
            return (
              <>
                <div className="pb-3.5 mb-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className={`text-xs font-mono ${activePClr.text}`}>
                      {selectedPyqPaper.year} · {selectedPyqPaper.paperCode}
                    </p>
                    <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                      {tSubject(selectedPyqPaper.subjectId).name} — {t('subjPyqSolvedPaperSuffix')}
                    </h4>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {selectedPyqPaper.questions.map((pq, idx) => {
                    const isExpanded = openPyqQIndex === idx;
                    return (
                      <div
                        key={idx}
                        id={`pyq-q-item-${idx}`}
                        className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenPyqQIndex(isExpanded ? null : idx)}
                          aria-expanded={isExpanded}
                          className="w-full p-3.5 text-start flex items-start justify-between gap-3 hover:bg-zinc-900/80 transition-colors cursor-pointer"
                        >
                          <div>
                            <span className={`text-xs font-mono ${activePClr.text} block mb-1`}>
                              {t('subjQuestionWord')} {idx + 1} · {tc(pq.marks)}
                            </span>
                            <span className="text-sm font-semibold text-white leading-snug">
                              {tc(pq.question)}
                            </span>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-3.5 pb-3.5 pt-2 border-t border-zinc-800 bg-zinc-900/60">
                            <p className="text-xs font-medium text-emerald-400 mb-1">
                              {t('subjPyqStepSolution')}
                            </p>
                            <p className="text-sm text-zinc-200 leading-relaxed">
                              {tc(pq.solution)}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );

  // ==================== PAGE 3A: FULL-SCREEN EXTRA PDF READER (SCIENCE ANSWERS / MATHS INTRO & APPENDICES) ====================
  if (extraPdfMode !== 'none') {
    const isMathsDoc =
      extraPdfMode === 'maths-intro' ||
      extraPdfMode === 'maths-a1' ||
      extraPdfMode === 'maths-a2';
    const extraPdfDoc =
      extraPdfMode === 'maths-intro'
        ? MATHS_INTRO_PDF
        : extraPdfMode === 'maths-a1'
        ? MATHS_APPENDIX_A1_PDF
        : extraPdfMode === 'maths-a2'
        ? MATHS_APPENDIX_A2_PDF
        : SCIENCE_ANSWER_KEY_PDF;
    const extraSubLabel =
      extraPdfMode === 'maths-intro'
        ? tc('आमुख व विषय सूची')
        : extraPdfMode === 'maths-a1'
        ? tc('परिशिष्ट A1 · गणितीय उपपत्तियाँ')
        : extraPdfMode === 'maths-a2'
        ? tc('परिशिष्ट A2 · गणितीय निदर्शन')
        : tc('अध्याय 1–13 उत्तरमाला');
    const targetSubjectId: SubjectId = isMathsDoc ? 'maths' : 'science';
    const siblingPdfs = CHAPTERS.filter(
      (c) => c.subjectId === targetSubjectId && hasChapterPdf(c)
    ).map((c) => ({
      id: c.id,
      chapterNumber: c.chapterNumber,
      title: tChapterTitle(c.id, c.title),
      pdfPages: c.pdfPages,
    }));

    return (
      <section
        id="extra-pdf-reader-page"
        className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col h-[100dvh]"
      >
        <div className="shrink-0 px-3 sm:px-5 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setExtraPdfMode('none')}
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs font-semibold text-zinc-100 hover:bg-zinc-800 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{tc('वापस')}</span>
            </button>
            <div className="min-w-0">
              <p
                className={`text-[11px] font-mono truncate ${
                  isMathsDoc ? 'text-sky-400' : 'text-emerald-400'
                }`}
              >
                {tSubject(targetSubjectId).name} · {extraSubLabel}
              </p>
              <h1 className="text-xs sm:text-sm font-bold text-white truncate">
                {tc(extraPdfDoc.title)}
              </h1>
            </div>
          </div>
        </div>

        <FastPdfPageReader
          chapterId={extraPdfDoc.id}
          title={tc(extraPdfDoc.title)}
          pdfPagesDir={extraPdfDoc.pdfPagesDir}
          totalPages={extraPdfDoc.pdfPages}
          siblingPdfChapters={siblingPdfs}
          onOpenChapter={openChapterPage}
        />
      </section>
    );
  }

  // ==================== PAGE 3: DEDICATED CHAPTER PDF & COMPACT NOTES READER ====================
  if (activeChapter) {
    const chClr = getSubjectColor(activeChapter.subjectId);
    const chSubjectMeta = tSubject(activeChapter.subjectId);
    const chTitle = tChapterTitle(activeChapter.id, activeChapter.title);
    const isCompleted = completedChapters.includes(activeChapter.id);
    const siblingPdfChapters = activeChapterSiblingList
      .filter((c) => hasChapterPdf(c))
      .map((c) => ({
        id: c.id,
        chapterNumber: c.chapterNumber,
        title: tChapterTitle(c.id, c.title),
        pdfPages: c.pdfPages,
      }));

    if (
      isReaderFullscreen &&
      readerViewTab === 'pdf' &&
      activeChapter.pdfPagesDir &&
      activeChapter.pdfPages
    ) {
      return (
        <section
          id="chapter-reader-page"
          className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col h-[100dvh]"
        >
          {/* Compact Single-Line Fullscreen Top Bar */}
          <div className="shrink-0 px-3 sm:px-5 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={backToSubjectChapters}
                className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs font-semibold text-zinc-100 hover:bg-zinc-800 shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{tc('वापस')}</span>
              </button>
              <div className="min-w-0">
                <p className={`text-[11px] font-mono ${chClr.text} truncate`}>
                  {chSubjectMeta.name} · {t('subjChapterWord')} {activeChapter.chapterNumber}
                </p>
                <h1 className="text-xs sm:text-sm font-bold text-white truncate">
                  {chTitle}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {activeChapter.id === 'science-ch9' && onOpenOpticsLab && (
                <button
                  type="button"
                  onClick={() => {
                    setIsReaderFullscreen(false);
                    void exitBrowserFullscreen();
                    onOpenOpticsLab();
                  }}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white cursor-pointer"
                >
                  {tc('दर्पण व लेंस लैब')}
                </button>
              )}
              <button
                type="button"
                onClick={() => setReaderViewTab('notes')}
                className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs font-semibold text-sky-300 hover:border-sky-400 cursor-pointer"
              >
                {tc('नोट्स')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsReaderFullscreen(false);
                  void exitBrowserFullscreen();
                }}
                aria-label={t('fullscreenExitBtn')}
                className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs font-semibold text-amber-300 hover:border-amber-400 cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{t('fullscreenNormalBtn')}</span>
              </button>
            </div>
          </div>

          <FastPdfPageReader
            chapterId={activeChapter.id}
            title={chTitle}
            pdfPagesDir={activeChapter.pdfPagesDir}
            totalPages={activeChapter.pdfPages}
            siblingPdfChapters={siblingPdfChapters}
            onOpenChapter={openChapterPage}
          />
        </section>
      );
    }

    return (
      <section
        id="chapter-reader-page"
        className={
          isReaderFullscreen
            ? 'fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto'
            : 'py-6 sm:py-8 bg-zinc-950 min-h-[75vh]'
        }
      >
        <div
          className={
            isReaderFullscreen
              ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4'
              : 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5'
          }
        >
          {/* Top Reader Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 border-b border-zinc-800">
            <button
              type="button"
              onClick={backToSubjectChapters}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs sm:text-sm font-semibold text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>
                {chSubjectMeta.name} {tc('के सभी अध्याय')}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleComplete(activeChapter.id)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-zinc-900 border border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 shrink-0 text-zinc-400" />
                )}
                <span>{isCompleted ? t('subjMarkedDone') : t('subjMarkComplete')}</span>
              </button>

              {activeChapter.id === 'science-ch9' && onOpenOpticsLab && (
                <button
                  type="button"
                  onClick={() => {
                    setIsReaderFullscreen(false);
                    void exitBrowserFullscreen();
                    onOpenOpticsLab();
                  }}
                  className="min-h-[40px] px-3 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-lg transition-colors cursor-pointer"
                >
                  {tc('दर्पण व लेंस लैब')}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const subj = activeChapter.subjectId;
                  setIsReaderFullscreen(false);
                  void exitBrowserFullscreen();
                  onPracticeSubject(subj);
                }}
                className="min-h-[40px] px-3 py-2 text-xs font-semibold text-violet-300 bg-zinc-900 border border-violet-700 rounded-lg hover:bg-violet-950/60 transition-colors cursor-pointer"
              >
                {t('subjQuizPracticeBtn')}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isReaderFullscreen) {
                    setIsReaderFullscreen(true);
                    void requestBrowserFullscreen(document.documentElement);
                  } else {
                    setIsReaderFullscreen(false);
                    void exitBrowserFullscreen();
                  }
                }}
                aria-label={isReaderFullscreen ? t('fullscreenExitBtn') : t('fullscreenBtn')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-xs font-semibold text-amber-300 bg-zinc-900 border border-zinc-700 hover:border-amber-400 transition-colors cursor-pointer"
              >
                {isReaderFullscreen ? (
                  <Minimize2 className="w-4 h-4 shrink-0" />
                ) : (
                  <Maximize2 className="w-4 h-4 shrink-0" />
                )}
                <span className="hidden sm:inline">
                  {isReaderFullscreen ? t('fullscreenNormalBtn') : t('fullscreenBtn')}
                </span>
              </button>
            </div>
          </div>

          {/* Chapter Header Strip */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <p className={`text-xs font-mono font-medium ${chClr.text} mb-1`}>
                  {chSubjectMeta.name} · {t('subjChapterWord')} {activeChapter.chapterNumber} ·{' '}
                  {tc(activeChapter.weightage)}
                  {activeChapter.pdfPages ? ` · ${activeChapter.pdfPages} ${tc('पृष्ठ')}` : ''}
                </p>
                <h1 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                  {chTitle}
                </h1>
              </div>

              {onAskAi && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      `${chTitle} (${chSubjectMeta.name}) के मुख्य बोर्ड परीक्षा प्रश्न व सूत्र स्टेप-बाय-स्टेप समझाइए।`,
                      activeChapter.subjectId === 'sanskrit'
                        ? 'all'
                        : activeChapter.subjectId,
                      true
                    )
                  }
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-xs font-semibold text-white transition-colors shrink-0 self-start cursor-pointer"
                >
                  <Bot className="w-4 h-4 shrink-0" />
                  <span>{tc('AI से स्टेप-बाय-स्टेप समझें')}</span>
                </button>
              )}
            </div>

            {hasChapterPdf(activeChapter) && (
              <div className="mt-4 pt-3.5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setReaderViewTab('pdf')}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      readerViewTab === 'pdf'
                        ? `${chClr.bgSolid} text-white`
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {tc('NCERT PDF पुस्तक')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderViewTab('notes')}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      readerViewTab === 'notes'
                        ? `${chClr.bgSolid} text-white`
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {tc('संक्षिप्त नोट्स व सूत्र')}
                  </button>
                </div>

                {activeChapter.pdfPagesDir && activeChapter.pdfPages && (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      disabled={pdfDownloadProgress?.chapterId === activeChapter.id}
                      onClick={() => {
                        if (!activeChapter.pdfPagesDir || !activeChapter.pdfPages) return;
                        const chId = activeChapter.id;
                        const total = activeChapter.pdfPages;
                        setPdfDownloadProgress({ chapterId: chId, done: 0, total });
                        void downloadChapterOfflinePdf({
                          chapterId: chId,
                          title: chTitle,
                          pdfPagesDir: activeChapter.pdfPagesDir,
                          totalPages: total,
                          onProgress: (done, tCount) =>
                            setPdfDownloadProgress({ chapterId: chId, done, total: tCount }),
                        }).finally(() => {
                          setPdfDownloadProgress((curr) =>
                            curr?.chapterId === chId ? null : curr
                          );
                        });
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-emerald-300 hover:border-emerald-400 disabled:opacity-60 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {pdfDownloadProgress?.chapterId === activeChapter.id
                          ? `${tc('ऑफलाइन डाउनलोड')} (${pdfDownloadProgress.done}/${pdfDownloadProgress.total})`
                          : tc('ऑफलाइन डाउनलोड')}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Fast In-App PDF Page Reader OR Compact Study Notes */}
          {readerViewTab === 'pdf' &&
          activeChapter.pdfPagesDir &&
          activeChapter.pdfPages ? (
            <div className="rounded-xl overflow-hidden border border-zinc-800 h-[78vh] flex flex-col">
              <FastPdfPageReader
                chapterId={activeChapter.id}
                title={chTitle}
                pdfPagesDir={activeChapter.pdfPagesDir}
                totalPages={activeChapter.pdfPages}
                siblingPdfChapters={siblingPdfChapters}
                onOpenChapter={openChapterPage}
              />
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-6 space-y-5">
              {/* Compact Summary */}
              <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800">
                <h2 className="text-xs font-semibold text-zinc-400 mb-1">
                  {t('subjModalSummary')}
                </h2>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {tc(activeChapter.summary)}
                </p>
              </div>

              {/* Compact Key Concepts */}
              {activeChapter.keyConcepts.length > 0 && (
                <div>
                  <h2 className="text-sm font-semibold text-white mb-2.5">
                    {t('subjModalKeyPoints')}
                  </h2>
                  <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl bg-zinc-950/60">
                    {activeChapter.keyConcepts.map((concept, idx) => (
                      <div key={idx} className="p-3.5">
                        <p className={`text-xs sm:text-sm font-semibold ${chClr.mutedText} mb-0.5`}>
                          0{idx + 1}. {tc(concept.heading)}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {tc(concept.detail)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Formulas */}
              {activeChapter.formulas.length > 0 && (
                <div>
                  <h2 className="text-sm font-semibold text-white mb-2.5">
                    {t('subjModalFormulas')}
                  </h2>
                  <div className="grid grid-cols-1 gap-2">
                    {activeChapter.formulas.map((f, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg border border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                      >
                        <span className="text-xs font-medium text-zinc-400">
                          {tc(f.label)}
                        </span>
                        <code dir="ltr" className={`text-xs sm:text-sm font-mono font-medium ${chClr.text} break-words`}>
                          {f.expression}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Questions Accordion OR Sanskrit Objective MCQs */}
              {activeChapter.subjectId === 'sanskrit' ? (
                (() => {
                  const chObjectives = QUIZ_QUESTIONS.filter(
                    (q) => q.subjectId === 'sanskrit' && q.chapterId === activeChapter.id
                  );
                  return (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold text-white">
                          {tc('वस्तुनिष्ठ प्रश्न (Objective MCQs)')}
                        </h2>
                        <button
                          type="button"
                          onClick={() => onPracticeSubject('sanskrit')}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          <span>{tc('क्विज़ मोड में अभ्यास करें')}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="space-y-3">
                        {chObjectives.map((q, idx) => {
                          const chosen = sanskritMcqAnswers[q.id];
                          const isAnswered = chosen !== undefined;
                          const isRight = chosen === q.correctIndex;
                          return (
                            <div
                              key={q.id}
                              className="border border-zinc-800 rounded-xl bg-zinc-950 p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <p className="text-sm font-semibold text-white leading-snug">
                                  {idx + 1}. {q.question}
                                </p>
                                {q.examDate && (
                                  <span
                                    dir="ltr"
                                    className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/60 text-xs font-mono font-bold text-emerald-400 shrink-0 tabular-nums"
                                  >
                                    [{q.examDate}]
                                  </span>
                                )}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {q.options.map((opt, optIdx) => {
                                  const letter = String.fromCharCode(65 + optIdx);
                                  const isSelected = chosen === optIdx;
                                  const isCorrectOpt = optIdx === q.correctIndex;
                                  let btnStyle =
                                    'bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-orange-500/70 hover:text-white';
                                  if (isAnswered) {
                                    if (isCorrectOpt) {
                                      btnStyle =
                                        'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-semibold';
                                    } else if (isSelected) {
                                      btnStyle =
                                        'bg-red-950/70 border-red-500 text-red-200';
                                    } else {
                                      btnStyle =
                                        'bg-zinc-900/50 border-zinc-800/70 text-zinc-400';
                                    }
                                  }
                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      onClick={() =>
                                        setSanskritMcqAnswers((prev) => ({
                                          ...prev,
                                          [q.id]: optIdx,
                                        }))
                                      }
                                      className={`w-full text-start px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2 cursor-pointer ${btnStyle}`}
                                    >
                                      <span className="font-mono font-bold shrink-0">
                                        ({letter})
                                      </span>
                                      <span>{opt}</span>
                                    </button>
                                  );
                                })}
                              </div>
                              {isAnswered && (
                                <p
                                  className={`text-xs leading-relaxed pt-1 border-t border-zinc-800/80 ${
                                    isRight ? 'text-emerald-300' : 'text-amber-300'
                                  }`}
                                >
                                  <span className="font-bold">
                                    {isRight ? tc('सही उत्तर!') : `${tc('सही उत्तर')}: (${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`}
                                  </span>
                                  {q.explanation ? ` — ${q.explanation}` : ''}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div>
                  <h2 className="text-sm font-semibold text-white mb-2.5">
                    {t('subjModalQuestions')}
                  </h2>
                  <div className="space-y-2">
                    {activeChapter.importantQuestions.map((q, idx) => {
                      const isOpen = openQuestionIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenQuestionIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full p-3.5 text-start flex items-start justify-between gap-3 hover:bg-zinc-900 transition-colors cursor-pointer"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-0.5">
                                <span className={chClr.text}>
                                  {t('subjQuestionWord')} {idx + 1} · {tc(q.marks)}
                                </span>
                                {q.year && (
                                  <span
                                    dir="ltr"
                                    className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-950/75 border border-emerald-500/60 font-bold text-emerald-400 tabular-nums"
                                  >
                                    [{q.year}]
                                  </span>
                                )}
                              </div>
                              <span className="text-sm font-semibold text-white">
                                {tc(q.question)}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-3.5 pb-3.5 pt-2 border-t border-zinc-800 bg-zinc-900/60 space-y-2.5">
                              <p className="text-sm text-zinc-200 leading-relaxed">
                                {tc(q.answer)}
                              </p>
                              {onAskAi && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onAskAi(
                                      tc(q.question),
                                      activeChapter.subjectId === 'sanskrit'
                                        ? 'all'
                                        : activeChapter.subjectId,
                                      true
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-violet-950/70 border border-violet-600/70 text-xs font-semibold text-violet-200 hover:bg-violet-900/70 transition-colors cursor-pointer"
                                >
                                  <Bot className="w-3.5 h-3.5 shrink-0 text-violet-300" />
                                  <span>{tc('AI से स्टेप-बाय-स्टेप बोर्ड हल पूछें')}</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className={`p-3.5 rounded-xl ${chClr.bgSoft} border ${chClr.bannerBorder}`}>
                <p className={`text-xs font-semibold ${chClr.text} mb-0.5`}>
                  {t('subjModalSpecialTip')}
                </p>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  {tc(activeChapter.boardTip)}
                </p>
              </div>
            </div>
          )}

          {/* Previous / Next Chapter Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <button
              type="button"
              disabled={activeChapterIndex <= 0}
              onClick={() => {
                if (activeChapterIndex > 0) {
                  openChapterPage(activeChapterSiblingList[activeChapterIndex - 1].id);
                }
              }}
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-700 rounded-lg hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t('subjPrevBtn')}</span>
            </button>

            <button
              type="button"
              onClick={backToSubjectChapters}
              className="min-h-[40px] px-3.5 py-2 text-xs font-semibold text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-lg hover:text-white cursor-pointer"
            >
              {tc('सभी अध्याय')}
            </button>

            <button
              type="button"
              disabled={
                activeChapterIndex < 0 ||
                activeChapterIndex >= activeChapterSiblingList.length - 1
              }
              onClick={() => {
                if (
                  activeChapterIndex >= 0 &&
                  activeChapterIndex < activeChapterSiblingList.length - 1
                ) {
                  openChapterPage(activeChapterSiblingList[activeChapterIndex + 1].id);
                }
              }}
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-700 rounded-lg hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{t('subjNextBtn')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ==================== PAGE 2: SEPARATE SUBJECT PAGE (LIGHTWEIGHT CHAPTER LIST + TABS) ====================
  if (selectedSubject !== 'all' && selectedSubjectMeta) {
    const clr = getSubjectColor(selectedSubjectMeta.id);
    const lSubj = tSubject(selectedSubjectMeta.id);
    const completedInSubject = subjectAllChapters.filter((c) =>
      completedChapters.includes(c.id)
    ).length;

    return (
      <section id="subject-chapters-page" className="py-8 lg:py-10 bg-zinc-950 min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={backToAllSubjects}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs sm:text-sm font-semibold text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{tc('सभी विषय')}</span>
            </button>

            <button
              type="button"
              onClick={() => onPracticeSubject(selectedSubjectMeta.id)}
              className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white ${clr.bgSolid} ${clr.bgHover} rounded-lg transition-colors cursor-pointer`}
            >
              {t('subjQuizPracticeBtn')}
            </button>
          </div>

          {/* Single Hero Banner for the Subject */}
          <div
            data-photo-card="true"
            className="relative rounded-2xl overflow-hidden border border-zinc-800 mb-5"
          >
            {selectedSubjectMeta.image ? (
              <SafeImage
                src={selectedSubjectMeta.image}
                alt={lSubj.name}
                fallbackLabel={lSubj.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${clr.bannerGradient}`}
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/50"
            />
            <div className="relative z-10 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className={`text-xs font-mono font-semibold ${clr.text} mb-1`}>
                  {lSubj.bookTitle} · {lSubj.boardWeightage} · {completedInSubject}/{subjectAllChapters.length} {t('homeChaptersCompleted')}
                </p>
                <h1
                  className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {lSubj.name} — {tc('सभी अध्याय')}
                </h1>
              </div>

              {subjectTab === 'chapters' && (
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('subjSearchPlaceholder')}
                    aria-label={t('subjSearchPlaceholder')}
                    className="w-full min-h-[40px] pl-10 pr-4 py-2 text-sm text-white bg-zinc-950/90 border border-zinc-700 rounded-lg placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Compact Segmented Sub-Tabs (renders ONLY active tab to eliminate scroll lag) */}
          {(selectedSubjectMeta.id === 'science' || selectedSubjectMeta.id === 'maths') && (
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSubjectTab('chapters')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  subjectTab === 'chapters'
                    ? `${clr.bgSolid} text-white`
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white'
                }`}
              >
                {tc('अध्याय सूची')}
              </button>

              {selectedSubjectMeta.id === 'science' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSubjectTab('subjective')}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                      subjectTab === 'subjective'
                        ? 'bg-sky-600 text-white'
                        : 'bg-zinc-900 border border-zinc-800 text-sky-300 hover:border-sky-500'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('सब्जेक्टिव प्रश्न बैंक')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubjectTab('equations')}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                      subjectTab === 'equations'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-900 border border-zinc-800 text-emerald-300 hover:border-emerald-500'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('समीकरण पुस्तिका')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExtraPdfMode('science-answers')}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold bg-emerald-950/60 border border-emerald-700 text-emerald-300 hover:bg-emerald-900/60 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('उत्तरमाला PDF (Ch 1–13)')}</span>
                  </button>
                </>
              )}

              {selectedSubjectMeta.id === 'maths' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSubjectTab('subjective')}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                      subjectTab === 'subjective'
                        ? 'bg-sky-600 text-white'
                        : 'bg-zinc-900 border border-zinc-800 text-sky-300 hover:border-sky-500'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('सब्जेक्टिव प्रश्न बैंक (Ch 1)')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExtraPdfMode('maths-intro')}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold bg-sky-950/60 border border-sky-700 text-sky-300 hover:bg-sky-900/60 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('प्रस्तावना व विषय सूची PDF')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExtraPdfMode('maths-a1')}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold bg-indigo-950/60 border border-indigo-700 text-indigo-300 hover:bg-indigo-900/60 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('परिशिष्ट A1: गणितीय उपपत्तियाँ PDF')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExtraPdfMode('maths-a2')}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold bg-violet-950/60 border border-violet-700 text-violet-300 hover:bg-violet-900/60 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{tc('परिशिष्ट A2: गणितीय निदर्शन PDF')}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setSubjectTab('pyq')}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  subjectTab === 'pyq'
                    ? 'bg-amber-600 text-white'
                    : 'bg-zinc-900 border border-zinc-800 text-amber-300 hover:border-amber-500'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{t('subjPyqTitle')}</span>
              </button>
            </div>
          )}

          {/* Render ONLY Active View */}
          {subjectTab === 'subjective' && selectedSubjectMeta.id === 'science' ? (
            renderSubjectiveBank()
          ) : subjectTab === 'subjective' && selectedSubjectMeta.id === 'maths' ? (
            renderMathsSubjectiveBank()
          ) : subjectTab === 'equations' && selectedSubjectMeta.id === 'science' ? (
            renderEquationsBank()
          ) : subjectTab === 'pyq' ? (
            renderPyqBank()
          ) : filteredSubjectChapters.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center">
              <BookOpen className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
              <p className="text-base font-semibold text-white">{t('subjEmptyTitle')}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 min-h-[38px] px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
              >
                {t('subjResetFilterBtn')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredSubjectChapters.map((chapter) => {
                const isCompleted = completedChapters.includes(chapter.id);
                const chTitle = tChapterTitle(chapter.id, chapter.title);

                return (
                  <div
                    key={chapter.id}
                    data-chapter-id={chapter.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openChapterPage(chapter.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openChapterPage(chapter.id);
                      }
                    }}
                    className={`cv-auto group bg-zinc-900 border ${
                      highlightedChapterId === chapter.id
                        ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_24px_rgba(245,158,11,0.35)]'
                        : `border-zinc-800 ${clr.hoverBorder}`
                    } rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${clr.ring}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                        <span className={`font-mono font-semibold ${clr.text}`}>
                          {t('homeChapterWord')} {chapter.chapterNumber} · {tc(chapter.weightage)}
                        </span>
                        <span className="text-zinc-400 tabular-nums">{tc(chapter.studyTime)}</span>
                      </div>

                      <h2 className="text-base sm:text-lg font-bold text-white leading-snug mb-1">
                        {chTitle}
                      </h2>

                      <p className={`text-xs ${clr.mutedText} line-clamp-1 mb-2`}>
                        {tc(chapter.subtitle)}
                      </p>

                      {hasChapterPdf(chapter) && (
                        <p className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {tc('NCERT PDF उपलब्ध')}
                            {chapter.pdfPages ? ` (${chapter.pdfPages} ${tc('पृष्ठ')})` : ''}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-zinc-800 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleComplete(chapter.id);
                        }}
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isCompleted
                            ? 'text-emerald-400 bg-emerald-950/60 hover:bg-emerald-950'
                            : 'text-zinc-300 bg-zinc-800 hover:bg-zinc-700'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{t('subjMarkedDone')}</span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4 shrink-0 text-zinc-400" />
                            <span>{t('subjMarkComplete')}</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {chapter.id === 'science-ch9' && onOpenOpticsLab && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenOpticsLab();
                            }}
                            className="inline-flex items-center min-h-[36px] px-2.5 py-1 text-xs font-semibold text-amber-200 bg-amber-950/60 border border-amber-600/80 hover:bg-amber-900/70 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {tc('दर्पण व लेंस लैब')}
                          </button>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1 text-xs font-semibold text-white ${clr.bgSolid} ${clr.bgHover} rounded-lg whitespace-nowrap shrink-0`}
                        >
                          <span>{hasChapterPdf(chapter) ? tc('PDF पढ़ें') : t('subjReadNotesBtn')}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  // ==================== PAGE 1: SUBJECT SELECTION LANDING PAGE ====================
  return (
    <section id="subjects" className="py-8 lg:py-12 bg-zinc-950 min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold text-sky-400 mb-1">
              {t('subjHeaderKicker')}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('subjHeaderTitle')}
            </h1>
          </div>
          <p className="text-sm text-zinc-300 max-w-md">
            {tc('किसी भी विषय पर टैप करें — उसके सभी अध्यायों का अलग पेज खुल जाएगा।')}
          </p>
        </div>

        {/* 6 Clean Subject Selector Cards */}
        <div className="grid grid-cols-1 gap-3.5 mb-8">
          {SUBJECTS.map((subj) => {
            const subjChapters = CHAPTERS.filter((c) => c.subjectId === subj.id);
            const subjCompleted = subjChapters.filter((c) =>
              completedChapters.includes(c.id)
            ).length;
            const clr = getSubjectColor(subj.id);
            const lSubj = tSubject(subj.id);

            return (
              <button
                key={subj.id}
                type="button"
                data-subject-id={subj.id}
                data-photo-card="true"
                onClick={() => openSubjectPage(subj.id)}
                className={`group relative w-full min-h-[112px] sm:min-h-[128px] rounded-xl overflow-hidden border ${
                  highlightedSubjectId === subj.id
                    ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_26px_rgba(245,158,11,0.35)]'
                    : `border-zinc-800 ${clr.hoverBorder}`
                } text-start transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${clr.ring}`}
              >
                {subj.image ? (
                  <SafeImage
                    src={subj.image}
                    alt={lSubj.name}
                    fallbackLabel={lSubj.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-br ${clr.bannerGradient}`}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/35"
                />

                <div className="relative z-10 h-full p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="max-w-2xl">
                    <p className={`text-xs font-mono font-medium ${clr.text} tabular-nums mb-1`}>
                      {subjCompleted}/{subjChapters.length} {t('homeChaptersCompleted')} · {lSubj.boardWeightage}
                    </p>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-white leading-tight"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {lSubj.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-300 mt-1 line-clamp-1">
                      {lSubj.bookTitle} — {lSubj.summary}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white ${clr.bgSolid} ${clr.bgHover} whitespace-nowrap`}
                    >
                      <span>{tc('अध्याय खोलें')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* On-Demand Toggle Bar for Extra Resource Banks (Keeps Page Fast by Default) */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-400 font-medium me-1">
            {tc('विशेष अध्ययन सामग्री:')}
          </span>
          <button
            type="button"
            onClick={() =>
              setHubExtraTab((prev) =>
                prev === 'maths-subjective' ? 'none' : 'maths-subjective'
              )
            }
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              hubExtraTab === 'maths-subjective'
                ? 'bg-sky-600 border-sky-500 text-white'
                : 'bg-zinc-950 border-zinc-700 text-sky-300 hover:border-sky-500'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{tc('गणित सब्जेक्टिव प्रश्न बैंक (Ch 1)')}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setHubExtraTab((prev) => (prev === 'subjective' ? 'none' : 'subjective'))
            }
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              hubExtraTab === 'subjective'
                ? 'bg-sky-600 border-sky-500 text-white'
                : 'bg-zinc-950 border-zinc-700 text-sky-300 hover:border-sky-500'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{tc('विज्ञान सब्जेक्टिव प्रश्न बैंक (Ch 1–5)')}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setHubExtraTab((prev) => (prev === 'equations' ? 'none' : 'equations'))
            }
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              hubExtraTab === 'equations'
                ? 'bg-emerald-600 border-emerald-500 text-white'
                : 'bg-zinc-950 border-zinc-700 text-emerald-300 hover:border-emerald-500'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5 shrink-0" />
            <span>{tc('विज्ञान समीकरण पुस्तिका (Ch 1–5)')}</span>
          </button>

          <button
            type="button"
            onClick={() => setHubExtraTab((prev) => (prev === 'pyq' ? 'none' : 'pyq'))}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              hubExtraTab === 'pyq'
                ? 'bg-amber-600 border-amber-500 text-white'
                : 'bg-zinc-950 border-zinc-700 text-amber-300 hover:border-amber-500'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>{t('subjPyqTitle')}</span>
          </button>
        </div>

        {hubExtraTab === 'maths-subjective' && renderMathsSubjectiveBank()}
        {hubExtraTab === 'subjective' && renderSubjectiveBank()}
        {hubExtraTab === 'equations' && renderEquationsBank()}
        {hubExtraTab === 'pyq' && renderPyqBank()}
      </div>
    </section>
  );
}
