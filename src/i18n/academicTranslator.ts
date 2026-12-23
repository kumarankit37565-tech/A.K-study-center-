import { AppLanguage } from './languages';

export const CHAPTER_TITLE_MAP: Record<string, Partial<Record<AppLanguage, string>>> = {
  'maths-ch1': {
    en: 'Real Numbers',
    ur: 'حقیقی اعداد (Real Numbers)',
    sa: 'वास्तविकसंख्याः',
    bn: 'বাস্তব সংখ্যা',
    gu: 'વાસ્તવિક સંખ્યાઓ',
    pa: 'ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ',
    ta: 'மெய் எண்கள்',
    te: 'వాస్తవ సంఖ్యలు',
  },
  'maths-ch2': {
    en: 'Polynomials',
    ur: 'کثیر رقمی (Polynomials)',
    sa: 'बहुपदानि',
    bn: 'বহুপদী সংখ্যামালা',
    gu: 'બહુપદીઓ',
    pa: 'ਬਹੁਪਦ',
    ta: 'பல்லுறுப்புக்கோவைகள்',
    te: 'బహుపదులు',
  },
  'maths-ch3': {
    en: 'Pair of Linear Equations in Two Variables',
    ur: 'دو متغیروں میں خطی مساوات کے جوڑے',
    sa: 'द्विचर-रैखिकसमीकरणयुग्मम्',
    bn: 'দুই চলবিশিষ্ট রৈখিক সমীকরণ যুগ্ম',
    gu: 'દ્વિચલ સુરેખ સમીકરણયુગ્મ',
    pa: 'ਦੋ ਚਲਾਂ ਵਾਲੇ ਰੇਖੀ ਸਮੀਕਰਨਾਂ ਦੇ ਜੋੜੇ',
    ta: 'இரு மாறிகளில் நேரிய சமன்பாட்டு இணைகள்',
    te: 'రెండు చరరాశులలో రేఖీయ సమీకరణాల జత',
  },
  'maths-ch4': {
    en: 'Quadratic Equations',
    ur: 'دو درجی مساوات (Quadratic Equations)',
    sa: 'द्विघातसमीकरणानि',
    bn: 'দ্বিঘাত সমীকরণ',
    gu: 'દ્વિઘાત સમીકરણ',
    pa: 'ਦੋ-ਘਾਤੀ ਸਮੀਕਰਨਾਂ',
    ta: 'இருபடிச் சமன்பாடுகள்',
    te: 'వర్గ సమీకరణాలు',
  },
  'maths-ch5': {
    en: 'Arithmetic Progressions',
    ur: 'حسابی تصاعد (Arithmetic Progressions)',
    sa: 'समान्तरश्रेण्यः',
    bn: 'সমান্তর প্রগতি',
    gu: 'સમાંતર શ્રેણી',
    pa: 'ਅੰਕ-ਗਣਿਤਕ ਲੜੀਆਂ',
    ta: 'கூட்டுத் தொடர்வரிசைகள்',
    te: 'అంకశ్రేఢులు',
  },
  'maths-ch6': {
    en: 'Triangles',
    ur: 'مثلث (Triangles)',
    sa: 'त्रिभुजाः',
    bn: 'ত্রিভুজ',
    gu: 'ત્રિકોણ',
    pa: 'ਤ੍ਰਿਭੁਜ',
    ta: 'முக்கோணங்கள்',
    te: 'త్రిభుజాలు',
  },
  'maths-ch7': {
    en: 'Coordinate Geometry',
    ur: 'کوآرڈینیٹ جیومیٹری',
    sa: 'निर्देशाङ्कज्यामितिः',
    bn: 'স্থানাঙ্ক জ্যামিতি',
    gu: 'યામ ભૂમિતિ',
    pa: 'ਨਿਰਦੇਸ਼-ਅੰਕ ਜਿਆਮਿਤੀ',
    ta: 'ஆயத்தொலை வடிவியல்',
    te: 'నిరూపక రేఖాగణితం',
  },
  'maths-ch8': {
    en: 'Introduction to Trigonometry',
    ur: 'مثلثیات کا تعارف (Trigonometry)',
    sa: 'त्रिकोणमितिपरिचयः',
    bn: 'ত্রিকোণমিতির পরিচিতি',
    gu: 'ત્રિકોણમિતિનો પરિચય',
    pa: 'ਤਿਕੋਣਮਿਤੀ ਨਾਲ ਜਾਣ-ਪਛਾਣ',
    ta: 'முக்கோணவியல் அறிமுகம்',
    te: 'త్రికోణమితి పరిచయం',
  },
  'maths-ch9': {
    en: 'Some Applications of Trigonometry',
    ur: 'مثلثیات کے کچھ اطلاقات (اونچائی اور فاصلہ)',
    sa: 'त्रिकोणमितेः अनुप्रयोगाः',
    bn: 'ত্রিকোণমিতির প্রয়োগ',
    gu: 'ત્રિકોણમિતિના ઉપયોગો',
    pa: 'ਤਿਕੋਣਮਿਤੀ ਦੇ ਕੁਝ ਉਪਯੋਗ',
    ta: 'முக்கோணவியலின் பயன்பாடுகள்',
    te: 'త్రికోణమితి అనువర్తనాలు',
  },
  'maths-ch10': {
    en: 'Circles',
    ur: 'دائرہ (Circles)',
    sa: 'वृत्तानि',
    bn: 'বৃত্ত',
    gu: 'વર્તુળ',
    pa: 'ਚੱਕਰ',
    ta: 'வட்டங்கள்',
    te: 'వృత్తాలు',
  },
  'maths-ch11': {
    en: 'Areas Related to Circles',
    ur: 'دائروں سے متعلق رقبے',
    sa: 'वृत्तसम्बद्धक्षेत्रफलानि',
    bn: 'বৃত্ত সম্পর্কিত ক্ষেত্রফল',
    gu: 'વર્તુળ સંબંધિત ક્ષેત્રફળ',
    pa: 'ਚੱਕਰਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਖੇਤਰਫਲ',
    ta: 'வட்டங்கள் தொடர்பான பரப்பளவுகள்',
    te: 'వృత్తాలకు సంబంధించిన వైశాల్యాలు',
  },
  'maths-ch12': {
    en: 'Surface Areas and Volumes',
    ur: 'سطحی رقبے اور حجم',
    sa: 'पृष्ठीयक्षेत्रफलम् आयतनानि च',
    bn: 'পৃষ্ঠতলের ক্ষেত্রফল ও আয়তন',
    gu: 'પૃષ્ઠફળ અને ઘનફળ',
    pa: 'ਸਤਹ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ',
    ta: 'புறப்பரப்பளவுகள் மற்றும் கன அளவுகள்',
    te: 'ఉపరితల వైశాల్యాలు & ఘనపరిమాణాలు',
  },
  'maths-ch13': {
    en: 'Statistics',
    ur: 'شماریات (Statistics)',
    sa: 'सांख्यिकी',
    bn: 'পরিসংখ্যান',
    gu: 'આંકડાશાસ્ત્ર',
    pa: 'ਅੰਕੜਾ-ਵਿਗਿਆਨ',
    ta: 'புள்ளியியல்',
    te: 'సాంఖ్యకశాస్త్రం',
  },
  'maths-ch14': {
    en: 'Probability',
    ur: 'احتمال (Probability)',
    sa: 'प्रायिकता',
    bn: 'সম্ভাবনা',
    gu: 'સંભાવના',
    pa: 'ਸੰਭਾਵਨਾ',
    ta: 'நிகழ்தகவு',
    te: 'సంభావ్యత',
  },
  'science-ch1': {
    en: 'Chemical Reactions and Equations',
    ur: 'کیمیائی تعاملات اور مساوات',
    sa: 'रासायनिकाभिक्रियाः समीकरणानि च',
    bn: 'রাসায়নিক বিক্রিয়া ও সমীকরণ',
    gu: 'રાસાયણિક પ્રક્રિયાઓ અને સમીકરણો',
    pa: 'ਰਸਾਇਣਕ ਕਿਰਿਆਵਾਂ ਅਤੇ ਸਮੀਕਰਨਾਂ',
    ta: 'வேதிவினைகளும் சமன்பாடுகளும்',
    te: 'రసాయన చర్యలు మరియు సమీకరణాలు',
  },
  'science-ch2': {
    en: 'Acids, Bases and Salts',
    ur: 'تیزاب، اساس اور نمکیات',
    sa: 'अम्लाः क्षारकाः लवणानि च',
    bn: 'অ্যাসিড, ক্ষার ও লবণ',
    gu: 'એસિડ, બેઇઝ અને ક્ષાર',
    pa: 'ਤੇਜ਼ਾਬ, ਖਾਰ ਅਤੇ ਲੂਣ',
    ta: 'அமிலங்கள், காரங்கள் மற்றும் உப்புகள்',
    te: 'ఆమ్లాలు, క్షారాలు మరియు లవణాలు',
  },
  'science-ch3': {
    en: 'Metals and Non-metals',
    ur: 'دھاتیں اور غیر دھاتیں',
    sa: 'धातवः अधातवश्च',
    bn: 'ধাতু ও অধাতু',
    gu: 'ધાતુઓ અને અધાતુઓ',
    pa: 'ਧਾਤਾਂ ਅਤੇ ਅਧਾਤਾਂ',
    ta: 'உலோகங்கள் மற்றும் அலோகங்கள்',
    te: 'లోహాలు మరియు అలోహాలు',
  },
  'science-ch4': {
    en: 'Carbon and its Compounds',
    ur: 'کاربن اور اس کے مرکبات',
    sa: 'कार्बनः तस्य यौगिकानि च',
    bn: 'কার্বন ও তার যৌগসমূহ',
    gu: 'કાર્બન અને તેના સંયોજનો',
    pa: 'ਕਾਰਬਨ ਅਤੇ ਉਸਦੇ ਯੋਗਿਕ',
    ta: 'கார்பனும் அதன் சேர்மங்களும்',
    te: 'కార్బన్ మరియు దాని సమ్మేళనాలు',
  },
  'science-ch5': {
    en: 'Life Processes',
    ur: 'حیاتیاتی عمل (Life Processes)',
    sa: 'जैवप्रक्रमाः',
    bn: 'জীবন প্রক্রিয়া',
    gu: 'જૈવિક ક્રિયાઓ',
    pa: 'ਜੀਵ ਪ੍ਰਕਿਰਿਆਵਾਂ',
    ta: 'வாழ்வியல் நிகழ்வுகள்',
    te: 'జీవ ప్రక్రియలు',
  },
  'science-ch6': {
    en: 'Control and Coordination',
    ur: 'کنٹرول اور ہم آہنگی',
    sa: 'नियन्त्रणं समन्वयश्च',
    bn: 'নিয়ন্ত্রণ ও সমন্বয়',
    gu: 'નિયંત્રણ અને સંકલન',
    pa: 'ਨਿਯੰਤਰਣ ਅਤੇ ਤਾਲਮੇਲ',
    ta: 'கட்டுப்பாடு மற்றும் ஒருங்கிணைப்பு',
    te: 'నియంత్రణ మరియు సమన్వయం',
  },
  'science-ch7': {
    en: 'How do Organisms Reproduce?',
    ur: 'جاندار تولید کیسے کرتے ہیں؟',
    sa: 'जीवाः कथं जननं कुर्वन्ति?',
    bn: 'জীব কীভাবে বংশবিস্তার করে?',
    gu: 'સજીવો કેવી રીતે પ્રજનન કરે છે?',
    pa: 'ਜੀਵ ਪ੍ਰਜਣਨ ਕਿਵੇਂ ਕਰਦੇ ਹਨ?',
    ta: 'உயிரினங்கள் எவ்வாறு இனப்பெருக்கம் செய்கின்றன?',
    te: 'జీవులు ఎలా ప్రత్యుత్పత్తి చేస్తాయి?',
  },
  'science-ch8': {
    en: 'Heredity',
    ur: 'توارث (Heredity)',
    sa: 'आनुवंशिकता',
    bn: 'বংশগতি',
    gu: 'આનુવંશિકતા',
    pa: 'ਅਨੁਵੰਸ਼ਿਕਤਾ',
    ta: 'மரபியல்',
    te: 'అనువంశికత',
  },
  'science-ch9': {
    en: 'Light – Reflection and Refraction',
    ur: 'روشنی – انعکاس اور انعطاف',
    sa: 'प्रकाशः – परावर्तनम् अपवर्तनं च',
    bn: 'আলোক – প্রতিফলন ও প্রতিসরণ',
    gu: 'પ્રકાશ – પરાવર્તન અને વક્રીભવન',
    pa: 'ਪ੍ਰਕਾਸ਼ – ਪਰਿਵਰਤਨ ਅਤੇ ਅਪਵਰਤਨ',
    ta: 'ஒளி – எதிரொளிப்பு மற்றும் ஒளிவிலகல்',
    te: 'కాంతి – పరావర్తనం మరియు వక్రీభవనం',
  },
  'science-ch10': {
    en: 'The Human Eye and the Colourful World',
    ur: 'انسانی آنکھ اور رنگ برنگی دنیا',
    sa: 'मानवनेत्रं विचित्रवर्णसंसारश्च',
    bn: 'মানুষের চোখ ও রঙিন জগৎ',
    gu: 'માનવ આંખ અને રંગબેરંગી દુનિયા',
    pa: 'ਮਨੁੱਖੀ ਅੱਖ ਅਤੇ ਰੰਗ-ਬਿਰੰਗਾ ਸੰਸਾਰ',
    ta: 'மனிதக் கண்ணும் வண்ணமயமான உலகமும்',
    te: 'మానవ కన్ను మరియు రంగుల ప్రపంచం',
  },
  'science-ch11': {
    en: 'Electricity',
    ur: 'برق / بجلی (Electricity)',
    sa: 'विद्युत्',
    bn: 'তড়িৎ (Electricity)',
    gu: 'વિદ્યુત (Electricity)',
    pa: 'ਬਿਜਲੀ (Electricity)',
    ta: 'மின்னோட்டவியல்',
    te: 'విద్యుత్తు (Electricity)',
  },
  'science-ch12': {
    en: 'Magnetic Effects of Electric Current',
    ur: 'برقی رو کے مقناطیسی اثرات',
    sa: 'विद्युद्धारायाः चुम्बकीयप्रभावाः',
    bn: 'তড়িৎ প্রবাহের চুম্বকীয় প্রভাব',
    gu: 'વિદ્યુત પ્રવાહની ચુંબકીય અસરો',
    pa: 'ਬਿਜਲਈ ਧਾਰਾ ਦੇ ਚੁੰਬਕੀ ਪ੍ਰਭਾਵ',
    ta: 'மின்னோட்டத்தின் காந்த விளைவுகள்',
    te: 'విద్యుత్ ప్రవాహం యొక్క అయస్కాంత ప్రభావాలు',
  },
  'science-ch13': {
    en: 'Our Environment',
    ur: 'ہمارا ماحول (Our Environment)',
    sa: 'अस्माकं पर्यावरणम्',
    bn: 'আমাদের পরিবেশ',
    gu: 'આપણું પર્યાવરણ',
    pa: 'ਸਾਡਾ ਵਾਤਾਵਰਣ',
    ta: 'நமது சுற்றுச்சூழல்',
    te: 'మన పర్యావరణం',
  },
  'sst-ch1': {
    en: 'The Rise of Nationalism in Europe',
    ur: 'یورپ میں قوم پرستی کا عروج',
    sa: 'यूरोपदेशे राष्ट्रवादस्य उदयः',
    bn: 'ইউরোপে জাতীয়তাবাদের উত্থান',
  },
  'sst-ch2': {
    en: 'Nationalism in India',
    ur: 'ہندوستان میں قوم پرستی',
    sa: 'भारते राष्ट्रवादः',
    bn: 'ভারতে জাতীয়তাবাদ',
  },
  'sst-ch3': {
    en: 'Resources and Development (Geography)',
    ur: 'وسائل اور ترقی (جغرافیہ)',
    sa: 'संसाधनानि विकासश्च (भूगोलम्)',
    bn: 'সম্পদ ও উন্নয়ন (ভূগোল)',
  },
  'sst-ch4': {
    en: 'Federalism (Civics)',
    ur: 'وفاقیت (شہریت)',
    sa: 'संघवादः (नागरिकशास्त्रम्)',
    bn: 'যুক্তরাষ্ট্রীয় ব্যবস্থা (পৌরনীতি)',
  },
  'sst-ch5': {
    en: 'Sectors of the Indian Economy',
    ur: 'بھارتی معیشت کے شعبے',
    sa: 'भारतीय-अर्थव्यवस्थायाः क्षेत्राणि',
    bn: 'ভারতীয় অর্থনীতির ক্ষেত্রসমূহ',
  },
  'eng-ch1': {
    en: 'A Letter to God (First Flight)',
    ur: 'خدا کے نام ایک خط (A Letter to God)',
    sa: 'ईश्वरं प्रति पत्रम् (A Letter to God)',
  },
  'eng-ch2': {
    en: 'Nelson Mandela: Long Walk to Freedom',
    ur: 'نیلسن منڈیلا: آزادی کا طویل سفر',
    sa: 'नेल्सन-मण्डेला: स्वतन्त्रतायाः दीर्घयात्रा',
  },
  'eng-ch3': {
    en: 'Formal Letters & Integrated Board Grammar',
    ur: 'رسمی خطوط اور بورڈ گرامر',
    sa: 'औपचारिकपत्राणि व्याकरणं च',
  },
  'hindi-ch1': {
    en: 'Surdas ke Pad (Kshitij Part-2)',
    ur: 'سورداس کے پد (کشتیج حصہ 2)',
    sa: 'सूरदासस्य पदानि',
  },
  'hindi-ch2': {
    en: 'Ram-Lakshman-Parshuram Samvad (Tulsidas)',
    ur: 'رام لکشمن پرشورام سمواد (تلسی داس)',
    sa: 'राम-लक्ष्मण-परशुराम-संवादः',
  },
  'hindi-ch3': {
    en: 'Sentence Types, Voice & Figures of Speech',
    ur: 'جملے کی اقسام، فعل اور شعری صنعتیں',
    sa: 'वाक्यभेदाः, वाच्यपरिवर्तनम्, अलङ्काराश्च',
  },
  // 27 SST Quiz Chapters
  'sst-his-1': { en: 'Rise of Nationalism in Europe', ur: 'یورپ میں قوم پرستی کا عروج' },
  'sst-his-2': { en: 'Socialism and Communism', ur: 'سوشلزم اور کمیونزم' },
  'sst-his-3': { en: 'Nationalist Movement in Indo-China', ur: 'ہند-چین میں قوم پرست تحریک' },
  'sst-his-4': { en: 'Nationalism in India', ur: 'ہندوستان میں قوم پرستی' },
  'sst-his-5': { en: 'Economy & Livelihood (Industrialization)', ur: 'معیشت اور روزگار (صنعت کاری)' },
  'sst-his-6': { en: 'Urbanization & Urban Life', ur: 'شہر کاری اور شہری زندگی' },
  'sst-his-7': { en: 'Trade and Globalization', ur: 'تجارت اور عالمگیریت' },
  'sst-his-8': { en: 'Press Culture and Nationalism', ur: 'پریس کلچر اور قوم پرستی' },
  'sst-geo-1': { en: 'Resources, Soil, Water & Forest Conservation', ur: 'وسائل، مٹی، پانی اور جنگلات کا تحفظ' },
  'sst-geo-2': { en: 'Minerals & Energy Resources', ur: 'معدنیات اور توانائی کے وسائل' },
  'sst-geo-3': { en: 'Agriculture & Major Crops', ur: 'زراعت اور اہم فصلیں' },
  'sst-geo-4': { en: 'Manufacturing Industries', ur: 'صنعتی پیداوار' },
  'sst-geo-5': { en: 'Transport, Communication & Trade', ur: 'نقل و حمل، مواصلات اور تجارت' },
  'sst-geo-6': { en: 'Bihar: Agriculture, Forests, Minerals & Industry', ur: 'بہار: زراعت، جنگلات، معدنیات اور صنعت' },
  'sst-geo-7': { en: 'Natural Disasters & Management', ur: 'قدرتی آفات اور انتظام' },
  'sst-civ-1': { en: 'Power Sharing in Democracy', ur: 'جمہوریت میں اقتدار کی شراکت' },
  'sst-civ-2': { en: 'Working of Power Sharing (Federalism)', ur: 'وفاقیت کا طریقۂ کار' },
  'sst-civ-3': { en: 'Competition & Struggles in Democracy', ur: 'جمہوریت میں مسابقت اور عوامی جدوجہد' },
  'sst-civ-4': { en: 'Outcomes of Democracy', ur: 'جمہوریت کی کامیابیاں' },
  'sst-civ-5': { en: 'Challenges to Democracy', ur: 'جمہوریت کو درپیش چیلنجز' },
  'sst-eco-1': { en: 'History of Economy & Development', ur: 'معیشت اور ترقی کی تاریخ' },
  'sst-eco-2': { en: 'State and National Income', ur: 'ریاست اور قومی آمدنی' },
  'sst-eco-3': { en: 'Money, Savings and Credit', ur: 'زر، بچت اور قرض' },
  'sst-eco-4': { en: 'Our Financial Institutions & Banks', ur: 'ہمارے مالیاتی ادارے اور بینک' },
  'sst-eco-5': { en: 'Employment and Services', ur: 'روزگار اور خدمات' },
  'sst-eco-6': { en: 'Globalization & Multinational Companies', ur: 'عالمگیریت اور ملٹی نیشنل کمپنیاں' },
  'sst-eco-7': { en: 'Consumer Awareness & Protection', ur: 'صارفین کی بیداری اور تحفظ' },
};

const EN_PHRASES: [string, string][] = [
  ['निम्नलिखित में से कौन-सा', 'Which of the following'],
  ['निम्नलिखित में से कौन सी', 'Which of the following'],
  ['निम्नलिखित में से कौन', 'Who/Which among the following'],
  ['निम्न में से कौन-सा', 'Which of the following'],
  ['निम्न में से कौन', 'Which of the following'],
  ['निम्नलिखित में कौन', 'Which of the following'],
  ['किसके द्वारा किया गया', 'was done by whom'],
  ['किसे कहा जाता है', 'is called what'],
  ['कहा जाता है', 'is called'],
  ['माना जाता है', 'is considered'],
  ['पाया जाता है', 'is found'],
  ['होता है', 'is / occurs'],
  ['होती है', 'is / occurs'],
  ['होते हैं', 'are'],
  ['कब हुआ था', 'when did it happen'],
  ['कब हुई थी', 'when did it happen'],
  ['कहाँ स्थित है', 'where is it located'],
  ['क्या कहलाता है', 'what is it called'],
  ['क्या है', 'what is'],
  ['कितना होता है', 'how much is'],
  ['कितनी होती है', 'how much is'],
  ['कितने प्रकार के', 'how many types of'],
  ['एस.आई. मात्रक', 'SI Unit'],
  ['SI मात्रक', 'SI Unit'],
  ['रासायनिक अभिक्रियाएँ एवं समीकरण', 'Chemical Reactions & Equations'],
  ['रासायनिक अभिक्रिया', 'chemical reaction'],
  ['रासायनिक समीकरण', 'chemical equation'],
  ['विद्युत परिपथ', 'electric circuit'],
  ['विद्युत धारा', 'electric current'],
  ['विभवांतर', 'potential difference'],
  ['तुल्य प्रतिरोध', 'equivalent resistance'],
  ['श्रेणी क्रम', 'series combination'],
  ['समांतर क्रम', 'parallel combination'],
  ['पार्श्वक्रम', 'parallel'],
  ['प्रतिरोधकता', 'resistivity'],
  ['प्रतिरोध', 'resistance'],
  ['ओम का नियम', "Ohm's Law"],
  ['जूल का तापन नियम', "Joule's Law of Heating"],
  ['उत्तल दर्पण', 'convex mirror'],
  ['अवतल दर्पण', 'concave mirror'],
  ['गोलीय दर्पण', 'spherical mirror'],
  ['उत्तल लेंस', 'convex lens'],
  ['अवतल लेंस', 'concave lens'],
  ['आपतन कोण', 'angle of incidence'],
  ['परावर्तन कोण', 'angle of reflection'],
  ['अपवर्तन कोण', 'angle of refraction'],
  ['स्नेल का नियम', "Snell's Law"],
  ['फोकस दूरी', 'focal length'],
  ['वक्रता त्रिज्या', 'radius of curvature'],
  ['पूर्ण आंतरिक परावर्तन', 'total internal reflection'],
  ['प्रकाश का परावर्तन', 'reflection of light'],
  ['प्रकाश का अपवर्तन', 'refraction of light'],
  ['विविक्तकर', 'discriminant'],
  ['वास्तविक संख्याएँ', 'real numbers'],
  ['द्विघात समीकरण', 'quadratic equation'],
  ['समान्तर श्रेणी', 'arithmetic progression'],
  ['त्रिभुज', 'triangle'],
  ['त्रिकोणमिति', 'trigonometry'],
  ['सांख्यिकी', 'statistics'],
  ['प्रायिकता', 'probability'],
  ['क्षेत्रफल', 'area'],
  ['आयतन', 'volume'],
  ['अम्ल', 'acid'],
  ['क्षारक', 'base'],
  ['क्षार', 'alkali'],
  ['लवण', 'salt'],
  ['परखनली', 'test tube'],
  ['बर्नर', 'burner'],
  ['बिकर', 'beaker'],
  ['अभिकर्मक', 'reagent'],
  ['हाइड्रोजन गैस', 'hydrogen gas'],
  ['कार्बन डाइऑक्साइड', 'carbon dioxide'],
  ['ऑक्सीजन', 'oxygen'],
  ['नाइट्रोजन', 'nitrogen'],
  ['सोडियम', 'sodium'],
  ['पोटैशियम', 'potassium'],
  ['कैल्शियम', 'calcium'],
  ['मैग्नीशियम', 'magnesium'],
  ['जिंक', 'zinc'],
  ['आयरन', 'iron'],
  ['लोहा', 'iron'],
  ['कॉपर', 'copper'],
  ['ताँबा', 'copper'],
  ['सिल्वर', 'silver'],
  ['चाँदी', 'silver'],
  ['गोल्ड', 'gold'],
  ['सोना', 'gold'],
  ['क्लोरीन', 'chlorine'],
  ['अवक्षेपण', 'precipitation'],
  ['संयोजन अभिक्रिया', 'combination reaction'],
  ['वियोजन अभिक्रिया', 'decomposition reaction'],
  ['विस्थापन अभिक्रिया', 'displacement reaction'],
  ['उदासीनीकरण', 'neutralization'],
  ['जैव प्रक्रम', 'life processes'],
  ['प्रकाश संश्लेषण', 'photosynthesis'],
  ['श्वसन', 'respiration'],
  ['पाचन', 'digestion'],
  ['उत्सर्जन', 'excretion'],
  ['हृदय', 'heart'],
  ['मस्तिष्क', 'brain'],
  ['तन्त्रिका तंत्र', 'nervous system'],
  ['राष्ट्रवाद', 'nationalism'],
  ['संविधान', 'constitution'],
  ['लोकतंत्र', 'democracy'],
  ['संघवाद', 'federalism'],
  ['संसाधन', 'resources'],
  ['जलोढ़ मृदा', 'alluvial soil'],
  ['काली मृदा', 'black soil'],
  ['कृषि', 'agriculture'],
  ['वैश्वीकरण', 'globalization'],
  ['मुद्रा', 'currency / money'],
  ['उपभोक्ता', 'consumer'],
  ['भारत', 'India'],
  ['यूरोप', 'Europe'],
  ['बिहार', 'Bihar'],
  ['गणित', 'Maths'],
  ['भौतिक विज्ञान', 'Physics'],
  ['रसायन विज्ञान', 'Chemistry'],
  ['जीव विज्ञान', 'Biology'],
  ['विज्ञान', 'Science'],
  ['सामाजिक विज्ञान', 'Social Science'],
  ['इतिहास', 'History'],
  ['भूगोल', 'Geography'],
  ['नागरिक शास्त्र', 'Civics'],
  ['अर्थशास्त्र', 'Economics'],
  ['अंग्रेजी', 'English'],
  ['हिंदी', 'Hindi'],
  ['अध्याय', 'Chapter'],
  ['पाठ', 'Lesson'],
  ['प्रश्न', 'Question'],
  ['उत्तर', 'Answer'],
  ['सही', 'Correct'],
  ['गलत', 'Wrong'],
  ['और', 'and'],
  ['एवं', 'and'],
  ['तथा', 'and'],
  ['या', 'or'],
  ['के लिए', 'for'],
  ['के बीच', 'between'],
  ['के साथ', 'with'],
  ['में', 'in'],
  ['पर', 'on'],
  ['से', 'from'],
  ['का', 'of'],
  ['की', 'of'],
  ['के', 'of'],
  ['को', 'to'],
  ['है', 'is'],
  ['हैं', 'are'],
  ['नहीं', 'not'],
  ['सभी', 'All'],
  ['कोई नहीं', 'None'],
  ['तथापि', 'yet'],
  ['क्योंकि', 'because'],
  ['अतः', 'therefore'],
  ['यदि', 'if'],
  ['तब', 'then'],
  ['जहाँ', 'where'],
  ['जब', 'when'],
  ['अंक', 'Marks'],
  ['घंटे', 'Hours'],
  ['मिनट', 'Min'],
  ['सेकंड', 'Sec'],
  ['उदाहरण', 'Example'],
  ['विशेषता', 'Feature'],
  ['उपयोग', 'Uses'],
  ['नियम', 'Law / Rule'],
  ['सूत्र', 'Formula'],
  ['मान', 'Value'],
  ['रंग', 'Color'],
  ['तापमान', 'Temperature'],
];

const UR_PHRASES: [string, string][] = [
  ['निम्नलिखित में से कौन-सा', 'مندرجہ ذیل میں سے کون سا'],
  ['निम्नलिखित में से कौन', 'مندرجہ ذیل میں سے کون'],
  ['कहा जाता है', 'کہا جاتا ہے'],
  ['होता है', 'ہوتا ہے'],
  ['होती है', 'ہوتی ہے'],
  ['होते हैं', 'ہوتے ہیں'],
  ['गणित', 'ریاضی'],
  ['भौतिक विज्ञान', 'طبیعیات'],
  ['रसायन विज्ञान', 'کیمیا'],
  ['जीव विज्ञान', 'حیاتیات'],
  ['विज्ञान', 'سائنس'],
  ['सामाजिक विज्ञान', 'سماجی علوم'],
  ['इतिहास', 'تاریخ'],
  ['भूगोल', 'جغرافیہ'],
  ['नागरिक शास्त्र', 'شہریت'],
  ['अर्थशास्त्र', 'معاشیات'],
  ['अंग्रेजी', 'انگریزی'],
  ['हिंदी', 'ہندی'],
  ['अध्याय', 'باب'],
  ['पाठ', 'سبق'],
  ['सही', 'درست'],
  ['गलत', 'غلط'],
  ['सभी', 'تمام'],
  ['अम्ल', 'تیزاب'],
  ['क्षार', 'اساس'],
  ['लवण', 'نمک'],
  ['विद्युत', 'برق'],
  ['प्रतिरोध', 'مزاحمت'],
  ['प्रकाश', 'روشنی'],
  ['दर्पण', 'آئینہ'],
  ['लेंस', 'عدسہ'],
  ['परखनली', 'ٹیسٹ ٹیوب'],
  ['बर्नर', 'برنر'],
  ['अभिक्रिया', 'تعامل'],
  ['समीकरण', 'مساوات'],
  ['राष्ट्रवाद', 'قوم پرستی'],
  ['लोकतंत्र', 'جمہوریت'],
  ['भारत', 'بھارت'],
  ['यूरोप', 'یورپ'],
  ['बिहार', 'بہار'],
  ['नहीं', 'نہیں'],
  ['और', 'اور'],
  ['एवं', 'اور'],
  ['तथा', 'اور'],
  ['में', 'میں'],
  ['से', 'سے'],
  ['को', 'کو'],
  ['का', 'کا'],
  ['की', 'کی'],
  ['के', 'کے'],
  ['है', 'ہے'],
  ['हैं', 'ہیں'],
];

// Clean phonetic Devanagari -> Urdu script mapper for residual tokens
const DEVA_VOWEL_UR: Record<string, string> = {
  'अ': 'اَ', 'आ': 'آ', 'इ': 'اِ', 'ई': 'ای', 'उ': 'اُ', 'ऊ': 'او',
  'ए': 'اے', 'ऐ': 'اَے', 'ओ': 'او', 'औ': 'اَو', 'ऋ': 'رِ',
};
const DEVA_MATRA_UR: Record<string, string> = {
  'ा': 'ا', 'ि': 'ِ', 'ी': 'ی', 'ु': 'ُ', 'ू': 'و', 'े': 'ے', 'ै': 'ے', 'ो': 'و', 'ौ': 'و', 'ं': 'ں', 'ः': 'ہ', 'ँ': 'ں', '्': '', 'ृ': 'ر',
};
const DEVA_CONS_UR: Record<string, string> = {
  'क': 'ک', 'ख': 'کھ', 'ग': 'گ', 'घ': 'گھ', 'ङ': 'نگ',
  'च': 'چ', 'छ': 'چھ', 'ज': 'ج', 'झ': 'جھ', 'ञ': 'نج',
  'ट': 'ٹ', 'ठ': 'ٹھ', 'ड': 'ڈ', 'ढ': 'ڈھ', 'ण': 'ن',
  'त': 'ت', 'थ': 'تھ', 'द': 'د', 'ध': 'دھ', 'न': 'ن',
  'प': 'پ', 'फ': 'پھ', 'ब': 'ب', 'भ': 'بھ', 'म': 'م',
  'य': 'ی', 'र': 'ر', 'ल': 'ل', 'व': 'و',
  'श': 'ش', 'ष': 'ش', 'स': 'س', 'ह': 'ہ',
  'क़': 'ق', 'ख़': 'خ', 'ग़': 'غ', 'ज़': 'ز', 'फ़': 'ف', 'ड़': 'ڑ', 'ढ़': 'ڑھ',
};

// Clean Devanagari -> readable Latin/Roman fallback for residual proper nouns in English mode
const DEVA_LATIN: Record<string, string> = {
  'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri',
  'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ं': 'n', 'ः': 'h', 'ँ': 'n',
  'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ृ': 'ri', '्': '',
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
  'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
  'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
  'ड़': 'r', 'ढ़': 'rh', 'ज़': 'z', 'फ़': 'f', 'क़': 'q', 'ख़': 'kh', 'ग़': 'gh', '।': '.',
};

function convertDevanagariSegment(seg: string, targetLang: AppLanguage): string {
  if (targetLang === 'hi' || targetLang === 'sa' || targetLang === 'mr') {
    return seg;
  }

  // Indic parallel Unicode blocks from Devanagari (0x0900)
  const blockOffsets: Partial<Record<AppLanguage, number>> = {
    bn: 0x0980 - 0x0900,
    pa: 0x0a00 - 0x0900,
    gu: 0x0a80 - 0x0900,
    ta: 0x0b80 - 0x0900,
    te: 0x0c00 - 0x0900,
  };

  const offset = blockOffsets[targetLang];
  if (offset !== undefined) {
    let out = '';
    for (let i = 0; i < seg.length; i++) {
      const code = seg.charCodeAt(i);
      if (code >= 0x0900 && code <= 0x097f) {
        if (code === 0x0964) {
          out += targetLang === 'bn' || targetLang === 'pa' ? '।' : '.';
          continue;
        }
        // Tamil lacks aspirated/voiced stop codepoints; map safely to base consonants
        let mappedCode = code + offset;
        if (targetLang === 'ta') {
          const baseMap: Record<number, string> = {
            0x0916: 'க', 0x0917: 'க', 0x0918: 'க',
            0x091b: 'ச', 0x091d: 'ஜ',
            0x0920: 'ட', 0x0921: 'ட', 0x0922: 'ட',
            0x0925: 'த', 0x0926: 'த', 0x0927: 'த',
            0x092b: 'ப', 0x092c: 'ப', 0x092d: 'ப',
            0x090b: 'ரி', 0x0943: 'ி', 0x0902: 'ம்', 0x0901: 'ம்',
          };
          if (baseMap[code]) {
            out += baseMap[code];
            continue;
          }
        }
        out += String.fromCharCode(mappedCode);
      } else {
        out += seg[i];
      }
    }
    return out;
  }

  if (targetLang === 'ur') {
    let out = '';
    const chars = Array.from(seg);
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const next = chars[i + 1];
      if (next === '़' && DEVA_CONS_UR[ch + next]) {
        out += DEVA_CONS_UR[ch + next];
        i++;
        continue;
      }
      if (DEVA_VOWEL_UR[ch]) {
        out += DEVA_VOWEL_UR[ch];
      } else if (DEVA_MATRA_UR[ch] !== undefined) {
        out += DEVA_MATRA_UR[ch];
      } else if (DEVA_CONS_UR[ch]) {
        out += DEVA_CONS_UR[ch];
      } else if (ch === '।') {
        out += '۔';
      } else if (ch !== '़') {
        out += ch;
      }
    }
    return out;
  }

  // English romanization fallback for untranslated Devanagari proper nouns
  let out = '';
  const chars = Array.from(seg);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];
    if (next === '़' && DEVA_LATIN[ch + next]) {
      out += DEVA_LATIN[ch + next];
      i++;
      continue;
    }
    if (ch === 'क्ष') {
      out += 'ksh';
      continue;
    }
    const isConsonant = ch >= 'क' && ch <= 'ह';
    const mapped = DEVA_LATIN[ch];
    if (mapped !== undefined) {
      out += mapped;
      if (isConsonant) {
        const hasMatraAfter =
          next !== undefined &&
          (next === '्' || (next >= 'ा' && next <= 'ौ') || next === 'ृ' || next === 'ॅ' || next === 'ॉ');
        const isWordEnd = !next || !/[\u0900-\u097F]/.test(next);
        if (!hasMatraAfter && !isWordEnd) {
          out += 'a';
        }
      }
    } else if (ch !== '़') {
      out += ch;
    }
  }
  return out;
}

const translationCache = new Map<string, string>();

export function translateAcademicText(text: string, lang: AppLanguage): string {
  if (!text || lang === 'hi') return text;

  const cacheKey = `${lang}::${text}`;
  const cached = translationCache.get(cacheKey);
  if (cached !== undefined) return cached;

  let working = text;

  // 1. Apply exact vocabulary/phrase replacements for English and Urdu
  const dict = lang === 'en' ? EN_PHRASES : lang === 'ur' ? UR_PHRASES : null;
  if (dict) {
    for (const [hiPhrase, targetPhrase] of dict) {
      if (working.includes(hiPhrase)) {
        working = working.split(hiPhrase).join(targetPhrase);
      }
    }
  }

  // 2. Replace any remaining Devanagari runs cleanly without touching math/chemicals/Latin/ASCII
  if (/[\u0900-\u097F]/.test(working) && lang !== 'sa' && lang !== 'mr') {
    working = working.replace(/[\u0900-\u097F]+/g, (segment) =>
      convertDevanagariSegment(segment, lang)
    );
  }

  if (translationCache.size > 4000) {
    translationCache.clear();
  }
  translationCache.set(cacheKey, working);
  return working;
}

export function translateSettingLabel(
  value: string,
  lang: AppLanguage
): string {
  if (lang === 'hi') return value;
  const exactMap: Record<string, Partial<Record<AppLanguage, string>>> = {
    'बिहार बोर्ड (BSEB) · NCERT': {
      en: 'Bihar Board (BSEB) · NCERT',
      ur: 'بہار بورڈ (BSEB) · NCERT',
      sa: 'बिहारमण्डलम् (BSEB) · NCERT',
      bn: 'বিহার বোর্ড (BSEB) · NCERT',
    },
    'CBSE बोर्ड · NCERT': {
      en: 'CBSE Board · NCERT',
      ur: 'CBSE بورڈ · NCERT',
      sa: 'CBSE मण्डलम् · NCERT',
    },
    'UP / MP / झारखंड / राजस्थान बोर्ड': {
      en: 'UP / MP / Jharkhand / Rajasthan Board',
      ur: 'UP / MP / جھارکھنڈ / راجستھان بورڈ',
      sa: 'UP / MP / झारखण्ड / राजस्थानमण्डलम्',
    },
    'ऑब्सिडियन डार्क': { en: 'Obsidian Dark', ur: 'اوبسیڈین ڈارک', sa: 'कृष्णप्रस्तरः' },
    'नेवी नाइट (लोगो थीम)': { en: 'Navy Night (Logo Theme)', ur: 'نیوی نائٹ (لوگو تھیم)', sa: 'नीलरात्रिः' },
    'प्योर OLED ब्लैक': { en: 'Pure OLED Black', ur: 'خالص OLED بلیک', sa: 'शुद्ध-कृष्णम्' },
    'वाइट मोड (सफ़ेद)': { en: 'White Mode (Light)', ur: 'وائٹ موڈ (سفید)', sa: 'श्वेतपृष्ठम्' },
    'रॉयल नीला': { en: 'Royal Blue', ur: 'رائل نیلا', sa: 'राजनीलः' },
    'एमराल्ड हरा': { en: 'Emerald Green', ur: 'زمرد سبز', sa: 'मरकतहरितः' },
    'गोल्डन एम्बर': { en: 'Golden Amber', ur: 'گولڈن امبر', sa: 'स्वर्णपीतः' },
    'रॉयल बैंगनी': { en: 'Royal Violet', ur: 'رائل جامنی', sa: 'राजनीललोहितः' },
    'क्रिमसन लाल': { en: 'Crimson Red', ur: 'کرمزن سرخ', sa: 'रक्तवर्णः' },
    'कॉम्पैक्ट': { en: 'Compact', ur: 'مختصر', sa: 'सङ्क्षिप्तम्' },
    'सामान्य': { en: 'Normal / Medium', ur: 'عام', sa: 'सामान्यम्' },
    'बड़ा (स्पष्ट)': { en: 'Large (Clear)', ur: 'بڑا (واضح)', sa: 'बृहत् (स्पष्टम्)' },
    'आसान': { en: 'Easy', ur: 'آسان', sa: 'सरलम्' },
    'कठिन': { en: 'Hard', ur: 'مشکل', sa: 'कठिनम्' },
    '30 सेकंड / प्रश्न': { en: '30 sec / Q', ur: '30 سیکنڈ / سوال', sa: '30 पलम् / प्रश्नः' },
    '45 सेकंड / प्रश्न': { en: '45 sec / Q', ur: '45 سیکنڈ / سوال', sa: '45 पलम् / प्रश्नः' },
    '60 सेकंड / प्रश्न': { en: '60 sec / Q', ur: '60 سیکنڈ / سوال', sa: '60 पलम् / प्रश्नः' },
    '90 सेकंड / प्रश्न': { en: '90 sec / Q', ur: '90 سیکنڈ / سوال', sa: '90 पलम् / प्रश्नः' },
    'बिना समय सीमा': { en: 'Unlimited Time', ur: 'بغیر وقت کی حد', sa: 'असीमितसमयः' },
  };
  const found = exactMap[value]?.[lang];
  if (found) return found;
  return translateAcademicText(value, lang);
}
