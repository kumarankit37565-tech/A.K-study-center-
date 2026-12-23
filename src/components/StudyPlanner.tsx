import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FlaskConical,
  Plus,
  SlidersHorizontal,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/curriculum';
import { getSubjectColor } from '../data/subjectColors';
import { StudentSettings } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { StudentAccountProfile } from '../utils/accountSync';

interface StudyTask {
  id: string;
  subject: string;
  title: string;
  minutes: number;
  done: boolean;
}

interface QuizAttemptRecord {
  id: string;
  subject: string;
  score: number;
  total: number;
  percentage: number;
  dateLabel: string;
}

interface StudyPlannerProps {
  completedChapters: string[];
  settings?: StudentSettings;
  activeProfile?: StudentAccountProfile | null;
  onStartMockTest: () => void;
  onOpenLab: () => void;
  onOpenSettings?: () => void;
}

const TASKS_STORAGE_KEY = 'ak_study_center_tasks_hi_v1';
const HISTORY_STORAGE_KEY = 'ak_study_center_quiz_history_v1';

const DEFAULT_TASKS: StudyTask[] = [
  {
    id: 't1',
    subject: 'गणित',
    title: 'द्विघात समीकरण के 10 इबारती प्रश्नों का अभ्यास (प्रश्नावली 4.3)',
    minutes: 45,
    done: false,
  },
  {
    id: 't2',
    subject: 'विज्ञान',
    title: 'अवतल दर्पण के किरण आरेख एवं चिह्न परिपाटी का दोहराव',
    minutes: 30,
    done: true,
  },
  {
    id: 't3',
    subject: 'सामाजिक विज्ञान',
    title: 'भारत के मानचित्र पर कांग्रेस अधिवेशन एवं दांडी केंद्र चिह्नित करना',
    minutes: 25,
    done: false,
  },
];

export function StudyPlanner({
  completedChapters,
  settings,
  activeProfile,
  onStartMockTest,
  onOpenLab,
  onOpenSettings,
}: StudyPlannerProps) {
  const { t, tc, tSubject } = useI18n();

  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    try {
      const raw = localStorage.getItem(TASKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });

  const quizHistory = useMemo<QuizAttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  const [subject, setSubject] = useState<string>('गणित');
  const [title, setTitle] = useState<string>('');
  const [minutes, setMinutes] = useState<number>(30);
  const [taskFilter, setTaskFilter] = useState<'all' | 'pending' | 'done'>('all');

  const persistTasks = (next: StudyTask[]) => {
    setTasks(next);
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('ak-account-sync-needed'));
    } catch {
      // ignore storage errors
    }
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const newTask: StudyTask = {
      id: `${Date.now()}`,
      subject,
      title: trimmed,
      minutes: Math.max(10, Math.min(180, minutes)),
      done: false,
    };

    persistTasks([newTask, ...tasks]);
    setTitle('');
  };

  const toggleTask = (id: string) => {
    persistTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const deleteTask = (id: string) => {
    persistTasks(tasks.filter((task) => task.id !== id));
  };

  const visibleTasks = useMemo(() => {
    if (taskFilter === 'pending') return tasks.filter((task) => !task.done);
    if (taskFilter === 'done') return tasks.filter((task) => task.done);
    return tasks;
  }, [tasks, taskFilter]);

  const plannedMinutes = tasks
    .filter((task) => !task.done)
    .reduce((sum, task) => sum + task.minutes, 0);

  const completedTasksCount = tasks.filter((task) => task.done).length;
  const overallChapterPct =
    CHAPTERS.length > 0
      ? Math.round((completedChapters.length / CHAPTERS.length) * 100)
      : 0;

  const displayName =
    activeProfile?.name?.trim() || settings?.studentName?.trim() || '';
  const localizedBoard = tc(settings?.boardName || 'A.K Study Center');

  const translateTaskSubject = (rawSubject: string) => {
    const found = SUBJECTS.find((s) => s.name === rawSubject || s.id === rawSubject);
    return found ? tSubject(found.id).name : tc(rawSubject);
  };

  return (
    <section id="planner" className="py-10 lg:py-14 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Student Progress Profile Summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-emerald-400 mb-1">
              {displayName
                ? `${displayName} · ${localizedBoard}`
                : `${t('plannerKickerDefault')} · ${localizedBoard}`}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('plannerTitle')}
            </h2>

            {activeProfile && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 font-medium">
                  <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>{activeProfile.name}</span>
                  <span className="font-mono text-amber-400" dir="ltr">
                    @{activeProfile.username}
                  </span>
                </span>
                <span
                  className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-sky-300"
                  dir="ltr"
                >
                  {activeProfile.email}
                </span>
              </div>
            )}

            <p className="text-sm text-zinc-300 mt-2 tabular-nums">
              {t('plannerBoardTarget')} {settings?.targetScorePct ?? 90}% ·{' '}
              {t('plannerDailyTarget')} {settings?.dailyStudyMinutes ?? 90}{' '}
              {t('settingsMinuteFull')}
            </p>
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="mt-3 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-emerald-200 bg-emerald-950/35 border border-emerald-700/60 hover:border-emerald-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('plannerEditProfileBtn')}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-zinc-800">
            <div>
              <p className="text-xs text-zinc-400">{t('plannerChaptersDoneStat')}</p>
              <p className="text-xl sm:text-2xl font-bold text-sky-400 tabular-nums">
                {completedChapters.length}/{CHAPTERS.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">{t('plannerSyllabusPctStat')}</p>
              <p className="text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums">
                {overallChapterPct}%
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">{t('plannerTodayGoalsStat')}</p>
              <p className="text-xl sm:text-2xl font-bold text-amber-400 tabular-nums">
                {completedTasksCount}/{tasks.length}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Subject Syllabus Completion Matrix */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-1">
              {t('plannerSubjectMatrixTitle')}
            </h3>
            <p className="text-xs text-zinc-400 mb-5">
              {t('plannerSubjectMatrixDesc')}
            </p>

            <div className="space-y-4">
              {SUBJECTS.map((subj) => {
                const total = CHAPTERS.filter((c) => c.subjectId === subj.id).length;
                const done = CHAPTERS.filter(
                  (c) => c.subjectId === subj.id && completedChapters.includes(c.id)
                ).length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                const clr = getSubjectColor(subj.id);

                return (
                  <div key={subj.id}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-zinc-200">
                        {tSubject(subj.id).name}
                      </span>
                      <span className={`text-xs font-mono ${clr.text} tabular-nums`}>
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${clr.progressBar} rounded-full transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mock Test & Online Lab Hub */}
            <div className="mt-6 pt-6 border-t border-zinc-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-white">
                  {t('plannerMockLabTitle')}
                </h4>
                {quizHistory.length > 0 && (
                  <span className="text-xs font-mono text-amber-400 tabular-nums">
                    {t('plannerLastScorePrefix')} {quizHistory[0].score}/
                    {quizHistory[0].total} ({quizHistory[0].percentage}%)
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {quizHistory.length > 0
                  ? `${quizHistory.length} · ${t('plannerSubjectMatrixDesc')}`
                  : t('quizMixedDesc')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onStartMockTest}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-white bg-violet-600 rounded-lg hover:bg-violet-700 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>{t('plannerStartMockBtn')}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenLab}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-cyan-200 bg-cyan-950/40 border border-cyan-700/60 rounded-lg hover:border-cyan-400 hover:text-white transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4 text-cyan-400" />
                  <span>{t('plannerOpenLabBtn')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Daily Study Goals */}
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="text-base font-bold text-white">
                  {t('plannerTodayListTitle')}
                </h3>
                <p className="text-xs text-zinc-400 tabular-nums mt-0.5">
                  {t('plannerRemainingTimePrefix')} {plannedMinutes}{' '}
                  {t('settingsMinuteFull')}
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-lg">
                {(
                  [
                    { id: 'all', label: t('plannerFilterAll') },
                    { id: 'pending', label: t('plannerFilterPending') },
                    { id: 'done', label: t('plannerFilterDone') },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTaskFilter(tab.id)}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      taskFilter === tab.id
                        ? 'bg-emerald-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleAddTask}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 mb-5"
            >
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                aria-label={t('quizConfigSummarySubject')}
                className="sm:col-span-3 min-h-[42px] px-3 py-2 text-xs sm:text-sm bg-zinc-950 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {tSubject(s.id).name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('plannerTaskPlaceholder')}
                aria-label={t('plannerTaskPlaceholder')}
                className="sm:col-span-5 min-h-[42px] px-3.5 py-2 text-sm bg-zinc-950 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
              />

              <div className="sm:col-span-2 flex items-center gap-1.5">
                <input
                  type="number"
                  min={10}
                  max={180}
                  step={5}
                  value={minutes}
                  onChange={(e) => setMinutes(Number(e.target.value))}
                  aria-label={t('settingsMinuteFull')}
                  className="w-full min-h-[42px] px-2.5 py-2 text-sm font-mono bg-zinc-950 border border-zinc-700 rounded-lg text-white tabular-nums focus:outline-none focus:border-emerald-500"
                />
                <span className="text-xs text-zinc-400 shrink-0">
                  {t('settingsMinuteShort')}
                </span>
              </div>

              <button
                type="submit"
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 min-h-[42px] px-3 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>{t('plannerAddBtn')}</span>
              </button>
            </form>

            {visibleTasks.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-zinc-700 rounded-lg">
                <p className="text-sm font-medium text-zinc-200">
                  {t('plannerEmptyTitle')}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {t('plannerEmptyDesc')}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl bg-zinc-950">
                {visibleTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3.5 flex items-center justify-between gap-3 hover:bg-zinc-900/70 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className="flex items-start gap-3 text-start flex-1 min-w-0 cursor-pointer"
                    >
                      {task.done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium break-words ${
                            task.done ? 'line-through text-zinc-500' : 'text-zinc-100'
                          }`}
                        >
                          {tc(task.title)}
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                          {translateTaskSubject(task.subject)} · {task.minutes}{' '}
                          {t('settingsMinuteFull')} ·{' '}
                          {task.done ? t('plannerFilterDone') : t('plannerFilterPending')}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      aria-label={task.title}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-950/50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
