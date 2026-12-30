import {
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Home,
  UserCheck,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export type AppPage = 'home' | 'subjects' | 'lab' | 'quiz' | 'planner' | 'settings' | 'ai';

interface BottomNavProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const TABS: {
  id: AppPage;
  labelKey: 'navLab' | 'navSubjects' | 'navHome' | 'navQuiz' | 'navPlanner';
  shortKey?: 'navLab';
  icon: typeof Home;
  isCenter?: boolean;
  activeText: string;
  activeBg: string;
  topBar: string;
}[] = [
  {
    id: 'lab',
    labelKey: 'navLab',
    icon: FlaskConical,
    activeText: 'text-cyan-400',
    activeBg: 'bg-cyan-950/40',
    topBar: 'bg-cyan-400',
  },
  {
    id: 'subjects',
    labelKey: 'navSubjects',
    icon: BookOpen,
    activeText: 'text-sky-400',
    activeBg: 'bg-sky-950/40',
    topBar: 'bg-sky-400',
  },
  {
    id: 'home',
    labelKey: 'navHome',
    icon: Home,
    isCenter: true,
    activeText: 'text-amber-400',
    activeBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    topBar: 'bg-amber-400',
  },
  {
    id: 'quiz',
    labelKey: 'navQuiz',
    icon: ClipboardCheck,
    activeText: 'text-violet-400',
    activeBg: 'bg-violet-950/40',
    topBar: 'bg-violet-400',
  },
  {
    id: 'planner',
    labelKey: 'navPlanner',
    icon: UserCheck,
    activeText: 'text-emerald-400',
    activeBg: 'bg-emerald-950/40',
    topBar: 'bg-emerald-400',
  },
];

export function BottomNav({ activePage, onNavigate }: BottomNavProps) {
  const { t, lang } = useI18n();

  return (
    <nav
      aria-label={t('navBottomAria')}
      className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950 border-t border-zinc-800 shadow-[0_-6px_22px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-3xl mx-auto px-2 h-16 grid grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          const label =
            tab.id === 'lab' && lang === 'hi'
              ? 'लैब'
              : t(tab.labelKey);

          if (tab.isCenter) {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={t('navHome')}
                className="relative flex flex-col items-center justify-center min-h-[48px] px-1 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-150 ${
                    isActive
                      ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-zinc-950 shadow-md shadow-amber-950/60'
                      : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" strokeWidth={2.2} />
                </span>
                <span
                  className={`text-[10px] leading-tight mt-0.5 whitespace-nowrap shrink-0 ${
                    isActive ? 'font-semibold text-amber-400' : 'font-medium text-zinc-400'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[48px] px-1 py-1.5 rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? `${tab.activeText} ${tab.activeBg}`
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 ${tab.topBar} rounded-full`}
                />
              )}
              <Icon
                className="w-[22px] h-[22px] shrink-0"
                strokeWidth={isActive ? 2.3 : 1.75}
              />
              <span
                className={`text-[11px] leading-tight mt-1 whitespace-nowrap shrink-0 truncate max-w-full ${
                  isActive ? `font-semibold ${tab.activeText}` : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
