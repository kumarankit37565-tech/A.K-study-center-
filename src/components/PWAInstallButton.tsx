import { Download } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { lang, tc } = useI18n();
  const { isInstalled, triggerInstall } = usePWAInstall();

  // Hide only once the app is genuinely installed and running in standalone mode
  if (isInstalled) {
    return null;
  }

  const installLabel =
    lang === 'en' ? 'Install App' : lang === 'ur' ? 'ایپ انسٹال' : tc('ऐप इंस्टॉल');

  return (
    <button
      type="button"
      onClick={() => void triggerInstall()}
      aria-label={installLabel}
      title={installLabel}
      className="inline-flex items-center gap-1.5 min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/75 text-amber-300 hover:bg-amber-400 hover:text-zinc-950 text-xs font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <Download className="w-3.5 h-3.5 shrink-0" />
      <span>{installLabel}</span>
    </button>
  );
}
