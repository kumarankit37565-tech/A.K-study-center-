import { SubjectId } from '../data/types';
import { AppLanguage } from './languages';

export interface SubjectLocalizedMeta {
  name: string;
  bookTitle: string;
  boardWeightage: string;
  summary: string;
}

export const SUBJECT_TRANSLATIONS: Record<
  AppLanguage,
  Record<SubjectId, SubjectLocalizedMeta>
> = {
  hi: {
    maths: {
      name: 'गणित',
      bookTitle: 'NCERT कक्षा 10 गणित (अध्याय 1–14)',
      boardWeightage: '80 अंक थ्योरी · 20 अंक आंतरिक',
      summary: 'वास्तविक संख्याएँ, बीजगणित, निर्देशांक, त्रिकोणमिति, वृत्त, क्षेत्रमिति, सांख्यिकी और प्रायिकता के संपूर्ण हल।',
    },
    science: {
      name: 'विज्ञान',
      bookTitle: 'NCERT कक्षा 10 विज्ञान (अध्याय 1–13)',
      boardWeightage: '80 अंक थ्योरी · 20 अंक प्रयोगात्मक',
      summary: 'रसायन, जीव विज्ञान एवं भौतिक विज्ञान के सभी 13 अध्यायों के विस्तृत नोट्स, सूत्र व पिछले बोर्ड प्रश्न।',
    },
    sst: {
      name: 'सामाजिक विज्ञान',
      bookTitle: 'इतिहास · भूगोल · नागरिक शास्त्र · अर्थशास्त्र',
      boardWeightage: '80 अंक थ्योरी · 20 अंक आंतरिक',
      summary: 'राष्ट्रवाद के प्रमुख घटनाक्रम, संसाधन एवं मृदा प्रकार, संघवाद, और भारतीय अर्थव्यवस्था के क्षेत्रक।',
    },
    english: {
      name: 'अंग्रेजी',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 अंक थ्योरी · 20 अंक मूल्यांकन',
      summary: 'गद्य-पद्य का हिंदी सारांश, काव्य अलंकार, और बोर्ड परीक्षा के लिए औपचारिक पत्र व ग्रामर नियम।',
    },
    hindi: {
      name: 'हिंदी',
      bookTitle: 'क्षितिज भाग-2 · कृतिका · व्याकरण',
      boardWeightage: '80 अंक थ्योरी · 20 अंक आंतरिक',
      summary: 'काव्य एवं गद्य खंड की सटीक व्याख्या, वाक्य भेद, वाच्य परिवर्तन, पद-परिचय और अलंकार अभ्यास।',
    },
    sanskrit: {
      name: 'संस्कृत',
      bookTitle: 'पीयूषम् भाग-2 · पद्य, कथा, संवाद एवं निबन्ध',
      boardWeightage: '100 अंक बोर्ड परीक्षा',
      summary: 'मङ्गलम् से विश्वशान्तिः तक सभी 14 अध्यायों के अध्यायवार वस्तुनिष्ठ प्रश्न व परीक्षा वर्ष।',
    },
  },
  en: {
    maths: {
      name: 'Mathematics',
      bookTitle: 'NCERT Class 10 Mathematics (Chapters 1–14)',
      boardWeightage: '80 Marks Theory · 20 Marks Internal',
      summary: 'Complete solutions for Real Numbers, Algebra, Coordinate Geometry, Trigonometry, Circles, Mensuration, Statistics & Probability.',
    },
    science: {
      name: 'Science',
      bookTitle: 'NCERT Class 10 Science (Chapters 1–13)',
      boardWeightage: '80 Marks Theory · 20 Marks Practical',
      summary: 'Detailed notes, formulas, chemical equations & past board questions across Chemistry, Biology and Physics.',
    },
    sst: {
      name: 'Social Science',
      bookTitle: 'History · Geography · Civics · Economics',
      boardWeightage: '80 Marks Theory · 20 Marks Internal',
      summary: 'Key milestones of Nationalism, Resources & Soil types, Federalism, and Sectors of Indian Economy.',
    },
    english: {
      name: 'English',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 Marks Theory · 20 Marks Assessment',
      summary: 'Prose & poetry summaries, poetic devices, formal letters, and core Board Grammar rules.',
    },
    hindi: {
      name: 'Hindi',
      bookTitle: 'Kshitij Part-2 · Kritika · Grammar',
      boardWeightage: '80 Marks Theory · 20 Marks Internal',
      summary: 'Accurate prose & poetry explanations, sentence types, voice conversion, parsing & figures of speech.',
    },
    sanskrit: {
      name: 'Sanskrit',
      bookTitle: 'Piyusham Part-2 · Poetry, Stories, Dialogue & Essays',
      boardWeightage: '100 Marks Board Exam',
      summary: 'Chapter-wise objective questions with board exam years across all 14 chapters.',
    },
  },
  ur: {
    maths: {
      name: 'ریاضی (میتھس)',
      bookTitle: 'NCERT جماعت دہم ریاضی (ابواب 1–14)',
      boardWeightage: '80 نمبر تھیوری · 20 نمبر انٹرنل',
      summary: 'حقیقی اعداد، الجبرا، کوآرڈینیٹ جیومیٹری، مثلثیات، دائرہ، مساحت، شماریات اور احتمال کے مکمل حل۔',
    },
    science: {
      name: 'سائنس',
      bookTitle: 'NCERT جماعت دہم سائنس (ابواب 1–13)',
      boardWeightage: '80 نمبر تھیوری · 20 نمبر پریکٹیکل',
      summary: 'کیمیا، حیاتیات اور طبیعیات کے تمام 13 ابواب کے تفصیلی نوٹس، فارمولے اور بورڈ سوالات۔',
    },
    sst: {
      name: 'سماجی علوم',
      bookTitle: 'تاریخ · جغرافیہ · شہریت · معاشیات',
      boardWeightage: '80 نمبر تھیوری · 20 نمبر انٹرنل',
      summary: 'قوم پرستی کے اہم واقعات، وسائل اور مٹی کی اقسام، وفاقیت اور بھارتی معیشت کے شعبے۔',
    },
    english: {
      name: 'انگریزی',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 نمبر تھیوری · 20 نمبر تشخیص',
      summary: 'نثر و نظم کا خلاصہ، شعری صنعتیں، رسمی خطوط اور بورڈ امتحان کے لیے گرامر کے قواعد۔',
    },
    hindi: {
      name: 'ہندی',
      bookTitle: 'کشتیج حصہ 2 · کرتیکا · قواعد',
      boardWeightage: '80 نمبر تھیوری · 20 نمبر انٹرنل',
      summary: 'نظم و نثر کی واضح تشریح، جملوں کی اقسام، فعل کی تبدیلی اور صنعتوں کی مشق۔',
    },
    sanskrit: {
      name: 'سنسکرت',
      bookTitle: 'پیوشم حصہ 2 · نظم، کہانی، مکالمہ اور مضمون',
      boardWeightage: '100 نمبر بورڈ امتحان',
      summary: 'تمام 14 ابواب کے باب وار معروضی سوالات اور بورڈ امتحانی سال۔',
    },
  },
  sa: {
    maths: {
      name: 'गणितम्',
      bookTitle: 'NCERT दशमकक्षा गणितम् (अध्यायाः 1–14)',
      boardWeightage: '80 अङ्काः सिद्धान्तः · 20 आन्तरिकम्',
      summary: 'वास्तविकसंख्याः, बीजगणितम्, निर्देशाङ्कज्यामितिः, त्रिकोणमितिः, वृत्तं, क्षेत्रमितिः, सांख्यिकी, प्रायिकता च।',
    },
    science: {
      name: 'विज्ञानम्',
      bookTitle: 'NCERT दशमकक्षा विज्ञानम् (अध्यायाः 1–13)',
      boardWeightage: '80 अङ्काः सिद्धान्तः · 20 प्रायोगिकम्',
      summary: 'रसायन-जीव-भौतिकविज्ञानानां सर्वेषां त्रयोदशाध्यायानां विस्तृताः टिप्पण्यः, सूत्राणि प्रश्नाश्च।',
    },
    sst: {
      name: 'सामाजिकविज्ञानम्',
      bookTitle: 'इतिहासः · भूगोलः · नागरिकशास्त्रम् · अर्थशास्त्रम्',
      boardWeightage: '80 अङ्काः सिद्धान्तः · 20 आन्तरिकम्',
      summary: 'राष्ट्रवादस्य प्रमुखाः घटनाः, संसाधनानि मृदाप्रकाराश्च, संघवादः, भारतीय-अर्थव्यवस्थायाः क्षेत्राणि च।',
    },
    english: {
      name: 'आङ्ग्लभाषा',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 अङ्काः सिद्धान्तः · 20 मूल्याङ्कनम्',
      summary: 'गद्यपद्यसारांशः, काव्यालङ्काराः, औपचारिकपत्राणि व्याकरणनियमाश्च।',
    },
    hindi: {
      name: 'हिन्दीभाषा',
      bookTitle: 'क्षितिज भाग-2 · कृतिका · व्याकरणम्',
      boardWeightage: '80 अङ्काः सिद्धान्तः · 20 आन्तरिकम्',
      summary: 'काव्यगद्यखण्डयोः सम्यग् व्याख्या, वाक्यभेदाः, वाच्यपरिवर्तनं, पदपरिचयः अलङ्काराभ्यासश्च।',
    },
    sanskrit: {
      name: 'संस्कृतम्',
      bookTitle: 'पीयूषम् भाग-2 · पद्यं, कथा, संवादः निबन्धाश्च',
      boardWeightage: '100 अङ्काः मण्डलपरीक्षा',
      summary: 'मङ्गलम् आरभ्य विश्वशान्तिः पर्यन्तं चतुर्दशाध्यायानां वस्तुनिष्ठप्रश्नाः परीक्षावर्षाणि च।',
    },
  },
  bn: {
    maths: {
      name: 'গণিত',
      bookTitle: 'NCERT দশম শ্রেণি গণিত (অধ্যায় ১–১৪)',
      boardWeightage: '৮০ নম্বর থিওরি · ২০ নম্বর অভ্যন্তরীণ',
      summary: 'বাস্তব সংখ্যা, বীজগণিত, স্থানাঙ্ক জ্যামিতি, ত্রিকোণমিতি, বৃত্ত, পরিমিতি, পরিসংখ্যান ও সম্ভাবনা।',
    },
    science: {
      name: 'বিজ্ঞান',
      bookTitle: 'NCERT দশম শ্রেণি বিজ্ঞান (অধ্যায় ১–১৩)',
      boardWeightage: '৮০ নম্বর থিওরি · ২০ নম্বর ব্যবহারিক',
      summary: 'রসায়ন, জীববিজ্ঞান এবং পদার্থবিজ্ঞানের ১৩টি অধ্যায়ের বিস্তারিত নোট, সূত্র ও বোর্ডের প্রশ্ন।',
    },
    sst: {
      name: 'সমাজবিজ্ঞান',
      bookTitle: 'ইতিহাস · ভূগোল · পৌরনীতি · অর্থনীতি',
      boardWeightage: '৮০ নম্বর থিওরি · ২০ নম্বর অভ্যন্তরীণ',
      summary: 'জাতীয়তাবাদ, সম্পদ ও মাটির ধরন, যুক্তরাষ্ট্রীয় ব্যবস্থা এবং ভারতীয় অর্থনীতির ক্ষেত্রসমূহ।',
    },
    english: {
      name: 'ইংরেজি',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '৮০ নম্বর থিওরি · ২০ নম্বর মূল্যায়ন',
      summary: 'গদ্য ও পদ্যের সারসংক্ষেপ, অলঙ্কার, আনুষ্ঠানিক চিঠি ও বোর্ডের ব্যাকরণ নিয়ম।',
    },
    hindi: {
      name: 'হিন্দি',
      bookTitle: 'ক্ষিতিজ ভাগ-২ · কৃতিকা · ব্যাকরণ',
      boardWeightage: '৮০ নম্বর থিওরি · ২০ নম্বর অভ্যন্তরীণ',
      summary: 'কবিতা ও গদ্যের ব্যাখ্যা, বাক্যের প্রকারভেদ, বাচ্য পরিবর্তন ও অলঙ্কার অনুশীলন।',
    },
    sanskrit: {
      name: 'সংস্কৃত',
      bookTitle: 'পীযূষম্ ভাগ-২ · পদ্য, গল্প, সংলাপ ও প্রবন্ধ',
      boardWeightage: '১০০ নম্বর বোর্ড পরীক্ষা',
      summary: '১৪টি অধ্যায়ের অধ্যায়ভিত্তিক নৈর্ব্যক্তিক প্রশ্ন ও পরীক্ষার সাল।',
    },
  },
  mr: {
    maths: {
      name: 'गणित',
      bookTitle: 'NCERT इयत्ता १० वी गणित (अध्याय १–१४)',
      boardWeightage: '८० गुण लेखी · २० गुण अंतर्गत',
      summary: 'वास्तव संख्या, बीजगणित, निर्देशक भूमिती, त्रिकोणमिती, वर्तुळ, क्षेत्रफळ, सांख्यिकी व संभाव्यता.',
    },
    science: {
      name: 'विज्ञान',
      bookTitle: 'NCERT इयत्ता १० वी विज्ञान (अध्याय १–१३)',
      boardWeightage: '८० गुण लेखी · २० गुण प्रात्यक्षिक',
      summary: 'रसायनशास्त्र, जीवशास्त्र आणि भौतिकशास्त्रातील सर्व १३ अध्यायांच्या सविस्तर नोट्स व सूत्रे.',
    },
    sst: {
      name: 'सामाजिक शास्त्र',
      bookTitle: 'इतिहास · भूगोल · नागरिकशास्त्र · अर्थशास्त्र',
      boardWeightage: '८० गुण लेखी · २० गुण अंतर्गत',
      summary: 'राष्ट्रवादाच्या घटना, संसाधने व मृदा प्रकार, संघराज्य व्यवस्था आणि भारतीय अर्थव्यवस्थेची क्षेत्रे.',
    },
    english: {
      name: 'इंग्रजी',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '८० गुण लेखी · २० गुण मूल्यमापन',
      summary: 'गद्य व पद्य सारांश, काव्य अलंकार, औपचारिक पत्रलेखन आणि व्याकरण नियम.',
    },
    hindi: {
      name: 'हिंदी',
      bookTitle: 'क्षितिज भाग-२ · कृतिका · व्याकरण',
      boardWeightage: '८० गुण लेखी · २० गुण अंतर्गत',
      summary: 'गद्य व पद्य स्पष्टीकरण, वाक्य प्रकार, प्रयोग आणि अलंकार सराव.',
    },
    sanskrit: {
      name: 'संस्कृत',
      bookTitle: 'पीयूषम् भाग-२ · पद्य, कथा, संवाद व निबंध',
      boardWeightage: '१०० गुण बोर्ड परीक्षा',
      summary: 'सर्व १४ अध्यायांचे अध्यायनिहाय वस्तुनिष्ठ प्रश्न व परीक्षा वर्ष.',
    },
  },
  gu: {
    maths: {
      name: 'ગણિત',
      bookTitle: 'NCERT ધોરણ 10 ગણિત (પ્રકરણ 1–14)',
      boardWeightage: '80 ગુણ થિયરી · 20 ગુણ આંતરિક',
      summary: 'વાસ્તવિક સંખ્યાઓ, બીજગણિત, યામ ભૂમિતિ, ત્રિકોણમિતિ, વર્તુળ, પૃષ્ઠફળ, આંકડાશાસ્ત્ર અને સંભાવના.',
    },
    science: {
      name: 'વિજ્ઞાન',
      bookTitle: 'NCERT ધોરણ 10 વિજ્ઞાન (પ્રકરણ 1–13)',
      boardWeightage: '80 ગુણ થિયરી · 20 ગુણ પ્રાયોગિક',
      summary: 'રસાયણ, જીવવિજ્ઞાન અને ભૌતિકવિજ્ઞાનના તમામ 13 પ્રકરણોની વિગતવાર નોટ્સ અને સૂત્રો.',
    },
    sst: {
      name: 'સામાજિક વિજ્ઞાન',
      bookTitle: 'ઇતિહાસ · ભૂગોળ · નાગરિકશાસ્ત્ર · અર્થશાસ્ત્ર',
      boardWeightage: '80 ગુણ થિયરી · 20 ગુણ આંતરિક',
      summary: 'રાષ્ટ્રવાદની મુખ્ય ઘટનાઓ, સંસાધનો અને જમીનના પ્રકારો, સંઘવાદ અને ભારતીય અર્થતંત્રના ક્ષેત્રો.',
    },
    english: {
      name: 'અંગ્રેજી',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 ગુણ થિયરી · 20 ગુણ મૂલ્યાંકન',
      summary: 'ગદ્ય-પદ્ય સારાંશ, કાવ્ય અલંકારો, ઔપચારિક પત્રો અને બોર્ડ વ્યાકરણ નિયમો.',
    },
    hindi: {
      name: 'હિન્દી',
      bookTitle: 'ક્ષિતિજ ભાગ-2 · કૃતિકા · વ્યાકરણ',
      boardWeightage: '80 ગુણ થિયરી · 20 ગુણ આંતરિક',
      summary: 'કાવ્ય અને ગદ્ય ખંડની સચોટ સમજૂતી, વાક્ય ભેદ અને અલંકાર અભ્યાસ.',
    },
    sanskrit: {
      name: 'સંસ્કૃત',
      bookTitle: 'પીયૂષમ્ ભાગ-2 · પદ્ય, કથા, સંવાદ અને નિબંધ',
      boardWeightage: '100 ગુણ બોર્ડ પરીક્ષા',
      summary: 'તમામ 14 પ્રકરણોના વૈકલ્પિક પ્રશ્નો અને પરીક્ષા વર્ષ.',
    },
  },
  pa: {
    maths: {
      name: 'ਗਣਿਤ',
      bookTitle: 'NCERT ਜਮਾਤ 10 ਗਣਿਤ (ਅਧਿਆਇ 1–14)',
      boardWeightage: '80 ਅੰਕ ਥਿਊਰੀ · 20 ਅੰਕ ਅੰਦਰੂਨੀ',
      summary: 'ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ, ਬੀਜਗਣਿਤ, ਨਿਰਦੇਸ਼-ਅੰਕ ਜਿਆਮਿਤੀ, ਤਿਕੋਣਮਿਤੀ, ਚੱਕਰ, ਅੰਕੜਾ-ਵਿਗਿਆਨ ਅਤੇ ਸੰਭਾਵਨਾ।',
    },
    science: {
      name: 'ਵਿਗਿਆਨ',
      bookTitle: 'NCERT ਜਮਾਤ 10 ਵਿਗਿਆਨ (ਅਧਿਆਇ 1–13)',
      boardWeightage: '80 ਅੰਕ ਥਿਊਰੀ · 20 ਅੰਕ ਪ੍ਰਯੋਗੀ',
      summary: 'ਰਸਾਇਣ, ਜੀਵ-ਵਿਗਿਆਨ ਅਤੇ ਭੌਤਿਕ ਵਿਗਿਆਨ ਦੇ ਸਾਰੇ 13 ਅਧਿਆਇਆਂ ਦੇ ਨੋਟਸ ਅਤੇ ਸੂਤਰ।',
    },
    sst: {
      name: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ',
      bookTitle: 'ਇਤਿਹਾਸ · ਭੂਗੋਲ · ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ · ਅਰਥ-ਸ਼ਾਸਤਰ',
      boardWeightage: '80 ਅੰਕ ਥਿਊਰੀ · 20 ਅੰਕ ਅੰਦਰੂਨੀ',
      summary: 'ਰਾਸ਼ਟਰਵਾਦ ਦੀਆਂ ਘਟਨਾਵਾਂ, ਸਰੋਤ ਅਤੇ ਮਿੱਟੀ ਦੀਆਂ ਕਿਸਮਾਂ, ਸੰਘਵਾਦ ਅਤੇ ਭਾਰਤੀ ਅਰਥਚਾਰੇ ਦੇ ਖੇਤਰ।',
    },
    english: {
      name: 'ਅੰਗਰੇਜ਼ੀ',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 ਅੰਕ ਥਿਊਰੀ · 20 ਅੰਕ ਮੁਲਾਂਕਣ',
      summary: 'ਗਦ ਅਤੇ ਕਵਿਤਾ ਸਾਰ, ਕਾਵਿ ਅਲੰਕਾਰ, ਪੱਤਰ ਲੇਖਣ ਅਤੇ ਬੋਰਡ ਵਿਆਕਰਣ ਨਿਯਮ।',
    },
    hindi: {
      name: 'ਹਿੰਦੀ',
      bookTitle: 'ਕਸ਼ਿਤਿਜ ਭਾਗ-2 · ਕ੍ਰਿਤਿਕਾ · ਵਿਆਕਰਣ',
      boardWeightage: '80 ਅੰਕ ਥਿਊਰੀ · 20 ਅੰਕ ਅੰਦਰੂਨੀ',
      summary: 'ਕਾਵਿ ਅਤੇ ਗਦ ਦੀ ਸਹੀ ਵਿਆਖਿਆ, ਵਾਕ ਭੇਦ, ਵਾਚ ਪਰਿਵਰਤਨ ਅਤੇ ਅਲੰਕਾਰ ਅਭਿਆਸ।',
    },
    sanskrit: {
      name: 'ਸੰਸਕ੍ਰਿਤ',
      bookTitle: 'ਪੀਯੂਸ਼ਮ੍ ਭਾਗ-2 · ਪਦ, ਕਥਾ, ਸੰਵਾਦ ਅਤੇ ਨਿਬੰਧ',
      boardWeightage: '100 ਅੰਕ ਬੋਰਡ ਪ੍ਰੀਖਿਆ',
      summary: 'ਸਾਰੇ 14 ਅਧਿਆਇਆਂ ਦੇ ਵਸਤੂਨਿਸ਼ਠ ਪ੍ਰਸ਼ਨ ਅਤੇ ਪ੍ਰੀਖਿਆ ਸਾਲ।',
    },
  },
  ta: {
    maths: {
      name: 'கணிதம்',
      bookTitle: 'NCERT வகுப்பு 10 கணிதம் (அத்தியாயங்கள் 1–14)',
      boardWeightage: '80 மதிப்பெண் எழுத்து · 20 அகமதிப்பீடு',
      summary: 'மெய் எண்கள், இயற்கணிதம், ஆயத்தொலை வடிவியல், முக்கோணவியல், வட்டம், புள்ளியியல் மற்றும் நிகழ்தகவு.',
    },
    science: {
      name: 'அறிவியல்',
      bookTitle: 'NCERT வகுப்பு 10 அறிவியல் (அத்தியாயங்கள் 1–13)',
      boardWeightage: '80 மதிப்பெண் எழுத்து · 20 செய்முறை',
      summary: 'வேதியியல், உயிரியல் மற்றும் இயற்பியல் 13 அத்தியாயங்களின் குறிப்புகள், சூத்திரங்கள் மற்றும் வாரிய வினாக்கள்.',
    },
    sst: {
      name: 'சமூக அறிவியல்',
      bookTitle: 'வரலாறு · புவியியல் · குடிமையியல் · பொருளியல்',
      boardWeightage: '80 மதிப்பெண் எழுத்து · 20 அகமதிப்பீடு',
      summary: 'தேசியவாத நிகழ்வுகள், வளங்கள் மற்றும் மண் வகைகள், கூட்டாட்சி மற்றும் இந்தியப் பொருளாதாரத் துறைகள்.',
    },
    english: {
      name: 'ஆங்கிலம்',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 மதிப்பெண் எழுத்து · 20 மதிப்பீடு',
      summary: 'உரைநடை மற்றும் கவிதைச் சுருக்கம், அணிகள், கடிதம் மற்றும் இலக்கண விதிகள்.',
    },
    hindi: {
      name: 'இந்தி',
      bookTitle: 'க்ஷிதிஜ் பகுதி-2 · கிருத்திகா · இலக்கணம்',
      boardWeightage: '80 மதிப்பெண் எழுத்து · 20 அகமதிப்பீடு',
      summary: 'கவிதை மற்றும் உரைநடை விளக்கம், வாக்கிய வகைகள் மற்றும் இலக்கணப் பயிற்சி.',
    },
    sanskrit: {
      name: 'சமஸ்கிருதம்',
      bookTitle: 'பீயூஷம் பகுதி-2 · செய்யுள், கதை, உரையாடல், கட்டுரை',
      boardWeightage: '100 மதிப்பெண் வாரியத் தேர்வு',
      summary: '14 அத்தியாயங்களின் கொள்குறி வினாக்கள் மற்றும் தேர்வு ஆண்டுகள்.',
    },
  },
  te: {
    maths: {
      name: 'గణితం',
      bookTitle: 'NCERT 10వ తరగతి గణితం (అధ్యాయాలు 1–14)',
      boardWeightage: '80 మార్కులు థియరీ · 20 ఇంటర్నల్',
      summary: 'వాస్తవ సంఖ్యలు, బీజగణితం, నిరూపక రేఖాగణితం, త్రికోణమితి, వృత్తం, సాంఖ్యకశాస్త్రం మరియు సంభావ్యత.',
    },
    science: {
      name: 'సైన్స్',
      bookTitle: 'NCERT 10వ తరగతి సైన్స్ (అధ్యాయాలు 1–13)',
      boardWeightage: '80 మార్కులు థియరీ · 20 ప్రాక్టికల్',
      summary: 'రసాయన, జీవ మరియు భౌతిక శాస్త్రంలోని 13 అధ్యాయాల వివరణాత్మక నోట్స్ మరియు సూత్రాలు.',
    },
    sst: {
      name: 'సాంఘిక శాస్త్రం',
      bookTitle: 'చరిత్ర · భూగోళం · పౌరశాస్త్రం · అర్థశాస్త్రం',
      boardWeightage: '80 మార్కులు థియరీ · 20 ఇంటర్నల్',
      summary: 'జాతీయవాద సంఘటనలు, వనరులు & నేలల రకాలు, సమాఖ్య వ్యవస్థ మరియు భారత ఆర్థిక రంగాలు.',
    },
    english: {
      name: 'ఇంగ్లీష్',
      bookTitle: 'First Flight · Footprints Without Feet',
      boardWeightage: '80 మార్కులు థియరీ · 20 అసెస్‌మెంట్',
      summary: 'గద్య-పద్య సారాంశాలు, అలంకారాలు, అధికారిక లేఖలు మరియు గ్రామర్ నియమాలు.',
    },
    hindi: {
      name: 'హిందీ',
      bookTitle: 'క్షితిజ్ భాగ్-2 · కృతికా · వ్యాకరణం',
      boardWeightage: '80 మార్కులు థియరీ · 20 ఇంటర్నల్',
      summary: 'కవిత మరియు గద్య వివరణ, వాక్య భేదాలు మరియు అలంకార అభ్యాసం.',
    },
    sanskrit: {
      name: 'సంస్కృతం',
      bookTitle: 'పీయూషమ్ భాగ్-2 · పద్యం, కథ, సంభాషణ, వ్యాసం',
      boardWeightage: '100 మార్కులు బోర్డ్ పరీక్ష',
      summary: '14 అధ్యాయాల ఆబ్జెక్టివ్ ప్రశ్నలు మరియు పరీక్ష సంవత్సరాలు.',
    },
  },
};

export interface QuizDeckLocalized {
  title: string;
  boardTag: string;
  subtitle: string;
  description: string;
}

export const QUIZ_DECK_TRANSLATIONS: Record<
  AppLanguage,
  Record<SubjectId, QuizDeckLocalized>
> = {
  hi: {
    maths: {
      title: 'गणित वस्तुनिष्ठ क्विज़',
      boardTag: 'कक्षा 10 गणित · NCERT / बोर्ड परीक्षा',
      subtitle: 'अध्याय 1 से 14 (वास्तविक संख्याएँ, बीजगणित, त्रिकोणमिति, ज्यामिति)',
      description: 'प्रत्येक प्रश्न के बाद सूत्र सहित सटीक व्याख्या व चरणबद्ध संकेत।',
    },
    science: {
      title: 'विज्ञान वस्तुनिष्ठ क्विज़',
      boardTag: 'कक्षा 10 विज्ञान · भौतिकी, रसायन एवं जीव विज्ञान',
      subtitle: 'अध्याय 1 से 13 (रासायनिक अभिक्रियाएँ, जैव प्रक्रम, प्रकाश, विद्युत)',
      description: 'SI मात्रक, रासायनिक समीकरण और सिद्धांतों के कारण सहित तुरंत उत्तर जाँच।',
    },
    sst: {
      title: 'सामाजिक विज्ञान रामबाण क्विज़',
      boardTag: 'कक्षा 10 सामाजिक विज्ञान · इतिहास, भूगोल, नागरिक शास्त्र व अर्थशास्त्र',
      subtitle: 'इतिहास, भूगोल, नागरिक शास्त्र एवं अर्थशास्त्र के अध्यायवार वस्तुनिष्ठ प्रश्न',
      description: 'इतिहास, भूगोल एवं आपदा, नागरिक शास्त्र और अर्थशास्त्र के अध्यायवार बोर्ड प्रश्नों का अभ्यास।',
    },
    english: {
      title: 'अंग्रेजी वस्तुनिष्ठ क्विज़',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'गद्य-पद्य पाठ, Poetic Devices, Tenses एवं Subject-Verb Concord',
      description: 'प्रमुख अध्यायों व व्याकरण नियमों के तुरंत हिंदी स्पष्टीकरण के साथ अभ्यास।',
    },
    hindi: {
      title: 'हिंदी वस्तुनिष्ठ क्विज़',
      boardTag: 'कक्षा 10 हिंदी · क्षितिज भाग-2, कृतिका एवं व्याकरण',
      subtitle: 'सूरदास के पद, राम-लक्ष्मण-परशुराम संवाद, वाक्य, वाच्य एवं अलंकार',
      description: 'काव्य खंड, गद्य खंड व बोर्ड व्याकरण के वस्तुनिष्ठ प्रश्नों का सटीक अभ्यास।',
    },
    sanskrit: {
      title: 'संस्कृत वस्तुनिष्ठ क्विज़',
      boardTag: 'कक्षा 10 संस्कृत · पीयूषम् भाग-2 / बोर्ड परीक्षा',
      subtitle: 'मङ्गलम् से विश्वशान्तिः तक सभी अध्याय (पद्य, कथा, संवाद एवं निबन्ध)',
      description: 'प्रत्येक अध्याय के वस्तुनिष्ठ प्रश्नों का परीक्षा वर्ष (हरे रंग में) सहित सटीक अभ्यास।',
    },
  },
  en: {
    maths: {
      title: 'Mathematics Objective Quiz',
      boardTag: 'Class 10 Maths · NCERT / Board Exam',
      subtitle: 'Chapters 1 to 14 (Real Numbers, Algebra, Trigonometry, Geometry)',
      description: 'Formula-backed explanations and step-by-step hints after every question.',
    },
    science: {
      title: 'Science Objective Quiz',
      boardTag: 'Class 10 Science · Physics, Chemistry & Biology',
      subtitle: 'Chapters 1 to 13 (Chemical Reactions, Life Processes, Light, Electricity)',
      description: 'Instant answer verification with SI units, balanced equations, and scientific reasons.',
    },
    sst: {
      title: 'Social Science Objective Quiz',
      boardTag: 'Class 10 Social Science · History, Geography, Civics & Economics',
      subtitle: 'Chapter-wise objective questions across History, Geography, Civics & Economics',
      description: 'Chapter-wise practice for History, Geography & Disasters, Civics, and Economics.',
    },
    english: {
      title: 'English Objective Quiz',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'Prose-Poetry lessons, Poetic Devices, Tenses & Subject-Verb Concord',
      description: 'Practice key chapters and grammar rules with instant explanations.',
    },
    hindi: {
      title: 'Hindi Objective Quiz',
      boardTag: 'Class 10 Hindi · Kshitij Part-2, Kritika & Grammar',
      subtitle: 'Surdas, Ram-Lakshman-Parshuram Samvad, Sentence, Voice & Alankar',
      description: 'Focused board-pattern MCQ practice across Poetry, Prose & Hindi Grammar.',
    },
    sanskrit: {
      title: 'Sanskrit Objective Quiz',
      boardTag: 'Class 10 Sanskrit · Piyusham Part-2 / Board Exam',
      subtitle: 'All chapters from Mangalam to Vishwashanti (Poetry, Story, Dialogue & Essays)',
      description: 'Chapter-wise objective MCQ practice with board exam years highlighted in green.',
    },
  },
  ur: {
    maths: {
      title: 'ریاضی معروضی کوئز',
      boardTag: 'جماعت دہم ریاضی · NCERT / بورڈ امتحان',
      subtitle: 'ابواب 1 تا 14 (حقیقی اعداد، الجبرا، مثلثیات، جیومیٹری)',
      description: 'ہر سوال کے بعد فارمولے سمیت درست وضاحت اور مرحلہ وار رہنمائی۔',
    },
    science: {
      title: 'سائنس معروضی کوئز',
      boardTag: 'جماعت دہم سائنس · طبیعیات، کیمیا اور حیاتیات',
      subtitle: 'ابواب 1 تا 13 (کیمیائی تعاملات، حیاتیاتی عمل، روشنی، بجلی)',
      description: 'SI اکائیوں، کیمیائی مساوات اور سائنسی وجوہات کے ساتھ فوری جانچ۔',
    },
    sst: {
      title: 'سماجی علوم معروضی کوئز',
      boardTag: 'جماعت دہم سماجی علوم · تاریخ، جغرافیہ، شہریت و معاشیات',
      subtitle: 'تاریخ، جغرافیہ، شہریت اور معاشیات کے باب وار معروضی سوالات',
      description: 'تاریخ، جغرافیہ، شہریت اور معاشیات کے باب وار بورڈ سوالات کی مشق۔',
    },
    english: {
      title: 'انگریزی معروضی کوئز',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'نثر و نظم، شعری صنعتیں، Tenses اور گرامر کے اصول',
      description: 'اہم اسباق اور گرامر کی فوری وضاحت کے ساتھ مشق۔',
    },
    hindi: {
      title: 'ہندی معروضی کوئز',
      boardTag: 'جماعت دہم ہندی · کشتیج حصہ 2، کرتیکا اور قواعد',
      subtitle: 'نظم و نثر اسباق، جملے، فعل اور صنعتوں کی مشق',
      description: 'نظم، نثر اور بورڈ گرامر کے معروضی سوالات کی درست مشق۔',
    },
    sanskrit: {
      title: 'سنسکرت معروضی کوئز',
      boardTag: 'جماعت دہم سنسکرت · پیوشم حصہ 2 / بورڈ امتحان',
      subtitle: 'منگلم سے وشو شانتی تک تمام ابواب',
      description: 'ہر باب کے معروضی سوالات امتحانی سال کے ساتھ۔',
    },
  },
  sa: {
    maths: {
      title: 'गणित-वस्तुनिष्ठ-प्रश्नोत्तरी',
      boardTag: 'दशमकक्षा गणितम् · NCERT / मण्डलपरीक्षा',
      subtitle: 'अध्यायाः 1–14 (वास्तविकसंख्याः, बीजगणितम्, त्रिकोणमितिः, ज्यामितिः)',
      description: 'प्रत्येकप्रश्नस्य पश्चात् सूत्रसहितं सटीकं व्याख्यानं सङ्केतश्च।',
    },
    science: {
      title: 'विज्ञान-वस्तुनिष्ठ-प्रश्नोत्तरी',
      boardTag: 'दशमकक्षा विज्ञानम् · भौतिकी, रसायनं जीवविज्ञानं च',
      subtitle: 'अध्यायाः 1–13 (रासायनिक-अभिक्रियाः, जैवप्रक्रमाः, प्रकाशः, विद्युत्)',
      description: 'SI मात्रकैः रासायनिकसमीकरणैश्च सह तत्काल-उत्तरपरीक्षणम्।',
    },
    sst: {
      title: 'सामाजिकविज्ञान-प्रश्नोत्तरी',
      boardTag: 'दशमकक्षा सामाजिकविज्ञानम् · इतिहास-भूगोल-नागरिक-अर्थशास्त्राणि',
      subtitle: 'इतिहास-भूगोल-नागरिक-अर्थशास्त्राणाम् अध्यायवार-वस्तुनिष्ठप्रश्नाः',
      description: 'इतिहासस्य, भूगोलस्य, नागरिकशास्त्रस्य अर्थशास्त्रस्य च अध्यायवारः अभ्यासः।',
    },
    english: {
      title: 'आङ्ग्लभाषा-प्रश्नोत्तरी',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'गद्यपद्यपाठाः, अलङ्काराः, कालभेदाः व्याकरणनियमाश्च',
      description: 'प्रमुखाध्यायानां व्याकरणनियमानां च तत्कालव्याख्यानेन सह अभ्यासः।',
    },
    hindi: {
      title: 'हिन्दी-वस्तुनिष्ठ-प्रश्नोत्तरी',
      boardTag: 'दशमकक्षा हिन्दी · क्षितिज भाग-2, कृतिका व्याकरणं च',
      subtitle: 'काव्यखण्डः, गद्यखण्डः, वाक्य-वाच्य-अलङ्काराभ्यासः',
      description: 'काव्य-गद्य-व्याकरणयोः वस्तुनिष्ठप्रश्नानां सम्यग् अभ्यासः।',
    },
    sanskrit: {
      title: 'संस्कृत-वस्तुनिष्ठ-प्रश्नोत्तरी',
      boardTag: 'दशमकक्षा संस्कृतम् · पीयूषम् भाग-2 / मण्डलपरीक्षा',
      subtitle: 'मङ्गलम् आरभ्य विश्वशान्तिः पर्यन्तं सर्वे अध्यायाः',
      description: 'प्रत्येकाध्यायस्य वस्तुनिष्ठप्रश्नानां परीक्षावर्षेण सह अभ्यासः।',
    },
  },
  bn: {
    maths: {
      title: 'গণিত এমসিকিউ কুইজ',
      boardTag: 'দশম শ্রেণি গণিত · NCERT / বোর্ড পরীক্ষা',
      subtitle: 'অধ্যায় ১ থেকে ১৪ (বাস্তব সংখ্যা, বীজগণিত, ত্রিকোণমিতি, জ্যামিতি)',
      description: 'প্রতিটি প্রশ্নের পরে সূত্রসহ সঠিক ব্যাখ্যা ও ধাপে ধাপে ইঙ্গিত।',
    },
    science: {
      title: 'বিজ্ঞান এমসিকিউ কুইজ',
      boardTag: 'দশম শ্রেণি বিজ্ঞান · পদার্থ, রসায়ন ও জীববিজ্ঞান',
      subtitle: 'অধ্যায় ১ থেকে ১৩ (রাসায়নিক বিক্রিয়া, জীবন প্রক্রিয়া, আলো, তড়িৎ)',
      description: 'SI একক ও রাসায়নিক সমীকরণসহ তাৎক্ষণিক উত্তর যাচাই।',
    },
    sst: {
      title: 'সমাজবিজ্ঞান এমসিকিউ কুইজ',
      boardTag: 'দশম শ্রেণি সমাজবিজ্ঞান · ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতি',
      subtitle: 'ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতির অধ্যায়ভিত্তিক প্রশ্ন',
      description: 'ইতিহাস, ভূগোল, পৌরনীতি এবং অর্থনীতির অধ্যায়ভিত্তিক অনুশীলন।',
    },
    english: {
      title: 'ইংরেজি এমসিকিউ কুইজ',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'গদ্য-পদ্য পাঠ, Poetic Devices, Tenses ও Grammar',
      description: 'গুরুত্বপূর্ণ অধ্যায় এবং ব্যাকরণের তাৎক্ষণিক ব্যাখ্যাসহ অনুশীলন।',
    },
    hindi: {
      title: 'হিন্দি এমসিকিউ কুইজ',
      boardTag: 'দশম শ্রেণি হিন্দি · ক্ষিতিজ, কৃতিকা ও ব্যাকরণ',
      subtitle: 'কবিতা, গদ্য, বাক্য, বাচ্য ও অলঙ্কার অনুশীলন',
      description: 'কবিতা, গদ্য এবং বোর্ড ব্যাকরণের প্রশ্ন অনুশীলন।',
    },
    sanskrit: {
      title: 'সংস্কৃত এমসিকিউ কুইজ',
      boardTag: 'দশম শ্রেণি সংস্কৃত · পীযূষম্ ভাগ-২ / বোর্ড পরীক্ষা',
      subtitle: 'মঙ্গলম্ থেকে বিশ্বশান্তি পর্যন্ত সকল অধ্যায়',
      description: 'প্রতিটি অধ্যায়ের নৈর্ব্যক্তিক প্রশ্ন পরীক্ষার সালসহ অনুশীলন।',
    },
  },
  mr: {
    maths: {
      title: 'गणित वस्तुनिष्ठ क्विझ',
      boardTag: 'इयत्ता १० वी गणित · NCERT / बोर्ड परीक्षा',
      subtitle: 'अध्याय १ ते १४ (वास्तव संख्या, बीजगणित, त्रिकोणमिती, भूमिती)',
      description: 'प्रत्येक प्रश्नानंतर सूत्रासह अचूक स्पष्टीकरण.',
    },
    science: {
      title: 'विज्ञान वस्तुनिष्ठ क्विझ',
      boardTag: 'इयत्ता १० वी विज्ञान · भौतिक, रसायन व जीवशास्त्र',
      subtitle: 'अध्याय १ ते १३ (रासायनिक अभिक्रिया, जीवनप्रक्रिया, प्रकाश, विद्युत)',
      description: 'SI एकके व रासायनिक समीकरणांसह त्वरित तपासणी.',
    },
    sst: {
      title: 'सामाजिक शास्त्र वस्तुनिष्ठ क्विझ',
      boardTag: 'इयत्ता १० वी सामाजिक शास्त्र · इतिहास, भूगोल, नागरिकशास्त्र व अर्थशास्त्र',
      subtitle: 'इतिहास, भूगोल, नागरिकशास्त्र व अर्थशास्त्राचे अध्यायनिहाय प्रश्न',
      description: 'इतिहास, भूगोल, नागरिकशास्त्र आणि अर्थशास्त्राचा सराव.',
    },
    english: {
      title: 'इंग्रजी वस्तुनिष्ठ क्विझ',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'गद्य-पद्य, Poetic Devices, Tenses व Grammar नियम',
      description: 'प्रमुख धडे आणि व्याकरणाच्या त्वरित स्पष्टीकरणासह सराव.',
    },
    hindi: {
      title: 'हिंदी वस्तुनिष्ठ क्विझ',
      boardTag: 'इयत्ता १० वी हिंदी · क्षितिज, कृतिका व व्याकरण',
      subtitle: 'काव्य, गद्य, वाक्य प्रकार आणि अलंकार सराव',
      description: 'बोर्ड परीक्षेसाठी हिंदी वस्तुनिष्ठ प्रश्नांचा सराव.',
    },
    sanskrit: {
      title: 'संस्कृत वस्तुनिष्ठ क्विझ',
      boardTag: 'इयत्ता १० वी संस्कृत · पीयूषम् भाग-२ / बोर्ड परीक्षा',
      subtitle: 'मङ्गलम् ते विश्वशान्तिः सर्व अध्याय',
      description: 'प्रत्येक अध्यायाच्या वस्तुनिष्ठ प्रश्नांचा परीक्षा वर्षासह सराव.',
    },
  },
  gu: {
    maths: {
      title: 'ગણિત MCQ ક્વિઝ',
      boardTag: 'ધોરણ 10 ગણિત · NCERT / બોર્ડ પરીક્ષા',
      subtitle: 'પ્રકરણ 1 થી 14 (વાસ્તવિક સંખ્યાઓ, બીજગણિત, ત્રિકોણમિતિ, ભૂમિતિ)',
      description: 'દરેક પ્રશ્ન પછી સૂત્ર સહિત સચોટ સમજૂતી.',
    },
    science: {
      title: 'વિજ્ઞાન MCQ ક્વિઝ',
      boardTag: 'ધોરણ 10 વિજ્ઞાન · ભૌતિક, રસાયણ અને જીવવિજ્ઞાન',
      subtitle: 'પ્રકરણ 1 થી 13 (રાસાયણિક પ્રક્રિયાઓ, જૈવિક ક્રિયાઓ, પ્રકાશ, વિદ્યુત)',
      description: 'SI એકમો અને રાસાયણિક સમીકરણો સાથે ત્વરિત ચકાસણી.',
    },
    sst: {
      title: 'સામાજિક વિજ્ઞાન MCQ ક્વિઝ',
      boardTag: 'ધોરણ 10 સામાજિક વિજ્ઞાન · ઇતિહાસ, ભૂગોળ, નાગરિકશાસ્ત્ર અને અર્થશાસ્ત્ર',
      subtitle: 'ઇતિહાસ, ભૂગોળ, નાગરિકશાસ્ત્ર અને અર્થશાસ્ત્રના પ્રકરણવાર પ્રશ્નો',
      description: 'ઇતિહાસ, ભૂગોળ, નાગરિકશાસ્ત્ર અને અર્થશાસ્ત્રનો પ્રકરણવાર અભ્યાસ.',
    },
    english: {
      title: 'અંગ્રેજી MCQ ક્વિઝ',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'ગદ્ય-પદ્ય પાઠ, Poetic Devices અને Grammar નિયમો',
      description: 'ત્વરિત સમજૂતી સાથે મહત્વપૂર્ણ પ્રકરણો અને વ્યાકરણનો અભ્યાસ.',
    },
    hindi: {
      title: 'હિન્દી MCQ ક્વિઝ',
      boardTag: 'ધોરણ 10 હિન્દી · ક્ષિતિજ, કૃતિકા અને વ્યાકરણ',
      subtitle: 'કાવ્ય, ગદ્ય, વાક્ય ભેદ અને અલંકાર અભ્યાસ',
      description: 'કાવ્ય, ગદ્ય અને બોર્ડ વ્યાકરણના પ્રશ્નોનો અભ્યાસ.',
    },
    sanskrit: {
      title: 'સંસ્કૃત MCQ ક્વિઝ',
      boardTag: 'ધોરણ 10 સંસ્કૃત · પીયૂષમ્ ભાગ-2 / બોર્ડ પરીક્ષા',
      subtitle: 'મંગલમ્ થી વિશ્વશાંતિ સુધીના તમામ પ્રકરણો',
      description: 'દરેક પ્રકરણના વૈકલ્પિક પ્રશ્નોનો પરીક્ષા વર્ષ સાથે અભ્યાસ.',
    },
  },
  pa: {
    maths: {
      title: 'ਗਣਿਤ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'ਜਮਾਤ 10 ਗਣਿਤ · NCERT / ਬੋਰਡ ਪ੍ਰੀਖਿਆ',
      subtitle: 'ਅਧਿਆਇ 1 ਤੋਂ 14 (ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ, ਬੀਜਗਣਿਤ, ਤਿਕੋਣਮਿਤੀ, ਜਿਆਮਿਤੀ)',
      description: 'ਹਰ ਪ੍ਰਸ਼ਨ ਤੋਂ ਬਾਅਦ ਸੂਤਰ ਸਮੇਤ ਸਹੀ ਵਿਆਖਿਆ।',
    },
    science: {
      title: 'ਵਿਗਿਆਨ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'ਜਮਾਤ 10 ਵਿਗਿਆਨ · ਭੌਤਿਕ, ਰਸਾਇਣ ਅਤੇ ਜੀਵ ਵਿਗਿਆਨ',
      subtitle: 'ਅਧਿਆਇ 1 ਤੋਂ 13 (ਰਸਾਇਣਕ ਕਿਰਿਆਵਾਂ, ਜੀਵ ਪ੍ਰਕਿਰਿਆਵਾਂ, ਪ੍ਰਕਾਸ਼, ਬਿਜਲੀ)',
      description: 'SI ਇਕਾਈਆਂ ਅਤੇ ਰਸਾਇਣਕ ਸਮੀਕਰਨਾਂ ਨਾਲ ਤੁਰੰਤ ਜਾਂਚ।',
    },
    sst: {
      title: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'ਜਮਾਤ 10 ਸਮਾਜਿਕ ਵਿਗਿਆਨ · ਇਤਿਹਾਸ, ਭੂਗੋਲ, ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ, ਅਰਥ-ਸ਼ਾਸਤਰ',
      subtitle: 'ਇਤਿਹਾਸ, ਭੂਗੋਲ, ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ ਅਤੇ ਅਰਥ-ਸ਼ਾਸਤਰ ਦੇ ਅਧਿਆਇਵਾਰ ਪ੍ਰਸ਼ਨ',
      description: 'ਇਤਿਹਾਸ, ਭੂਗੋਲ, ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ ਅਤੇ ਅਰਥ-ਸ਼ਾਸਤਰ ਦਾ ਅਭਿਆਸ।',
    },
    english: {
      title: 'ਅੰਗਰੇਜ਼ੀ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'ਪਾਠ, Poetic Devices, Tenses ਅਤੇ ਵਿਆਕਰਣ ਨਿਯਮ',
      description: 'ਮੁੱਖ ਅਧਿਆਇਆਂ ਅਤੇ ਵਿਆਕਰਣ ਦਾ ਤੁਰੰਤ ਸਪਸ਼ਟੀਕਰਨ।',
    },
    hindi: {
      title: 'ਹਿੰਦੀ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'ਜਮਾਤ 10 ਹਿੰਦੀ · ਕਸ਼ਿਤਿਜ, ਕ੍ਰਿਤਿਕਾ ਅਤੇ ਵਿਆਕਰਣ',
      subtitle: 'ਕਾਵਿ, ਗਦ, ਵਾਕ, ਵਾਚ ਅਤੇ ਅਲੰਕਾਰ ਅਭਿਆਸ',
      description: 'ਬੋਰਡ ਪੈਟਰਨ ਮੁਤਾਬਕ ਹਿੰਦੀ ਪ੍ਰਸ਼ਨਾਂ ਦਾ ਅਭਿਆਸ।',
    },
    sanskrit: {
      title: 'ਸੰਸਕ੍ਰਿਤ ਔਬਜੈਕਟਿਵ ਕੁਇਜ਼',
      boardTag: 'ਜਮਾਤ 10 ਸੰਸਕ੍ਰਿਤ · ਪੀਯੂਸ਼ਮ੍ ਭਾਗ-2 / ਬੋਰਡ ਪ੍ਰੀਖਿਆ',
      subtitle: 'ਮੰਗਲਮ੍ ਤੋਂ ਵਿਸ਼ਵਸ਼ਾਂਤੀ ਤੱਕ ਸਾਰੇ ਅਧਿਆਇ',
      description: 'ਹਰ ਅਧਿਆਇ ਦੇ ਵਸਤੂਨਿਸ਼ਠ ਪ੍ਰਸ਼ਨਾਂ ਦਾ ਪ੍ਰੀਖਿਆ ਸਾਲ ਨਾਲ ਅਭਿਆਸ।',
    },
  },
  ta: {
    maths: {
      title: 'கணிதம் கொள்குறி வினாடி வினா',
      boardTag: 'வகுப்பு 10 கணிதம் · NCERT / வாரியத் தேர்வு',
      subtitle: 'அத்தியாயங்கள் 1–14 (மெய் எண்கள், இயற்கணிதம், முக்கோணவியல், வடிவியல்)',
      description: 'ஒவ்வொரு வினாவிற்குப் பிறகும் சூத்திரத்துடன் கூடிய தெளிவான விளக்கம்.',
    },
    science: {
      title: 'அறிவியல் கொள்குறி வினாடி வினா',
      boardTag: 'வகுப்பு 10 அறிவியல் · இயற்பியல், வேதியியல், உயிரியல்',
      subtitle: 'அத்தியாயங்கள் 1–13 (வேதிவினைகள், வாழ்வியல் நிகழ்வுகள், ஒளி, மின்சாரம்)',
      description: 'SI அலகுகள் மற்றும் வேதிச் சமன்பாடுகளுடன் உடனடி விடை சரிபார்ப்பு.',
    },
    sst: {
      title: 'சமூக அறிவியல் கொள்குறி வினாடி வினா',
      boardTag: 'வகுப்பு 10 சமூக அறிவியல் · வரலாறு, புவியியல், குடிமையியல், பொருளியல்',
      subtitle: 'வரலாறு, புவியியல், குடிமையியல் மற்றும் பொருளியல் அத்தியாய வினாக்கள்',
      description: 'வரலாறு, புவியியல், குடிமையியல் மற்றும் பொருளியல் அத்தியாயப் பயிற்சி.',
    },
    english: {
      title: 'ஆங்கிலம் கொள்குறி வினாடி வினா',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'உரைநடை, கவிதை, Poetic Devices மற்றும் இலக்கணம்',
      description: 'முக்கியப் பாடங்கள் மற்றும் இலக்கண விதிகளின் உடனடி விளக்கம்.',
    },
    hindi: {
      title: 'இந்தி கொள்குறி வினாடி வினா',
      boardTag: 'வகுப்பு 10 இந்தி · க்ஷிதிஜ், கிருத்திகா & இலக்கணம்',
      subtitle: 'கவிதை, உரைநடை, வாக்கியம் மற்றும் அணிகள் பயிற்சி',
      description: 'வாரியத் தேர்வுக்கான இந்தி வினா-விடைப் பயிற்சி.',
    },
    sanskrit: {
      title: 'சமஸ்கிருதம் கொள்குறி வினாடி வினா',
      boardTag: 'வகுப்பு 10 சமஸ்கிருதம் · பீயூஷம் பகுதி-2 / வாரியத் தேர்வு',
      subtitle: 'மங்கலம் முதல் விஸ்வசாந்தி வரை அனைத்து அத்தியாயங்கள்',
      description: 'தேர்வு ஆண்டுகளுடன் அத்தியாய வாரியான கொள்குறி வினா பயிற்சி.',
    },
  },
  te: {
    maths: {
      title: 'గణితం ఆబ్జెక్టివ్ క్విజ్',
      boardTag: '10వ తరగతి గణితం · NCERT / బోర్డ్ పరీక్ష',
      subtitle: 'అధ్యాయాలు 1–14 (వాస్తవ సంఖ్యలు, బీజగణితం, త్రికోణమితి, రేఖాగణితం)',
      description: 'ప్రతి ప్రశ్న తర్వాత సూత్రంతో కూడిన ఖచ్చితమైన వివరణ.',
    },
    science: {
      title: 'సైన్స్ ఆబ్జెక్టివ్ క్విజ్',
      boardTag: '10వ తరగతి సైన్స్ · భౌతిక, రసాయన & జీవశాస్త్రం',
      subtitle: 'అధ్యాయాలు 1–13 (రసాయన చర్యలు, జీవక్రియలు, కాంతి, విద్యుత్)',
      description: 'SI యూనిట్లు మరియు రసాయన సమీకరణాలతో తక్షణ సమాధాన పరిశీలన.',
    },
    sst: {
      title: 'సాంఘిక శాస్త్రం ఆబ్జెక్టివ్ క్విజ్',
      boardTag: '10వ తరగతి సాంఘిక శాస్త్రం · చరిత్ర, భూగోళం, పౌరశాస్త్రం, అర్థశాస్త్రం',
      subtitle: 'చరిత్ర, భూగోళం, పౌరశాస్త్రం మరియు అర్థశాస్త్ర అధ్యాయాల ప్రశ్నలు',
      description: 'చరిత్ర, భూగోళం, పౌరశాస్త్రం మరియు అర్థశాస్త్ర అభ్యాసం.',
    },
    english: {
      title: 'ఇంగ్లీష్ ఆబ్జెక్టివ్ క్విజ్',
      boardTag: 'Class 10 English · First Flight, Footprints & Grammar',
      subtitle: 'పాఠాలు, Poetic Devices, Tenses మరియు గ్రామర్ నియమాలు',
      description: 'ప్రధాన అధ్యాయాలు మరియు గ్రామర్ నియమాల తక్షణ వివరణ.',
    },
    hindi: {
      title: 'హిందీ ఆబ్జెక్టివ్ క్విజ్',
      boardTag: '10వ తరగతి హిందీ · క్షితిజ్, కృతికా & వ్యాకరణం',
      subtitle: 'కవిత్వం, గద్యం, వాక్య భేదాలు మరియు అలంకారాలు',
      description: 'బోర్డ్ పరీక్ష కోసం హిందీ ఆబ్జెక్టివ్ ప్రశ్నల సాధన.',
    },
    sanskrit: {
      title: 'సంస్కృతం ఆబ్జెక్టివ్ క్విజ్',
      boardTag: '10వ తరగతి సంస్కృతం · పీయూషమ్ భాగ్-2 / బోర్డ్ పరీక్ష',
      subtitle: 'మంగళమ్ నుండి విశ్వశాంతి వరకు అన్ని అధ్యాయాలు',
      description: 'పరీక్ష సంవత్సరాలతో అధ్యాయాల వారీగా ఆబ్జెక్టివ్ ప్రశ్నల అభ్యాసం.',
    },
  },
};

export interface SstSubLocalized {
  label: string;
  subtitle: string;
}

export const SST_SUB_TRANSLATIONS: Record<
  AppLanguage,
  Record<'history' | 'geography' | 'civics' | 'economics', SstSubLocalized>
> = {
  hi: {
    history: { label: 'इतिहास', subtitle: 'यूरोप व भारत में राष्ट्रवाद, समाजवाद, औद्योगीकरण, प्रेस' },
    geography: { label: 'भूगोल एवं आपदा', subtitle: 'संसाधन, खनिज, कृषि, उद्योग, बिहार व आपदा प्रबंधन' },
    civics: { label: 'नागरिक शास्त्र', subtitle: 'सत्ता की साझेदारी, संघवाद, राजनीतिक दल व लोकतंत्र' },
    economics: { label: 'अर्थशास्त्र', subtitle: 'अर्थव्यवस्था, राष्ट्रीय आय, मुद्रा-बैंक, वैश्वीकरण, उपभोक्ता' },
  },
  en: {
    history: { label: 'History', subtitle: 'Nationalism in Europe & India, Socialism, Industrialization, Print' },
    geography: { label: 'Geography & Disasters', subtitle: 'Resources, Minerals, Agriculture, Industry, Bihar & Disaster Mgmt' },
    civics: { label: 'Civics (Pol. Science)', subtitle: 'Power Sharing, Federalism, Political Parties & Democracy' },
    economics: { label: 'Economics', subtitle: 'Economy, National Income, Money-Banking, Globalization, Consumer' },
  },
  ur: {
    history: { label: 'تاریخ', subtitle: 'یورپ اور بھارت میں قوم پرستی، اشتراکیت، صنعت کاری، پریس' },
    geography: { label: 'جغرافیہ و آفات', subtitle: 'وسائل، معدنیات، زراعت، صنعت، بہار اور آفات کا انتظام' },
    civics: { label: 'شہریت (سیاسیات)', subtitle: 'اقتدار کی شراکت، وفاقیت، سیاسی جماعتیں اور جمہوریت' },
    economics: { label: 'معاشیات', subtitle: 'معیشت، قومی آمدنی، زر و بینکاری، عالمگیریت اور صارف حقوق' },
  },
  sa: {
    history: { label: 'इतिहासः', subtitle: 'यूरोप-भारते राष्ट्रवादः, समाजवादः, औद्योगीकरणं मुद्रणसंस्कृतिश्च' },
    geography: { label: 'भूगोलः आपदा च', subtitle: 'संसाधनानि, खनिजाः, कृषिः, उद्योगः, बिहारराज्यम् आपदाप्रबन्धनं च' },
    civics: { label: 'नागरिकशास्त्रम्', subtitle: 'सत्तासाझेदारी, संघवादः, राजनीतिकदलानि लोकतन्त्रं च' },
    economics: { label: 'अर्थशास्त्रम्', subtitle: 'अर्थव्यवस्था, राष्ट्रियायः, मुद्रा-कोषः, वैश्वीकरणम् उपभोक्तृसंरक्षणं च' },
  },
  bn: {
    history: { label: 'ইতিহাস', subtitle: 'ইউরোপ ও ভারতে জাতীয়তাবাদ, সমাজতন্ত্র, শিল্পায়ন ও মুদ্রণ' },
    geography: { label: 'ভূগোল ও বিপর্যয়', subtitle: 'সম্পদ, খনিজ, কৃষি, শিল্প, বিহার ও বিপর্যয় ব্যবস্থাপনা' },
    civics: { label: 'পৌরনীতি', subtitle: 'ক্ষমতা বণ্টন, যুক্তরাষ্ট্রীয়তা, রাজনৈতিক দল ও গণতন্ত্র' },
    economics: { label: 'অর্থনীতি', subtitle: 'অর্থনীতি, জাতীয় আয়, মুদ্রা-ব্যাংক, বিশ্বায়ন ও ভোক্তা অধিকার' },
  },
  mr: {
    history: { label: 'इतिहास', subtitle: 'युरोप व भारतातील राष्ट्रवाद, समाजवाद, औद्योगिकीकरण, मुद्रण' },
    geography: { label: 'भूगोल व आपत्ती', subtitle: 'संसाधने, खनिजे, कृषी, उद्योग, बिहार व आपत्ती व्यवस्थापन' },
    civics: { label: 'नागरिकशास्त्र', subtitle: 'सत्तेची वाटणी, संघराज्य व्यवस्था, राजकीय पक्ष व लोकशाही' },
    economics: { label: 'अर्थशास्त्र', subtitle: 'अर्थव्यवस्था, राष्ट्रीय उत्पन्न, पैसा-बँकिंग, जागतिकीकरण, ग्राहक हक्क' },
  },
  gu: {
    history: { label: 'ઇતિહાસ', subtitle: 'યુરોપ અને ભારતમાં રાષ્ટ્રવાદ, સમાજવાદ, ઔદ્યોગિકીકરણ' },
    geography: { label: 'ભૂગોળ અને આપત્તિ', subtitle: 'સંસાધનો, ખનિજો, કૃષિ, ઉદ્યોગ, બિહાર અને આપત્તિ વ્યવસ્થાપન' },
    civics: { label: 'નાગરિકશાસ્ત્ર', subtitle: 'સત્તાની ભાગીદારી, સંઘવાદ, રાજકીય પક્ષો અને લોકશાહી' },
    economics: { label: 'અર્થશાસ્ત્ર', subtitle: 'અર્થતંત્ર, રાષ્ટ્રીય આવક, નાણું-બેંકિંગ, વૈશ્વિકીકરણ, ગ્રાહક સુરક્ષા' },
  },
  pa: {
    history: { label: 'ਇਤਿਹਾਸ', subtitle: 'ਯੂਰਪ ਅਤੇ ਭਾਰਤ ਵਿੱਚ ਰਾਸ਼ਟਰਵਾਦ, ਸਮਾਜਵਾਦ, ਉਦਯੋਗੀਕਰਨ' },
    geography: { label: 'ਭੂਗੋਲ ਅਤੇ ਆਫ਼ਤਾਂ', subtitle: 'ਸਰੋਤ, ਖਣਿਜ, ਖੇਤੀਬਾੜੀ, ਉਦਯੋਗ, ਬਿਹਾਰ ਅਤੇ ਆਫ਼ਤ ਪ੍ਰਬੰਧਨ' },
    civics: { label: 'ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ', subtitle: 'ਸੱਤਾ ਦੀ ਸਾਂਝੇਦਾਰੀ, ਸੰਘਵਾਦ, ਸਿਆਸੀ ਪਾਰਟੀਆਂ ਅਤੇ ਲੋਕਤੰਤਰ' },
    economics: { label: 'ਅਰਥ-ਸ਼ਾਸਤਰ', subtitle: 'ਅਰਥਚਾਰਾ, ਰਾਸ਼ਟਰੀ ਆਮਦਨ, ਮੁਦਰਾ-ਬੈਂਕਿੰਗ, ਵਿਸ਼ਵੀਕਰਨ, ਖਪਤਕਾਰ' },
  },
  ta: {
    history: { label: 'வரலாறு', subtitle: 'ஐரோப்பா & இந்திய தேசியவாதம், சமதர்மம், தொழில்மயமாக்கல்' },
    geography: { label: 'புவியியல் & பேரிடர்', subtitle: 'வளங்கள், கனிமங்கள், வேளாண்மை, தொழில்துறை, பேரிடர் மேலாண்மை' },
    civics: { label: 'குடிமையியல்', subtitle: 'அதிகாரப் பகிர்வு, கூட்டாட்சி, அரசியல் கட்சிகள் & மக்களாட்சி' },
    economics: { label: 'பொருளியல்', subtitle: 'பொருளாதாரம், தேசிய வருமானம், வங்கி, உலகமயமாக்கல், நுகர்வோர்' },
  },
  te: {
    history: { label: 'చరిత్ర', subtitle: 'ఐరోపా & భారత జాతీయవాదం, సామ్యవాదం, పారిశ్రామికీకరణ' },
    geography: { label: 'భూగోళం & విపత్తు', subtitle: 'వనరులు, ఖనిజాలు, వ్యవసాయం, పరిశ్రమలు, విపత్తు నిర్వహణ' },
    civics: { label: 'పౌరశాస్త్రం', subtitle: 'అధికార భాగస్వామ్యం, సమాఖ్యవాదం, రాజకీయ పార్టీలు & ప్రజాస్వామ్యం' },
    economics: { label: 'అర్థశాస్త్రం', subtitle: 'ఆర్థిక వ్యవస్థ, జాతీయ ఆదాయం, ద్రవ్యం-బ్యాంకింగ్, ప్రపంచీకరణ' },
  },
};
