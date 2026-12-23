import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Languages,
  Layers,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  exitBrowserFullscreen,
  requestBrowserFullscreen,
} from '../utils/fullscreen';
import {
  getQuestionChapterId,
  QUIZ_QUESTIONS,
  QUIZ_SUBJECT_DECKS,
  QuizDifficulty,
  QuizQuestion,
} from '../data/quizzes';
import {
  SST_QUIZ_CHAPTERS,
  SST_SUB_SUBJECTS,
  SstSubSubjectId,
} from '../data/sst750Questions';
import { CHAPTERS, SUBJECTS, SubjectId } from '../data/curriculum';
import { playQuizTone, StudentSettings } from '../data/settings';
import { getSubjectColor } from '../data/subjectColors';
import { useI18n } from '../i18n/I18nContext';
import { AppLanguage } from '../i18n/languages';
import { SafeImage } from './SafeImage';

export type QuizSubjectFilter = 'all' | SubjectId;
export type QuizPhase = 'setup' | 'config' | 'active' | 'results';

interface QuizAttemptRecord {
  id: string;
  subject: string;
  score: number;
  total: number;
  percentage: number;
  dateLabel: string;
}

interface MockQuizProps {
  externalSubjectRequest: QuizSubjectFilter | null;
  onClearExternalRequest: () => void;
  phase?: QuizPhase;
  onPhaseChange?: (nextPhase: QuizPhase, recordHistory?: boolean) => void;
  settings?: StudentSettings;
}

const HISTORY_STORAGE_KEY = 'ak_study_center_quiz_history_v1';

const LOCALE_FOR_LANG: Record<AppLanguage, string> = {
  hi: 'hi-IN',
  en: 'en-IN',
  ur: 'ur-PK',
  sa: 'sa-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  pa: 'pa-IN',
  ta: 'ta-IN',
  te: 'te-IN',
};

const DIFFICULTY_OPTIONS: { id: QuizDifficulty; label: string }[] = [
  { id: 'easy', label: 'आसान' },
  { id: 'medium', label: 'सामान्य' },
  { id: 'hard', label: 'कठिन' },
];

const DIFFICULTY_LABELS: Record<QuizDifficulty, string> = {
  easy: 'आसान',
  medium: 'सामान्य',
  hard: 'कठिन',
};

const SST_SUB_COLORS: Record<
  SstSubSubjectId,
  {
    text: string;
    borderHover: string;
    ring: string;
    activeChip: string;
    hoverTitle: string;
  }
> = {
  history: {
    text: 'text-amber-400',
    borderHover: 'hover:border-amber-500',
    ring: 'focus-visible:ring-amber-500',
    activeChip: 'bg-amber-600 border-amber-500 text-white',
    hoverTitle: 'group-hover:text-amber-300',
  },
  geography: {
    text: 'text-emerald-400',
    borderHover: 'hover:border-emerald-500',
    ring: 'focus-visible:ring-emerald-500',
    activeChip: 'bg-emerald-600 border-emerald-500 text-white',
    hoverTitle: 'group-hover:text-emerald-300',
  },
  civics: {
    text: 'text-sky-400',
    borderHover: 'hover:border-sky-500',
    ring: 'focus-visible:ring-sky-500',
    activeChip: 'bg-sky-600 border-sky-500 text-white',
    hoverTitle: 'group-hover:text-sky-300',
  },
  economics: {
    text: 'text-violet-400',
    borderHover: 'hover:border-violet-500',
    ring: 'focus-visible:ring-violet-500',
    activeChip: 'bg-violet-600 border-violet-500 text-white',
    hoverTitle: 'group-hover:text-violet-300',
  },
};

function dedupeQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  const unique: QuizQuestion[] = [];
  for (const q of questions) {
    const normQ = q.question
      .replace(/[?।.\s:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    const key = `${q.subjectId}:${normQ}::${q.options.join('|')}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(q);
    }
  }
  return unique;
}

const UNIQUE_QUIZ_QUESTIONS = dedupeQuestions(QUIZ_QUESTIONS);

function SubjectIcon({ subjectId }: { subjectId: QuizSubjectFilter }) {
  switch (subjectId) {
    case 'maths':
      return <Calculator className="w-6 h-6 text-white" />;
    case 'science':
      return <Atom className="w-6 h-6 text-white" />;
    case 'sst':
      return <Globe className="w-6 h-6 text-white" />;
    case 'english':
      return <BookOpen className="w-6 h-6 text-white" />;
    case 'hindi':
      return <Languages className="w-6 h-6 text-white" />;
    default:
      return <Layers className="w-6 h-6 text-white" />;
  }
}

export function MockQuiz({
  externalSubjectRequest,
  onClearExternalRequest,
  phase: externalPhase,
  onPhaseChange,
  settings,
}: MockQuizProps) {
  const {
    lang,
    t,
    tc,
    ts,
    tSubject,
    tQuizDeck,
    tSstSub,
    tChapterTitle,
  } = useI18n();
  const [internalPhase, setInternalPhase] = useState<QuizPhase>('setup');
  const phase = externalPhase ?? internalPhase;
  const setPhase = (nextPhase: QuizPhase, recordHistory: boolean = false) => {
    if (onPhaseChange) {
      onPhaseChange(nextPhase, recordHistory);
    } else {
      setInternalPhase(nextPhase);
    }
  };

  const defaultCount = settings?.defaultQuizCount ?? 10;
  const isPresetDefault = [10, 15, 20].includes(defaultCount);

  // Config page state
  const [configSubject, setConfigSubject] = useState<SubjectId | 'all'>(
    settings?.focusSubject ?? 'science'
  );
  const [sstSubSubject, setSstSubSubject] = useState<'all' | SstSubSubjectId>('all');
  const [isAllChapters, setIsAllChapters] = useState<boolean>(true);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [presetCount, setPresetCount] = useState<number>(
    isPresetDefault ? defaultCount : 10
  );
  const [isCustomCount, setIsCustomCount] = useState<boolean>(!isPresetDefault);
  const [customCountInput, setCustomCountInput] = useState<string>(
    String(defaultCount)
  );
  const [difficulty, setDifficulty] = useState<QuizDifficulty>(
    settings?.defaultDifficulty ?? 'medium'
  );

  useEffect(() => {
    if (!settings) return;
    const dc = settings.defaultQuizCount;
    if ([10, 15, 20].includes(dc)) {
      setIsCustomCount(false);
      setPresetCount(dc);
    } else {
      setIsCustomCount(true);
      setCustomCountInput(String(dc));
    }
    setDifficulty(settings.defaultDifficulty);
  }, [settings?.defaultQuizCount, settings?.defaultDifficulty]);

  // Active quiz state
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [runTitle, setRunTitle] = useState<string>('विज्ञान');
  const [runPrimarySubject, setRunPrimarySubject] = useState<QuizSubjectFilter>('science');
  const [isQuizFullscreen, setIsQuizFullscreen] = useState<boolean>(false);

  const navItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const answersRef = useRef<Record<string, number>>({});
  answersRef.current = answers;

  useEffect(() => {
    if (phase !== 'active' && phase !== 'results' && isQuizFullscreen) {
      setIsQuizFullscreen(false);
      void exitBrowserFullscreen();
    }
  }, [phase, isQuizFullscreen]);

  useEffect(() => {
    if (!isQuizFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsQuizFullscreen(false);
        void exitBrowserFullscreen();
      } else if (phase === 'active' && e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1));
      } else if (phase === 'active' && e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isQuizFullscreen, phase, activeQuestions.length]);

  const toggleQuizFullscreen = () => {
    if (!isQuizFullscreen) {
      setIsQuizFullscreen(true);
      void requestBrowserFullscreen(document.documentElement);
    } else {
      setIsQuizFullscreen(false);
      void exitBrowserFullscreen();
    }
  };

  const [history, setHistory] = useState<QuizAttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Open config page when a user taps a subject from Chapter Reader or externally
  useEffect(() => {
    if (externalSubjectRequest) {
      setConfigSubject(externalSubjectRequest);
      setSstSubSubject('all');
      setIsAllChapters(true);
      setSelectedChapterIds([]);
      setPhase('config');
      onClearExternalRequest();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSubjectRequest]);

  const subjectChapters = useMemo(() => {
    if (configSubject === 'sst') {
      const filteredSst =
        sstSubSubject === 'all'
          ? SST_QUIZ_CHAPTERS
          : SST_QUIZ_CHAPTERS.filter((c) => c.sstSubject === sstSubSubject);
      return filteredSst.map((c) => ({
        id: c.id,
        subjectId: 'sst' as SubjectId,
        sstSubject: c.sstSubject,
        chapterNumber: c.chapterNumber,
        title: c.title,
      }));
    }
    if (configSubject === 'all') {
      return [
        ...CHAPTERS.filter((c) => c.subjectId !== 'sst').map((c) => ({
          id: c.id,
          subjectId: c.subjectId,
          sstSubject: undefined as SstSubSubjectId | undefined,
          chapterNumber: c.chapterNumber,
          title: c.title,
        })),
        ...SST_QUIZ_CHAPTERS.map((c) => ({
          id: c.id,
          subjectId: 'sst' as SubjectId,
          sstSubject: c.sstSubject as SstSubSubjectId | undefined,
          chapterNumber: c.chapterNumber,
          title: c.title,
        })),
      ];
    }
    return CHAPTERS.filter((c) => c.subjectId === configSubject).map((c) => ({
      id: c.id,
      subjectId: c.subjectId,
      sstSubject: undefined as SstSubSubjectId | undefined,
      chapterNumber: c.chapterNumber,
      title: c.title,
    }));
  }, [configSubject, sstSubSubject]);

  // Base pool for selected subject + sub-subject + chapters (across all difficulties)
  const chapterBasePool = useMemo(() => {
    return UNIQUE_QUIZ_QUESTIONS.filter((q) => {
      const matchesSubject =
        configSubject === 'all' || q.subjectId === configSubject;
      if (!matchesSubject) return false;
      if (configSubject === 'sst' && sstSubSubject !== 'all') {
        if (q.sstSubject !== sstSubSubject) return false;
      }
      return isAllChapters || selectedChapterIds.includes(getQuestionChapterId(q));
    });
  }, [configSubject, sstSubSubject, isAllChapters, selectedChapterIds]);

  const difficultyCounts = useMemo(() => {
    const counts: Record<QuizDifficulty, number> = { easy: 0, medium: 0, hard: 0 };
    for (const q of chapterBasePool) {
      counts[q.difficulty] += 1;
    }
    return counts;
  }, [chapterBasePool]);

  const chapterQuestionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const q of UNIQUE_QUIZ_QUESTIONS) {
      const cid = getQuestionChapterId(q);
      map[cid] = (map[cid] || 0) + 1;
    }
    return map;
  }, []);

  const sstSubCounts = useMemo(() => {
    const map: Record<SstSubSubjectId, number> = {
      history: 0,
      geography: 0,
      civics: 0,
      economics: 0,
    };
    for (const q of UNIQUE_QUIZ_QUESTIONS) {
      if (q.subjectId === 'sst' && q.sstSubject) {
        map[q.sstSubject] += 1;
      }
    }
    return map;
  }, []);

  // Strict filtered pool matching chosen subject, sub-subject, chapters & difficulty
  const matchingPool = useMemo(() => {
    return chapterBasePool.filter((q) => q.difficulty === difficulty);
  }, [chapterBasePool, difficulty]);

  const parsedCustomNumber = useMemo(() => {
    const num = Number.parseInt(customCountInput, 10);
    if (Number.isNaN(num) || num < 1) return 1;
    return Math.min(750, num);
  }, [customCountInput]);

  const requestedCount = isCustomCount ? parsedCustomNumber : presetCount;
  const effectiveQuestionCount = Math.min(requestedCount, matchingPool.length);

  const selectedChaptersLabel = useMemo(() => {
    if (isAllChapters) return t('quizConfigAllChaptersBtn');
    if (selectedChapterIds.length === 0) return tc('कोई अध्याय चयनित नहीं');
    if (selectedChapterIds.length === 1) {
      const ch = subjectChapters.find((c) => c.id === selectedChapterIds[0]);
      return ch
        ? `${t('subjChapterWord')} ${ch.chapterNumber} · ${tChapterTitle(ch.id, ch.title)}`
        : `1 ${t('subjChapterWord')}`;
    }
    return `${selectedChapterIds.length} ${t('homeStatChaptersSuffix')}`;
  }, [isAllChapters, selectedChapterIds, subjectChapters, t, tc, tChapterTitle]);

  const configSubjectLabel =
    configSubject === 'all'
      ? t('commonAllMixed')
      : configSubject === 'sst' && sstSubSubject !== 'all'
      ? `${tSubject('sst').name} · ${tSstSub(sstSubSubject).label}`
      : tSubject(configSubject).name;

  const openSubjectConfig = (
    subjectId: SubjectId | 'all',
    subSubject: 'all' | SstSubSubjectId = 'all'
  ) => {
    setConfigSubject(subjectId);
    setSstSubSubject(subSubject);
    setIsAllChapters(true);
    setSelectedChapterIds([]);
    setPhase('config', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChapterSelection = (chapterId: string) => {
    if (isAllChapters) {
      setIsAllChapters(false);
      setSelectedChapterIds([chapterId]);
      return;
    }
    setSelectedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const selectAllChapters = () => {
    setIsAllChapters(true);
    setSelectedChapterIds([]);
  };

  const hasValidChapterSelection = isAllChapters || selectedChapterIds.length > 0;

  const secondsPerQuestion = settings?.secondsPerQuestion ?? 60;
  const isUntimedMode = secondsPerQuestion === 0;
  const shouldShuffle = settings?.shuffleQuestions ?? true;
  const showInstantExplanation = settings?.showInstantExplanation ?? true;

  const startConfiguredQuiz = () => {
    if (!hasValidChapterSelection || matchingPool.length === 0) return;

    const countToPick = Math.max(1, Math.min(requestedCount, matchingPool.length));
    const ordered = shouldShuffle
      ? [...matchingPool].sort(() => Math.random() - 0.5)
      : [...matchingPool];
    const picked = ordered.slice(0, countToPick);

    setActiveQuestions(picked);
    setAnswers({});
    answersRef.current = {};
    setCurrentIndex(0);
    setTimedOut(false);
    setSecondsLeft(isUntimedMode ? 0 : picked.length * secondsPerQuestion);
    setRunTitle(
      isAllChapters
        ? configSubjectLabel
        : `${configSubjectLabel} · ${selectedChaptersLabel}`
    );
    setRunPrimarySubject(configSubject);
    setPhase('active', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishQuiz = (wasTimedOut: boolean = false) => {
    const latestAnswers = answersRef.current;
    const score = activeQuestions.reduce((acc, q) => {
      return latestAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
    const total = activeQuestions.length || 1;
    const percentage = Math.round((score / total) * 100);

    const record: QuizAttemptRecord = {
      id: `${Date.now()}`,
      subject: `${runTitle} (${ts(DIFFICULTY_LABELS[difficulty])})`,
      score,
      total,
      percentage,
      dateLabel: new Date().toLocaleDateString(LOCALE_FOR_LANG[lang] || 'hi-IN', {
        day: 'numeric',
        month: 'short',
      }),
    };

    const nextHistory = [record, ...history].slice(0, 8);
    setHistory(nextHistory);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
      window.dispatchEvent(new Event('ak-account-sync-needed'));
    } catch {
      // ignore storage quota errors
    }
    setTimedOut(wasTimedOut);
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Countdown timer — auto-closes active quiz & displays score immediately when time expires
  useEffect(() => {
    if (phase !== 'active' || isUntimedMode) return;
    if (secondsLeft <= 0) {
      finishQuiz(true);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft, isUntimedMode]);

  // Smoothly advance single-line navigator box horizontally as currentIndex changes
  useEffect(() => {
    if (phase !== 'active') return;
    const activeBtn = navItemRefs.current[currentIndex];
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentIndex, phase]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const formatTotalDurationLabel = (count: number) => {
    if (isUntimedMode) return tc('बिना समय सीमा');
    const totalSec = count * secondsPerQuestion;
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (secs === 0) return `${mins} ${t('settingsMinuteFull')}`;
    if (mins === 0) return `${secs} ${t('quizConfigSecondsWord')}`;
    return `${mins} ${t('commonMinutesShort')} ${secs} ${t('commonSecondsShort')}`;
  };

  const currentQ = activeQuestions[currentIndex];
  const liveScore = useMemo(
    () =>
      activeQuestions.reduce(
        (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [activeQuestions, answers]
  );

  const wrongCount = useMemo(
    () =>
      activeQuestions.reduce((acc, q) => {
        const ans = answers[q.id];
        return ans !== undefined && ans !== q.correctIndex ? acc + 1 : acc;
      }, 0),
    [activeQuestions, answers]
  );

  const answeredCount = Object.keys(answers).length;
  const remainingCount = Math.max(0, activeQuestions.length - answeredCount);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    if (settings?.soundEffects && currentQ && currentQ.id === questionId) {
      playQuizTone(optionIndex === currentQ.correctIndex);
    }
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  return (
    <section id="quiz" className="py-8 lg:py-12 bg-zinc-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* PHASE 1: SUBJECT SELECTION LANDING */}
        {phase === 'setup' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-violet-400 mb-1.5">
                  {t('quizKicker')}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {t('quizTitle')}
                </h2>
              </div>
              <p className="text-sm text-zinc-400">
                {t('quizSubtitle')}
              </p>
            </div>

            {/* 5 Separate Subject Quiz Cards */}
            <div className="grid grid-cols-1 gap-4">
              {QUIZ_SUBJECT_DECKS.map((deck) => {
                const subjInfo = SUBJECTS.find((s) => s.id === deck.subjectId);
                const lDeck = tQuizDeck(deck.subjectId);
                const clr = getSubjectColor(deck.subjectId);
                const poolCount = UNIQUE_QUIZ_QUESTIONS.filter(
                  (q) => q.subjectId === deck.subjectId
                ).length;

                return (
                  <div key={deck.subjectId} className="space-y-3">
                    <button
                      type="button"
                      data-photo-card="true"
                      onClick={() => openSubjectConfig(deck.subjectId, 'all')}
                      className={`group relative w-full text-start rounded-2xl overflow-hidden border border-zinc-800 ${clr.hoverBorder} hover:shadow-lg active:scale-[0.99] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${clr.ring}`}
                    >
                      <SafeImage
                        src={subjInfo?.image || ''}
                        alt={lDeck.title}
                        fallbackLabel={lDeck.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/45"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      />

                      <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="flex items-start gap-4 max-w-2xl">
                          <div className={`w-12 h-12 rounded-xl ${clr.bgSolid} border border-white/25 flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                            <SubjectIcon subjectId={deck.subjectId} />
                          </div>
                          <div>
                            <p className={`text-xs font-mono ${clr.text} tabular-nums mb-1`}>
                              {lDeck.boardTag} · {poolCount} {t('quizUniqueQuestions')}
                            </p>
                            <h3 className="text-xl font-bold text-white leading-snug">
                              {lDeck.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                              {lDeck.subtitle}
                            </p>
                            <p className="text-xs text-zinc-400 mt-1">
                              {lDeck.description}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center">
                          <span className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white ${clr.bgSolid} ${clr.bgHover} rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm`}>
                            <span>{t('quizOpenSetupBtn')}</span>
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* 4 Separate Social Science Subjects */}
                    {deck.subjectId === 'sst' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {SST_SUB_SUBJECTS.map((sub) => {
                          const chCount = SST_QUIZ_CHAPTERS.filter(
                            (c) => c.sstSubject === sub.id
                          ).length;
                          const qCount = sstSubCounts[sub.id];
                          const sClr = SST_SUB_COLORS[sub.id];
                          const lSub = tSstSub(sub.id);
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => openSubjectConfig('sst', sub.id)}
                              className={`group text-start rounded-xl bg-zinc-900 border border-zinc-800 ${sClr.borderHover} p-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${sClr.ring} flex flex-col justify-between gap-2`}
                            >
                              <div>
                                <p className={`text-xs font-mono ${sClr.text} tabular-nums`}>
                                  {chCount} {t('homeStatChaptersSuffix')} · {qCount} {t('settingsQuestionWord')}
                                </p>
                                <h4 className={`text-base font-bold text-white mt-0.5 ${sClr.hoverTitle} transition-colors`}>
                                  {lSub.label}
                                </h4>
                                <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                                  {lSub.subtitle}
                                </p>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80 text-xs font-semibold text-zinc-300 group-hover:text-white">
                                <span>{t('quizOpenChapterWiseBtn')}</span>
                                <ChevronRight className={`w-4 h-4 ${sClr.text}`} />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mixed Full-Syllabus Test + Recent Attempts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-zinc-900 border border-cyan-800/60 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-mono text-cyan-400 mb-1">
                    {t('quizMixedKicker')} · {UNIQUE_QUIZ_QUESTIONS.length} {t('quizUniqueQuestions')}
                  </p>
                  <h3 className="text-lg font-bold text-white">
                    {t('quizMixedTitle')}
                  </h3>
                  <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">
                    {t('quizMixedDesc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openSubjectConfig('all')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl transition-colors cursor-pointer shadow-sm"
                >
                  <Layers className="w-4 h-4" />
                  <span>{t('quizOpenAllSubjectsBtn')}</span>
                </button>
              </div>

              <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-base font-bold text-white">
                    {t('quizHistoryTitle')}
                  </h3>
                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setHistory([]);
                        localStorage.removeItem(HISTORY_STORAGE_KEY);
                        window.dispatchEvent(new Event('ak-account-sync-needed'));
                      }}
                      className="text-xs font-medium text-zinc-400 hover:text-red-400 cursor-pointer"
                    >
                      {t('quizHistoryClearBtn')}
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <div className="py-7 text-center border border-dashed border-zinc-700 rounded-xl">
                    <p className="text-sm font-medium text-zinc-200">
                      {t('quizHistoryEmptyTitle')}
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      {t('quizHistoryEmptyDesc')}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-800">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {tc(item.subject)}
                          </p>
                          <p className="text-xs text-zinc-400">{item.dateLabel}</p>
                        </div>
                        <p className="text-sm font-bold font-mono text-emerald-400 tabular-nums">
                          {item.score}/{item.total} ({item.percentage}%)
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PHASE 2: QUIZ CONFIGURATION PAGE */}
        {phase === 'config' && (() => {
          const cfgClr = getSubjectColor(configSubject);
          return (
          <div className="space-y-6">
            {/* Top Banner */}
            <div className={`rounded-2xl bg-gradient-to-r ${cfgClr.bannerGradient} border ${cfgClr.bannerBorder} p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg`}>
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <SubjectIcon subjectId={configSubject} />
                </div>
                <div>
                  <p className="text-xs text-zinc-100/90 font-medium">
                    {t('homeHeroKickerDefault')} · {configSubjectLabel}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {configSubjectLabel} — {t('quizConfigTitleSuffix')}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/20 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t('quizConfigAllSubjectsBtn')}</span>
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-7">
              {/* 1. Question Count Selector */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white">
                    {t('quizConfigStep1')}
                  </h3>
                  <span className="text-xs font-mono text-amber-400 tabular-nums">
                    {isUntimedMode
                      ? t('quizConfigUnlimitedTime')
                      : `${t('quizConfigPerQuestion')} ${secondsPerQuestion} ${t('quizConfigSecondsWord')} · ${t('quizConfigTotalTime')} ${formatTotalDurationLabel(effectiveQuestionCount)}`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {[10, 15, 20].map((num) => {
                    const isSelected = !isCustomCount && presetCount === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setIsCustomCount(false);
                          setPresetCount(num);
                        }}
                        className={`min-h-[44px] px-5 py-2.5 text-sm font-bold font-mono rounded-xl border transition-all tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? `${cfgClr.bgSolid} ${cfgClr.border} text-white shadow-sm`
                            : 'bg-zinc-950 border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white'
                        }`}
                      >
                        {num} {t('settingsQuestionWord')}
                      </button>
                    );
                  })}

                  {/* Customize button + numeric input */}
                  <div
                    className={`inline-flex items-center gap-2 min-h-[44px] px-3 py-1.5 rounded-xl border transition-all ${
                      isCustomCount
                        ? `${cfgClr.bgSoft} ${cfgClr.border}`
                        : 'bg-zinc-950 border-zinc-700'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isCustomCount}
                      onClick={() => setIsCustomCount(true)}
                      className={`text-xs sm:text-sm font-semibold px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCustomCount
                          ? `${cfgClr.bgSolid} text-white`
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {t('quizConfigCustomBtn')}
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={750}
                      value={customCountInput}
                      onFocus={() => setIsCustomCount(true)}
                      onChange={(e) => {
                        setIsCustomCount(true);
                        setCustomCountInput(e.target.value);
                      }}
                      aria-label={t('quizConfigCustomPlaceholder')}
                      placeholder={t('quizConfigCustomPlaceholder')}
                      className="w-20 min-h-[34px] px-2.5 py-1 text-sm font-mono font-bold text-white bg-zinc-900 border border-zinc-700 rounded-lg tabular-nums focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>
              </div>

              {/* 1B. Social Science 4-Subject Filter Bar */}
              {configSubject === 'sst' && (
                <div className="pt-6 border-t border-zinc-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-base font-bold text-white">
                      {t('quizConfigSstSubTitle')}
                    </h3>
                    <span className="text-xs font-mono text-zinc-400 tabular-nums">
                      {tSstSub('history').label} · {tSstSub('geography').label} · {tSstSub('civics').label} · {tSstSub('economics').label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={sstSubSubject === 'all'}
                      onClick={() => {
                        setSstSubSubject('all');
                        setIsAllChapters(true);
                        setSelectedChapterIds([]);
                      }}
                      className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        sstSubSubject === 'all'
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'bg-zinc-950 border-zinc-700 text-indigo-300 hover:border-indigo-500 hover:text-white'
                      }`}
                    >
                      <span>{t('quizConfigAll4Sst')}</span>
                    </button>

                    {SST_SUB_SUBJECTS.map((sub) => {
                      const isActive = sstSubSubject === sub.id;
                      const sClr = SST_SUB_COLORS[sub.id];
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => {
                            setSstSubSubject(sub.id);
                            setIsAllChapters(true);
                            setSelectedChapterIds([]);
                          }}
                          className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                            isActive
                              ? sClr.activeChip
                              : `bg-zinc-950 border-zinc-700 text-zinc-300 ${sClr.borderHover} hover:text-white`
                          }`}
                        >
                          <span>
                            {tSstSub(sub.id).label} ({sstSubCounts[sub.id]})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Chapter Selector */}
              <div className="pt-6 border-t border-zinc-800">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white">
                    {t('quizConfigStep2')} ({configSubjectLabel})
                  </h3>
                  <span className="text-xs text-zinc-400 tabular-nums">
                    {isAllChapters
                      ? `${t('quizConfigAllChaptersSelected')} (${subjectChapters.length})`
                      : `${selectedChapterIds.length}/${subjectChapters.length}`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={isAllChapters}
                    onClick={selectAllChapters}
                    className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isAllChapters
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-zinc-950 border-zinc-700 text-indigo-300 hover:border-indigo-500 hover:text-white'
                    }`}
                  >
                    <Layers className="w-4 h-4 shrink-0" />
                    <span>{t('quizConfigAllChaptersBtn')}</span>
                  </button>

                  {subjectChapters.map((ch) => {
                    const isSelectedChapter =
                      !isAllChapters && selectedChapterIds.includes(ch.id);
                    const chTotal = chapterQuestionCounts[ch.id] || 0;
                    const chClr = getSubjectColor(ch.subjectId);
                    const chName = tChapterTitle(ch.id, ch.title);
                    const prefix =
                      configSubject === 'sst' && sstSubSubject === 'all' && ch.sstSubject
                        ? `${tSstSub(ch.sstSubject).label} · ${t('homeChapterWord')} ${ch.chapterNumber}: ${chName}`
                        : configSubject === 'all'
                        ? ch.subjectId === 'sst' && ch.sstSubject
                          ? `${tSstSub(ch.sstSubject).label} · ${t('homeChapterWord')} ${ch.chapterNumber}: ${chName}`
                          : `${tSubject(ch.subjectId).name} · ${t('homeChapterWord')} ${ch.chapterNumber}: ${chName}`
                        : `${t('subjChapterWord')} ${ch.chapterNumber} · ${chName}`;

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        aria-pressed={isSelectedChapter}
                        onClick={() => toggleChapterSelection(ch.id)}
                        className={`inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-all text-start cursor-pointer ${
                          isSelectedChapter
                            ? `${chClr.bgSolid} ${chClr.border} text-white font-semibold`
                            : `bg-zinc-950 border-zinc-700 text-zinc-300 ${chClr.hoverBorder} hover:text-white`
                        }`}
                      >
                        <span className="truncate max-w-[260px] sm:max-w-[340px] tabular-nums">
                          {prefix} ({chTotal})
                        </span>
                        {isSelectedChapter && (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Question Difficulty Type Selector */}
              <div className="pt-6 border-t border-zinc-800">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white">
                    {t('quizConfigStep3')}
                  </h3>
                  <span className="text-xs font-mono text-zinc-400 tabular-nums">
                    {t('quizConfigAvailableQ')} ({ts(DIFFICULTY_LABELS[difficulty])}): {matchingPool.length}
                  </span>
                </div>

                <div
                  className="grid grid-cols-3 gap-2.5"
                  role="radiogroup"
                  aria-label={t('quizConfigStep3')}
                >
                  {DIFFICULTY_OPTIONS.map((opt) => {
                    const isSelected = difficulty === opt.id;
                    const countForLevel = difficultyCounts[opt.id];
                    const diffActiveStyle =
                      opt.id === 'easy'
                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                        : opt.id === 'medium'
                        ? 'bg-blue-600 border-sky-500 text-white shadow-sm'
                        : 'bg-amber-600 border-amber-500 text-white shadow-sm';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setDifficulty(opt.id)}
                        className={`min-h-[46px] px-3 py-2.5 text-sm sm:text-base font-bold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center gap-1.5 tabular-nums ${
                          isSelected
                            ? diffActiveStyle
                            : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                        }`}
                      >
                        <span>{ts(opt.label)}</span>
                        <span
                          className={`text-xs font-mono ${
                            isSelected ? 'text-white/90' : 'text-zinc-400'
                          }`}
                        >
                          ({countForLevel})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Config Live Summary & Warnings */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="text-zinc-200 font-medium">
                    {t('quizConfigSummarySubject')} <span className={`font-semibold ${cfgClr.text}`}>{configSubjectLabel}</span>
                    {' · '}
                    {t('quizConfigSummaryChapter')} <span className="text-white font-semibold">{selectedChaptersLabel}</span>
                    {' · '}
                    {t('quizConfigSummaryLevel')} <span className="text-amber-400 font-semibold">{ts(DIFFICULTY_LABELS[difficulty])}</span>
                  </p>
                  {hasValidChapterSelection && matchingPool.length === 0 && (
                    <p className="text-xs text-red-400">
                      {t('quizConfigSummaryWarnPoolPrefix')} 0 {t('quizConfigSummaryWarnPoolSuffix')}
                    </p>
                  )}
                  {hasValidChapterSelection &&
                    matchingPool.length > 0 &&
                    requestedCount > matchingPool.length && (
                      <p className="text-xs text-amber-400">
                        {t('quizConfigSummaryWarnPoolPrefix')} {matchingPool.length} {t('quizConfigSummaryWarnPoolSuffix')}
                      </p>
                    )}
                  {!hasValidChapterSelection && (
                    <p className="text-xs text-red-400">
                      {t('quizConfigSummaryWarnNoChapter')}
                    </p>
                  )}
                </div>

                <div className="text-start sm:text-end font-mono tabular-nums shrink-0">
                  <p className="text-white font-bold">
                    {effectiveQuestionCount} {t('settingsQuestionWord')} · {formatTotalDurationLabel(effectiveQuestionCount)}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {isUntimedMode
                      ? t('quizConfigUnlimitedTime')
                      : t('quizConfigSummaryTotalQ')}
                  </p>
                </div>
              </div>

              {/* 4. Start Quiz Button */}
              <div className="pt-1">
                <button
                  type="button"
                  disabled={!hasValidChapterSelection || matchingPool.length === 0}
                  onClick={startConfiguredQuiz}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3 text-base font-bold text-white ${cfgClr.bgSolid} ${cfgClr.bgHover} active:scale-[0.99] rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg`}
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>{t('quizStartBtn')}</span>
                </button>
              </div>
            </div>
          </div>
          );
        })()}

        {/* PHASE 3: ACTIVE QUIZ */}
        {phase === 'active' && currentQ && (() => {
          const runClr = getSubjectColor(runPrimarySubject);
          return (
          <div
            className={
              isQuizFullscreen
                ? 'fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5'
                : ''
            }
          >
          <div className={`space-y-4 ${isQuizFullscreen ? 'max-w-4xl mx-auto pb-8' : ''}`}>
            {/* 1. Top Gradient Subject Quiz Banner */}
            <div className={`rounded-2xl bg-gradient-to-r ${runClr.bannerGradient} border ${runClr.bannerBorder} p-5 sm:p-6 shadow-lg`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <SubjectIcon subjectId={runPrimarySubject} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-zinc-100/90 font-medium truncate">
                      {t('quizLivePrefix')} · {ts(DIFFICULTY_LABELS[difficulty])} · {activeQuestions.length} {t('settingsQuestionWord')}
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mt-0.5 truncate">
                      {runTitle}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={toggleQuizFullscreen}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white bg-zinc-950/65 hover:bg-zinc-900 border border-cyan-400/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isQuizFullscreen ? (
                      <>
                        <Minimize2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{t('fullscreenExitBtn')}</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{t('fullscreenBtn')}</span>
                      </>
                    )}
                  </button>

                  {!isQuizFullscreen && (
                    <button
                      type="button"
                      onClick={() => setPhase('config')}
                      className="min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t('quizExitSetupBtn')}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Progress & Live Score Bar Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold text-white tabular-nums">
                    {t('subjQuestionWord')} {currentIndex + 1} / {activeQuestions.length}
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className={`text-xs sm:text-sm font-medium ${runClr.text}`}>
                    {tSubject(currentQ.subjectId).name} · {tc(currentQ.chapter)}
                  </span>
                  {currentQ.examDate && (
                    <span
                      dir="ltr"
                      className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/60 text-xs font-mono font-bold text-emerald-400 tabular-nums"
                    >
                      [{currentQ.examDate}]
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono tabular-nums ${
                      !isUntimedMode && secondsLeft <= 30
                        ? 'text-red-400 font-bold'
                        : 'text-zinc-300'
                    }`}
                  >
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{isUntimedMode ? '∞' : formatTime(secondsLeft)}</span>
                  </div>
                  <span className="text-sm font-bold font-mono text-emerald-400 tabular-nums">
                    {liveScore}/{activeQuestions.length}
                  </span>
                </div>
              </div>

              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${runClr.progressBar} rounded-full transition-all duration-300`}
                  style={{
                    width: `${((currentIndex + 1) / activeQuestions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* 3. Single-Line Auto-Advancing Question Navigator Strip */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0">
                  {t('quizNavigatorLabel')}
                </p>
                <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums whitespace-nowrap shrink-0">
                  <span className="text-emerald-400">{t('quizCorrectStat')} {liveScore}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-red-400">{t('quizWrongStat')} {wrongCount}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{t('quizLeftStat')} {remainingCount}</span>
                </div>
              </div>

              <div className="flex flex-nowrap items-center gap-2 overflow-x-auto py-1 px-0.5 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {activeQuestions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isActive = idx === currentIndex;
                  const isAnswered = ans !== undefined;
                  const isRight = isAnswered && ans === q.correctIndex;
                  const isWrong = isAnswered && ans !== q.correctIndex;

                  let tileClasses =
                    'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500 hover:text-white';

                  if (isRight) {
                    tileClasses =
                      'border-emerald-500 bg-emerald-950/60 text-emerald-300';
                  } else if (isWrong) {
                    tileClasses = 'border-red-500 bg-red-950/60 text-red-300';
                  } else if (isActive) {
                    tileClasses =
                      'border-white bg-zinc-100 text-zinc-950 font-bold';
                  }

                  const activeRing =
                    isActive && isAnswered
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-900'
                      : '';

                  return (
                    <button
                      key={q.id}
                      ref={(el) => {
                        navItemRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`${t('subjQuestionWord')} ${idx + 1}`}
                      className={`w-10 h-10 shrink-0 rounded-xl text-sm font-mono font-semibold border transition-all tabular-nums cursor-pointer flex items-center justify-center ${tileClasses} ${activeRing}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Main Question & Options Card */}
            {(() => {
              const chosen = answers[currentQ.id];
              const hasAnswered = chosen !== undefined;
              const isUserCorrect = chosen === currentQ.correctIndex;

              return (
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-5">
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {currentIndex + 1}. {tc(currentQ.question)}
                    </h3>
                    {currentQ.examDate && (
                      <span
                        dir="ltr"
                        className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/60 text-xs sm:text-sm font-mono font-bold text-emerald-400 shrink-0 tabular-nums"
                      >
                        [{currentQ.examDate}]
                      </span>
                    )}
                  </div>

                  <div
                    className="space-y-3"
                    role="radiogroup"
                    aria-label={t('quizNavigatorLabel')}
                  >
                    {currentQ.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const isCorrectOption = idx === currentQ.correctIndex;
                      const isChosenOption = chosen === idx;

                      let cardStyle =
                        'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-sky-500/70 hover:bg-zinc-800/70';
                      let badgeStyle = 'bg-zinc-800 text-zinc-300';

                      if (hasAnswered) {
                        if (isCorrectOption) {
                          cardStyle =
                            'bg-emerald-950/55 border-emerald-500 text-white';
                          badgeStyle = 'bg-emerald-600 text-white';
                        } else if (isChosenOption && !isCorrectOption) {
                          cardStyle = 'bg-red-950/60 border-red-500 text-white';
                          badgeStyle = 'bg-red-600 text-white';
                        } else {
                          cardStyle =
                            'bg-zinc-950/50 border-zinc-800/70 text-zinc-500';
                          badgeStyle = 'bg-zinc-900 text-zinc-500';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          role="radio"
                          aria-checked={isChosenOption}
                          disabled={hasAnswered}
                          data-sound-custom={!hasAnswered ? 'true' : undefined}
                          onClick={() => handleSelectOption(currentQ.id, idx)}
                          className={`w-full min-h-[54px] px-4 py-3.5 text-start rounded-xl border flex items-center justify-between gap-3 transition-all duration-150 ${
                            hasAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                          } ${cardStyle}`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                            >
                              {letter}
                            </span>
                            <span className="text-sm sm:text-base font-medium break-words">
                              {tc(opt)}
                            </span>
                          </div>

                          {hasAnswered && isCorrectOption && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 shrink-0">
                              <CheckCircle2 className="w-5 h-5" />
                            </span>
                          )}

                          {hasAnswered && isChosenOption && !isCorrectOption && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-400 shrink-0">
                              <XCircle className="w-5 h-5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate Hint / Explanation Callout */}
                  {hasAnswered && showInstantExplanation && (
                    <div
                      className={`mt-5 rounded-xl border p-4 sm:p-5 ${
                        isUserCorrect
                          ? 'bg-emerald-950/40 border-emerald-600/60'
                          : 'bg-red-950/40 border-red-600/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        {isUserCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                        )}
                        <p
                          className={`text-sm font-bold ${
                            isUserCorrect ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {isUserCorrect
                            ? t('quizResultsCorrectLabel')
                            : `${t('quizResultsCorrectAnswer')} ${String.fromCharCode(
                                65 + currentQ.correctIndex
                              )} (${tc(currentQ.options[currentQ.correctIndex])})`}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        <span className="font-semibold text-white">
                          {t('quizInstantExplanationPrefix')}{' '}
                        </span>
                        {tc(currentQ.explanation)}
                      </p>
                    </div>
                  )}

                  {hasAnswered && !showInstantExplanation && (
                    <p className="mt-4 text-xs text-zinc-400">
                      {t('quizAnswerRecordedNotice')}
                    </p>
                  )}

                  {/* Bottom Prev / Next Controls */}
                  <div className="pt-5 mt-6 border-t border-zinc-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-200 bg-zinc-950 border border-zinc-700 rounded-xl hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>{t('quizPrevQuestionBtn')}</span>
                    </button>

                    {currentIndex < activeQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentIndex((i) =>
                            Math.min(activeQuestions.length - 1, i + 1)
                          )
                        }
                        className={`inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold text-white ${runClr.bgSolid} ${runClr.bgHover} rounded-xl transition-colors cursor-pointer`}
                      >
                        <span>{t('quizNextQuestionBtn')}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => finishQuiz(false)}
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer"
                      >
                        <span>{t('quizResultsReportTitle')}</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Compact Submit & Progress Footer */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400 tabular-nums">
                {answeredCount} / {activeQuestions.length}
              </p>
              <button
                type="button"
                onClick={() => finishQuiz(false)}
                className="min-h-[38px] px-4 py-2 text-xs font-semibold text-zinc-100 bg-zinc-800 border border-zinc-700 hover:border-violet-500 hover:bg-violet-600 rounded-lg transition-colors cursor-pointer"
              >
                {t('quizSubmitResultBtn')}
              </button>
            </div>
          </div>
          </div>
          );
        })()}

        {/* PHASE 4: RESULTS PHASE */}
        {phase === 'results' && (() => {
          const resClr = getSubjectColor(runPrimarySubject);
          return (
          <div
            className={
              isQuizFullscreen
                ? 'fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5'
                : ''
            }
          >
          <div className={`space-y-6 ${isQuizFullscreen ? 'max-w-4xl mx-auto pb-8' : ''}`}>
            <div className={`rounded-2xl bg-gradient-to-r ${resClr.bannerGradient} border ${resClr.bannerBorder} p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
              <div>
                <p className="text-xs font-semibold text-zinc-100 mb-1">
                  {runTitle} ({ts(DIFFICULTY_LABELS[difficulty])}) ·{' '}
                  {timedOut ? t('quizResultsTimeoutBadge') : t('quizResultsCompletedBadge')}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {t('quizResultsScoreLabel')}: {liveScore} / {activeQuestions.length} (
                  {Math.round((liveScore / (activeQuestions.length || 1)) * 100)}%)
                </h3>
                <p className="text-sm text-zinc-100/90 mt-1">
                  {t('quizResultsCorrectLabel')}: {liveScore} · {t('quizResultsWrongLabel')}: {wrongCount} ·{' '}
                  {t('quizResultsUnansweredLabel')}: {remainingCount}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={toggleQuizFullscreen}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-950/70 border border-amber-400/50 rounded-xl hover:bg-zinc-900 cursor-pointer"
                >
                  {isQuizFullscreen ? (
                    <>
                      <Minimize2 className="w-4 h-4 text-amber-400" />
                      <span>{t('fullscreenExitBtn')}</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-4 h-4 text-amber-400" />
                      <span>{t('fullscreenBtn')}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsQuizFullscreen(false);
                    setPhase('config');
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-950/70 border border-white/20 rounded-xl hover:bg-zinc-900 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t('quizResultsRetryBtn')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsQuizFullscreen(false);
                    setPhase('setup');
                  }}
                  className="min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-950 bg-white rounded-xl hover:bg-zinc-200 cursor-pointer"
                >
                  {t('quizResultsChangeSubjectBtn')}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {activeQuestions.map((q, idx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <p className="text-xs text-zinc-400">
                        {t('subjQuestionWord')} {idx + 1} · {tSubject(q.subjectId).name} · {tc(q.chapter)} ·{' '}
                        {ts(DIFFICULTY_LABELS[q.difficulty])}
                        {q.examDate && (
                          <span
                            dir="ltr"
                            className="ms-2 font-mono font-bold text-emerald-400 tabular-nums"
                          >
                            [{q.examDate}]
                          </span>
                        )}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          isCorrect ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{t('quizResultsCorrectLabel')}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>
                              {chosen === undefined ? t('quizResultsNotAnswered') : t('quizResultsWrongLabel')}
                            </span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-white mb-3">
                      {tc(q.question)}
                    </p>

                    <div className="text-xs sm:text-sm space-y-1 mb-3">
                      {chosen !== undefined && !isCorrect && (
                        <p className="text-red-400">
                          {t('quizResultsYourAnswer')} ({String.fromCharCode(65 + chosen)}):{' '}
                          {tc(q.options[chosen])}
                        </p>
                      )}
                      <p className="text-emerald-400 font-medium">
                        {t('quizResultsCorrectAnswer')} ({String.fromCharCode(65 + q.correctIndex)}):{' '}
                        {tc(q.options[q.correctIndex])}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
                      <span className="font-semibold text-white">
                        {t('quizInstantExplanationPrefix')}{' '}
                      </span>
                      {tc(q.explanation)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
          );
        })()}
      </div>
    </section>
  );
}
