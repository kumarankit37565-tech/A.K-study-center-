import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  MessageSquarePlus,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { StudentSettings } from '../data/settings';
import {
  FeedbackCategory,
  notifyOwnerFeedbackEmail,
  submitStudentFeedback,
} from '../firebase';
import { useI18n } from '../i18n/I18nContext';
import { StudentAccountProfile } from '../utils/accountSync';

interface HomeFeedbackBoxProps {
  activeProfile?: StudentAccountProfile | null;
  settings?: StudentSettings;
}

const CATEGORIES: { id: FeedbackCategory; label: string }[] = [
  { id: 'suggestion', label: 'सुझाव' },
  { id: 'complaint', label: 'शिकायत / दिक्कत' },
  { id: 'bug', label: 'तकनीकी समस्या' },
  { id: 'other', label: 'अन्य' },
];

export function HomeFeedbackBox({ activeProfile, settings }: HomeFeedbackBoxProps) {
  const { tc } = useI18n();

  const [category, setCategory] = useState<FeedbackCategory>('suggestion');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const senderName =
    activeProfile?.name?.trim() || settings?.studentName?.trim() || 'Student';
  const senderUsername = activeProfile?.username?.trim() || '';
  const senderEmail = activeProfile?.email?.trim() || '';

  const handleSubmitFeedback = async (e: FormEvent) => {
    e.preventDefault();
    setSendError(null);
    setSentNotice(false);

    const trimmed = message.trim();
    if (trimmed.length < 3) {
      setSendError(tc('कृपया कम से कम 3 अक्षर का स्पष्ट संदेश लिखें।'));
      return;
    }

    setIsSending(true);
    try {
      const feedbackId = await submitStudentFeedback({
        category,
        message: trimmed,
        senderName,
        senderUsername,
        senderEmail,
        pageContext: 'home',
      });
      await notifyOwnerFeedbackEmail({
        feedbackId,
        category,
        message: trimmed,
        senderName,
        senderUsername,
        senderEmail,
      });
      setMessage('');
      setSentNotice(true);
      window.setTimeout(() => setSentNotice(false), 6000);
    } catch {
      setSendError(
        tc('संदेश भेजने में नेटवर्क त्रुटि हुई। कृपया इंटरनेट जाँचकर पुनः प्रयास करें।')
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="student-feedback-section"
      aria-label={tc('सुझाव या शिकायत करें')}
      className="bg-zinc-950 py-8 lg:py-10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-5">
          {/* Section Header */}
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
              <MessageSquarePlus className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {tc('सुझाव या शिकायत करें')}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                {tc(
                  'आपकी जितनी भी शिकायतें, दिक्कतें या सुझाव हैं, उन्हें आप नीचे लिखकर सीधे मेरे ईमेल पर भेज सकते हैं।'
                )}
              </p>
            </div>
          </div>

          {/* Typing Form */}
          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            {/* Category Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'ak-brand-btn ak-brand-border text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                    }`}
                  >
                    {tc(item.label)}
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="home-feedback-textarea" className="sr-only">
                {tc('सुझाव या शिकायत करें')}
              </label>
              <textarea
                id="home-feedback-textarea"
                rows={4}
                maxLength={1500}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (sendError) setSendError(null);
                }}
                placeholder={tc(
                  'यहाँ अपना सुझाव, शिकायत या जो सुधारना है वह लिखें...'
                )}
                className="w-full p-3.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-y min-h-[116px]"
              />
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span className="truncate">
                  {tc('भेजने वाले')}: {senderName}
                  {senderUsername ? ` · @${senderUsername}` : ''}
                </span>
                <span className="font-mono tabular-nums">{message.trim().length} / 1500</span>
              </div>
            </div>

            {sendError && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-700/70 text-xs sm:text-sm text-red-200 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{sendError}</span>
              </div>
            )}

            {sentNotice && (
              <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-600/70 text-xs sm:text-sm text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {tc('धन्यवाद! आपका सुझाव/शिकायत सफलतापूर्वक भेज दी गई है।')}
                </span>
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSending || message.trim().length < 3}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-bold text-white ak-brand-btn rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{isSending ? tc('भेजा जा रहा है...') : tc('संदेश भेजें')}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
