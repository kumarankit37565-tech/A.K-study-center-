import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Download, MoreVertical, MonitorSmartphone, Share, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PWAInstallContextValue {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isBannerVisible: boolean;
  dismissBannerForVisit: () => void;
  openInstallGuide: () => void;
  install: () => Promise<boolean>;
  triggerInstall: () => Promise<void>;
}

const PWAInstallContext = createContext<PWAInstallContextValue | null>(null);

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
    document.referrer.startsWith('android-app://')
  );
}

export function PWAInstallProvider({ children }: { children: ReactNode }) {
  const { lang, tc } = useI18n();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandaloneMode());
  const [isIOS, setIsIOS] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  useEffect(() => {
    const syncStandalone = () => {
      const standalone = detectStandaloneMode();
      setIsInstalled(standalone);
      if (standalone) {
        setIsBannerVisible(false);
        setIsGuideOpen(false);
      }
    };

    syncStandalone();

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const mq = window.matchMedia('(display-mode: standalone)');
    const handleDisplayChange = () => syncStandalone();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleDisplayChange);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setIsBannerVisible(false);
      setIsGuideOpen(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Show the install notification on every fresh visit until the app is installed
    // (intentionally not permanently dismissed in localStorage)
    let bannerTimer: number | undefined;
    if (!detectStandaloneMode()) {
      bannerTimer = window.setTimeout(() => {
        if (!detectStandaloneMode()) {
          setIsBannerVisible(true);
        }
      }, 450);
    }

    return () => {
      if (bannerTimer) window.clearTimeout(bannerTimer);
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', handleDisplayChange);
      }
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!isGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isGuideOpen]);

  const install = useCallback(async () => {
    if (!deferredPrompt) return false;
    const promptEvent = deferredPrompt;
    setDeferredPrompt(null);
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setIsBannerVisible(false);
        setIsGuideOpen(false);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [deferredPrompt]);

  const triggerInstall = useCallback(async () => {
    if (isInstalled) return;
    if (deferredPrompt) {
      await install();
      return;
    }
    setIsGuideOpen(true);
  }, [deferredPrompt, install, isInstalled]);

  const dismissBannerForVisit = useCallback(() => {
    setIsBannerVisible(false);
  }, []);

  const openInstallGuide = useCallback(() => {
    setIsGuideOpen(true);
  }, []);

  const value = useMemo<PWAInstallContextValue>(
    () => ({
      isInstallable: Boolean(deferredPrompt),
      isInstalled,
      isIOS,
      isBannerVisible,
      dismissBannerForVisit,
      openInstallGuide,
      install,
      triggerInstall,
    }),
    [
      deferredPrompt,
      isInstalled,
      isIOS,
      isBannerVisible,
      dismissBannerForVisit,
      openInstallGuide,
      install,
      triggerInstall,
    ]
  );

  const guideTitle =
    lang === 'en'
      ? 'Install A.K Study Center'
      : lang === 'ur'
        ? 'A.K Study Center ایپ انسٹال کریں'
        : tc('A.K Study Center ऐप इंस्टॉल करें');

  const guideSubtitle =
    lang === 'en'
      ? 'Install it on your home screen or desktop for faster access and offline study.'
      : lang === 'ur'
        ? 'تیز رفتار اور آف لائن مطالعے کے لیے اسے اپنے موبائل یا کمپیوٹر میں انسٹال کریں۔'
        : tc('ऑफ़लाइन पढ़ाई और तेज़ अनुभव के लिए इसे अपने फ़ोन या कंप्यूटर में डाउनलोड करें।');

  return (
    <PWAInstallContext.Provider value={value}>
      {children}

      {isGuideOpen && !isInstalled && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setIsGuideOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-zinc-900 border border-amber-500/50 p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/pwa-192x192.png"
                  alt="A.K Study Center"
                  className="w-11 h-11 rounded-xl border border-amber-400/50 shrink-0"
                />
                <div className="min-w-0">
                  <h3
                    id="pwa-install-guide-title"
                    className="text-base font-bold text-white leading-snug"
                  >
                    {guideTitle}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5 leading-snug">
                    {guideSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsGuideOpen(false)}
                aria-label={lang === 'en' ? 'Close' : tc('बंद करें')}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {deferredPrompt && (
              <button
                type="button"
                onClick={() => void install()}
                className="w-full min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Install Now'
                    : lang === 'ur'
                      ? 'ابھی انسٹال کریں'
                      : tc('अभी इंस्टॉल करें')}
                </span>
              </button>
            )}

            {isIOS ? (
              <div className="space-y-2.5 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <p className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    {lang === 'en' ? (
                      <>
                        Tap the <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> button in Safari.
                      </>
                    ) : lang === 'ur' ? (
                      <>
                        Safari میں <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> بٹن دبائیں۔
                      </>
                    ) : (
                      <>
                        {tc('Safari में नीचे')}{' '}
                        <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> {tc('बटन दबाएं।')}
                      </>
                    )}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    {lang === 'en' ? (
                      <>
                        Scroll down and tap <strong>Add to Home Screen</strong>.
                      </>
                    ) : lang === 'ur' ? (
                      <>
                        نیچے اسکرول کریں اور <strong>Add to Home Screen</strong> پر ٹیپ کریں۔
                      </>
                    ) : (
                      <>
                        {tc('नीचे स्क्रॉल करें और')} <strong>Add to Home Screen</strong>{' '}
                        {tc('चुनें, फिर Add दबाएं।')}
                      </>
                    )}
                  </span>
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                    <MoreVertical className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Android (Chrome / Edge)'
                        : lang === 'ur'
                          ? 'موبائل (Chrome / Edge)'
                          : tc('मोबाइल (Chrome / Edge)')}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-300">
                    {lang === 'en'
                      ? 'Tap the three dots (⋮) in the top-right corner, then choose "Install app" or "Add to Home screen".'
                      : lang === 'ur'
                        ? 'اوپر دائیں طرف تین نقطوں (⋮) پر کلک کریں اور "Install app" یا "Add to Home screen" منتخب کریں۔'
                        : tc(
                            'ऊपर दाईं ओर तीन बिंदु (⋮) पर टैप करें और "Install app" या "Add to Home screen" चुनें।'
                          )}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <p className="text-xs font-semibold text-sky-300 flex items-center gap-1.5">
                    <MonitorSmartphone className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Computer / Laptop'
                        : lang === 'ur'
                          ? 'کمپیوٹر / لیپ ٹاپ'
                          : tc('कंप्यूटर / लैपटॉप')}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-300">
                    {lang === 'en'
                      ? 'Click the Install icon inside the browser address bar at the top, then click "Install".'
                      : lang === 'ur'
                        ? 'اوپر ایڈریس بار میں موجود Install آئیکن پر کلک کر کے "Install" دبائیں।'
                        : tc(
                            'ब्राउज़र के ऊपर एड्रेस बार में दिख रहे Install आइकन पर क्लिक करें और "Install" दबाएं।'
                          )}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsGuideOpen(false)}
              className="w-full min-h-[40px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100 transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Got it' : lang === 'ur' ? 'ٹھیک ہے' : tc('ठीक है')}
            </button>
          </div>
        </div>
      )}
    </PWAInstallContext.Provider>
  );
}

export function usePWAInstallContext(): PWAInstallContextValue {
  const ctx = useContext(PWAInstallContext);
  if (!ctx) {
    throw new Error('usePWAInstallContext must be used inside PWAInstallProvider');
  }
  return ctx;
}
