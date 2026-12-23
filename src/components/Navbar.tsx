import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  AtSign,
  CloudCheck,
  LogOut,
  Mail,
  Maximize2,
  RefreshCw,
  Search,
  SlidersHorizontal,
  User,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { StudentAccountProfile } from '../utils/accountSync';
import {
  GlobalSearchAction,
  GlobalSearchResult,
  searchEntireApp,
} from '../utils/globalSearch';
import { AppPage } from './BottomNav';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  onSelectSearchResult: (action: GlobalSearchAction) => void;
  canGoBack: boolean;
  backLabel?: string;
  onGoBack: () => void;
  onToggleProjectFullscreen?: () => void;
  activeProfile: StudentAccountProfile;
  syncStatus: 'synced' | 'syncing' | 'local';
  onLogout: () => void;
}

const DESKTOP_LINKS: {
  id: AppPage;
  labelKey: 'navLab' | 'navHome' | 'navSubjects' | 'navAiTutor' | 'navPlanner';
  activeClass: string;
}[] = [
  { id: 'lab', labelKey: 'navLab', activeClass: 'border-cyan-400 text-cyan-300 font-semibold' },
  { id: 'home', labelKey: 'navHome', activeClass: 'border-amber-400 text-amber-300 font-semibold' },
  { id: 'subjects', labelKey: 'navSubjects', activeClass: 'border-sky-400 text-sky-300 font-semibold' },
  { id: 'ai', labelKey: 'navAiTutor', activeClass: 'border-amber-400 text-amber-300 font-semibold' },
  { id: 'planner', labelKey: 'navPlanner', activeClass: 'border-emerald-400 text-emerald-300 font-semibold' },
];

const ACCENT_CLASSES: Record<GlobalSearchResult['accent'], string> = {
  sky: 'text-sky-300',
  amber: 'text-amber-300',
  emerald: 'text-emerald-300',
  cyan: 'text-cyan-300',
  violet: 'text-violet-300',
  rose: 'text-rose-300',
};

export function Navbar({
  activePage,
  onNavigate,
  onSelectSearchResult,
  canGoBack,
  backLabel,
  onGoBack,
  onToggleProjectFullscreen,
  activeProfile,
  syncStatus,
  onLogout,
}: NavbarProps) {
  const { lang, t, tc, tSubject, tChapterTitle } = useI18n();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isProfileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsProfileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isProfileOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchEntireApp(searchQuery, { t, tc, tSubject, tChapterTitle }, 24);
  }, [searchQuery, t, tc, tSubject, tChapterTitle]);

  const handleChooseResult = (result: GlobalSearchResult) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    onSelectSearchResult(result.action);
  };

  const searchPlaceholder =
    lang === 'en'
      ? 'Search whole app...'
      : lang === 'ur'
        ? 'ایپ میں تلاش کریں...'
        : tc('पूरे ऐप में खोजें...');

  const trimmedName = activeProfile.name.trim();
  const firstLetter =
    (trimmedName ? Array.from(trimmedName)[0] : Array.from(activeProfile.email)[0] || 'A').toUpperCase();

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-950 shadow-[0_6px_22px_rgba(0,0,0,0.48)]">
        <header className="border-b border-zinc-800/90">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
            {/* Zone 1: Brand Emblem + Single-Line Styled Wordmark */}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-2 sm:gap-3 py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white p-[1.5px] ring-2 ring-amber-400/80 shadow-[0_0_16px_rgba(245,158,11,0.32)] group-hover:ring-amber-300 group-hover:shadow-[0_0_22px_rgba(249,115,22,0.55)] group-hover:scale-105 transition-all duration-200 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/9ac8f64c-644e-42c7-82b0-d304b9f6ef57_5ac5db21.jpeg"
                  alt="A.K Study Center"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full scale-[1.06]"
                />
              </span>
              <span className="text-base sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0">
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                  A.K
                </span>{' '}
                <span className="text-white group-hover:text-amber-50 transition-colors">
                  Study Center
                </span>
              </span>
            </button>

            {/* Zone 2: 5 clean single-line navigation links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              {DESKTOP_LINKS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-1 px-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                      isActive
                        ? item.activeClass
                        : 'border-transparent hover:border-zinc-600 hover:text-zinc-100'
                    }`}
                  >
                    {t(item.labelKey)}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: PWA Install Button + Circular User Initial Profile Avatar Button */}
            <div className="flex items-center gap-2 shrink-0">
              <PWAInstallButton />
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                aria-expanded={isProfileOpen}
                aria-label={`${t('profileActiveTitle')} — ${activeProfile.name}`}
                title={activeProfile.name}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-zinc-950 font-extrabold text-base sm:text-lg ring-2 ring-amber-300/75 hover:ring-white shadow-[0_0_16px_rgba(245,158,11,0.38)] hover:scale-105 active:scale-95 transition-all duration-150 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span aria-hidden="true">{firstLetter}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Fixed Back Arrow, Global Search, Settings & Fullscreen Utility Strip */}
        <div className="border-b border-zinc-800/80 bg-zinc-950/95">
          <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={onGoBack}
              disabled={!canGoBack}
              aria-label={backLabel ? `${t('navBack')}: ${backLabel}` : t('navBackAria')}
              className={`group inline-flex items-center gap-1.5 sm:gap-2 min-h-[36px] px-2 sm:px-3 py-1 rounded-lg border text-xs sm:text-sm font-medium transition-all duration-150 shrink-0 ${
                canGoBack
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-100 hover:border-amber-400/70 hover:bg-zinc-800/90 active:scale-[0.98] cursor-pointer shadow-sm'
                  : 'bg-zinc-950 border-zinc-800/60 text-zinc-500 cursor-not-allowed opacity-70'
              }`}
            >
              <span
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                  canGoBack
                    ? 'bg-amber-500/15 text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950'
                    : 'bg-zinc-900 text-zinc-600'
                }`}
              >
                <ArrowLeft
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 ${
                    canGoBack ? 'group-hover:-translate-x-0.5' : ''
                  }`}
                  strokeWidth={2.4}
                />
              </span>
              <span className="whitespace-nowrap shrink-0">
                {t('navBack')}
              </span>
              {canGoBack && backLabel && (
                <>
                  <span aria-hidden="true" className="hidden md:inline text-zinc-600 shrink-0">
                    ·
                  </span>
                  <span className="hidden md:inline text-amber-300 font-semibold whitespace-nowrap truncate max-w-[140px]">
                    {backLabel}
                  </span>
                </>
              )}
            </button>

            {/* Right Cluster: Word-by-Word App Search Box Right Beside Settings + Fullscreen */}
            <div
              ref={searchContainerRef}
              className="relative flex items-center justify-end gap-1.5 sm:gap-2 flex-1 min-w-0"
            >
              <div className="relative flex-1 min-w-[120px] max-w-[270px] sm:max-w-[340px]">
                <Search
                  className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      e.preventDefault();
                      handleChooseResult(searchResults[0]);
                    }
                  }}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  className="w-full min-h-[36px] pl-8 pr-7 py-1 text-xs sm:text-sm text-white bg-zinc-900 border border-zinc-700/90 rounded-lg placeholder:text-zinc-400 focus:outline-none focus:border-amber-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label={t('settingsCancelShort')}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('settings')}
                aria-current={activePage === 'settings' ? 'page' : undefined}
                className={`inline-flex items-center gap-1 sm:gap-1.5 min-h-[36px] px-2 sm:px-3 py-1 rounded-lg border text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'settings'
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                    : 'bg-emerald-950/35 border-emerald-700/60 text-emerald-200 hover:border-emerald-400 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span>{t('navSettings')}</span>
              </button>

              {onToggleProjectFullscreen && (
                <button
                  type="button"
                  onClick={onToggleProjectFullscreen}
                  aria-label={t('fullscreenViewAria')}
                  title={t('fullscreenBtn')}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2 sm:px-2.5 py-1 rounded-lg border text-xs sm:text-sm font-semibold bg-cyan-950/40 border-cyan-700/60 text-cyan-200 hover:border-cyan-400 hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="hidden md:inline">{t('fullscreenBtn')}</span>
                </button>
              )}

              {/* Live Word-by-Word Global Search Results Panel */}
              {isSearchOpen && searchQuery.trim().length > 0 && (
                <div
                  role="listbox"
                  aria-label={searchPlaceholder}
                  className="fixed left-2 right-2 sm:left-auto sm:right-6 lg:right-8 top-[106px] sm:top-[114px] sm:w-[460px] md:w-[540px] max-h-[70vh] overflow-y-auto z-[75] rounded-2xl bg-zinc-900 border border-zinc-700/90 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                >
                  <div className="sticky top-0 z-10 px-3.5 py-2.5 bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-300">
                      {searchResults.length > 0
                        ? `${searchResults.length} ${
                            lang === 'en' ? 'matches found' : tc('परिणाम मिले')
                          }`
                        : lang === 'en'
                          ? 'No match found'
                          : tc('कोई परिणाम नहीं मिला')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsSearchOpen(false)}
                      className="text-xs text-zinc-400 hover:text-white px-2 py-0.5 rounded bg-zinc-800 cursor-pointer"
                    >
                      {t('settingsCancelShort')}
                    </button>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="p-6 text-center text-xs sm:text-sm text-zinc-400">
                      {lang === 'en'
                        ? `Nothing matched "${searchQuery}". Try typing chapter name, formula, mirror, lens, or topic.`
                        : tc(
                            `"${searchQuery}" से मिलता-जुलता कोई विषय, अध्याय, सूत्र या प्रयोग नहीं मिला। कोई अन्य शब्द लिखें।`
                          )}
                    </div>
                  ) : (
                    <div className="divide-y divide-zinc-800/80">
                      {searchResults.map((res) => (
                        <button
                          key={res.id}
                          type="button"
                          role="option"
                          aria-selected={false}
                          onClick={() => handleChooseResult(res)}
                          className="w-full px-3.5 py-2.5 text-start hover:bg-zinc-800/75 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-[11px] font-semibold mb-0.5">
                              <span className={`${ACCENT_CLASSES[res.accent]} truncate`}>
                                {res.categoryLabel}
                              </span>
                              {res.badge && (
                                <span className="text-zinc-400 font-mono shrink-0">
                                  · {res.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-1">
                              {res.title}
                            </p>
                            <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug line-clamp-1 mt-0.5">
                              {res.subtitle}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0 mt-2" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Circular Avatar Tap Details Popover / Modal */}
      {isProfileOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm flex items-start justify-center sm:justify-end pt-16 sm:pt-[70px] px-3 sm:px-6"
          onClick={() => setIsProfileOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="navbar-profile-modal-title"
        >
          <div
            className="w-full max-w-sm bg-zinc-900 border border-zinc-700/90 rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Circular Initial + Close */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-zinc-950 font-extrabold text-lg flex items-center justify-center shrink-0 ring-2 ring-amber-300/60">
                  {firstLetter}
                </div>
                <div className="min-w-0">
                  <h2
                    id="navbar-profile-modal-title"
                    className="text-sm sm:text-base font-bold text-white truncate"
                  >
                    {t('profileActiveTitle')}
                  </h2>
                  <p className="text-[11px] font-medium flex items-center gap-1 mt-0.5">
                    {syncStatus === 'syncing' ? (
                      <>
                        <RefreshCw className="w-3 h-3 text-amber-400 animate-spin shrink-0" />
                        <span className="text-amber-300">{t('profileSyncSyncing')}</span>
                      </>
                    ) : syncStatus === 'synced' ? (
                      <>
                        <CloudCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="text-emerald-300">{t('profileSyncSynced')}</span>
                      </>
                    ) : (
                      <>
                        <CloudCheck className="w-3 h-3 text-sky-400 shrink-0" />
                        <span className="text-sky-300">{t('profileSyncLocal')}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                aria-label={t('settingsCancelShort')}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Logged-in Details Entered by User */}
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center gap-3">
                <User className="w-4 h-4 text-sky-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-400">{t('profileNameField')}</p>
                  <p className="text-sm font-bold text-white truncate">{activeProfile.name}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center gap-3">
                <AtSign className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-400">{t('profileUsernameField')}</p>
                  <p dir="ltr" className="text-sm font-bold font-mono text-white truncate">
                    @{activeProfile.username}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-400">{t('profileEmailField')}</p>
                  <p dir="ltr" className="text-sm font-semibold font-mono text-white truncate">
                    {activeProfile.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  onNavigate('settings');
                }}
                className="min-h-[40px] px-3 py-2 text-xs font-semibold text-white ak-brand-btn rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t('navSettings')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  onLogout();
                }}
                className="min-h-[40px] px-3 py-2 text-xs font-semibold text-amber-200 bg-amber-950/40 border border-amber-700/60 hover:border-amber-400 hover:text-white rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{t('profileLogoutBtn')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
