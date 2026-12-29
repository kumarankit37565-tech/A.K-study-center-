import { Download, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallBanner({
  hasTopNavbar = true,
}: {
  hasTopNavbar?: boolean;
}) {
  const { lang, tc } = useI18n();
  const { isInstalled, isBannerVisible, dismissBannerForVisit, triggerInstall } =
    usePWAInstall();

  if (isInstalled || !isBannerVisible) {
    return null;
  }

  const title =
    lang === 'en'
      ? 'Install A.K Study Center App'
      : lang === 'ur'
        ? 'A.K Study Center ایپ ڈاؤن لوڈ کریں'
        : tc('A.K Study Center ऐप डाउनलोड करें');

  const desc =
    lang === 'en'
      ? 'Install for offline study and instant one-tap launch.'
      : lang === 'ur'
        ? 'آف لائن مطالعہ اور تیز رسائی کے لیے ابھی انسٹال کریں۔'
        : tc('ऑफ़लाइन पढ़ाई और तेज़ अनुभव के लिए इसे अपने फ़ोन में इंस्टॉल करें।');

  const installBtnText =
    lang === 'en' ? 'Install' : lang === 'ur' ? 'انسٹال کریں' : tc('इंस्टॉल करें');

  const laterBtnText =
    lang === 'en' ? 'Later' : lang === 'ur' ? 'بعد میں' : tc('बाद में');

  const positionClass = hasTopNavbar
    ? 'top-[112px] sm:top-[120px]'
    : 'top-3 sm:top-5';

  return (
    <div
      role="region"
      aria-label={title}
      className={`fixed ${positionClass} left-3 right-3 sm:left-auto sm:right-6 sm:w-[400px] z-[65] rounded-2xl bg-zinc-900/95 border border-amber-400/70 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.75)] p-3.5 sm:p-4`}
    >
      <div className="flex items-start gap-3">
        <img
          src="/pwa-192x192.png"
          alt="A.K Study Center"
          className="w-11 h-11 rounded-xl border border-amber-400/50 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-white leading-snug">
              {title}
            </h3>
            <button
              type="button"
              onClick={dismissBannerForVisit}
              aria-label={laterBtnText}
              className="w-6 h-6 -mt-0.5 -mr-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-zinc-300 mt-1 leading-relaxed">{desc}</p>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => void triggerInstall()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{installBtnText}</span>
            </button>
            <button
              type="button"
              onClick={dismissBannerForVisit}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
            >
              {laterBtnText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
