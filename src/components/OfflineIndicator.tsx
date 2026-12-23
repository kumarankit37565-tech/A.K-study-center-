import { WifiOff } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const { lang, tc } = useI18n();
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  const message =
    lang === 'en'
      ? 'Offline Mode — Cached study content is active.'
      : lang === 'ur'
        ? 'آف لائن موڈ — محفوظ مطالعہ مواد دستیاب ہے۔'
        : tc('ऑफ़लाइन मोड — सेव किया गया अध्ययन डेटा उपयोग में है।');

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-3 sm:bottom-5 sm:left-5 z-50 flex items-center gap-2 rounded-xl bg-amber-500/95 border border-amber-300/60 px-3 py-2 text-xs font-semibold text-zinc-950 shadow-lg backdrop-blur-sm"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
