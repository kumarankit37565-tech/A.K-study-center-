import {
  ArrowRight,
  Bot,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Layers,
  Mail,
  SlidersHorizontal,
  Target,
  TrendingUp,
  User,
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { StudentSettings } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { StudentAccountProfile } from '../utils/accountSync';
import { HomeShowcaseReel } from './HomeShowcaseReel';
import { HomeFeedbackBox } from './HomeFeedbackBox';
import { AppPage } from './BottomNav';

interface HomeFeedProps {
  completedChapters: string[];
  settings?: StudentSettings;
  activeProfile?: StudentAccountProfile | null;
  onNavigate: (page: AppPage) => void;
}

const APP_GUIDE_CARDS: {
  id: AppPage;
  title: string;
  meta: string;
  desc: string;
  cta: string;
  borderClass: string;
  iconBgClass: string;
  textClass: string;
  btnClass: string;
  icon: 'subjects' | 'lab' | 'quiz' | 'planner' | 'settings' | 'ai';
}[] = [
  {
    id: 'ai',
    title: 'कक्षा 10 NCERT AI हल एवं संकेत सहायक',
    meta: 'केवल कक्षा 10 सिलेबस · बोर्ड स्टेप-बाय-स्टेप · संकेत मोड',
    desc: 'अपने कक्षा 10वीं के किसी भी प्रश्न का NCERT बोर्ड परीक्षा जैसा चरणबद्ध हल या संकेत पूछें — कक्षा 9वीं, 11वीं व बाहर के प्रश्न स्वतः रोके जाते हैं।',
    cta: 'AI हल सहायक खोलें',
    borderClass: 'border-amber-700/70 hover:border-amber-400',
    iconBgClass: 'bg-amber-600/20 text-amber-400 border-amber-500/40',
    textClass: 'text-amber-400',
    btnClass: 'bg-amber-600 hover:bg-amber-500',
    icon: 'ai',
  },
  {
    id: 'subjects',
    title: '6 मुख्य विषय, NCERT नोट्स और हल प्रश्न पत्र (PYQs)',
    meta: 'गणित · विज्ञान · सामाजिक विज्ञान · हिंदी · अंग्रेज़ी · संस्कृत',
    desc: 'प्रत्येक अध्याय का सरल सारांश, मुख्य सूत्र, बोर्ड अंक योजना के अनुसार प्रश्नोत्तर और गणित-विज्ञान के पिछले वर्षों के हल पेपर एक जगह।',
    cta: 'विषय व नोट्स खोलें',
    borderClass: 'border-sky-800/70 hover:border-sky-400',
    iconBgClass: 'bg-sky-600/20 text-sky-400 border-sky-500/40',
    textClass: 'text-sky-400',
    btnClass: 'bg-sky-600 hover:bg-sky-500',
    icon: 'subjects',
  },
  {
    id: 'lab',
    title: '4 लाइव इंटरैक्टिव विज्ञान व गणित लैब + सूत्र संग्रह',
    meta: 'विद्युत परिपथ · परवलय ग्राफ · प्रकाश किरण · रसायन बर्नर व pH',
    desc: 'श्रेणी व समांतर सर्किट में लाल होते गर्म तार, आपतन-परावर्तन कोण (∠i, ∠r), अवतल दर्पण, परखनली-बर्नर गैस परीक्षण और कक्षा 10 के सभी मुख्य सूत्र देखें।',
    cta: 'कॉन्सेप्ट लैब चलाएँ',
    borderClass: 'border-cyan-800/70 hover:border-cyan-400',
    iconBgClass: 'bg-cyan-600/20 text-cyan-400 border-cyan-500/40',
    textClass: 'text-cyan-400',
    btnClass: 'bg-cyan-600 hover:bg-cyan-500',
    icon: 'lab',
  },
  {
    id: 'quiz',
    title: 'अध्यायवार व मिश्रित मॉक टेस्ट क्विज़ बैंक',
    meta: 'हज़ारों MCQ · टाइमर · त्वरित व्याख्या · ध्वनि प्रभाव',
    desc: 'किसी भी विषय या अध्याय को चुनकर कस्टम संख्या में प्रश्न हल करें, सही-गलत तुरंत जाँचें और पिछले सभी टेस्ट के स्कोर देखें।',
    cta: 'क्विज़ शुरू करें',
    borderClass: 'border-violet-800/70 hover:border-violet-400',
    iconBgClass: 'bg-violet-600/20 text-violet-400 border-violet-500/40',
    textClass: 'text-violet-400',
    btnClass: 'bg-violet-600 hover:bg-violet-500',
    icon: 'quiz',
  },
  {
    id: 'planner',
    title: 'पाठ्यक्रम प्रगति ट्रैकर और दैनिक अध्ययन सूची',
    meta: 'विषयवार % प्रगति · दैनिक लक्ष्य · समय ट्रैकर',
    desc: 'जानें कि आपके कितने अध्याय पूरे हो चुके हैं, आज कौन-कौन से टॉपिक दोहराने हैं और बोर्ड लक्ष्य तक पहुँचने में कितना समय शेष है।',
    cta: 'प्रगति देखें',
    borderClass: 'border-emerald-800/70 hover:border-emerald-400',
    iconBgClass: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40',
    textClass: 'text-emerald-400',
    btnClass: 'bg-emerald-600 hover:bg-emerald-500',
    icon: 'planner',
  },
  {
    id: 'settings',
    title: '10 भाषाएँ, रंगीन थीम, फुल-स्क्रीन और ईमेल बैकअप',
    meta: 'हिन्दी · English · اردو · संस्कृत · 6 अन्य भाषाएँ',
    desc: 'एक क्लिक में पूरा ऐप अपनी भाषा में बदलें, बटन ध्वनि व रंग चुनें, और डेटा हटने के बाद भी अपनी ईमेल आईडी से लॉगिन करके पूरी हिस्ट्री वापस पाएँ।',
    cta: 'सेटिंग्स खोलें',
    borderClass: 'border-amber-800/70 hover:border-amber-400',
    iconBgClass: 'bg-amber-600/20 text-amber-400 border-amber-500/40',
    textClass: 'text-amber-400',
    btnClass: 'bg-amber-600 hover:bg-amber-500',
    icon: 'settings',
  },
];

export function HomeFeed({
  completedChapters,
  settings,
  activeProfile,
  onNavigate,
}: HomeFeedProps) {
  const { t, tc } = useI18n();
  const totalChapters = CHAPTERS.length;
  const completedCount = completedChapters.length;
  const completionPct =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const displayName =
    activeProfile?.name?.trim() || settings?.studentName?.trim() || '';
  const displayUsername = activeProfile?.username?.trim() || '';
  const displayEmail = activeProfile?.email?.trim() || '';
  const localizedBoard = settings?.boardName
    ? tc(settings.boardName)
    : tc('NCERT एवं राज्य बोर्ड पाठ्यक्रम');

  return (
    <div className="bg-zinc-950">
      {/* Main Hero with Official Logo Crest + Animated Educational Showcase Video */}
      <section className="bg-zinc-900/50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: User Logo + Welcome & Primary Actions */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white p-1 ring-2 ring-amber-400/85 shadow-[0_0_26px_rgba(245,158,11,0.35)] shrink-0 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/9ac8f64c-644e-42c7-82b0-d304b9f6ef57_5ac5db21.jpeg"
                    alt="A.K Study Center Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full scale-[1.06]"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-amber-400 tracking-wide">
                    {t('homeLogoKicker')}
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                      A.K
                    </span>{' '}
                    <span className="text-white">Study Center</span>
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5 truncate">
                    {displayName
                      ? `${t('homeHeroWelcome')} ${displayName}${
                          displayUsername ? ` (@${displayUsername})` : ''
                        }`
                      : localizedBoard}
                  </p>
                </div>
              </div>

              <h1
                className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white tracking-tight leading-[1.22] mb-3.5"
                style={{ textWrap: 'balance' }}
              >
                {t('homeHeroTitle')}
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl mb-6 tracking-[0.01em]">
                {t('homeHeroSubtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('lab')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>{t('navLab')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('subjects')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>{t('homeOpenSubjectsBtn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('ai')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Bot className="w-4 h-4 shrink-0" />
                  <span>{t('navAiTutor')}</span>
                </button>
              </div>
            </div>

            {/* Right: Looping Interactive Animated Educational Video Showcase */}
            <div className="lg:col-span-6">
              <HomeShowcaseReel
                reduceMotion={settings?.reduceMotion}
                onNavigate={onNavigate}
              />
            </div>
          </div>

          {/* 4-column summary strip with distinct per-metric color */}
          <div className="mt-8 pt-7 border-t border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-medium text-zinc-400 mb-1">
                {t('homeStatSubjectsLabel')}
              </p>
              <p className="text-2xl font-bold text-sky-400 tabular-nums">
                {t('homeStatSubjectsValue')}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{t('homeStatSubjectsDesc')}</p>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-400 mb-1">
                {t('homeStatChaptersLabel')}
              </p>
              <p className="text-2xl font-bold text-amber-400 tabular-nums">
                {totalChapters} {t('homeStatChaptersSuffix')}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{t('homeStatChaptersDesc')}</p>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-400 mb-1">
                {t('homeStatLabsLabel')}
              </p>
              <p className="text-2xl font-bold text-cyan-400 tabular-nums">
                {t('homeStatLabsValue')}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{t('homeStatLabsDesc')}</p>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-400 mb-1">
                {t('homeStatProgressLabel')}
              </p>
              <p className="text-2xl font-bold text-emerald-400 tabular-nums">
                {completedCount}/{totalChapters} ({completionPct}%)
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{t('homeStatProgressDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Student & Complete App Features Overview */}
      <section className="cv-auto bg-zinc-950 border-b border-zinc-800 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-amber-400 tracking-wide">
                {t('homeAboutSectionKicker')}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t('homeAboutSectionTitle')}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t('homeAboutMissionText')}
              </p>
            </div>

            <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 rounded-xl p-5 space-y-3.5">
              <div className="flex items-center gap-3 pb-3 border-b border-zinc-800">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-white p-0.5 ring-2 ring-amber-400/75 shrink-0">
                  <img
                    src="/assets/aistudio/9ac8f64c-644e-42c7-82b0-d304b9f6ef57_5ac5db21.jpeg"
                    alt="A.K Study Center"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-sky-400 font-semibold">
                    {t('homeAboutStudentCardTitle')}
                  </p>
                  <p className="text-base font-bold text-white truncate">
                    {displayName || 'A.K Study Center'}
                    {displayUsername ? (
                      <span dir="ltr" className="text-xs font-mono text-emerald-400 ml-2">
                        @{displayUsername}
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-300 min-w-0">
                  <User className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="truncate">{localizedBoard}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300 tabular-nums">
                  <Target className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {t('homeAboutTargetLabel')}: {settings?.targetScorePct ?? 90}%
                  </span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300 tabular-nums">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    {t('homeAboutDailyLabel')}: {settings?.dailyStudyMinutes ?? 90} {t('settingsMinuteShort')}
                  </span>
                </div>
                {displayEmail && (
                  <div className="flex items-center gap-2 text-zinc-300 min-w-0">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span dir="ltr" className="font-mono truncate">
                      {displayEmail}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* What's Inside This App — Interactive Cards */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t('homeFeaturesSectionTitle')}
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                {t('homeFeaturesSectionDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {APP_GUIDE_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className={`group bg-zinc-900 border ${card.borderClass} rounded-xl p-5 text-start flex flex-col justify-between gap-4 transition-all cursor-pointer`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${card.iconBgClass}`}
                      >
                        {card.icon === 'ai' && <Bot className="w-4 h-4" />}
                        {card.icon === 'subjects' && <Layers className="w-4 h-4" />}
                        {card.icon === 'lab' && <FlaskConical className="w-4 h-4" />}
                        {card.icon === 'quiz' && <ClipboardCheck className="w-4 h-4" />}
                        {card.icon === 'planner' && <TrendingUp className="w-4 h-4" />}
                        {card.icon === 'settings' && <SlidersHorizontal className="w-4 h-4" />}
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[11px] font-medium ${card.textClass}`}>
                          {tc(card.meta)}
                        </p>
                        <h3 className="text-base font-bold text-white leading-snug mt-0.5">
                          {tc(card.title)}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {tc(card.desc)}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
                    <span className={`text-xs font-semibold ${card.textClass}`}>
                      {tc(card.cta)}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-white ${card.btnClass} group-hover:translate-x-0.5 transition-transform`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Private Suggestion & Complaint Box */}
      <HomeFeedbackBox activeProfile={activeProfile} settings={settings} />
    </div>
  );
}
