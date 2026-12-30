/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Check, Minimize2, X } from 'lucide-react';
import { SubjectId } from './data/curriculum';
import {
  AiMarksFormat,
  applyStudentSettingsToDom,
  DEFAULT_STUDENT_SETTINGS,
  loadStudentSettings,
  playButtonClickSound,
  saveStudentSettings,
  StudentSettings as StudentSettingsType,
} from './data/settings';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { UiKey } from './i18n/uiTranslations';
import {
  ACTIVE_SESSION_KEY,
  cleanClientUsername,
  loadActiveProfile,
  QUIZ_HISTORY_STORAGE_KEY,
  saveActiveProfile,
  StudentAccountProfile,
  STUDY_TASKS_STORAGE_KEY,
  SyncedAccountPayload,
  syncStudentAccount,
} from './utils/accountSync';
import {
  exitBrowserFullscreen,
  requestBrowserFullscreen,
} from './utils/fullscreen';
import { Navbar } from './components/Navbar';
import { BottomNav, AppPage } from './components/BottomNav';
import { HomeFeed } from './components/HomeFeed';
import { type QuizPhase, type QuizSubjectFilter } from './components/MockQuiz';
import {
  type SubjectDeepLinkRequest,
  type SubjectSectionTab,
} from './components/SubjectExplorer';
import {
  type TutorDeepLinkRequest,
  type TutorSubjectScope,
} from './components/SyllabusAITutor';
import { LoginScreen } from './components/LoginScreen';
import { StudyLoader } from './components/StudyLoader';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OfflineIndicator } from './components/OfflineIndicator';
import { AppSplashScreen } from './components/AppSplashScreen';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { PWAInstallProvider } from './contexts/PWAInstallContext';
import { FloatingAiTutor } from './components/FloatingAiTutor';
import {
  requestSyllabusTutorAnswer,
  type TutorAttachment,
  type TutorMessage,
} from './utils/tutorChat';
import { type GlobalSearchAction } from './utils/globalSearch';

const SubjectExplorer = lazy(() =>
  import('./components/SubjectExplorer').then((m) => ({ default: m.SubjectExplorer }))
);
const ConceptLab = lazy(() =>
  import('./components/ConceptLab').then((m) => ({ default: m.ConceptLab }))
);
const MockQuiz = lazy(() =>
  import('./components/MockQuiz').then((m) => ({ default: m.MockQuiz }))
);
const SyllabusAITutor = lazy(() =>
  import('./components/SyllabusAITutor').then((m) => ({ default: m.SyllabusAITutor }))
);
const StudyPlanner = lazy(() =>
  import('./components/StudyPlanner').then((m) => ({ default: m.StudyPlanner }))
);
const StudentSettings = lazy(() =>
  import('./components/StudentSettings').then((m) => ({ default: m.StudentSettings }))
);

const PROGRESS_STORAGE_KEY = 'ak_study_center_completed_chapters_v1';

interface NavHistoryEntry {
  page: AppPage;
  subjectFilter: SubjectId | 'all';
  chapterId?: string | null;
  subjectTab?: SubjectSectionTab;
  quizPhase?: QuizPhase;
  scrollY: number;
  focusSubjectId?: SubjectId;
  focusChapterId?: string;
}

function getHistoryLabelKey(page: AppPage, quizPhase?: QuizPhase): UiKey {
  switch (page) {
    case 'home':
      return 'histHome';
    case 'subjects':
      return 'histSubjects';
    case 'lab':
      return 'histLab';
    case 'planner':
      return 'histPlanner';
    case 'ai':
      return 'histAiTutor';
    case 'settings':
      return 'histSettings';
    case 'quiz':
      if (quizPhase === 'config') return 'histQuizConfig';
      if (quizPhase === 'active') return 'histQuizActive';
      if (quizPhase === 'results') return 'histQuizResults';
      return 'histQuizSetup';
  }
}

function AppShell({
  settings,
  activeProfile,
  completedChapters,
  syncStatus,
  welcomeNotice,
  onDismissWelcomeNotice,
  onUpdateSettings,
  onResetSettings,
  onToggleComplete,
  onClearCompletedChapters,
  onClearQuizHistory,
  onResetStudyTasks,
  onUpdateProfileInfo,
  onLogout,
  onSimulateDeviceReset,
  onLoginSuccess,
}: {
  settings: StudentSettingsType;
  activeProfile: StudentAccountProfile | null;
  completedChapters: string[];
  syncStatus: 'synced' | 'syncing' | 'local';
  welcomeNotice: string | null;
  onDismissWelcomeNotice: () => void;
  onUpdateSettings: (next: StudentSettingsType) => void;
  onResetSettings: () => void;
  onToggleComplete: (chapterId: string) => void;
  onClearCompletedChapters: () => void;
  onClearQuizHistory: () => void;
  onResetStudyTasks: () => void;
  onUpdateProfileInfo: (name: string, username: string) => void;
  onLogout: () => void;
  onSimulateDeviceReset: () => void;
  onLoginSuccess: (payload: {
    account: SyncedAccountPayload;
    restored: boolean;
    source: 'server' | 'local';
  }) => void;
}) {
  const { t, tc, lang } = useI18n();
  const [activePage, setActivePage] = useState<AppPage>('home');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [activeSubjectChapterId, setActiveSubjectChapterId] = useState<string | null>(null);
  const [activeSubjectTab, setActiveSubjectTab] = useState<SubjectSectionTab>('chapters');
  const [quizPhase, setQuizPhase] = useState<QuizPhase>('setup');
  const [historyStack, setHistoryStack] = useState<NavHistoryEntry[]>([]);
  const [isProjectFullscreen, setIsProjectFullscreen] = useState<boolean>(false);
  const [quizRequest, setQuizRequest] = useState<QuizSubjectFilter | null>(null);
  const [requestedLab, setRequestedLab] = useState<'ohms' | 'parabola' | 'optics' | 'ph' | null>(null);
  const [requestedFormula, setRequestedFormula] = useState<{
    category: 'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान';
    formulaId: string;
    nonce: number;
  } | null>(null);
  const [subjectDeepLink, setSubjectDeepLink] = useState<SubjectDeepLinkRequest | null>(null);
  const [subjectViewNonce, setSubjectViewNonce] = useState<number>(0);
  const [aiPromptRequest, setAiPromptRequest] = useState<TutorDeepLinkRequest | null>(null);

  // Shared AI Syllabus Tutor state (synced between full AI page and draggable floating orb)
  const [aiSubjectScope, setAiSubjectScope] = useState<TutorSubjectScope>('all');
  const [aiQuestionInput, setAiQuestionInput] = useState('');
  const [aiAttachment, setAiAttachment] = useState<TutorAttachment | null>(null);
  const [aiMessages, setAiMessages] = useState<TutorMessage[]>([]);
  const [aiIsLoading, setAiIsLoading] = useState(false);

  const [showExitHint, setShowExitHint] = useState(false);

  // Mirror navigation state in refs so phone back-button (popstate) never hits stale closures
  const historyStackRef = useRef<NavHistoryEntry[]>([]);
  const activePageRef = useRef<AppPage>(activePage);
  const isProjectFullscreenRef = useRef<boolean>(isProjectFullscreen);
  const activeProfileRef = useRef<StudentAccountProfile | null>(activeProfile);
  const ignorePopCountRef = useRef<number>(0);
  const lastHomeBackAtRef = useRef<number>(0);
  const exitToastTimerRef = useRef<number | null>(null);

  historyStackRef.current = historyStack;
  activePageRef.current = activePage;
  isProjectFullscreenRef.current = isProjectFullscreen;
  activeProfileRef.current = activeProfile;

  const restoreHomeScroll = useCallback((scrollY: number) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (scrollY > 0) {
          window.scrollTo({ top: scrollY, behavior: 'auto' });
        }
      });
    });
  }, []);

  const hideExitHint = useCallback(() => {
    if (exitToastTimerRef.current !== null) {
      window.clearTimeout(exitToastTimerRef.current);
      exitToastTimerRef.current = null;
    }
    setShowExitHint(false);
  }, []);

  const applyPreviousHistoryEntry = useCallback(
    (overrideFocusChapterId?: string | null) => {
      const stack = historyStackRef.current;
      if (stack.length === 0) return false;
      const prevEntry = stack[stack.length - 1];
      const nextStack = stack.slice(0, -1);
      historyStackRef.current = nextStack;
      setHistoryStack(nextStack);
      setSelectedSubjectFilter(prevEntry.subjectFilter);
      setActiveSubjectChapterId(prevEntry.chapterId ?? null);
      setActiveSubjectTab(prevEntry.subjectTab ?? 'chapters');

      if (prevEntry.page === 'quiz' && prevEntry.quizPhase) {
        setQuizPhase(prevEntry.quizPhase);
      }

      setActivePage(prevEntry.page);
      hideExitHint();

      if (prevEntry.page === 'home') {
        restoreHomeScroll(prevEntry.scrollY);
        return true;
      }

      if (prevEntry.page === 'subjects') {
        setSubjectDeepLink({
          subjectId: prevEntry.subjectFilter,
          chapterId: prevEntry.chapterId ?? null,
          tab: prevEntry.subjectTab ?? 'chapters',
          restoreScrollY: prevEntry.scrollY,
          focusSubjectId: prevEntry.focusSubjectId,
          focusChapterId: overrideFocusChapterId || prevEntry.focusChapterId,
          nonce: Date.now() + Math.random(),
        });
        return true;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: prevEntry.scrollY, behavior: 'auto' });
        });
      });
      return true;
    },
    [hideExitHint, restoreHomeScroll]
  );

  useEffect(() => {
    if (!isProjectFullscreen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsProjectFullscreen(false);
        void exitBrowserFullscreen();
        try {
          if (window.history.state?.akNav === 'fullscreen') {
            ignorePopCountRef.current += 1;
            window.history.back();
          }
        } catch {
          // Ignore restricted history contexts
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProjectFullscreen]);

  // Intercept Android / phone hardware back button & swipe-back in standalone PWA mode
  useEffect(() => {
    if (!activeProfile) return;

    try {
      const currentKind = window.history.state?.akNav;
      if (currentKind !== 'guard' && currentKind !== 'step' && currentKind !== 'fullscreen') {
        window.history.replaceState({ akNav: 'exit' }, '');
        window.history.pushState({ akNav: 'guard' }, '');
      }
    } catch {
      // Ignore restricted history contexts
    }

    const handlePopState = () => {
      if (ignorePopCountRef.current > 0) {
        ignorePopCountRef.current -= 1;
        return;
      }
      if (!activeProfileRef.current) return;

      if (isProjectFullscreenRef.current) {
        setIsProjectFullscreen(false);
        void exitBrowserFullscreen();
        return;
      }

      if (historyStackRef.current.length > 0) {
        applyPreviousHistoryEntry();
        return;
      }

      if (activePageRef.current !== 'home') {
        setSelectedSubjectFilter('all');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setQuizPhase('setup');
        setActivePage('home');
        window.scrollTo({ top: 0, behavior: 'auto' });
        try {
          window.history.pushState({ akNav: 'guard' }, '');
        } catch {
          // Ignore restricted history contexts
        }
        return;
      }

      // Already on Home with empty history stack: require double-back within 2s to exit
      const now = Date.now();
      if (now - lastHomeBackAtRef.current < 2000) {
        hideExitHint();
        return;
      }
      lastHomeBackAtRef.current = now;
      setShowExitHint(true);
      if (exitToastTimerRef.current !== null) {
        window.clearTimeout(exitToastTimerRef.current);
      }
      exitToastTimerRef.current = window.setTimeout(() => {
        setShowExitHint(false);
        exitToastTimerRef.current = null;
      }, 2000);
      try {
        window.history.pushState({ akNav: 'guard' }, '');
      } catch {
        // Ignore restricted history contexts
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (exitToastTimerRef.current !== null) {
        window.clearTimeout(exitToastTimerRef.current);
        exitToastTimerRef.current = null;
      }
    };
  }, [activeProfile, applyPreviousHistoryEntry, hideExitHint]);

  const toggleProjectFullscreen = () => {
    if (!isProjectFullscreen) {
      setIsProjectFullscreen(true);
      void requestBrowserFullscreen(document.documentElement);
      try {
        window.history.pushState({ akNav: 'fullscreen' }, '');
      } catch {
        // Ignore restricted history contexts
      }
    } else {
      setIsProjectFullscreen(false);
      void exitBrowserFullscreen();
      try {
        if (window.history.state?.akNav === 'fullscreen') {
          ignorePopCountRef.current += 1;
          window.history.back();
        }
      } catch {
        // Ignore restricted history contexts
      }
    }
  };

  if (!activeProfile) {
    return (
      <LoginScreen
        settings={settings}
        completedChapters={completedChapters}
        onChangeLanguage={(lang) =>
          onUpdateSettings({ ...settings, language: lang })
        }
        onLoginSuccess={(res) => {
          onLoginSuccess(res);
          setActivePage('home');
          historyStackRef.current = [];
          setHistoryStack([]);
          lastHomeBackAtRef.current = 0;
          hideExitHint();
        }}
      />
    );
  }

  const pushHistoryEntry = (entry: NavHistoryEntry) => {
    const nextStack = [...historyStackRef.current.slice(-24), entry];
    historyStackRef.current = nextStack;
    setHistoryStack(nextStack);
    lastHomeBackAtRef.current = 0;
    hideExitHint();
    try {
      window.history.pushState({ akNav: 'step', depth: nextStack.length }, '');
    } catch {
      // Ignore restricted history contexts
    }
  };

  const getCurrentHistorySnapshot = (
    overrides?: Partial<NavHistoryEntry>
  ): NavHistoryEntry => ({
    page: activePage,
    subjectFilter: selectedSubjectFilter,
    chapterId: activePage === 'subjects' ? activeSubjectChapterId : null,
    subjectTab: activePage === 'subjects' ? activeSubjectTab : 'chapters',
    quizPhase: activePage === 'quiz' ? quizPhase : undefined,
    scrollY: window.scrollY,
    ...overrides,
  });

  const navigateTo = (page: AppPage) => {
    if (page === activePage) {
      if (page === 'subjects') {
        if (selectedSubjectFilter !== 'all' || activeSubjectChapterId) {
          pushHistoryEntry(getCurrentHistorySnapshot());
        }
        setSelectedSubjectFilter('all');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setSubjectViewNonce((n) => n + 1);
      }
      if (page === 'quiz' && quizPhase !== 'setup') {
        pushHistoryEntry(getCurrentHistorySnapshot());
        setQuizPhase('setup');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    pushHistoryEntry(getCurrentHistorySnapshot());

    if (page === 'subjects') {
      setSelectedSubjectFilter('all');
      setActiveSubjectChapterId(null);
      setActiveSubjectTab('chapters');
      setSubjectViewNonce((n) => n + 1);
    }
    if (page === 'quiz') {
      setQuizPhase('setup');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePracticeSubject = (subjectId: SubjectId) => {
    pushHistoryEntry(getCurrentHistorySnapshot());
    setQuizRequest(subjectId);
    setQuizPhase('config');
    setActivePage('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenLabMode = (labMode: 'ohms' | 'parabola' | 'optics' | 'ph') => {
    pushHistoryEntry(getCurrentHistorySnapshot());
    setRequestedFormula(null);
    setRequestedLab(labMode);
    setActivePage('lab');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAskAiQuestion = (
    question: string,
    subjectHint: TutorSubjectScope = 'all',
    autoSubmit: boolean = true
  ) => {
    pushHistoryEntry(getCurrentHistorySnapshot());
    setAiPromptRequest({
      question,
      subjectHint,
      autoSubmit,
      nonce: Date.now() + Math.random(),
    });
    setActivePage('ai');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSubmitAiQuestion = async (
    rawQuestion: string,
    scopeOverride?: TutorSubjectScope,
    modeOverride?: 'step_by_step' | 'hint',
    marksOverride?: AiMarksFormat,
    attachmentOverride?: TutorAttachment | null
  ) => {
    const trimmed = rawQuestion.trim();
    const usedAttachment = attachmentOverride !== undefined ? attachmentOverride : aiAttachment;
    if ((!trimmed && !usedAttachment) || aiIsLoading) return;

    const usedScope = scopeOverride ?? aiSubjectScope;
    const isStep = settings.aiBoardStepByStep !== false;
    const usedMode = modeOverride ?? (isStep ? 'step_by_step' : 'hint');
    const usedMarks: AiMarksFormat = marksOverride ?? (settings.aiDefaultMarksFormat || 'auto');

    const userMsgId = `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const historyPayload = aiMessages
      .filter((m) => m.role === 'user' || (m.role === 'assistant' && m.result?.inSyllabus))
      .slice(-4)
      .map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
        text: m.text.slice(0, 500),
      }));

    setAiMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        role: 'user',
        text: trimmed || (usedAttachment ? `${tc('संलग्न फ़ाइल')}: ${usedAttachment.fileName}` : ''),
        ...(usedAttachment
          ? {
              attachment: {
                fileName: usedAttachment.fileName,
                mimeType: usedAttachment.mimeType,
                previewUrl: usedAttachment.previewUrl,
              },
            }
          : {}),
      },
    ]);
    setAiQuestionInput('');
    setAiAttachment(null);
    setAiIsLoading(true);

    try {
      const resData = await requestSyllabusTutorAnswer({
        question: trimmed,
        subjectHint: usedScope,
        answerMode: usedMode,
        marksFormat: usedMarks,
        language: lang || 'hi',
        history: historyPayload,
        attachment: usedAttachment,
      });

      if (!resData.ok || !resData.result) {
        setAiMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: 'error',
            text:
              resData.message ||
              tc('उत्तर तैयार करने में समस्या आई। कृपया पुनः प्रयास करें।'),
          },
        ]);
        return;
      }

      const result = resData.result;
      const summaryText = result.inSyllabus
        ? `${result.subject} (${result.chapter}): ${result.boardAnswer?.finalAnswer || ''}`
        : result.refusalMessage || '';

      setAiMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          questionText: trimmed || usedAttachment?.fileName || '',
          text: summaryText,
          result,
        },
      ]);
    } catch {
      setAiMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'error',
          text: tc('नेटवर्क कनेक्शन नहीं मिल सका। कृपया इंटरनेट जांचकर पुनः प्रयास करें।'),
        },
      ]);
    } finally {
      setAiIsLoading(false);
    }
  };

  const handleQuizPhaseChange = (nextPhase: QuizPhase, recordHistory: boolean = false) => {
    if (recordHistory && nextPhase !== quizPhase) {
      pushHistoryEntry(getCurrentHistorySnapshot());
    }
    setQuizPhase(nextPhase);
  };

  const handleGoBack = (overrideFocusChapterId?: string | null) => {
    if (!applyPreviousHistoryEntry(overrideFocusChapterId)) return;
    try {
      if (window.history.state?.akNav === 'step') {
        ignorePopCountRef.current += 1;
        window.history.back();
      }
    } catch {
      // Ignore restricted history contexts
    }
  };

  const handleExplorerOpenSubject = (subjectId: SubjectId, scrollY: number) => {
    pushHistoryEntry({
      page: 'subjects',
      subjectFilter: 'all',
      chapterId: null,
      subjectTab: 'chapters',
      scrollY,
      focusSubjectId: subjectId,
    });
    setSelectedSubjectFilter(subjectId);
    setActiveSubjectChapterId(null);
    setActiveSubjectTab('chapters');
  };

  const handleExplorerOpenChapter = (
    subjectId: SubjectId,
    chapterId: string,
    tab: SubjectSectionTab,
    scrollY: number
  ) => {
    pushHistoryEntry({
      page: 'subjects',
      subjectFilter: subjectId,
      chapterId: null,
      subjectTab: tab,
      scrollY,
      focusChapterId: chapterId,
    });
    setSelectedSubjectFilter(subjectId);
    setActiveSubjectChapterId(chapterId);
    setActiveSubjectTab(tab);
  };

  const handleExplorerBack = (
    from: 'chapter' | 'subject',
    currentId?: string | null
  ): boolean => {
    const top = historyStack[historyStack.length - 1];
    if (!top) return false;
    if (
      from === 'chapter' &&
      top.page === 'subjects' &&
      top.subjectFilter === selectedSubjectFilter &&
      !top.chapterId
    ) {
      handleGoBack(currentId);
      return true;
    }
    if (
      from === 'subject' &&
      top.page === 'subjects' &&
      top.subjectFilter === 'all' &&
      !top.chapterId
    ) {
      handleGoBack();
      return true;
    }
    return false;
  };

  const handleSelectSearchResult = (action: GlobalSearchAction) => {
    pushHistoryEntry(getCurrentHistorySnapshot());
    const nonce = Date.now() + Math.random();

    switch (action.type) {
      case 'subject':
        setSelectedSubjectFilter(action.subjectId);
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: action.subjectId,
          chapterId: null,
          tab: 'chapters',
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'chapter':
        setSelectedSubjectFilter(action.subjectId);
        setActiveSubjectChapterId(action.chapterId);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: action.subjectId,
          chapterId: action.chapterId,
          tab: 'chapters',
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'answerKey':
        setSelectedSubjectFilter('science');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: 'science',
          openAnswerKey: true,
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'mathsIntro':
        setSelectedSubjectFilter('maths');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: 'maths',
          openMathsIntro: true,
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'mathsA1':
        setSelectedSubjectFilter('maths');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: 'maths',
          openMathsA1: true,
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'mathsA2':
        setSelectedSubjectFilter('maths');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('chapters');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: 'maths',
          openMathsA2: true,
          nonce,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'subjective': {
        const subSubjectId: SubjectId = action.chapterId.startsWith('maths-')
          ? 'maths'
          : 'science';
        setSelectedSubjectFilter(subSubjectId);
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('subjective');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: subSubjectId,
          tab: 'subjective',
          subChapterFilter: action.chapterId,
          questionId: action.questionId,
          nonce,
        });
        break;
      }

      case 'equation':
        setSelectedSubjectFilter('science');
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('equations');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: 'science',
          tab: 'equations',
          subChapterFilter: action.chapterId,
          equationId: action.equationId,
          nonce,
        });
        break;

      case 'pyq':
        setSelectedSubjectFilter(action.subjectId);
        setActiveSubjectChapterId(null);
        setActiveSubjectTab('pyq');
        setActivePage('subjects');
        setSubjectDeepLink({
          subjectId: action.subjectId,
          tab: 'pyq',
          pyqPaperId: action.paperId,
          pyqQuestionIndex: action.questionIndex,
          nonce,
        });
        break;

      case 'lab':
        setRequestedFormula(null);
        setRequestedLab(action.labMode);
        setActivePage('lab');
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'formula':
        setRequestedLab(null);
        setRequestedFormula({
          category: action.category,
          formulaId: action.formulaId,
          nonce,
        });
        setActivePage('lab');
        break;

      case 'quiz':
        setQuizRequest(action.subjectFilter);
        setQuizPhase(action.subjectFilter === 'all' ? 'setup' : 'config');
        setActivePage('quiz');
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;

      case 'page':
        setActivePage(action.page);
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;
    }
  };

  const lastEntry =
    historyStack.length > 0 ? historyStack[historyStack.length - 1] : null;
  const lastHistoryLabel = lastEntry
    ? t(getHistoryLabelKey(lastEntry.page, lastEntry.quizPhase))
    : undefined;

  return (
    <div
      className={`min-h-screen flex flex-col bg-zinc-950 text-zinc-100 ${
        isProjectFullscreen ? 'pb-4' : 'pt-[105px] sm:pt-[113px] pb-[calc(4.5rem+env(safe-area-inset-bottom))]'
      }`}
    >
      {!isProjectFullscreen && (
        <Navbar
          activePage={activePage}
          onNavigate={navigateTo}
          onSelectSearchResult={handleSelectSearchResult}
          canGoBack={historyStack.length > 0}
          backLabel={lastHistoryLabel}
          onGoBack={() => handleGoBack()}
          onToggleProjectFullscreen={toggleProjectFullscreen}
          activeProfile={activeProfile}
          syncStatus={syncStatus}
          onLogout={onLogout}
        />
      )}

      {isProjectFullscreen && (
        <div className="fixed top-3 right-3 z-[90]">
          <button
            type="button"
            onClick={toggleProjectFullscreen}
            aria-label={t('fullscreenExitBtn')}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-900/95 hover:bg-red-600 border border-amber-400/70 rounded-xl shadow-lg backdrop-blur-md transition-colors cursor-pointer"
          >
            <Minimize2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t('fullscreenExitBtn')}</span>
          </button>
        </div>
      )}

      {welcomeNotice && !isProjectFullscreen && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-600/70 flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-200">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{welcomeNotice}</span>
            </div>
            <button
              type="button"
              onClick={onDismissWelcomeNotice}
              aria-label={t('settingsCancelShort')}
              className="p-1 text-emerald-300 hover:text-white rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeFeed
            completedChapters={completedChapters}
            settings={settings}
            activeProfile={activeProfile}
            onNavigate={navigateTo}
          />
        )}

        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex items-center justify-center">
                <StudyLoader />
              </div>
            </div>
          }
        >
          {activePage === 'subjects' && (
            <SubjectExplorer
              initialSubject={selectedSubjectFilter}
              viewNonce={subjectViewNonce}
              deepLinkRequest={subjectDeepLink}
              onExplorerOpenSubject={handleExplorerOpenSubject}
              onExplorerOpenChapter={handleExplorerOpenChapter}
              onExplorerBack={handleExplorerBack}
              completedChapters={completedChapters}
              onToggleComplete={onToggleComplete}
              onPracticeSubject={handlePracticeSubject}
              onOpenOpticsLab={() => handleOpenLabMode('optics')}
              onAskAi={handleAskAiQuestion}
            />
          )}

          {activePage === 'lab' && (
            <ConceptLab
              soundEffects={settings.soundEffects}
              initialLab={requestedLab}
              onClearInitialLab={() => setRequestedLab(null)}
              initialFormulaRequest={requestedFormula}
              onClearInitialFormula={() => setRequestedFormula(null)}
            />
          )}

          {activePage === 'ai' && (
            <SyllabusAITutor
              settings={settings}
              onUpdateSettings={onUpdateSettings}
              messages={aiMessages}
              onClearMessages={() => setAiMessages([])}
              isLoading={aiIsLoading}
              subjectScope={aiSubjectScope}
              onChangeSubjectScope={setAiSubjectScope}
              questionInput={aiQuestionInput}
              onChangeQuestionInput={setAiQuestionInput}
              attachment={aiAttachment}
              onChangeAttachment={setAiAttachment}
              onSubmitQuestion={handleSubmitAiQuestion}
              initialPrompt={aiPromptRequest}
              onClearInitialPrompt={() => setAiPromptRequest(null)}
            />
          )}

          {activePage === 'quiz' && (
            <MockQuiz
              externalSubjectRequest={quizRequest}
              onClearExternalRequest={() => setQuizRequest(null)}
              phase={quizPhase}
              onPhaseChange={handleQuizPhaseChange}
              settings={settings}
            />
          )}

          {activePage === 'planner' && (
            <StudyPlanner
              completedChapters={completedChapters}
              settings={settings}
              activeProfile={activeProfile}
              onStartMockTest={() => navigateTo('quiz')}
              onOpenLab={() => navigateTo('lab')}
              onOpenSettings={() => navigateTo('settings')}
            />
          )}

          {activePage === 'settings' && (
            <StudentSettings
              settings={settings}
              activeProfile={activeProfile}
              syncStatus={syncStatus}
              completedChapters={completedChapters}
              onUpdateSettings={onUpdateSettings}
              onResetSettings={onResetSettings}
              onClearCompletedChapters={onClearCompletedChapters}
              onClearQuizHistory={onClearQuizHistory}
              onResetStudyTasks={onResetStudyTasks}
              onUpdateProfileInfo={onUpdateProfileInfo}
              onLogout={onLogout}
              onSimulateDeviceReset={onSimulateDeviceReset}
            />
          )}
        </Suspense>
      </main>

      {!isProjectFullscreen && (
        <>
          <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full overflow-hidden bg-white p-[1.5px] ring-2 ring-amber-400/65 shadow-[0_0_14px_rgba(245,158,11,0.22)] shrink-0 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/9ac8f64c-644e-42c7-82b0-d304b9f6ef57_5ac5db21.jpeg"
                    alt="A.K Study Center"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full scale-[1.06]"
                  />
                </span>
                <div>
                  <p
                    className="text-base sm:text-lg font-bold tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                      A.K
                    </span>{' '}
                    <span className="text-white">Study Center</span>
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {t('brandSubtitle')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t('navHome')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('lab')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  {t('navLab')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('subjects')}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t('navSubjects')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('quiz')}
                  className="hover:text-violet-400 transition-colors cursor-pointer"
                >
                  {t('navMockTest')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('ai')}
                  className="hover:text-violet-300 transition-colors cursor-pointer"
                >
                  {t('navAiTutor')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('planner')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {t('navPlanner')}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('settings')}
                  className="hover:text-rose-400 transition-colors cursor-pointer"
                >
                  {t('navSettings')}
                </button>
              </div>
            </div>
          </footer>

          <BottomNav activePage={activePage} onNavigate={navigateTo} />
        </>
      )}

      <FloatingAiTutor
        visible={activePage !== 'ai'}
        settings={settings}
        onUpdateSettings={onUpdateSettings}
        messages={aiMessages}
        onClearMessages={() => setAiMessages([])}
        isLoading={aiIsLoading}
        subjectScope={aiSubjectScope}
        questionInput={aiQuestionInput}
        onChangeQuestionInput={setAiQuestionInput}
        attachment={aiAttachment}
        onChangeAttachment={setAiAttachment}
        onSubmitQuestion={handleSubmitAiQuestion}
        onExpandFullPage={() => navigateTo('ai')}
      />
      {showExitHint && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(4.9rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-zinc-900/95 border border-zinc-700/80 text-zinc-100 text-xs font-medium shadow-xl pointer-events-none whitespace-nowrap"
        >
          {tc('बाहर निकलने के लिए फिर से बैक दबाएँ')}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [settings, setSettings] = useState<StudentSettingsType>(() =>
    loadStudentSettings()
  );
  const [activeProfile, setActiveProfile] = useState<StudentAccountProfile | null>(() =>
    loadActiveProfile()
  );
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : ['maths-ch1', 'science-ch1'];
    } catch {
      return ['maths-ch1', 'science-ch1'];
    }
  });
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'local'>('synced');
  const [syncRevision, setSyncRevision] = useState<number>(0);
  const [welcomeNotice, setWelcomeNotice] = useState<string | null>(null);
  const [splashDone, setSplashDone] = useState(false);
  const handleSplashFinish = useCallback(() => setSplashDone(true), []);

  useEffect(() => {
    applyStudentSettingsToDom(settings);
  }, [settings]);

  // Listen to quiz/planner updates so every change syncs to the active email account
  useEffect(() => {
    const handleSyncBump = () => setSyncRevision((r) => r + 1);
    window.addEventListener('ak-account-sync-needed', handleSyncBump);
    return () => window.removeEventListener('ak-account-sync-needed', handleSyncBump);
  }, []);

  useEffect(() => {
    if (!activeProfile) return;
    setSyncStatus('syncing');
    const timer = window.setTimeout(async () => {
      const result = await syncStudentAccount({
        profile: activeProfile,
        settings,
        completedChapters,
      });
      setSyncStatus(result);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [activeProfile, settings, completedChapters, syncRevision]);

  // Global Button Click Audio Sound
  useEffect(() => {
    if (!settings.soundEffects) return;
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const btn = target.closest(
        'button, [role="button"], [role="switch"], [role="radio"], a[href]'
      ) as HTMLElement | null;
      if (!btn) return;
      if ((btn as HTMLButtonElement).disabled || btn.getAttribute('aria-disabled') === 'true') {
        return;
      }
      if (btn.hasAttribute('data-sound-custom')) {
        return;
      }
      playButtonClickSound();
    };
    document.addEventListener('click', handleGlobalClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, [settings.soundEffects]);

  const handleUpdateSettings = (next: StudentSettingsType) => {
    setSettings(next);
    saveStudentSettings(next);
  };

  const handleResetSettings = () => {
    const keptLang = settings.language;
    const reset = {
      ...DEFAULT_STUDENT_SETTINGS,
      language: keptLang,
      studentName: activeProfile?.name || '',
    };
    setSettings(reset);
    saveStudentSettings(reset);
  };

  const handleToggleComplete = (chapterId: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleClearCompletedChapters = () => {
    setCompletedChapters([]);
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([]));
    } catch {
      // ignore storage errors
    }
  };

  const handleClearQuizHistory = () => {
    try {
      localStorage.removeItem(QUIZ_HISTORY_STORAGE_KEY);
      setSyncRevision((r) => r + 1);
    } catch {
      // ignore storage errors
    }
  };

  const handleResetStudyTasks = () => {
    try {
      localStorage.removeItem(STUDY_TASKS_STORAGE_KEY);
      setSyncRevision((r) => r + 1);
    } catch {
      // ignore storage errors
    }
  };

  const handleUpdateProfileInfo = (name: string, username: string) => {
    if (!activeProfile) return;
    const nextProfile: StudentAccountProfile = {
      ...activeProfile,
      name: name.trim() || activeProfile.name,
      username: cleanClientUsername(username, name, activeProfile.email),
    };
    setActiveProfile(nextProfile);
    saveActiveProfile(nextProfile);
    if (name.trim()) {
      handleUpdateSettings({ ...settings, studentName: name.trim() });
    }
  };

  const handleLogout = () => {
    saveActiveProfile(null);
    setActiveProfile(null);
    setWelcomeNotice(null);
  };

  const handleSimulateDeviceReset = () => {
    try {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
      localStorage.removeItem('ak_study_center_settings_v1');
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
      localStorage.removeItem(QUIZ_HISTORY_STORAGE_KEY);
      localStorage.removeItem(STUDY_TASKS_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSettings(DEFAULT_STUDENT_SETTINGS);
    setCompletedChapters([]);
    setActiveProfile(null);
    setWelcomeNotice(null);
  };

  const handleLoginSuccess = ({
    account,
    restored,
  }: {
    account: SyncedAccountPayload;
    restored: boolean;
    source: 'server' | 'local';
  }) => {
    setActiveProfile(account.profile);
    saveActiveProfile(account.profile);

    if (account.settings) {
      const merged: StudentSettingsType = {
        ...DEFAULT_STUDENT_SETTINGS,
        ...account.settings,
        studentName:
          (typeof account.settings.studentName === 'string' && account.settings.studentName.trim())
            ? account.settings.studentName
            : account.profile.name,
      };
      setSettings(merged);
      saveStudentSettings(merged);
    } else {
      const next = { ...settings, studentName: account.profile.name };
      setSettings(next);
      saveStudentSettings(next);
    }

    if (Array.isArray(account.completedChapters)) {
      setCompletedChapters(account.completedChapters);
      try {
        localStorage.setItem(
          PROGRESS_STORAGE_KEY,
          JSON.stringify(account.completedChapters)
        );
      } catch {
        // ignore
      }
    }

    try {
      if (Array.isArray(account.quizHistory)) {
        localStorage.setItem(
          QUIZ_HISTORY_STORAGE_KEY,
          JSON.stringify(account.quizHistory)
        );
      }
      if (Array.isArray(account.studyTasks)) {
        localStorage.setItem(
          STUDY_TASKS_STORAGE_KEY,
          JSON.stringify(account.studyTasks)
        );
      }
    } catch {
      // ignore
    }

    const activeLang = (account.settings?.language as StudentSettingsType['language']) || settings.language || 'hi';
    setWelcomeNotice(
      restored
        ? activeLang === 'en'
          ? 'Welcome back! Your saved settings, completed chapters, and quiz history were restored for ' + account.profile.email
          : activeLang === 'ur'
            ? 'خوش آمدید! آپ کی محفوظ ترتیبات اور ہسٹری بحال ہو گئی ہیں: ' + account.profile.email
            : `स्वागत है! ${account.profile.email} से जुड़ी आपकी पुरानी सेटिंग्स और हिस्ट्री वापस आ गई हैं।`
        : activeLang === 'en'
          ? 'Profile created and linked to ' + account.profile.email
          : activeLang === 'ur'
            ? 'پروفائل بن گئی اور محفوظ کر دی گئی: ' + account.profile.email
            : `आपकी नई छात्र प्रोफ़ाइल (@${account.profile.username}) सफलतापूर्वक बन गई है।`
    );
  };

  return (
    <ErrorBoundary>
      <I18nProvider language={settings.language || 'hi'}>
        <PWAInstallProvider>
          <AppShell
            settings={settings}
            activeProfile={activeProfile}
            completedChapters={completedChapters}
            syncStatus={syncStatus}
            welcomeNotice={welcomeNotice}
            onDismissWelcomeNotice={() => setWelcomeNotice(null)}
            onUpdateSettings={handleUpdateSettings}
            onResetSettings={handleResetSettings}
            onToggleComplete={handleToggleComplete}
            onClearCompletedChapters={handleClearCompletedChapters}
            onClearQuizHistory={handleClearQuizHistory}
            onResetStudyTasks={handleResetStudyTasks}
            onUpdateProfileInfo={handleUpdateProfileInfo}
            onLogout={handleLogout}
            onSimulateDeviceReset={handleSimulateDeviceReset}
            onLoginSuccess={handleLoginSuccess}
          />
          {splashDone && <PWAInstallBanner hasTopNavbar={Boolean(activeProfile)} />}
          <OfflineIndicator />
          {!splashDone && <AppSplashScreen onFinish={handleSplashFinish} />}
        </PWAInstallProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}
