import { useEffect, useState } from 'react';
import {
  AtSign,
  BookMarked,
  Bot,
  Check,
  ClipboardCheck,
  CloudCheck,
  Download,
  Globe,
  LogOut,
  Mail,
  Palette,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  User,
  Volume2,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS, SubjectId } from '../data/curriculum';
import { getSubjectColor } from '../data/subjectColors';
import { QuizDifficulty } from '../data/quizzes';
import {
  ACCENT_OPTIONS,
  AiMarksFormat,
  BOARD_OPTIONS,
  DEFAULT_STUDENT_SETTINGS,
  FONT_SCALE_OPTIONS,
  playButtonClickSound,
  playQuizTone,
  QuizSecondsOption,
  StudentSettings as StudentSettingsType,
  SURFACE_OPTIONS,
  TIMER_OPTIONS,
} from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { AppLanguage, LANGUAGE_OPTIONS } from '../i18n/languages';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { StudentAccountProfile } from '../utils/accountSync';

interface StudentSettingsProps {
  settings: StudentSettingsType;
  activeProfile: StudentAccountProfile | null;
  syncStatus: 'synced' | 'syncing' | 'local';
  completedChapters: string[];
  onUpdateSettings: (next: StudentSettingsType) => void;
  onResetSettings: () => void;
  onClearCompletedChapters: () => void;
  onClearQuizHistory: () => void;
  onResetStudyTasks: () => void;
  onUpdateProfileInfo: (name: string, username: string) => void;
  onLogout: () => void;
  onSimulateDeviceReset: () => void;
}

type ConfirmActionKey =
  | 'settings'
  | 'chapters'
  | 'quizHistory'
  | 'tasks'
  | 'deviceReset'
  | null;

const QUIZ_COUNT_PRESETS = [10, 15, 20, 25, 30, 50];
const DAILY_MINUTE_PRESETS = [30, 60, 90, 120];
const TARGET_SCORE_PRESETS = [75, 85, 90, 95];

const DIFFICULTY_CHOICES: { id: QuizDifficulty; hiLabel: string }[] = [
  { id: 'easy', hiLabel: 'आसान' },
  { id: 'medium', hiLabel: 'सामान्य' },
  { id: 'hard', hiLabel: 'कठिन' },
];

export function StudentSettings({
  settings,
  activeProfile,
  syncStatus,
  completedChapters,
  onUpdateSettings,
  onResetSettings,
  onClearCompletedChapters,
  onClearQuizHistory,
  onResetStudyTasks,
  onUpdateProfileInfo,
  onLogout,
  onSimulateDeviceReset,
}: StudentSettingsProps) {
  const { t, ts, tc, tSubject, lang, isRtl } = useI18n();
  const { isInstalled: isAppInstalled, triggerInstall, openInstallGuide } = usePWAInstall();
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmActionKey>(null);

  const [editName, setEditName] = useState<string>(activeProfile?.name || settings.studentName || '');
  const [editUsername, setEditUsername] = useState<string>(activeProfile?.username || '');

  useEffect(() => {
    if (activeProfile) {
      setEditName(activeProfile.name);
      setEditUsername(activeProfile.username);
    }
  }, [activeProfile?.name, activeProfile?.username]);

  const updateField = <K extends keyof StudentSettingsType>(
    key: K,
    value: StudentSettingsType[K],
    notice: string = t('settingsSavedDefault')
  ) => {
    onUpdateSettings({ ...settings, [key]: value });
    setSavedNotice(notice);
  };

  const handleLanguageChange = (nextLang: AppLanguage, label: string) => {
    onUpdateSettings({ ...settings, language: nextLang });
    setSavedNotice(label);
  };

  const handleExportBackup = () => {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        portal: 'A.K Study Center',
        profile: activeProfile,
        settings,
        completedChapters,
        quizHistory: JSON.parse(
          localStorage.getItem('ak_study_center_quiz_history_v1') || '[]'
        ),
        studyTasks: JSON.parse(
          localStorage.getItem('ak_study_center_tasks_hi_v1') || '[]'
        ),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ak-study-center-backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setSavedNotice(t('settingsSavedDefault'));
    } catch {
      setSavedNotice('Error');
    }
  };

  const executeConfirmedReset = (action: Exclude<ConfirmActionKey, null>) => {
    if (action === 'settings') {
      onResetSettings();
      setSavedNotice(t('settingsSavedDefault'));
    } else if (action === 'chapters') {
      onClearCompletedChapters();
      setSavedNotice(t('settingsSavedDefault'));
    } else if (action === 'quizHistory') {
      onClearQuizHistory();
      setSavedNotice(t('settingsSavedDefault'));
    } else if (action === 'tasks') {
      onResetStudyTasks();
      setSavedNotice(t('settingsSavedDefault'));
    } else if (action === 'deviceReset') {
      onSimulateDeviceReset();
    }
    setConfirmAction(null);
  };

  const currentSurface = SURFACE_OPTIONS.find((s) => s.id === settings.surfaceTheme);
  const currentAccent = ACCENT_OPTIONS.find((a) => a.id === settings.accentTheme);
  const currentFont = FONT_SCALE_OPTIONS.find((f) => f.id === settings.fontScale);

  return (
    <section id="settings" className="py-8 lg:py-12 bg-zinc-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header Banner */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 text-white shadow-sm">
              <SlidersHorizontal className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-emerald-400 mb-1">
                {t('settingsKicker')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t('settingsTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                {t('settingsSubtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <Check className="w-4 h-4" />
                <span>{savedNotice}</span>
              </span>
            )}
            {confirmAction === 'settings' ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => executeConfirmedReset('settings')}
                  className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                >
                  {t('settingsConfirmResetYes')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction(null)}
                  className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 rounded-lg cursor-pointer"
                >
                  {t('settingsConfirmCancel')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmAction('settings')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-red-500 hover:text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('settingsResetDefaultBtn')}</span>
              </button>
            )}
          </div>
        </div>

        {/* 0. Always-Accessible App Download / Install Card (PWA) */}
        <div className="bg-zinc-900 border border-amber-500/45 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="A.K Study Center"
              className="w-11 h-11 rounded-xl border border-amber-400/50 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                {lang === 'en'
                  ? 'Install App (Offline Support)'
                  : lang === 'ur'
                    ? 'ایپ انسٹال کریں (آف لائن سپورٹ)'
                    : tc('ऐप डाउनलोड / इंस्टॉल करें (ऑफ़लाइन सपोर्ट)')}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 mt-0.5 leading-relaxed">
                {isAppInstalled
                  ? lang === 'en'
                    ? 'This app is already installed on your device and ready for offline study.'
                    : lang === 'ur'
                      ? 'یہ ایپ پہلے ہی آپ کے ڈیوائس پر انسٹال ہو چکی ہے۔'
                      : tc('यह ऐप आपके डिवाइस में पहले से इंस्टॉल हो चुका है।')
                  : lang === 'en'
                    ? 'Download A.K Study Center to your home screen or desktop for faster launch and offline access.'
                    : lang === 'ur'
                      ? 'تیز رفتار اور آف لائن مطالعے کے لیے اسے اپنے موبائل یا کمپیوٹر میں انسٹال کریں۔'
                      : tc('तेज़ पढ़ाई और बिना इंटरनेट (ऑफ़लाइन) एक्सेस के लिए इस ऐप को अपने फ़ोन या कंप्यूटर में इंस्टॉल करें।')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isAppInstalled ? (
              <span className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 text-xs sm:text-sm font-semibold">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Installed'
                    : lang === 'ur'
                      ? 'انسٹال شدہ'
                      : tc('इंस्टॉल हो चुका है')}
                </span>
              </span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void triggerInstall()}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Install App'
                      : lang === 'ur'
                        ? 'ایپ انسٹال کریں'
                        : tc('ऐप इंस्टॉल करें')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={openInstallGuide}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-amber-400/70 text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  {lang === 'en'
                    ? 'How to Install'
                    : lang === 'ur'
                      ? 'طریقہ دیکھیں'
                      : tc('इंस्टॉल तरीका')}
                </button>
              </>
            )}
          </div>
        </div>

        {/* 1. App Language Selector */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3.5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center shrink-0 text-cyan-400">
                <Globe className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {t('settingsSecLangTitle')}
                </h3>
                <p className="text-xs text-zinc-400">
                  {t('settingsSecLangDesc')}
                </p>
              </div>
            </div>

            {isRtl && (
              <span className="px-2.5 py-1 text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-700/60 rounded-lg">
                {t('settingsLangRtlHint')}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {LANGUAGE_OPTIONS.map((item) => {
              const isActive = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    handleLanguageChange(item.code, `${item.nativeName} · ${t('settingsLangActiveNotice')}`)
                  }
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 min-h-[74px] ${
                    isActive
                      ? 'ak-brand-btn ak-brand-border text-white shadow-md ring-1 ring-amber-400/60'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-zinc-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-sm sm:text-base font-bold leading-tight">
                      {item.nativeName}
                    </span>
                    {isActive && <Check className="w-4 h-4 text-amber-300 shrink-0" />}
                  </div>
                  <div className="flex items-center justify-between gap-1 text-[11px] opacity-85">
                    <span className="truncate">{item.englishName}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] border ${
                        isActive ? 'border-white/30 bg-white/10 text-white' : item.badgeColor
                      }`}
                    >
                      {item.code.toUpperCase()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Student Account Profile & Sync / Email Restore */}
        {activeProfile && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3.5">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {t('settingsSecAccountTitle')}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {t('settingsSecAccountDesc')}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                  syncStatus === 'syncing'
                    ? 'text-amber-300 bg-amber-950/40 border-amber-700/60'
                    : syncStatus === 'synced'
                      ? 'text-emerald-300 bg-emerald-950/40 border-emerald-700/60'
                      : 'text-sky-300 bg-sky-950/40 border-sky-700/60'
                }`}
              >
                {syncStatus === 'syncing' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CloudCheck className="w-3.5 h-3.5" />
                )}
                <span>
                  {syncStatus === 'syncing'
                    ? t('profileSyncSyncing')
                    : syncStatus === 'synced'
                      ? t('profileSyncSynced')
                      : t('profileSyncLocal')}
                </span>
              </span>
            </div>

            {/* Identity Readout Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                <p className="text-[11px] font-medium text-sky-400 flex items-center gap-1.5 mb-1">
                  <User className="w-3.5 h-3.5" />
                  <span>{t('profileNameField')}</span>
                </p>
                <p className="text-sm sm:text-base font-bold text-white truncate">
                  {activeProfile.name}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                <p className="text-[11px] font-medium text-emerald-400 flex items-center gap-1.5 mb-1">
                  <AtSign className="w-3.5 h-3.5" />
                  <span>{t('profileUsernameField')}</span>
                </p>
                <p className="text-sm sm:text-base font-bold font-mono text-white truncate" dir="ltr">
                  @{activeProfile.username}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                <p className="text-[11px] font-medium text-amber-400 flex items-center gap-1.5 mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t('profileEmailField')}</span>
                </p>
                <p className="text-sm font-semibold font-mono text-white truncate" dir="ltr">
                  {activeProfile.email}
                </p>
              </div>
            </div>

            {/* Edit Name & Username */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {t('profileNameField')}
                </label>
                <input
                  type="text"
                  maxLength={48}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder={t('loginNamePlaceholder')}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {t('profileUsernameField')}
                </label>
                <input
                  type="text"
                  maxLength={28}
                  dir="ltr"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  placeholder={t('loginUsernamePlaceholder')}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm font-mono bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={() => {
                    onUpdateProfileInfo(editName, editUsername);
                    setSavedNotice(t('settingsSavedDefault'));
                  }}
                  className="w-full min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white ak-brand-btn rounded-xl cursor-pointer whitespace-nowrap"
                >
                  {t('profileSaveBtn')}
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
              {t('profileRestoreInfo')}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-amber-200 bg-amber-950/40 border border-amber-700/60 hover:border-amber-400 hover:text-white rounded-xl cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-amber-400" />
                <span>{t('profileLogoutBtn')}</span>
              </button>

              {confirmAction === 'deviceReset' ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => executeConfirmedReset('deviceReset')}
                    className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    {t('settingsConfirmBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="min-h-[38px] px-3 py-1.5 text-xs text-zinc-300 bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    {t('settingsCancelShort')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAction('deviceReset')}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-red-300 bg-red-950/30 border border-red-900/60 hover:border-red-500 rounded-xl cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t('profileClearDeviceBtn')}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* 3. Exam Goal & Focus Subject */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-3.5">
            <span className="w-9 h-9 rounded-xl bg-sky-600/20 border border-sky-500/40 flex items-center justify-center shrink-0 text-sky-400">
              <User className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t('settingsSec1Title')}
              </h3>
              <p className="text-xs text-zinc-400">
                {t('settingsSec1Desc')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="student-name-input"
                className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-2"
              >
                {t('settingsStudentNameLabel')}
              </label>
              <input
                id="student-name-input"
                type="text"
                maxLength={40}
                value={settings.studentName}
                onChange={(e) =>
                  updateField('studentName', e.target.value, t('settingsSavedDefault'))
                }
                placeholder={t('settingsStudentNamePlaceholder')}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label
                htmlFor="student-board-select"
                className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-2"
              >
                {t('settingsBoardLabel')}
              </label>
              <select
                id="student-board-select"
                value={settings.boardName}
                onChange={(e) =>
                  updateField('boardName', e.target.value, t('settingsSavedDefault'))
                }
                className="w-full min-h-[44px] px-4 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-amber-400"
              >
                {BOARD_OPTIONS.map((board) => (
                  <option key={board} value={board}>
                    {ts(board)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsTargetScoreLabel')}{' '}
                <span className="font-mono text-amber-300 tabular-nums">
                  {settings.targetScorePct}%
                </span>
              </p>
              <div className="grid grid-cols-4 gap-2">
                {TARGET_SCORE_PRESETS.map((pct) => {
                  const isActive = settings.targetScorePct === pct;
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() =>
                        updateField('targetScorePct', pct, `${pct}%`)
                      }
                      className={`min-h-[42px] px-2 py-2 text-xs sm:text-sm font-mono font-bold rounded-xl border transition-all tabular-nums cursor-pointer ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {pct}%{pct === 95 ? '+' : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsDailyMinutesLabel')}{' '}
                <span className="font-mono text-amber-300 tabular-nums">
                  {settings.dailyStudyMinutes} {t('settingsMinuteFull')}
                </span>
              </p>
              <div className="grid grid-cols-4 gap-2">
                {DAILY_MINUTE_PRESETS.map((mins) => {
                  const isActive = settings.dailyStudyMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() =>
                        updateField('dailyStudyMinutes', mins, `${mins} ${t('settingsMinuteShort')}`)
                      }
                      className={`min-h-[42px] px-2 py-2 text-xs sm:text-sm font-mono font-bold rounded-xl border transition-all tabular-nums cursor-pointer ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {mins} {t('settingsMinuteShort')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
              {t('settingsFocusSubjectLabel')}
            </p>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((subj) => {
                const isActive = settings.focusSubject === subj.id;
                const clr = getSubjectColor(subj.id);
                const loc = tSubject(subj.id);
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() =>
                      updateField(
                        'focusSubject',
                        subj.id as SubjectId,
                        loc.name
                      )
                    }
                    className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? `${clr.bgSolid} ${clr.border} text-white shadow-sm`
                        : `bg-zinc-950 border-zinc-700 text-zinc-300 ${clr.hoverBorder} hover:text-white`
                    }`}
                  >
                    {loc.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. Quiz & Sound Preferences */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-3.5">
            <span className="w-9 h-9 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center shrink-0 text-violet-400">
              <ClipboardCheck className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t('settingsSec2Title')}
              </h3>
              <p className="text-xs text-zinc-400">
                {t('settingsSec2Desc')}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
              {t('settingsQuizCountLabel')}
            </p>
            <div className="flex flex-wrap gap-2">
              {QUIZ_COUNT_PRESETS.map((num) => {
                const isActive = settings.defaultQuizCount === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() =>
                      updateField(
                        'defaultQuizCount',
                        num,
                        `${num} ${t('settingsQuestionWord')}`
                      )
                    }
                    className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono font-bold rounded-xl border transition-all tabular-nums cursor-pointer ${
                      isActive
                        ? 'ak-brand-btn ak-brand-border text-white'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                    }`}
                  >
                    {num} {t('settingsQuestionWord')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsDifficultyLabel')}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTY_CHOICES.map((d) => {
                  const isActive = settings.defaultDifficulty === d.id;
                  const label = ts(d.hiLabel);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() =>
                        updateField('defaultDifficulty', d.id, label)
                      }
                      className={`min-h-[42px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsTimerLabel')}
              </p>
              <div className="flex flex-wrap gap-2">
                {TIMER_OPTIONS.map((opt) => {
                  const isActive = settings.secondsPerQuestion === opt.id;
                  const label = ts(opt.label);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateField(
                          'secondsPerQuestion',
                          opt.id as QuizSecondsOption,
                          label
                        )
                      }
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all tabular-nums cursor-pointer ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl bg-zinc-950">
            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  {t('settingsShuffleTitle')}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {t('settingsShuffleDesc')}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.shuffleQuestions}
                onClick={() =>
                  updateField('shuffleQuestions', !settings.shuffleQuestions)
                }
                className={`min-w-[64px] min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer shrink-0 ${
                  settings.shuffleQuestions
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                }`}
              >
                {settings.shuffleQuestions ? t('settingsSwitchOn') : t('settingsSwitchOff')}
              </button>
            </div>

            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  {t('settingsExplainTitle')}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {t('settingsExplainDesc')}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.showInstantExplanation}
                onClick={() =>
                  updateField('showInstantExplanation', !settings.showInstantExplanation)
                }
                className={`min-w-[64px] min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer shrink-0 ${
                  settings.showInstantExplanation
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                }`}
              >
                {settings.showInstantExplanation ? t('settingsSwitchOn') : t('settingsSwitchOff')}
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <Bot className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {ts('AI हल सहायक: NCERT बोर्ड स्टेप-बाय-स्टेप उत्तर')}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {ts(
                        'चालू रखने पर कक्षा 10 के प्रश्नों का हल बोर्ड परीक्षा कॉपी की तरह स्टेप-बाय-स्टेप मिलता है; बंद करने पर केवल संकेत (Hint) मिलते हैं।'
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.aiBoardStepByStep !== false}
                  onClick={() =>
                    updateField('aiBoardStepByStep', !(settings.aiBoardStepByStep !== false))
                  }
                  className={`min-w-[64px] min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    settings.aiBoardStepByStep !== false
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                  }`}
                >
                  {settings.aiBoardStepByStep !== false ? t('settingsSwitchOn') : t('settingsSwitchOff')}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-zinc-400 mr-1">
                  {ts('बोर्ड अंक प्रारूप:')}
                </span>
                {(['auto', '2', '3', '5'] as AiMarksFormat[]).map((fmt) => {
                  const isActive = (settings.aiDefaultMarksFormat || 'auto') === fmt;
                  const label = fmt === 'auto' ? ts('ऑटो') : `${fmt} ${ts('अंक')}`;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => updateField('aiDefaultMarksFormat', fmt, label)}
                      className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <Volume2 className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t('settingsSoundTitle')}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {t('settingsSoundDesc')}
                    </p>
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800 shrink-0 self-start sm:self-center"
                  role="group"
                  aria-label={t('settingsSoundTitle')}
                >
                  <button
                    type="button"
                    aria-pressed={settings.soundEffects}
                    data-sound-custom="true"
                    onClick={() => {
                      updateField('soundEffects', true, t('settingsOn'));
                      playQuizTone(true);
                    }}
                    className={`min-w-[68px] min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      settings.soundEffects
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {t('settingsOn')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={!settings.soundEffects}
                    data-sound-custom="true"
                    onClick={() => {
                      updateField('soundEffects', false, t('settingsOff'));
                    }}
                    className={`min-w-[68px] min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      !settings.soundEffects
                        ? 'bg-red-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {t('settingsOff')}
                  </button>
                </div>
              </div>

              {settings.soundEffects && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80">
                  <span className="text-xs text-zinc-400 mr-1">{t('settingsTestSoundLabel')}</span>
                  <button
                    type="button"
                    data-sound-custom="true"
                    onClick={() => playButtonClickSound()}
                    className="min-h-[34px] px-3 py-1 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-700 hover:border-amber-400 rounded-lg transition-colors cursor-pointer"
                  >
                    {t('settingsSoundClickBtn')}
                  </button>
                  <button
                    type="button"
                    data-sound-custom="true"
                    onClick={() => playQuizTone(true)}
                    className="min-h-[34px] px-3 py-1 text-xs font-medium text-emerald-300 bg-emerald-950/40 border border-emerald-700/60 hover:border-emerald-400 rounded-lg transition-colors cursor-pointer"
                  >
                    {t('settingsSoundCorrectBtn')}
                  </button>
                  <button
                    type="button"
                    data-sound-custom="true"
                    onClick={() => playQuizTone(false)}
                    className="min-h-[34px] px-3 py-1 text-xs font-medium text-red-300 bg-red-950/40 border border-red-700/60 hover:border-red-400 rounded-lg transition-colors cursor-pointer"
                  >
                    {t('settingsSoundWrongBtn')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5. Appearance & Reading Comfort */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-3.5">
            <span className="w-9 h-9 rounded-xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
              <Palette className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t('settingsSec3Title')}
              </h3>
              <p className="text-xs text-zinc-400">
                {t('settingsSec3Desc')}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2.5">
              {t('settingsSurfaceLabel')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SURFACE_OPTIONS.map((surf) => {
                const isActive = settings.surfaceTheme === surf.id;
                const sLabel = ts(surf.label);
                return (
                  <button
                    key={surf.id}
                    type="button"
                    onClick={() => updateField('surfaceTheme', surf.id, sLabel)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'ak-brand-border bg-zinc-950 ring-2 ring-amber-400/60'
                        : 'bg-zinc-950 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full border border-zinc-500 shrink-0"
                          style={{ backgroundColor: surf.swatch }}
                        />
                        {sLabel}
                      </span>
                      {isActive && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {ts(surf.description)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsAccentLabel')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ACCENT_OPTIONS.map((acc) => {
                  const isActive = settings.accentTheme === acc.id;
                  const aLabel = ts(acc.label);
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => updateField('accentTheme', acc.id, aLabel)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        isActive
                          ? 'ak-brand-border bg-zinc-800 text-white ring-1 ring-amber-400/50'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: acc.swatch }}
                        />
                        {aLabel}
                      </span>
                      {isActive && <Check className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                {t('settingsFontScaleLabel')}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {FONT_SCALE_OPTIONS.map((fs) => {
                  const isActive = settings.fontScale === fs.id;
                  const fLabel = ts(fs.label);
                  return (
                    <button
                      key={fs.id}
                      type="button"
                      onClick={() => updateField('fontScale', fs.id, fLabel)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                        isActive
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      {fLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">
                {t('settingsReduceMotionTitle')}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                {t('settingsReduceMotionDesc')}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.reduceMotion}
              onClick={() => updateField('reduceMotion', !settings.reduceMotion)}
              className={`min-w-[64px] min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer shrink-0 ${
                settings.reduceMotion
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-400'
              }`}
            >
              {settings.reduceMotion ? t('settingsSwitchOn') : t('settingsSwitchOff')}
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="text-zinc-300">
              <span className="font-semibold text-white">{t('settingsLivePreviewLabel')} </span>
              {t('settingsThemeWord')} {currentSurface ? ts(currentSurface.label) : ''} ·{' '}
              {t('settingsColorWord')} {currentAccent ? ts(currentAccent.label) : ''} ·{' '}
              {t('settingsTextWord')} {currentFont ? ts(currentFont.label) : ''}
            </div>
            <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold text-white ak-brand-btn">
              {t('settingsButtonPreview')}
            </span>
          </div>
        </div>

        {/* 6. Data, Backup & Progress Management */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3.5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400">
                <BookMarked className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {t('settingsSec4Title')}
                </h3>
                <p className="text-xs text-zinc-400 tabular-nums">
                  {t('homeChaptersCompleted')}: {completedChapters.length}/{CHAPTERS.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-emerald-200 bg-emerald-950/40 border border-emerald-700/60 hover:border-emerald-400 hover:text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>{t('settingsBackupDownloadBtn')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{t('settingsChaptersResetTitle')}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  {t('settingsChaptersResetDesc')}
                </p>
              </div>
              {confirmAction === 'chapters' ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => executeConfirmedReset('chapters')}
                    className="flex-1 min-h-[36px] px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    {t('settingsConfirmBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="min-h-[36px] px-2.5 py-1 text-xs text-zinc-300 bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    {t('settingsCancelShort')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAction('chapters')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-950/30 border border-red-900/60 hover:bg-red-950/60 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t('settingsChaptersClearBtn')}</span>
                </button>
              )}
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{t('settingsQuizResetTitle')}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  {t('settingsQuizResetDesc')}
                </p>
              </div>
              {confirmAction === 'quizHistory' ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => executeConfirmedReset('quizHistory')}
                    className="flex-1 min-h-[36px] px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    {t('settingsConfirmBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="min-h-[36px] px-2.5 py-1 text-xs text-zinc-300 bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    {t('settingsCancelShort')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAction('quizHistory')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-950/30 border border-red-900/60 hover:bg-red-950/60 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t('settingsQuizClearBtn')}</span>
                </button>
              )}
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{t('settingsTasksResetTitle')}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  {t('settingsTasksResetDesc')}
                </p>
              </div>
              {confirmAction === 'tasks' ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => executeConfirmedReset('tasks')}
                    className="flex-1 min-h-[36px] px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    {t('settingsConfirmBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="min-h-[36px] px-2.5 py-1 text-xs text-zinc-300 bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    {t('settingsCancelShort')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmAction('tasks')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-950/30 border border-red-900/60 hover:bg-red-950/60 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('settingsTasksClearBtn')}</span>
                </button>
              )}
            </div>
          </div>

          <p className="text-xs text-zinc-500">
            {t('settingsFooterNote')} ({DEFAULT_STUDENT_SETTINGS.boardName === settings.boardName ? ts(settings.boardName) : ts(settings.boardName)})
          </p>
        </div>
      </div>
    </section>
  );
}
