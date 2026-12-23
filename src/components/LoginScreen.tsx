import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  AtSign,
  Globe,
  KeyRound,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { AppLanguage, LANGUAGE_OPTIONS } from '../i18n/languages';
import { StudentSettings } from '../data/settings';
import {
  loginStudentAccount,
  SyncedAccountPayload,
} from '../utils/accountSync';
import { StudyLoader } from './StudyLoader';

interface LoginScreenProps {
  settings: StudentSettings;
  completedChapters: string[];
  onChangeLanguage: (lang: AppLanguage) => void;
  onLoginSuccess: (payload: {
    account: SyncedAccountPayload;
    restored: boolean;
    source: 'server' | 'local';
  }) => void;
}

export function LoginScreen({
  settings,
  completedChapters,
  onChangeLanguage,
  onLoginSuccess,
}: LoginScreenProps) {
  const { t, lang } = useI18n();
  const [name, setName] = useState<string>(settings.studentName || '');
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [pin, setPin] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    const res = await loginStudentAccount({
      email,
      name,
      username,
      pin,
      initialSettings: settings,
      initialCompletedChapters: completedChapters,
    });

    setIsSubmitting(false);

    if (!res.ok || !res.account) {
      if (res.errorCode === 'INVALID_EMAIL') {
        setErrorMsg(t('loginErrorEmail'));
      } else if (res.errorCode === 'INVALID_PIN') {
        setErrorMsg(t('loginErrorPin'));
      } else if (res.errorCode === 'NAME_REQUIRED') {
        setErrorMsg(t('loginErrorName'));
      } else {
        setErrorMsg(t('loginErrorEmail'));
      }
      return;
    }

    onLoginSuccess({
      account: res.account,
      restored: res.restored,
      source: res.source ?? 'server',
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between py-6 px-4 sm:px-6">
      {/* Top Brand & Language Selector Bar */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between gap-3 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-3.5 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-full overflow-hidden bg-white p-[1.5px] ring-2 ring-amber-400/75 shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/9ac8f64c-644e-42c7-82b0-d304b9f6ef57_5ac5db21.jpeg"
              alt="A.K Study Center"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full scale-[1.06]"
            />
          </span>
          <span
            className="text-base sm:text-lg font-bold tracking-tight truncate"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              A.K
            </span>{' '}
            <span className="text-white">Study Center</span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Globe className="w-4 h-4 text-sky-400 shrink-0" />
          <select
            id="login-language-select"
            aria-label={t('settingsSecLangTitle')}
            value={lang}
            onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
            className="min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-semibold text-white bg-zinc-950 border border-zinc-700 hover:border-amber-400 focus:border-amber-400 focus:outline-none rounded-xl cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((item) => (
              <option key={item.code} value={item.code} className="bg-zinc-950 text-white">
                {item.nativeName === item.englishName
                  ? item.nativeName
                  : `${item.nativeName} (${item.englishName})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Centered Login Card */}
      <main className="max-w-xl w-full mx-auto my-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-2 text-center sm:text-start">
            <p className="text-xs font-semibold text-amber-400">{t('loginKicker')}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('loginTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {t('loginSubtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="login-name"
                  className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-1.5"
                >
                  {t('loginNameLabel')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-name"
                    type="text"
                    maxLength={48}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('loginNamePlaceholder')}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-username"
                  className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-1.5"
                >
                  {t('loginUsernameLabel')}
                </label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-username"
                    type="text"
                    maxLength={28}
                    dir={lang === 'ur' && !username ? 'rtl' : 'ltr'}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t('loginUsernamePlaceholder')}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="login-email"
                className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-1.5"
              >
                {t('loginEmailLabel')} *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  required
                  dir={lang === 'ur' && !email ? 'rtl' : 'ltr'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('loginEmailPlaceholder')}
                  className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-pin"
                className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-1.5"
              >
                {t('loginPinLabel')}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-violet-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={12}
                  dir={lang === 'ur' && !pin ? 'rtl' : 'ltr'}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder={t('loginPinPlaceholder')}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm bg-zinc-950 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-600/70 text-xs sm:text-sm font-medium text-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] px-5 py-3 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <StudyLoader variant="inline" label={t('loginLoggingIn')} />
              ) : (
                <>
                  <span>{t('loginBtn')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </>
              )}
            </button>
          </form>

          <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{t('loginReturningHint')}</span>
          </div>
        </div>
      </main>

      <footer className="max-w-4xl w-full mx-auto text-center text-xs text-zinc-500">
        {t('brandSubtitle')}
      </footer>
    </div>
  );
}
