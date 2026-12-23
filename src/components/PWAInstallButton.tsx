import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { lang, tc } = useI18n();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const installLabel =
    lang === 'en' ? 'Install App' : lang === 'ur' ? 'ایپ انسٹال' : tc('ऐप इंस्टॉल');

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        aria-label={installLabel}
        className="inline-flex items-center gap-1.5 min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/70 text-amber-300 hover:bg-amber-400 hover:text-zinc-950 text-xs font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{installLabel}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={installLabel}
          className="inline-flex items-center gap-1.5 min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/70 text-amber-300 hover:bg-amber-400 hover:text-zinc-950 text-xs font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{installLabel}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
            onClick={() => setShowIOSGuide(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-guide-title"
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-zinc-700/90 p-5 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <h3
                  id="ios-pwa-guide-title"
                  className="text-base font-bold text-white"
                >
                  {lang === 'en'
                    ? 'Install A.K Study Center'
                    : lang === 'ur'
                      ? 'iPhone / iPad پر ایپ انسٹال کریں'
                      : tc('iPhone / iPad पर ऐप इंस्टॉल करें')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                <p className="flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    {lang === 'en' ? (
                      <>
                        Tap the <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> button in Safari toolbar.
                      </>
                    ) : lang === 'ur' ? (
                      <>
                        Safari ٹول بار میں <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> بٹن دبائیں۔
                      </>
                    ) : (
                      <>
                        {tc('Safari टूलबार में')}{' '}
                        <Share className="inline w-3.5 h-3.5 text-sky-400 mx-0.5" />{' '}
                        <strong>Share</strong> {tc('बटन दबाएं।')}
                      </>
                    )}
                  </span>
                </p>
                <p className="flex items-start gap-2">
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
                        {tc('नीचे स्क्रॉल करें और')}{' '}
                        <strong>Add to Home Screen</strong> {tc('पर टैप करें।')}
                      </>
                    )}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[40px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100 transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Close' : lang === 'ur' ? 'بند کریں' : tc('बंद करें')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
