import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  totalChapters: number;
  completedCount: number;
  onExploreSubjects: () => void;
  onOpenLab: () => void;
}

export function Hero({
  totalChapters,
  completedCount,
  onExploreSubjects,
  onOpenLab,
}: HeroProps) {
  const completionPct =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Two-column equal-stretch split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-blue-700 tracking-wide mb-3">
              कक्षा 10वीं बोर्ड परीक्षा तैयारी · NCERT एवं राज्य बोर्ड पाठ्यक्रम
            </p>

            <h1
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight leading-[1.2] mb-5"
              style={{ textWrap: 'balance' }}
            >
              कक्षा 10वीं की व्यवस्थित पढ़ाई, बोर्ड परीक्षा में स्पष्ट सफलता के लिए
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              A.K Study Center में आपका स्वागत है। यहाँ संपूर्ण NCERT अध्याय नोट्स दोहराएँ,
              लाइव विज्ञान व गणित कॉन्सेप्ट लैब में प्रयोग करें, समयबद्ध MCQ मॉक टेस्ट दें और
              अपनी दैनिक पाठ्यक्रम प्रगति को एक ही स्थान पर ट्रैक करें।
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreSubjects}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>विषय देखें</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenLab}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                कॉन्सेप्ट लैब खोलें
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src="/src/assets/images/hero_study_desk_1796119426372.jpg"
                alt="सुबह की रोशनी में व्यवस्थित कक्षा 10वीं अध्ययन मेज़, ज्यामिति नोटबुक, परकार और पाठ्यपुस्तकें"
                fallbackLabel="A.K Study Center — कक्षा 10वीं अध्ययन केंद्र"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">मुख्य विषय</p>
            <p className="text-2xl font-bold text-slate-900 tabular-nums">6 विषय</p>
            <p className="text-xs text-slate-600 mt-0.5">गणित, विज्ञान, सामाजिक, अंग्रेजी, हिंदी, संस्कृत</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">NCERT अध्याय मार्गदर्शिका</p>
            <p className="text-2xl font-bold text-slate-900 tabular-nums">
              {totalChapters} अध्याय
            </p>
            <p className="text-xs text-slate-600 mt-0.5">संक्षिप्त नोट्स व हल किए गए बोर्ड प्रश्न</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">इंटरैक्टिव प्रयोगशाला</p>
            <p className="text-2xl font-bold text-slate-900 tabular-nums">3 कॉन्सेप्ट लैब</p>
            <p className="text-xs text-slate-600 mt-0.5">ओम का नियम, परवलय और किरण आरेख</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">आपकी पाठ्यक्रम प्रगति</p>
            <p className="text-2xl font-bold text-blue-700 tabular-nums">
              {completedCount}/{totalChapters} ({completionPct}%)
            </p>
            <p className="text-xs text-slate-600 mt-0.5">इस डिवाइस पर स्वतः सहेजा जाता है</p>
          </div>
        </div>
      </div>
    </section>
  );
}
