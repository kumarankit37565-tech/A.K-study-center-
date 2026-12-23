import type { QuizQuestion } from './quizzes';

export type SstSubSubjectId = 'history' | 'geography' | 'civics' | 'economics';

export interface SstSubSubjectMeta {
  id: SstSubSubjectId;
  label: string;
  subtitle: string;
}

export interface SstChapterMeta {
  id: string;
  sstSubject: SstSubSubjectId;
  chapterNumber: number;
  title: string;
}

export const SST_SUB_SUBJECTS: SstSubSubjectMeta[] = [
  { id: 'history', label: 'इतिहास', subtitle: 'यूरोप व भारत में राष्ट्रवाद, समाजवाद, औद्योगीकरण, प्रेस' },
  { id: 'geography', label: 'भूगोल एवं आपदा', subtitle: 'संसाधन, खनिज, कृषि, उद्योग, बिहार व आपदा प्रबंधन' },
  { id: 'civics', label: 'नागरिक शास्त्र', subtitle: 'सत्ता की साझेदारी, संघवाद, राजनीतिक दल व लोकतंत्र' },
  { id: 'economics', label: 'अर्थशास्त्र', subtitle: 'अर्थव्यवस्था, राष्ट्रीय आय, मुद्रा-बैंक, वैश्वीकरण, उपभोक्ता' },
];

export const SST_QUIZ_CHAPTERS: SstChapterMeta[] = [
  { id: 'sst-his-1', sstSubject: 'history', chapterNumber: 1, title: "यूरोप में राष्ट्रवाद का उदय" },
  { id: 'sst-his-2', sstSubject: 'history', chapterNumber: 2, title: "समाजवाद एवं साम्यवाद" },
  { id: 'sst-his-3', sstSubject: 'history', chapterNumber: 3, title: "हिंद-चीन में राष्ट्रवादी आंदोलन" },
  { id: 'sst-his-4', sstSubject: 'history', chapterNumber: 4, title: "भारत में राष्ट्रवाद" },
  { id: 'sst-his-5', sstSubject: 'history', chapterNumber: 5, title: "अर्थव्यवस्था और आजीविका (औद्योगीकरण)" },
  { id: 'sst-his-6', sstSubject: 'history', chapterNumber: 6, title: "शहरीकरण एवं शहरी जीवन" },
  { id: 'sst-his-7', sstSubject: 'history', chapterNumber: 7, title: "व्यापार और भूमंडलीकरण" },
  { id: 'sst-his-8', sstSubject: 'history', chapterNumber: 8, title: "प्रेस-संस्कृति एवं राष्ट्रवाद" },
  { id: 'sst-geo-1', sstSubject: 'geography', chapterNumber: 1, title: "संसाधन, मृदा, जल एवं वन संरक्षण" },
  { id: 'sst-geo-2', sstSubject: 'geography', chapterNumber: 2, title: "खनिज एवं ऊर्जा संसाधन" },
  { id: 'sst-geo-3', sstSubject: 'geography', chapterNumber: 3, title: "कृषि एवं प्रमुख फसलें" },
  { id: 'sst-geo-4', sstSubject: 'geography', chapterNumber: 4, title: "निर्माण उद्योग" },
  { id: 'sst-geo-5', sstSubject: 'geography', chapterNumber: 5, title: "परिवहन, संचार एवं व्यापार" },
  { id: 'sst-geo-6', sstSubject: 'geography', chapterNumber: 6, title: "बिहार: कृषि, वन, खनिज एवं उद्योग" },
  { id: 'sst-geo-7', sstSubject: 'geography', chapterNumber: 7, title: "प्राकृतिक आपदा एवं प्रबंधन" },
  { id: 'sst-civ-1', sstSubject: 'civics', chapterNumber: 1, title: "लोकतंत्र में सत्ता की साझेदारी" },
  { id: 'sst-civ-2', sstSubject: 'civics', chapterNumber: 2, title: "सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)" },
  { id: 'sst-civ-3', sstSubject: 'civics', chapterNumber: 3, title: "लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष" },
  { id: 'sst-civ-4', sstSubject: 'civics', chapterNumber: 4, title: "लोकतंत्र की उपलब्धियाँ" },
  { id: 'sst-civ-5', sstSubject: 'civics', chapterNumber: 5, title: "लोकतंत्र की चुनौतियाँ" },
  { id: 'sst-eco-1', sstSubject: 'economics', chapterNumber: 1, title: "अर्थव्यवस्था एवं विकास का इतिहास" },
  { id: 'sst-eco-2', sstSubject: 'economics', chapterNumber: 2, title: "राज्य एवं राष्ट्र की आय" },
  { id: 'sst-eco-3', sstSubject: 'economics', chapterNumber: 3, title: "मुद्रा, बचत एवं साख" },
  { id: 'sst-eco-4', sstSubject: 'economics', chapterNumber: 4, title: "हमारी वित्तीय संस्थाएँ एवं बैंक" },
  { id: 'sst-eco-5', sstSubject: 'economics', chapterNumber: 5, title: "रोजगार एवं सेवाएँ" },
  { id: 'sst-eco-6', sstSubject: 'economics', chapterNumber: 6, title: "वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ" },
  { id: 'sst-eco-7', sstSubject: 'economics', chapterNumber: 7, title: "उपभोक्ता जागरण एवं संरक्षण" },
];

export const SST_750_QUESTIONS: QuizQuestion[] = 
[
  {
    "id": "sst750-1",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "बोल्शेविक क्रांति कब हुई थी ?",
    "options": [
      "फरवरी, 1917",
      "अप्रैल, 1917",
      "नवंबर, 1917",
      "जुलाई, 1905"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नवंबर, 1917' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-2",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "हिन्द-चीन पहुंचने वाले प्रथम व्यापारी कौन थे?",
    "options": [
      "अंग्रेज",
      "फ्रांसीसी",
      "पुर्तगाली",
      "डच"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पुर्तगाली' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-3",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "असहयोग आन्दोलन का प्रस्ताव काँग्रेस के किस अधिवेशन में पारित हुआ?",
    "options": [
      "सितम्बर 1920, कलकत्ता",
      "अक्टूबर 1920, अहमदाबाद",
      "नवम्बर 1920, फैजपुर",
      "दिसम्बर 1920, नागपुर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सितम्बर 1920, कलकत्ता' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-4",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "राष्ट्रीय स्वयंसेवक संघ की स्थापना कब और किसने की?",
    "options": [
      "1923, गुरु गोलवलकर",
      "1925, के.बी. हेडगेवार",
      "1926, चितरंजन दास",
      "1928, लालचंद"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1925, के.बी. हेडगेवार' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-5",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "इंग्लैंड में सभी स्त्री एवं पुरुषों को वयस्क मताधिकार कब प्राप्त हुआ?",
    "options": [
      "1838",
      "1881",
      "1918",
      "1932"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1918' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-6",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "medium",
    "question": "कौन सा सामाजिक वर्ग बुद्धिजीवी वर्ग के रूप में उभर कर आया?",
    "options": [
      "उद्योगपति वर्ग",
      "पूंजीपति वर्ग",
      "श्रमिक वर्ग",
      "मध्यम वर्ग"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'मध्यम वर्ग' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-7",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "प्राचीनकाल में किस स्थल मार्ग से एशिया और यूरोप का व्यापार होता था?",
    "options": [
      "सूती मार्ग",
      "रेशम मार्ग",
      "उत्तरा पथ",
      "दक्षिण पथ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'रेशम मार्ग' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-8",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "आर्थिक संकट के कारण यूरोप में कौन सी नई शासन प्रणाली का उदय हुआ?",
    "options": [
      "साम्यवादी शासन प्रणाली",
      "लोकतांत्रिक शासन प्रणाली",
      "फासीवादी नाजीवादी शासन",
      "पूंजीवादी शासन प्रणाली"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'फासीवादी नाजीवादी शासन' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-9",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "hard",
    "question": "किस पत्र ने रातों-रात वर्नाक्यूलर प्रेस एक्ट से बचने के लिए अपनी भाषा बदल दी?",
    "options": [
      "हरिजन",
      "भारत मित्र",
      "अमृत बाजार पत्रिका",
      "हिन्दुस्तान रिव्यू"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अमृत बाजार पत्रिका' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-10",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "hard",
    "question": "किसने कहा \"मुद्रण ईश्वर की दी गई महानतम् देन है, सबसे बड़ा तोहफा\"?",
    "options": [
      "महात्मा गाँधी",
      "मार्टिन लूथर",
      "कालमार्क्स",
      "ईसा मसीह"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मार्टिन लूथर' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-11",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सोपानी कृषि किस राज्य में प्रचलित है?",
    "options": [
      "हरियाणा",
      "पंजाब",
      "बिहार",
      "उत्तराखंड"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तराखंड' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-12",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "प्राणियों के शरीर में कितना प्रतिशत जल की मात्रा निहित होती है?",
    "options": [
      "55%",
      "60%",
      "65%",
      "70%"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '65%' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-13",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "वन संरक्षण एवं प्रबन्धन की दृष्टि से वनों को कितने वर्गों में वर्गीकृत किया गया है?",
    "options": [
      "4 वर्गों में",
      "3 वर्गों में",
      "5 वर्गों में",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '3 वर्गों में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-14",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "एक एन.जी.ओ. की वानिकी रिपोर्ट के अनुसार 1948 ई० में विश्व में कितने हेक्टेयर भूमि पर वन का विस्तार था?",
    "options": [
      "600 करोड़ हेक्टेयर में",
      "400 करोड़ हेक्टेयर में",
      "800 करोड़ हेक्टेयर में",
      "500 करोड़ हेक्टेयर में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '400 करोड़ हेक्टेयर में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-15",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "एक टन इस्पात बनाने में कितने मैगजीन का उपयोग होता है?",
    "options": [
      "5 कि.ग्रा.",
      "10 कि.ग्रा.",
      "15 कि.ग्रा.",
      "20 कि.ग्रा."
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '10 कि.ग्रा.' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-16",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "कोयले का सर्वोत्तम प्रकार कौन-सा है?",
    "options": [
      "एंथ्रासाइट",
      "पीट",
      "लिग्नाइट",
      "बिटुमिनस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'एंथ्रासाइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-17",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "easy",
    "question": "इनमें से कौनसा उपभोक्ता उद्योग है?",
    "options": [
      "पेट्रो रसायन",
      "लौह उद्योग",
      "चीनी उद्योग",
      "चितरंजन लोकोमोटिव"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीनी उद्योग' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-18",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "भारतीय अन्तर्देशीय जलमार्ग प्राधिकरण का गठन किस वर्ष किया गया था?",
    "options": [
      "1986",
      "1988",
      "1988",
      "1985"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1986' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-19",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "पाइराइट किस प्रकार का खनिज है?",
    "options": [
      "धात्विक",
      "अधात्विक",
      "परमाणु",
      "ईंधन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अधात्विक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-20",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "2001 की जनगणना के अनुसार बिहार की नगरीय आबादी है-",
    "options": [
      "20.5 प्रतिशत",
      "15.5 प्रतिशत",
      "10.5 प्रतिशत",
      "25.5 प्रतिशत"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '10.5 प्रतिशत' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-21",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "hard",
    "question": "निम्नलिखित व्यक्तियों में से कौन लोकतंत्र में रंगभेद के विरोधी नहीं थे?",
    "options": [
      "किंग मार्टिन लूथर",
      "महात्मा गाँधी",
      "ओलंपिक धावक टोमी स्मिथ एवं जॉन कार्लोस",
      "जेड गुडी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जेड गुडी' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-22",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "easy",
    "question": "सांप्रदायिक राजनीति किस धारणा पर आधारित है?",
    "options": [
      "एक धर्म दूसरे धर्म से श्रेष्ठ है।",
      "विभिन्न धर्मों के लोग समान नागरिक के रूप में खुशी-खुशी साथ रहते हैं।",
      "एक धर्म के अनुयायी एक समुदाय बनाते हैं।",
      "एक धार्मिक समूह का प्रभुत्व अन्य सभी धर्मों पर कायम रखने में शासन की शक्ति का प्रयोग नहीं किया जा सकता हैं।"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'एक धर्म दूसरे धर्म से श्रेष्ठ है।' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-23",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "संघ सरकार का उदाहरण है-",
    "options": [
      "अमेरिका",
      "चीन",
      "ग्रेट ब्रिटेन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अमेरिका' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-24",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "भारतीय लोकतंत्र में सत्ता के विरुद्ध जन आक्रोश किस दशक से",
    "options": [
      "1960 के दशक से",
      "1970 के दशक से",
      "1980 के दशक से",
      "1990 के दशक से"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1970 के दशक से' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-25",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "\"चिपको आन्दोलन\" निम्नलिखित में से किससे संबंधित है?",
    "options": [
      "पेड़ बचाने से",
      "आर्थिक शोषण की मुक्ति से",
      "शराबखोरी के विरुद्ध आवाज से",
      "काँग्रेस पार्टी के विरोध से"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पेड़ बचाने से' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-26",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "“ताड़ी विरोधी\" आन्दोलन निम्नलिखित में से किस प्रान्त में शुरु किया गया?",
    "options": [
      "बिहार",
      "उत्तर प्रदेश",
      "आन्ध्रप्रदेश",
      "तमिलनाडु"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आन्ध्रप्रदेश' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-27",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "राजनीतिक दलों की नींव सर्वप्रथम किस देश में पड़ी?",
    "options": [
      "ग्रेट ब्रिटेन",
      "भारत",
      "फ्रांस",
      "संयुक्त राज्य अमेरिका"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ग्रेट ब्रिटेन' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-28",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "गठबंधन की सरकार बनाने की महत्तम संभावना किस प्रकार की दलीय व्यवस्था में रहती है?",
    "options": [
      "एकदलीय व्यवस्था",
      "द्विदलीय व्यवस्था",
      "बहुदलीय व्यवस्था",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बहुदलीय व्यवस्था' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-29",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौनसा राष्ट्रीय दल नहीं है?",
    "options": [
      "भारतीय राष्ट्रीय काँग्रेस",
      "बहुजन समाज पार्टी",
      "लोक जनशक्ति पार्टी",
      "भारतीय जनता पार्टी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'लोक जनशक्ति पार्टी' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-30",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "इनमें से किस देश में मिश्रित अर्थव्यवस्था है?",
    "options": [
      "अमेरिका",
      "चीन",
      "भारत",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भारत' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-31",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "इनमें से किसे पिछड़ा राज्य कहा जाता है?",
    "options": [
      "पंजाब",
      "केरल",
      "बिहार",
      "दिल्ली"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बिहार' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-32",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "शेयर बाजार की नियामक संस्था है-",
    "options": [
      "SIDBI",
      "SEBI",
      "RBI",
      "STOCK EXCHANGE"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'SEBI' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-33",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "इनमें से कौन संस्थागत वित्त का साधन है?",
    "options": [
      "व्यापारी",
      "रिश्तेदार",
      "व्यावसायिक बैंक",
      "महाजन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'व्यावसायिक बैंक' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-34",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत की वित्तीय राजधानी किस शहर को कहा गया है?",
    "options": [
      "मुम्बई",
      "दिल्ली",
      "पटना",
      "बेंगलुरू"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मुम्बई' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-35",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "hard",
    "question": "इनमें से कौन एक बीमारू राज्य नहीं है?",
    "options": [
      "बिहार",
      "कर्नाटक",
      "मध्यप्रदेश",
      "ओडीशा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कर्नाटक' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-36",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "वैश्वीकरण के मुख्य अंग कितने हैं?",
    "options": [
      "एक",
      "चार",
      "पाँच",
      "दो"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पाँच' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-37",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "भारत में उपभोक्ता संरक्षण अधिनियम की घोषणा कब हुई?",
    "options": [
      "1986",
      "1980",
      "1987",
      "1988"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1986' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-38",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "स्वर्णाभूषणों की परिशुद्धता को सुनिश्चित करने के लिए किस मान्यता प्राप्त चिन्ह का होना आवश्यक है?",
    "options": [
      "ISI मार्क",
      "हॉलमार्क",
      "एगमार्क",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'हॉलमार्क' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-39",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "नदियों में बाढ़ आने का प्रमुख कारण क्या है?",
    "options": [
      "जल की अधिकता",
      "वर्षा की अधिकता",
      "नदी की तली में अवसाद का जमाव",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'वर्षा की अधिकता' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-40",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "भूकम्प सम्भावित क्षेत्रों में भवनों की आकृति कैसी होनी चाहिए?",
    "options": [
      "अंडाकार",
      "त्रिभुजाकार",
      "चौकोर",
      "आयताकार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'आयताकार' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-41",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "hard",
    "question": "ब्रेस्ट लिटोवस्क की संधि किन देशों के बीच हुई थी?",
    "options": [
      "रूस और इटली",
      "रूस और फ्रांस",
      "रूस और इंग्लैंड",
      "रूस और जर्मनी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'रूस और जर्मनी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-42",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "hard",
    "question": "मार्च 1946 ई० में फ्रांस तथा वियतनाम के बीच होने वाला समझौता किस नाम से जाना जाता है?",
    "options": [
      "हनोई",
      "कैंटन",
      "हो-ची-मिन्ह",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'हनोई' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-43",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "पूर्ण स्वराज्य की मांग का प्रस्ताव काँग्रेस के किस वार्षिक अधिवेशन में पारित हुआ?",
    "options": [
      "1929, लाहौर",
      "1933, कलकता",
      "1931, कराँची",
      "1924, बेलगाम"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1929, लाहौर' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-44",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "वल्लभ भाई पटेल को “सरदार\" की उपाधि किस किसान आन्दोलन के दौरान दी गई?",
    "options": [
      "बारदोली",
      "अहमदाबाद",
      "खेड़ा",
      "चम्पारण"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'बारदोली' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-45",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "भारत के लिए पहला फैक्ट्री एक्ट कब पारित हुआ?",
    "options": [
      "1838",
      "1858",
      "1881",
      "1911"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1881' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-46",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "पूंजीपति वर्ग के द्वारा किस वर्ग का शोषण हुआ?",
    "options": [
      "श्रमिक वर्ग",
      "मध्यम",
      "कृषक वर्ग",
      "सभी वर्ग"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सभी वर्ग' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-47",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "hard",
    "question": "आधुनिक युग में अर्थव्यवस्था के क्षेत्र में होने वाली सबसे बड़ी क्रांति कौन सी थी?",
    "options": [
      "वाणिज्यिक क्रांति",
      "औद्योगिक क्रांति",
      "साम्यवादी क्रांति",
      "भौगोलिक खोज"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'औद्योगिक क्रांति' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-48",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "easy",
    "question": "भूमंडलीकरण की शुरूआत किस दशक में हुई?",
    "options": [
      "1990 के दशक में",
      "1960 के दशक में",
      "1970 के दशक में",
      "1980 के दशक में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1990 के दशक में' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-49",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "गुटेनबर्ग ने सर्वप्रथम किस पुस्तक की छपाई की?",
    "options": [
      "कुरान",
      "भारत मित्र",
      "हदीस",
      "बाइबिल"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बाइबिल' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-50",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "विश्व में सर्वप्रथम मुद्रण की शुरूआत कहाँ हुई?",
    "options": [
      "भारत",
      "जापान",
      "चीन",
      "अमेरिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-51",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "मेंढक के प्रजनन प्रक्रिया को बाधित करने वाला रसायन कौन सा है?",
    "options": [
      "बेंजीन",
      "यूरिया",
      "एंड्रीन",
      "फॉस्फोरस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'एंड्रीन' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-52",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "बिहार में अति जल-दोहन से भूमिगत जल में किस तत्व का संकेन्द्रण बढ़ा है?",
    "options": [
      "फ्लोराइड",
      "क्लोराइड",
      "आर्सेनिक",
      "लौह"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आर्सेनिक' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-53",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "संविधान की धारा 21 का संबंध है-",
    "options": [
      "वन्य जीवों तथा प्राकृतिक संसाधनों के संरक्षण से",
      "मृदा संरक्षण से",
      "जल-संसाधन संरक्षण से",
      "खनिज सम्पदा संरक्षण से"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'वन्य जीवों तथा प्राकृतिक संसाधनों के संरक्षण से' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-54",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "hard",
    "question": "बिहार के कितने प्रतिशत भौगोलिक क्षेत्र में वन का फैलाव है?",
    "options": [
      "15",
      "20",
      "10",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '7' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-55",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "एल्यूमिनियम बनाने के लिए किस खनिज की आवश्यकता पड़ती है?",
    "options": [
      "मैग्नीज़",
      "टिन",
      "लोहा",
      "बॉक्साइट"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बॉक्साइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-56",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "भारत के किस राज्य में सौर ऊर्जा के विकास की सर्वाधिक संभावनाएँ हैं?",
    "options": [
      "असम",
      "अरूणाचल प्रदेश",
      "राजस्थान",
      "मेघालय"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'राजस्थान' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-57",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "निम्नलिखित में से कौन छोटे पैमाने का उद्योग है?",
    "options": [
      "चीनी उद्योग",
      "कागज उद्योग",
      "खिलौना उद्योग",
      "विद्युत उपकरण उद्योग"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'खिलौना उद्योग' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-58",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "देश में कितने विशेष आर्थिक क्षेत्र विकसित हैं?",
    "options": [
      "10",
      "7",
      "15",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '10' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-59",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "बिहार की सीमा में रेलमार्ग की कुल लम्बाई कितनी है?",
    "options": [
      "6283 कि.मी.",
      "5283 कि.मी.",
      "7283 कि.मी.",
      "8500 कि.मी."
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '6283 कि.मी.' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-60",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "तल चिन्ह की सहायता से किसी स्थान की मापी गई ऊँचाई को क्या कहा जाता है?",
    "options": [
      "स्थानिक ऊँचाई",
      "विशेष ऊँचाई",
      "समोच्च रेखा",
      "त्रिकोणमितीय स्टेशन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'स्थानिक ऊँचाई' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-61",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "medium",
    "question": "जब हम लैंगिक विभाजन की बात करते हैं तो हमारा अभिप्राय होता है-",
    "options": [
      "स्त्री और पुरुष के बीच जैविक अंतर",
      "समाज द्वारा स्त्रियों और पुरुषों को दी गई असमान भूमिकाएँ",
      "बालक और बालिकाओं की संख्या का अनुपात",
      "लोकतांत्रिक व्यवस्थाओं में महिलाओं को मतदान का अधिकार न मिलना।"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'समाज द्वारा स्त्रियों और पुरुषों को दी गई असमान भूमिकाएँ' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-62",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "भारतीय संविधान के बारे में इनमें से कौन सा कथन सही है?",
    "options": [
      "यह धर्म के आधार पर भेदभाव की मनाही करता है।",
      "यह एक धर्म को राजकीय धर्म बनाता है।",
      "लोगों को कोई भी धर्म मानने की आजादी नहीं है।",
      "महिलाओं को मतदान के अधिकार का अभाव।"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'यह धर्म के आधार पर भेदभाव की मनाही करता है।' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-63",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "easy",
    "question": "सत्ता में साझेदारी सही है क्योंकि-",
    "options": [
      "यह विविधता को अपने में समेट लेती है।",
      "देश की एकता को कमजोर करती है।",
      "फैसले लेने में देरी कराती है।",
      "विभिन्न समुदायों के बीच टकराव कम करती है।"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'विभिन्न समुदायों के बीच टकराव कम करती है।' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-64",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "वर्ष 1975 ई० भारतीय राजनीति में किस लिए जाना जाता है?",
    "options": [
      "इस वर्ष आम चुनाव हुए थे।",
      "श्रीमति इंदिरा गाँधी प्रधानमंत्री बनी थीं",
      "देश में आपातकाल लागू हुआ था।",
      "जनता पार्टी की सरकार बनी थी।"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'देश में आपातकाल लागू हुआ था।' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-65",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बिहार में संपूर्ण क्रांति का नेतृत्व निम्नलिखित में से किसने किया?",
    "options": [
      "मोरारजी देसाई",
      "नीतीश कुमार",
      "इंदिरा गाँधी",
      "जयप्रकाश नारायण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जयप्रकाश नारायण' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-66",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "\"नर्मदा घाटी परियोजना\" किन राज्यों से संबंधित है?",
    "options": [
      "बिहार, उत्तरप्रदेश, मध्यप्रदेश",
      "तमिलनाडु, केरल, कर्नाटक",
      "प. बंगाल, उत्तरप्रदेश, पंजाब",
      "गुजरात, महाराष्ट्र, मध्यप्रदेश"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'गुजरात, महाराष्ट्र, मध्यप्रदेश' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-67",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "medium",
    "question": "निम्नलिखित में से किसे लोकतंत्र का प्राण माना जाता है?",
    "options": [
      "सरकार",
      "न्यायपालिका",
      "उपराष्ट्रपति पर",
      "राजनीतिक-दल"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'राजनीतिक-दल' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-68",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "दल-बदल कानून निम्नलिखित में से किस पर लागू होता है?",
    "options": [
      "सांसदों और विधायकों पर",
      "राष्ट्रपति पर",
      "संविधान",
      "इनमें से सभी पर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सांसदों और विधायकों पर' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-69",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "जनता दल (यूनाइटेड) पार्टी का गठन कब हुआ?",
    "options": [
      "1992",
      "1999",
      "2003",
      "2004"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1999' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-70",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में से कौन अर्थ व्यवस्था के प्राथमिक क्षेत्र में सम्मिलित है?",
    "options": [
      "सेवा क्षेत्र",
      "कृषि क्षेत्र",
      "औद्योगिक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कृषि क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-71",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "जिस देश की प्रति व्यक्ति आय अधिक होती है, वह देश कहलाता हैं",
    "options": [
      "अविकसित",
      "विकसित",
      "अर्द्ध विकसित",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'विकसित' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-72",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "बिहार के किस जिले के प्रति व्यक्ति आय सर्वाधिक है?",
    "options": [
      "पटना",
      "गया",
      "शिवहर",
      "नालंदा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पटना' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-73",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत का केन्द्रीय बैंक कौन सा है?",
    "options": [
      "रिजर्व बैंक ऑफ इंडिया",
      "स्टेट बैंक ऑफ इंडिया",
      "क्षेत्रीय ग्रामीण बैंक",
      "पंजाब नेशनल बैंक"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिजर्व बैंक ऑफ इंडिया' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-74",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "व्यावसायिक बैंकों का सर्वप्रथम राष्ट्रीयकरण कब किया गया?",
    "options": [
      "1966",
      "1980",
      "1969",
      "1975"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1969' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-75",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "ऊर्जा के मुख्य स्रोत क्या हैं?",
    "options": [
      "कोयला",
      "विद्युत",
      "पेट्रोलियम",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-76",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "इनमें से कौन सी बहुराष्ट्रीय कम्पनी है?",
    "options": [
      "फोर्ड मोटर्स",
      "कोका-कोला",
      "सैमसंग",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-77",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "उपभोक्ता अधिकार दिवस कब मनाया जाता है?",
    "options": [
      "17 मार्च",
      "15 मार्च",
      "19 अप्रैल",
      "22 अप्रैल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '15 मार्च' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-78",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "यदि किसी वस्तु या सेवा का मूल्य 20 लाख से अधिक तथा 1 करोड़ से कम है तो उपभोक्ता कहाँ शिकायत कर सकता है?",
    "options": [
      "जिला फोरम",
      "राज्य आयोग",
      "राष्ट्रीय आयोग",
      "इनमें से कहीं नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'राज्य आयोग' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-79",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी का प्रमुख कारण क्या है?",
    "options": [
      "समुद्र से भूकम्प का आना",
      "द्वीप पर भूकम्प का आना",
      "स्थलीय क्षेत्र पर भूकंप का आना",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'समुद्र से भूकम्प का आना' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-80",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "भूकम्प केन्द्र के उर्ध्ार्धर पृथ्वी पर स्थित केन्द्र को क्या कहा जाता है?",
    "options": [
      "भूकम्प केन्द्र",
      "अधिकेन्द्र",
      "केन्द्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अधिकेन्द्र' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-81",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "किस युद्ध के बाद जर्मनी का एकीकरण पूरा हुआ?",
    "options": [
      "क्रीमिया का युद्ध",
      "सेडोवा का युद्ध",
      "प्रशा-डेनमार्क युद्ध",
      "सेडान का युद्ध"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सेडान का युद्ध' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-82",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "साम्यवादी घोषणा पत्र के लेखक थे-",
    "options": [
      "लियो टॉल्सटॉय",
      "ट्रॉट्स्की",
      "लेनिन",
      "कार्ल मार्क्स और एंगल्स"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कार्ल मार्क्स और एंगल्स' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-83",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "'अखिल भारतीय किसान सभा' का गठन किस वर्ष हुआ था?",
    "options": [
      "1921 ई०",
      "1928 ई०",
      "1929 ई०",
      "1936 ई०"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1936 ई०' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-84",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "भारत में टाटा हाइड्रो-इलेक्ट्रिक पावर स्टेशन की स्थापना कब हुई?",
    "options": [
      "1910 ई०",
      "1907 ई०",
      "1951 ई०",
      "1962 ई०"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1910 ई०' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-85",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "मुद्रण सबसे पहले किस देश में आरंभ हुआ?",
    "options": [
      "चीन",
      "जापान",
      "इटली",
      "भारत"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चीन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-86",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "किस वर्ष साइमन कमीशन भारत आया?",
    "options": [
      "1922 ई०",
      "1924 ई०",
      "1927 ई०",
      "1928 ई०"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1928 ई०' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-87",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "'पंचानवे स्थापनाएँ' किसकी रचना है?",
    "options": [
      "मार्टिन लूथर",
      "कार्ल मार्क्स",
      "मार्टिन लूथर किंग",
      "द्वारका नाथ टैगोर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मार्टिन लूथर' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-88",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "गुटेनबर्ग ने सर्वप्रथम किस पुस्तक की छपाई की?",
    "options": [
      "कुरान",
      "हदीस",
      "बाइबल",
      "गीता"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बाइबल' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-89",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "'हिन्द स्वराज' पुस्तक के लेखक कौन थे?",
    "options": [
      "महात्मा गाँधी",
      "जवाहर लाल नेहरु",
      "सुभाष चन्द्र बोस",
      "रविन्द्रनाथ टैगोर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'महात्मा गाँधी' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-90",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "औद्योगिक क्रान्ति योजना के तहत पहले या शुरू में कौन से उद्योग शामिल थे?",
    "options": [
      "कोयला, कपास और लौह",
      "ताँबा, मशीनें और ऊनी वस्त्र",
      "प्लास्टिक, लौह और मोटर वाहन",
      "कोयला, मैंगनीज और विमानन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'कोयला, कपास और लौह' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-91",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "निम्नलिखित में से किसे साम्यवाद के संस्थापक के रूप में माना जाता है?",
    "options": [
      "लेनिन",
      "स्टालिन",
      "जेडॉन्ग",
      "कार्ल मार्क्स"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कार्ल मार्क्स' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-92",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "कौन से संशोधन अधिनियम द्वारा सरकार का तीसरा स्तर बनाया गया था?",
    "options": [
      "71 वाँ संशोधन",
      "73 वाँ संशोधन",
      "59 वाँ संशोधन",
      "64 वाँ संशोधन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '73 वाँ संशोधन' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-93",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "निम्न में से कौन-सा पंचायती राज व्यवस्था का दूसरा स्तर है?",
    "options": [
      "ग्राम पंचायत",
      "जिला पंचायत",
      "पंचायत समिति",
      "नगर पालिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंचायत समिति' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-94",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "medium",
    "question": "निम्न में से कौनसी स्थिति लोकतंत्र की सफलता के लिए सबसे आवश्यक है?",
    "options": [
      "मजबूत जनमत",
      "निरक्षर नागरिक",
      "मजबूत सेंसर बोर्ड",
      "नियंत्रित मीडिया और प्रेस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मजबूत जनमत' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-95",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "hard",
    "question": "निम्नलिखित व्यक्तियों में कौन लोकतंत्र में रंगभेद के विरोधी नहीं",
    "options": [
      "मार्टिन लूथर किंग",
      "महात्मा गाँधी",
      "ओलंपिक धावक टॉमी स्मिथ एवं जॉन कार्लोस",
      "जेड गुडी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जेड गुडी' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-96",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "राजनीतिक दलों की नीव सर्वप्रथम किस देश में पड़ी?",
    "options": [
      "ब्रिटेन",
      "भारत",
      "फ्रांस",
      "संयुक्त राज्य अमेरिका"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ब्रिटेन' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-97",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "medium",
    "question": "भारत में किस तरह के लोकतंत्र की व्यवस्था की गई है?",
    "options": [
      "प्रत्यक्ष",
      "अप्रत्यक्ष",
      "प्रत्यक्ष और अप्रत्यक्ष दोनों",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अप्रत्यक्ष' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-98",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "इनमें से कौनसी राज्य की विशेषता नहीं है?",
    "options": [
      "जनसंख्या",
      "सरकार",
      "संप्रभुता",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जनसंख्या' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-99",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "राजनीतिक दलों की मान्यता और उसका चिह्न किसके द्वारा प्रदान किया जाता है?",
    "options": [
      "राष्ट्रपति सचिवालय द्वारा",
      "प्रधानमंत्री सचिवालय द्वारा",
      "निर्वाचन आयोग द्वारा",
      "संसद द्वारा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'निर्वाचन आयोग द्वारा' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-100",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "जिस देश की राष्ट्रीय आय अधिक होती है वह देश कहलाता है-",
    "options": [
      "अविकसित",
      "विकसित",
      "अर्ध-विकसित",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'विकसित' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-101",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "भारत में वित्तीय वर्ष होता है-",
    "options": [
      "1 जनवरी से 31 दिसम्बर तक",
      "1 जुलाई से 30 जून तक",
      "1 अप्रैल से 31 मार्च तक",
      "1 सितम्बर से 31 अगस्त तक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1 अप्रैल से 31 मार्च तक' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-102",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "भारत में किस राज्य की प्रतिव्यक्ति आय सबसे कम है?",
    "options": [
      "बिहार",
      "पंजाब",
      "हरियाणा",
      "गोआ"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'बिहार' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-103",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "medium",
    "question": "निम्न में से कौन-सा आधुनिक मुद्रा का एक रूप है?",
    "options": [
      "सोने के सिक्के",
      "कागज का नोट",
      "चाँदी के सिक्के",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कागज का नोट' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-104",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन सा संस्थान भारत में मुद्रा जारी करने के लिए अधिकृत है?",
    "options": [
      "रिजर्व बैंक ऑफ इंडिया",
      "स्टेट बैंक ऑफ इंडिया",
      "राष्ट्रपति",
      "संसद"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिजर्व बैंक ऑफ इंडिया' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-105",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "सर्वप्रथम व्यावसायिक बैंकों का राष्ट्रीयकरण कब किया गया?",
    "options": [
      "1966 ई०",
      "1980 ई०",
      "1969 ई०",
      "1975 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1969 ई०' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-106",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "हॉलमॉर्क' को किस वस्तु के लोगों के रूप में उपयोग किया जाता है?",
    "options": [
      "कृषि उत्पाद",
      "सोने के आभूषण",
      "इलेक्ट्रिकल सामान",
      "इलेक्ट्रोनिक सामान"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सोने के आभूषण' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-107",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "hard",
    "question": "निम्न में से कौन-सा मुद्रा का एक आधुनिक रूप नहीं है?",
    "options": [
      "मुद्रा",
      "जमा",
      "ड्राफ्ट",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जमा' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-108",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "भारत में नीति आयोग की स्थापना हुई",
    "options": [
      "1950 ई०",
      "1951 ई०",
      "2015 ई०",
      "2016 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '2015 ई०' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-109",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "डॉ. मेधा पाटकर घनिष्ट रूप से जुड़ी हैं-",
    "options": [
      "गंगा बचाओ आन्दोलन से",
      "दून घाटी आन्दोलन से",
      "नर्मदा बचाओ आन्दोलन से",
      "साइलेन्ट घाटी आन्दोलन से"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नर्मदा बचाओ आन्दोलन से' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-110",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "भारत का कान्हा राष्ट्रीय पार्क प्रसिद्ध है-",
    "options": [
      "शेर के लिए",
      "बाघ के लिए",
      "हिरण के लिए",
      "हाथी के लिए"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बाघ के लिए' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-111",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "झारखण्ड के झरिया क्षेत्र में मुख्यतः क्या पाया जाता है?",
    "options": [
      "थोरियम",
      "रेशम",
      "सोना",
      "कोयला"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कोयला' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-112",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत में सबसे पुराना तेल का भण्डार कहाँ है?",
    "options": [
      "बॉम्बे हाई",
      "अंकलेश्वर",
      "नवगाँव",
      "डिगबोई"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'डिगबोई' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-113",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "चावल किस प्रकार की जलवायु का पौधा है?",
    "options": [
      "उष्ण",
      "शीतोष्ण",
      "उष्ण-आर्द्र",
      "उष्ण-शुष्क"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उष्ण-शुष्क' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-114",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "सबसे उत्तम किस्म का कोयला होता है-",
    "options": [
      "पीट",
      "लिग्नाइट",
      "एन्थेसाइट",
      "बिटुमिनस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'एन्थेसाइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-115",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "'विश्व पर्यावरण दिवस' कब मनाया जाता है?",
    "options": [
      "5 अप्रैल को",
      "5 जून को",
      "5 अगस्त को",
      "5 अक्टूबर को"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '5 जून को' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-116",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "परिवहन के साधनों में सबसे सस्ता परिवहन का साधन है-",
    "options": [
      "सड़क",
      "जल",
      "रेल",
      "वायु"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जल' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-117",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत में किस खनिज का अभाव है?",
    "options": [
      "अभ्रक",
      "बॉक्साइड",
      "लोहा",
      "लैड"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'लैड' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-118",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "कानवार/काबर झील किस जिले में स्थित है?",
    "options": [
      "दरभंगा",
      "नालन्दा",
      "भागलपुर",
      "बेगूसराय"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बेगूसराय' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-119",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी किस स्थान पर आती है?",
    "options": [
      "तटीय क्षेत्र",
      "आसमान",
      "समुद्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'समुद्र' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-120",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन-सी प्राकृतिक आपदा नहीं है?",
    "options": [
      "सुनामी",
      "बाढ़",
      "हिमस्खलन",
      "आतंकवाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-121",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "भारत में वित्तीय वर्ष होता है:",
    "options": [
      "1 जनवरी से 31 दिसंबर तक",
      "1 जुलाई से 30 जून तक",
      "1 अप्रैल से 31 मार्च तक",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1 अप्रैल से 31 मार्च तक' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-122",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "वृहद् क्षेत्र में जल की उपस्थिति के कारण ही पृथ्वी को कहते हैं:",
    "options": [
      "उजला ग्रह",
      "नीला ग्रह",
      "लाल ग्रह",
      "हरा ग्रह"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नीला ग्रह' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-123",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "'सूचना का अधिकार अधिनियम कानन कब लागू हुआ?",
    "options": [
      "2004",
      "2005",
      "2006",
      "2007"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '2005' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-124",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "वर्तमान में नेपाल की शासन-प्रणाली क्या है?",
    "options": [
      "लोकतंत्र",
      "राजतंत्र",
      "सैनिकतंत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'लोकतंत्र' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-125",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "राजनीतिक दलों की मान्यता और उसका चिह्न किसके द्वारा प्रदान किया जाता है?",
    "options": [
      "राष्ट्रपति",
      "प्रधानमंत्री",
      "निर्वाचन आयोग",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'निर्वाचन आयोग' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-126",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "भारतीय संविधान के अनुच्छेद-19 में देश के सभी नागरिकों को कौन सा मूल अधिकार दिया गया है?",
    "options": [
      "स्वतंत्रता का अधिकार",
      "समानता का अधिकार",
      "संवैधानिक उपचार का अधिकार",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'स्वतंत्रता का अधिकार' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-127",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "टीपू सुल्तान शासक थे:",
    "options": [
      "मैसूर",
      "शिमला",
      "कश्मीर",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मैसूर' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-128",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "जलियाँवाला बाग हत्याकांड कब हुआ?",
    "options": [
      "13 अप्रैल 1919",
      "14 अप्रैल 1919",
      "15 अप्रैल 1919",
      "16 अप्रैल 1919"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '13 अप्रैल 1919' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-129",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "निम्नलिखित नदियों में से किसे 'बिहार का शोक' कहा जाता है?",
    "options": [
      "गंगा",
      "गंडक",
      "कोसी",
      "पुनपुन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कोसी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-130",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "hard",
    "question": "सिखों के दसवें और अंतिम गुरु गोबिन्द सिंह का जन्म बिहार के किस नगर में हुआ था?",
    "options": [
      "मुंगेर",
      "खगड़िया",
      "पटना",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पटना' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-131",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "medium",
    "question": "अंकोरवाट के मंदिर का निर्माण किस शासक के द्वारा करवाया गया?",
    "options": [
      "सूर्यवर्मन द्वितीय",
      "नोरोदोम सिहानॉक",
      "कुआंग",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सूर्यवर्मन द्वितीय' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-132",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "पंचायती राज व्यवस्था सर्वप्रथम किस राज्य में लागू किया गया?",
    "options": [
      "राजस्थान",
      "बिहार",
      "उत्तराखंड",
      "मध्यप्रदेश"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राजस्थान' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-133",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "योजना आयोग को भंग कर कौन सा आयोग बना ?",
    "options": [
      "नीति आयोग",
      "वित्त आयोग",
      "राज्य वित्त आयोग",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'नीति आयोग' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-134",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "निम्न में से कौन बीमारू (BIMARU) राज्य है?",
    "options": [
      "बिहार",
      "मध्यप्रदेश",
      "ओडिशा",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-135",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "भारतीय जनता पार्टी की स्थापना कब हुई ?",
    "options": [
      "1979",
      "1980",
      "1981",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1980' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-136",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "medium",
    "question": "अन्तर्राष्ट्रीय महिला दिवस किस तिथि को मनाया जाता है?",
    "options": [
      "7 मार्च",
      "8 मार्च",
      "9 मार्च",
      "10 मार्च"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '8 मार्च' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-137",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "यूरेनियम का प्रमुख उत्पादक केन्द्र",
    "options": [
      "डिगबोई",
      "झरीया",
      "पाटशिला",
      "जादूगोड़ा"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जादूगोड़ा' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-138",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी कहाँ आती है?",
    "options": [
      "स्थल",
      "समुद्र",
      "आसमान",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'समुद्र' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-139",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "लोकतंत्र की सफलता निर्भर करता",
    "options": [
      "नागरिकों की उदासीनता पर",
      "नागरिकों की गैर-कानूनी कार्रवाई पर",
      "नागरिकों की विवेकपूर्ण सहभागिता पर",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नागरिकों की विवेकपूर्ण सहभागिता पर' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-140",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "hard",
    "question": "किसने कहा, \"बिहार के विकास के बिना भारत का विकास संभव नहीं है\"?",
    "options": [
      "डॉ. ए. पी. जे. अब्दुल कलाम",
      "नरेन्द्र मोदी",
      "डॉ. राजेन्द्र प्रसाद",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'डॉ. ए. पी. जे. अब्दुल कलाम' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-141",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "बोलीविया में जनसंघर्ष का मुख्य कारण था:",
    "options": [
      "पानी की कीमत में वृद्धि",
      "खाद्यान्न की कीमत में वृद्धि",
      "पेट्रोल की कीमत में वृद्धि",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पानी की कीमत में वृद्धि' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-142",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "भारत का राष्ट्रीय पक्षी है।",
    "options": [
      "कबूतर",
      "हंस",
      "मोर",
      "तोता"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मोर' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-143",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "संजय गांधी जैविक उद्यान किस नगर में स्थित है?",
    "options": [
      "राजगीर",
      "बोधगया",
      "बिहार शरीफ",
      "पटना"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'पटना' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-144",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "'वेदों की ओर लौटो' नारा किसने दिया था?",
    "options": [
      "राम कृष्ण परमहंस",
      "स्वामी विवेकानन्द",
      "स्वामी दयानन्द सरस्वती",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'स्वामी दयानन्द सरस्वती' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-145",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "गुटेनवर्ग का जन्म हुआ था?",
    "options": [
      "अमेरिका में",
      "जर्मनी में",
      "जापान में",
      "इंग्लैण्ड में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जर्मनी में' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-146",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "easy",
    "question": "साम्प्रदायिक राजनीति आधारित होती है:",
    "options": [
      "धर्म पर",
      "जाति पर",
      "क्षेत्र पर",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'धर्म पर' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-147",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "hard",
    "question": "निम्नलिखित उद्योगों में से कौन-सी कृषि पर आधारित नहीं है।",
    "options": [
      "सूती वस्त्र",
      "सीमेंट",
      "चीनी",
      "जूट वस्त्र"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सीमेंट' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-148",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "'वार एंड पीस' किसकी रचना है?",
    "options": [
      "कार्ल मार्क्स",
      "लियो टॉलस्टॉय",
      "दोस्तोयेव्स्स्की",
      "ऐंजल्स"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'लियो टॉलस्टॉय' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-149",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "चावल है:",
    "options": [
      "खरीफ फसल",
      "रबी फसल",
      "जायद फसल",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'खरीफ फसल' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-150",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "hard",
    "question": "नई आर्थिक नीति में किसे सम्मिलित नहीं किया गया है?",
    "options": [
      "नियंत्रित अर्थव्यवस्था",
      "उदारीकरण",
      "वैश्वीकरण",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'नियंत्रित अर्थव्यवस्था' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-151",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सौर ऊर्जा निम्नलिखित में से कौन-सा संसाधन है?",
    "options": [
      "मानवकृत",
      "नवीकरणीय",
      "अजैव",
      "अनवीकरणीय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नवीकरणीय' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-152",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "medium",
    "question": "W.TO (विश्व व्यापार संगठन) की स्थापना किस वर्ष की गई ?",
    "options": [
      "1995",
      "1994",
      "1996",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1995' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-153",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "टाटा आयरन एण्ड स्टील कम्पनी की स्थापना की गई?",
    "options": [
      "1854 में",
      "1907 में",
      "1915 में",
      "1923 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1907 में' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-154",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "किसने कहा- “संसाधन होते नहीं, बनते हैं।\"",
    "options": [
      "जिम्मरमैन",
      "महात्मा गाँधी",
      "संदीप पांडेय",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जिम्मरमैन' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-155",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "इनमें से कौन सा संस्थागत वित्त का साधन है ?",
    "options": [
      "सेठ-साहूकार",
      "रिश्तेदार",
      "व्यावसायिक बैंक",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'व्यावसायिक बैंक' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-156",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "राष्ट्रीय विकास परिषद का गठन कब हुआ था ?",
    "options": [
      "1950",
      "1951",
      "1952",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1952' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-157",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "सविनय अवज्ञा आंदोलन किस यात्रा से शुरू हुआ है ?",
    "options": [
      "1920, भुज",
      "1930, अहमदाबाद",
      "1930, दांडी",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1930, दांडी' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-158",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में से किसको प्राथमिक क्षेत्र कहा जाता है ?",
    "options": [
      "सेवा क्षेत्र",
      "कृषि क्षेत्र",
      "औद्योगिक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कृषि क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-159",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "hard",
    "question": "प्राथमिक ऊर्जा का उदाहरण कौन सा नहीं है ?",
    "options": [
      "कोयला",
      "विद्युत",
      "पेट्रोलियम",
      "प्राकृतिक गैस"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'विद्युत' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-160",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "संचार का सबसे लोकप्रिय साधन है:",
    "options": [
      "सार्वजनिक टेलीफोन",
      "मोबाइल",
      "रेडियो",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सार्वजनिक टेलीफोन' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-161",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "hard",
    "question": "इनमें से कौन-सी प्राथमिक ऊर्जा नहीं है ?",
    "options": [
      "प्राकृतिक गैस",
      "पेट्रोलियम",
      "विद्युत",
      "कोयला"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'विद्युत' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-162",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "hard",
    "question": "नरेगा के अंतर्गत ग्रामीण मजूदरों को साल में कम-से-कम कितने दिनों के लिए रोजगार देने की व्यवस्था है ?",
    "options": [
      "100 दिनों के लिए",
      "125 दिनों के लिए",
      "150 दिनों के लिए",
      "200 दिनों के लिए"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '100 दिनों के लिए' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-163",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "ब्रह्म समाज की स्थापना किसने की?",
    "options": [
      "राज राममोहन राय",
      "दयानंद सरस्वती",
      "विवेकानंद",
      "रामकृष्ण परमहंस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राज राममोहन राय' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-164",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "काली मिट्टी उपयुक्त है",
    "options": [
      "कपास के लिए",
      "लीची के लिए",
      "गेहूँ के लिए",
      "बाजरा के लिए"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'कपास के लिए' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-165",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "इनमें से कौन सा सबसे लम्बा राष्ट्रीय राजमार्ग है ?",
    "options": [
      "राजमार्ग संख्या-2",
      "राजमार्ग संख्या-3",
      "राजमार्ग संख्या-5",
      "राजमार्ग संख्या-7"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'राजमार्ग संख्या-7' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-166",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "पीतल बनाया जाता है:",
    "options": [
      "ताँबे से",
      "जस्ते से",
      "ताँबा और जस्ता दोनों से",
      "ताँबा, जस्ता और टिन से"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'ताँबा और जस्ता दोनों से' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-167",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "गाँधीजी ने साबरमती आश्रम की स्थापना किस वर्ष की?",
    "options": [
      "1895",
      "1900",
      "1915",
      "1916"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1915' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-168",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "इनमें से कौन-सी प्राकृतिक आपदा नहीं है ?",
    "options": [
      "आतंकवाद",
      "सुनामी",
      "बाढ़",
      "भूकम्प"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-169",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "'यंग यूरोप' का संस्थापक कौन था ?",
    "options": [
      "मेजिनी",
      "गैरीबाल्डी",
      "विक्टर इमानुएल",
      "मुसोलिनी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मेजिनी' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-170",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "दाल किस पौष्टिक अंश का स्रोत है ?",
    "options": [
      "कार्बोहाइड्रेट",
      "प्रोटीन",
      "विटामिन-D",
      "वसा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'प्रोटीन' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-171",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "ग्राम कचहरी का प्रधान कौन होता है?",
    "options": [
      "पंच",
      "सरपंच",
      "प्रमुख",
      "न्यायमित्र"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सरपंच' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-172",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "भारत में कितने राष्ट्रीयकृत बैंक हैं ?",
    "options": [
      "14",
      "19",
      "20",
      "27"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '19' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-173",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "16वीं लोकसभा में महिला सदस्यों की संख्या कितनी है ?",
    "options": [
      "61",
      "63",
      "65",
      "67"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '61' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-174",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "पटना में गोलघर किस उद्देश्य से बनाया गया था?",
    "options": [
      "सैनिक रखने के लिए",
      "अस्त्र-शस्त्र रखने के लिए",
      "अनाज रखने के लिए",
      "पूजा करने के लिए"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अनाज रखने के लिए' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-175",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "मानव पूँजी के प्रमुख घटक है :",
    "options": [
      "ज्ञान",
      "कौशल",
      "अनुभव",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-176",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "1977 की लोकसभा के चुनाव में किस दल को स्पष्ट बहुमत मिला?",
    "options": [
      "भारतीय जनता पार्टी",
      "जनता पार्टी",
      "भारतीय राष्ट्रीय कांग्रेस",
      "भारतीय कम्युनिस्ट पार्टी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जनता पार्टी' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-177",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "भारत में योजना आयोग का गठन कब किया गया था?",
    "options": [
      "15 मार्च 1950",
      "15 सितम्बर 1950",
      "15 अक्टूबर 1951",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '15 मार्च 1950' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-178",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "भारतीय राष्ट्रीय कांग्रेस की स्थापना कब हुई ?",
    "options": [
      "1885",
      "1890",
      "1895",
      "1900"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1885' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-179",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "नेपानगर प्रसिद्ध है:",
    "options": [
      "चीनी के लिए",
      "सीमेंट के लिए",
      "अखबारी कागज के लिए",
      "सूती कपड़ों के लिए"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अखबारी कागज के लिए' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-180",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "medium",
    "question": "'हिन्दुस्तान रिव्यू' का प्रकाशन किसने आरम्भ किया?",
    "options": [
      "रामकृष्ण वर्मा",
      "श्री कृष्ण सिंह",
      "मजहरूल हक",
      "सच्चिदानंद सिन्हा"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सच्चिदानंद सिन्हा' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-181",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सर्वाधिक वर्षा होती है:",
    "options": [
      "पूर्णिया में",
      "चेरापूंजी में",
      "कोच्चि में",
      "मावसिनराम में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'मावसिनराम में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-182",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "नोबेल पुरस्कार से सम्मानित बांग्लादेशी अर्थशास्त्री हैं :",
    "options": [
      "प्रो० इकबाल युनुस",
      "मो. इकबाल युनुस",
      "प्रो० मो० युनुस",
      "मो० शफीक युनुस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'प्रो० मो० युनुस' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-183",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "अंतर्राष्ट्रीय श्रमिक संगठन की स्थापना किस वर्ष हुई ?",
    "options": [
      "1917",
      "1919",
      "1921",
      "1923"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1919' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-184",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "जवाहर रोजगार योजना लागू हुई :",
    "options": [
      "1988",
      "1989",
      "1990",
      "1991"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1989' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-185",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "भारत में अत्यन्त विनाशकारी भूकम्प आया था|",
    "options": [
      "1934 में",
      "1948 में",
      "1967 में",
      "1990 में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1934 में' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-186",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "hard",
    "question": "निम्न में से कौन विदेशी ब्रांड नहीं है ?",
    "options": [
      "हुंडई",
      "टोयोटा",
      "फोर्ड",
      "टाटा"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'टाटा' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-187",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन-सा उद्योग कृषि पर आधारित नहीं है?",
    "options": [
      "सूती वस्त्र",
      "सीमेंट",
      "चीनी",
      "जूट"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सीमेंट' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-188",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "कार्ल मार्क्स का जन्म कहाँ हुआ था ?",
    "options": [
      "जर्मनी",
      "इंग्लैंड",
      "फ्रांस",
      "पोलैंड"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जर्मनी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-189",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "medium",
    "question": "विश्व-व्यापार संगठन (WTO) की स्थापना कब हुई ?",
    "options": [
      "1992",
      "1993",
      "1994",
      "1995"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1995' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-190",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "\"लोकतंत्र जनता का, जनता के द्वारा और जनता के लिए शासन है।\" यह कथन किसका है?",
    "options": [
      "अरस्तु",
      "जार्ज वॉशिंगटन",
      "अब्राहम लिंकन",
      "लार्ड ब्राइस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अब्राहम लिंकन' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-191",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "झारखंड राज्य का गठन कब हुआ था?",
    "options": [
      "1 नवम्बर 2000",
      "9 नवम्बर 2000",
      "15 नवम्बर 2000",
      "15 नवम्बर 2001"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '15 नवम्बर 2000' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-192",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "भारत सरकार ने 'सूचना का अधिकार अधिनियम' कब पारित किया?",
    "options": [
      "2004",
      "2005",
      "2006",
      "2007"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '2005' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-193",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "'यूरोप का मरीज' किसे कहा जाता था ?",
    "options": [
      "तुर्की",
      "इटली",
      "इंग्लैंड",
      "फ्रांस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'तुर्की' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-194",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "सेफ्टी लैम्प का आविष्कार किसने किया था ?",
    "options": [
      "क्रॉम्पटन",
      "जेम्स हारग्रीव्स्स",
      "हफ्री डेवी",
      "जॉन के"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'हफ्री डेवी' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-195",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "मन्दार हिल किस जिले में स्थित है ?",
    "options": [
      "मुंगेर",
      "भागलपुर",
      "बांका",
      "बक्सर"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बांका' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-196",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "भारतीय जनता पार्टी का चुनाव चिह्न क्या है ?",
    "options": [
      "हाथ का पंजा",
      "कमल का फूल",
      "गेंदा का फूल",
      "चक्र"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कमल का फूल' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-197",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "सोलहवीं लोकसभा का चुनाव किस वर्ष हुआ?",
    "options": [
      "2012",
      "2013",
      "2014",
      "2015"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '2014' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-198",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "कागज का आविष्कार किस देश में हुआ ?",
    "options": [
      "चीन",
      "जर्मनी",
      "जापान",
      "रोम"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चीन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-199",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "लिच्छवि गणतंत्र भारत के किस राज्य में अवस्थित था?",
    "options": [
      "बिहार",
      "राजस्थान",
      "महाराष्ट्र",
      "त्रिपुरा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'बिहार' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-200",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "भारत का सबसे बड़ा बन्दरगाह है।",
    "options": [
      "मुंबई",
      "चेन्नई",
      "कोलकाता",
      "कांडला"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मुंबई' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-201",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "गैरीबाल्डी पेशे से क्या थे?",
    "options": [
      "सिपाही",
      "किसान",
      "जमींदार",
      "नाविक"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'नाविक' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-202",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "hard",
    "question": "मार्क्स ने 1867 ई० में किस पुस्तक की रचना की जिसे 'साम्यवादियों का बाइबिल' कहा जाता है?",
    "options": [
      "साम्यवादी घोषणा पत्र",
      "दास कैपिटल",
      "द जर्मन आइडियोलॉजी",
      "वर्ग संघर्ष"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दास कैपिटल' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-203",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "अंकोरवाट का मंदिर कहाँ स्थित है?",
    "options": [
      "वियतनाम",
      "थाइलैण्ड",
      "लाओस",
      "कम्बोडिया"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कम्बोडिया' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-204",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "जालियाँवाला बाग हत्याकांड किस तिथि को हुआ?",
    "options": [
      "13 अप्रैल 1919 ई०",
      "14 अप्रैल 1919 ई०",
      "15 अप्रैल 1919 ई०",
      "16 अप्रैल 1919 ई०"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '13 अप्रैल 1919 ई०' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-205",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "सेफ्टी लैम्प का आविष्कार किसने किया?",
    "options": [
      "जेम्स हारग्रीज",
      "जॉन की",
      "क्रॉम्पटन",
      "हम्फ्री डेवी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'हम्फ्री डेवी' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-206",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "पटना का प्राचीन नाम क्या था?",
    "options": [
      "राजगीर",
      "पाटलिपुत्र",
      "पावापुरी",
      "नालंदा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पाटलिपुत्र' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-207",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "विश्वव्यापी आर्थिक मंदी किस वर्ष आरंभ हुई थी?",
    "options": [
      "1914",
      "1924",
      "1929",
      "1927"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1929' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-208",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "महात्मा गाँधी ने किंस पत्र का संपादन किया?",
    "options": [
      "कॉमनवील",
      "यंग इंडिया",
      "बंगाली",
      "बिहारी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'यंग इंडिया' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-209",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "रूसो किस देश का दार्शनिक था?",
    "options": [
      "फ़्ांस",
      "रूस",
      "अमेरिका",
      "इंग्लैण्ड"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'फ़्ांस' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-210",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "जनसंख्या का घनत्व सबसे अधिक है-",
    "options": [
      "ग्राम में",
      "कस्बा में",
      "नगर में",
      "महानगर में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'महानगर में' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-211",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सौर ऊर्जा निम्नलिखित में से कौन संसाधन है?",
    "options": [
      "मानवकृत",
      "पुनः पूर्ति योग्य",
      "जैव निम्नीकरण",
      "अनवीकरणीय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पुनः पूर्ति योग्य' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-212",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "'काली मृदा' का दूसरा नाम क्या है?",
    "options": [
      "बलुई मृदा",
      "रेगुर मृदा",
      "लाल मृदा",
      "पर्वतीय मृदा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'रेगुर मृदा' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-213",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "बृहद क्षेत्र में जल की उपस्थिति के कारण ही पृथ्वी को कहते हैं-",
    "options": [
      "उजला ग्रह",
      "नीला ग्रह",
      "लाल ग्रह",
      "हरा ग्रह"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नीला ग्रह' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-214",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "भारत का राष्ट्रीय पक्षी है-",
    "options": [
      "कबूतर",
      "हंस",
      "मयूर",
      "तोता"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मयूर' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-215",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "किस खनिज को उद्योगों की जननी कहा गया है?",
    "options": [
      "सोना",
      "ताँबा",
      "मैंगनीज",
      "लौह अयस्क"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'लौह अयस्क' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-216",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत का प्रथम तेल शोधक कारखाना कहाँ स्थित है?",
    "options": [
      "मथुरा",
      "बरौनी",
      "डिगबोई",
      "गुवाहाटी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'डिगबोई' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-217",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "रबी की फसल किन महीनों में बोई जाती है?",
    "options": [
      "मार्च-अप्रैल",
      "जून-जुलाई",
      "अक्टूबर-नवम्बर",
      "जनवरी-फरवरी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अक्टूबर-नवम्बर' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-218",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "निम्नलिखित में कौन छोटे पैमाने का उद्योग है?",
    "options": [
      "चीनी उद्योग",
      "कागज उद्योग",
      "खिलौना उद्योग",
      "विद्युत उपकरण उद्योग"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'खिलौना उद्योग' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-219",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "hard",
    "question": "भारत अंतर्राष्ट्रीय स्तर पर किस क्षेत्र में महाशक्ति के रूप में उभर रहा है?",
    "options": [
      "हार्डवेयर",
      "डिस्क",
      "सॉफ्टवेयर",
      "लैपटॉप"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सॉफ्टवेयर' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-220",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "hard",
    "question": "निम्नलिखित में कौन व्यवसायिक फसल नहीं है?",
    "options": [
      "गन्ना",
      "जूट",
      "तम्बाकू",
      "गेहूँ"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'गेहूँ' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-221",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "औरतों के लिए आरक्षण की व्यवस्था है-",
    "options": [
      "लोकसभा में",
      "विधानसभा में",
      "मंत्रिमंडल में",
      "पंचायती राज्य संस्था में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'पंचायती राज्य संस्था में' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-222",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "पंचायती राज के त्रिस्तरीय स्वरूप में इनमें से कौन नहीं है?",
    "options": [
      "ग्राम पंचायत",
      "पंचायत समिति",
      "जिला परिषद्",
      "नगर निगम"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'नगर निगम' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-223",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "'सूचना के अधिकार' सम्बन्धी कानून कब बना?",
    "options": [
      "2004 में",
      "2005 में",
      "2006 में",
      "2007 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '2005 में' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-224",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "दुनिया के कितने देश संयुक्त राष्ट्र संघ के सदस्य हैं?",
    "options": [
      "100",
      "193",
      "200",
      "210"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '193' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-225",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "'लोकतंत्र जनता का, जनता द्वारा तथा जनता के लिए शासन व्यवस्था है।' यह किसने कहा था?",
    "options": [
      "अरस्तू",
      "सिकंदर",
      "अब्राहम लिंकन",
      "रूसो"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अब्राहम लिंकन' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-226",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "hard",
    "question": "'धर्म को राजनीति से अलग नहीं किया जा सकता,' यह किसने कहा था?",
    "options": [
      "महात्मा गाँधी",
      "जवाहर लाल नेहरू",
      "जयप्रकाश नारायण",
      "मदन मोहन मालवीय"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'महात्मा गाँधी' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-227",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "कृषि कार्य में महिलाओं की भागीदारी है-",
    "options": [
      "50 प्रतिशत",
      "40 प्रतिशत",
      "10 प्रतिशत",
      "20 प्रतिशत"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '40 प्रतिशत' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-228",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "संघ राज्य का उदाहरण है-",
    "options": [
      "अमेरिका",
      "चीन",
      "ब्रिटेन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अमेरिका' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-229",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्नलिखित देशों में किस में मिश्रित अर्थव्यवस्था है?",
    "options": [
      "अमेरिका में",
      "चीन में",
      "भारत में",
      "इनमें किसी में नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भारत में' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-230",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "बिहार के किस जिले की प्रति व्यक्ति आय सर्वाधिक है?",
    "options": [
      "पटना",
      "गया",
      "शिवहर",
      "नालंदा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पटना' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-231",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "गैर संस्थागत वित्त प्रदान करने वाला सबसे लोकप्रिय साधन है-",
    "options": [
      "देशी बैंकर",
      "महाजन",
      "व्यापारी",
      "सहकारी बैंक"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'महाजन' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-232",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "hard",
    "question": "इनमें कौन आर्थिक विकास क्षेत्रों से सम्बन्धित नहीं है?",
    "options": [
      "कृषि क्षेत्र",
      "उद्योग क्षेत्र",
      "सेवा क्षेत्र",
      "सहकारी क्षेत्र"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सहकारी क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-233",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "इनमें कौन बहुराष्ट्रीय कम्पनी है?",
    "options": [
      "फोर्ड मोटर्स",
      "सैमसंग",
      "कोका कोला",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-234",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "स्वर्णाभूषणों की शुद्धता को सुनिश्चित करने के लिए कौन सा चिह्न आवश्यक है?",
    "options": [
      "ISI मार्क",
      "हॉलमार्क",
      "एगमार्क",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'हॉलमार्क' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-235",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "इनमें से कौन प्राकृतिक आपदा नहीं है?",
    "options": [
      "सुनामी",
      "बाढ़",
      "आतंकवाद",
      "भूकंप"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-236",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "निम्नलिखित में किस नदी को 'बिहार का शोक' कहा जाता है?",
    "options": [
      "गंगा",
      "गंडक",
      "कोसी",
      "पुनपुन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कोसी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-237",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "2004 में सुनामी से प्रभावित क्षेत्र था-",
    "options": [
      "पश्चिम एशिया",
      "प्रशांत महासागर",
      "अटलांटिक महासागर",
      "बंगाल की खाड़ी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बंगाल की खाड़ी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-238",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "बाढ़ के समय हमें निम्नलिखित में कहाँ जाना चाहिए?",
    "options": [
      "ऊँची भूमि पर",
      "गाँव के बाहर",
      "खेतों में",
      "जहाँ हम है उसी स्थान पर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ऊँची भूमि पर' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-239",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "संचार का सबसे लोकप्रिय साधन है-",
    "options": [
      "सार्वजनिक टेलीफोन",
      "मोबाईल",
      "वॉकी टॉकी",
      "रेडियो"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सार्वजनिक टेलीफोन' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-240",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "निम्नलिखित में कौन प्राकृतिक आपदा है?",
    "options": [
      "आग लगना",
      "बम विस्फोट",
      "भूकम्प",
      "रासायनिक दुर्घटनाएँ"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भूकम्प' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-241",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "संघ राज्य की विशेषता नहीं है-",
    "options": [
      "लिखित संविधान",
      "शक्तियों का विभाजन",
      "इकहरी शासन व्यवस्था",
      "सर्वोच्च न्यायपालिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'इकहरी शासन व्यवस्था' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-242",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "संघ सरकार का उदाहरण है-",
    "options": [
      "अमेरिका",
      "चीन",
      "ब्रिटेन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अमेरिका' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-243",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बिहार में संपूर्ण क्रांति के नेतृत्व निम्नलिखित में से किसने किया?",
    "options": [
      "मोरारजी देसाई",
      "नीतीश कुमार",
      "इंदिरा गाँधी",
      "जयप्रकाश नारायण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जयप्रकाश नारायण' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-244",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "medium",
    "question": "लोकतांत्रिक व्यवस्थाओं ने निम्नांकित किन मुद्दे पर सफलता पाई",
    "options": [
      "राजनीतिक असमानता को समाप्त कर दिया है",
      "लोगों के बीच टकरावों को समाप्त कर दिया है",
      "बहुमत समूह और अल्प समूह के साथ एक जैसा व्यवहार करता",
      "समाज की आखिरी पंक्ति में खड़े लोगों के बीच आर्थिक पैमाना कम दिया है"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'लोगों के बीच टकरावों को समाप्त कर दिया है' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-245",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "सुदूर संवेदी उपग्रह (रिमोट सेंसिंग उपग्रह) का प्रयोग किसलिए होता है?",
    "options": [
      "दूर संचार के लिए",
      "मौसम विज्ञान के लिए",
      "संसाधनों की खोज के लिए",
      "दूरदर्शन के लिए"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'संसाधनों की खोज के लिए' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-246",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "निम्न में कौन भूकम्प का सर्वाधिक संवेदनशील नगर है?",
    "options": [
      "देहरादून",
      "राँची",
      "हैदराबाद",
      "चेन्नई"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'चेन्नई' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-247",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "निम्न में से किसे पिछड़ा राज्य कहा जाता है?",
    "options": [
      "पंजाब",
      "केरल",
      "बिहार",
      "दिल्ली"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बिहार' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-248",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "भारत में वित्तीय वर्ष कौन कहा जाता है?",
    "options": [
      "1 जनवरी से 31 दिसम्बर तक",
      "1 जुलाई से 30 जून तक",
      "1 अप्रैल से 31 मार्च तक",
      "1 सितम्बर से 31 अगस्त तक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1 अप्रैल से 31 मार्च तक' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-249",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "काउंट् कावूर को विक्टर इमैनुएल से किस पद पर नियुक्त किया?",
    "options": [
      "सेनापति",
      "फ्रांस में राजदूत",
      "प्रधानमंत्री",
      "गृहमंत्री"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'प्रधानमंत्री' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-250",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "रक्त एवं लौह की नीति का अवलम्बन किसने किया था?",
    "options": [
      "मेजिनी",
      "हिटलर",
      "बिस्मार्क",
      "विलियम 1"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-251",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "साम्यवादी शासन का पहला प्रयोग कहाँ हुआ था?",
    "options": [
      "रूस",
      "जापान",
      "चीन",
      "क्यूबा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रूस' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-252",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "बोल्शेविक क्रांति कब हुई?",
    "options": [
      "फरवरी, 1917",
      "नवंबर, 1917",
      "अप्रैल, 1917",
      "सितम्बर, 1905"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नवंबर, 1917' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-253",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "काँटी तापीय विद्युत परियोजना किस जिला में स्थापित है?",
    "options": [
      "पूर्णिया",
      "सीवान",
      "मुजफ्फरपुर",
      "पूर्वी चंपारण"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मुजफ्फरपुर' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-254",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "रेल वर्कशॉप कहाँ स्थित है?",
    "options": [
      "जमालपुर",
      "भागलपुर",
      "मुंगेर",
      "पटना"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जमालपुर' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-255",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी का प्रमुख कारण क्या है?",
    "options": [
      "समुद्र में भूकंप",
      "मैदानी क्षेत्र में भूकंप",
      "पर्वत पर भूकंप",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'समुद्र में भूकंप' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-256",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुखाड़ क्या है?",
    "options": [
      "प्राकृतिक आपदा",
      "मानव जनित आपदा",
      "सामान्य आपदा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राकृतिक आपदा' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-257",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "पंजाब में भूमि निम्नीकरण का मुख्य कारण है-",
    "options": [
      "वनोन्मूलन",
      "गहन खेती",
      "अति पशुचारण",
      "अधिक सिंचाई"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अधिक सिंचाई' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-258",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "मानव शरीर में जल की मात्रा होती है-",
    "options": [
      "55%",
      "60%",
      "65%",
      "70%"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '65%' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-259",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "निम्न जीवों में कौन केवल भारत में पाया जाता है?",
    "options": [
      "मगरमच्छ",
      "डॉल्फिन",
      "ह्वेल",
      "कछुआ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'डॉल्फिन' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-260",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "सीमेन्ट उद्योग का प्रमुख कच्चा माल है-",
    "options": [
      "चूनापत्थर",
      "बॉक्साइट",
      "ग्रेनाइट",
      "लौह अयस्क"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चूनापत्थर' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-261",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "hard",
    "question": "द्वितीय महायुद्ध के बाद यूरोप में कौन-सी संस्था का उदय आर्थिक दुष्प्रभावों को समाप्त करने के लिए हुआ?",
    "options": [
      "सार्क",
      "नाटो",
      "ओपेक",
      "यूरोपीय संघ"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'यूरोपीय संघ' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-262",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "hard",
    "question": "किसने कहा, मुद्रण ईश्वर की दी हुई महानतम देन है, सबसे तोहफा?",
    "options": [
      "महात्मा गाँधी",
      "मार्टिन लूथर",
      "मुहम्मद पैगम्बर",
      "ईसा मसीह"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मार्टिन लूथर' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-263",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "भारत में मतदाता होने की न्यूनतम आयु क्या है?",
    "options": [
      "16 वर्ष",
      "17 वर्ष",
      "18 वर्ष",
      "19 वर्ष"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '18 वर्ष' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-264",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "भारत में किस प्रकार की शासन प्रणाली है?",
    "options": [
      "संघीय और अध्यक्षीय",
      "संघीय और संसदीय",
      "एकात्मक और अध्यक्षीय",
      "एकात्मक और संघीय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'संघीय और संसदीय' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-265",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "भूस्खलन है-",
    "options": [
      "प्राकृतिक आपदा",
      "मानवीय आपदा",
      "सामान्य आपदा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राकृतिक आपदा' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-266",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "महासागर तल के कंपन का परिणाम है-",
    "options": [
      "हिमस्खलन",
      "चक्रवात",
      "सुनामी",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सुनामी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-267",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "पृथ्वी की सतह पर सर्वप्रथम पहुँचनेवाली भूकम्प-तरंग है-",
    "options": [
      "पी तरंग",
      "एस तरंग",
      "एल तरंग",
      "टी तरंग"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पी तरंग' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-268",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी का समबन्ध है-",
    "options": [
      "स्थल से",
      "समुद्र से",
      "आसमान से",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'समुद्र से' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-269",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "निम्न में से कौन-सी बात लोकतांत्रिक व्यवस्थाओं के अनुरूप नहीं है?",
    "options": [
      "कानून के समक्ष समानता",
      "स्वतंत्र एवं निष्पक्ष चुनाव",
      "उत्तरदायी शासन व्यवस्था",
      "बहुसंख्यकों का शासन"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बहुसंख्यकों का शासन' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-270",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "लोकतंत्र की सफलता निर्भर करती है-",
    "options": [
      "नागरिकों की उदासीनता पर",
      "नागरिकों की गैर-कानूनी कार्रवाई पर",
      "नागरिकों की विवेकपूर्ण सहभागिता पर",
      "नागरिकों द्वारा अपनी जाति के हितों की रक्षा पर"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नागरिकों की विवेकपूर्ण सहभागिता पर' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-271",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "क्षेत्रवाद की भावना का एक कुपरिणाम है-",
    "options": [
      "अपने क्षेत्र से लगाव ।",
      "राष्ट्रहित",
      "राष्ट्रीय एकता",
      "अलगाववाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अलगाववाद' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-272",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "कोयला है-",
    "options": [
      "अनवीकरणीय संसाधन",
      "नवीकरणीय संसाधन",
      "जैव संसाधन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अनवीकरणीय संसाधन' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-273",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "उपभोक्ता अधिकार दिवस कब मनाया जाता है?",
    "options": [
      "17 मार्च",
      "15 मार्च",
      "19 अप्रैल",
      "22 अप्रैल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '15 मार्च' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-274",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "वैश्वीकरण के मुख्य अंग कितने हैं?",
    "options": [
      "एक",
      "दो",
      "पाँच",
      "चार"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पाँच' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-275",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "कौन-सी सेवा गैर-सरकारी है?",
    "options": [
      "सैन्य सेवा",
      "वित्त सेवा",
      "मॉल सेवा",
      "रेल सेवा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मॉल सेवा' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-276",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत की वित्तीय राजधानी किस शहर को कहा गया है?",
    "options": [
      "मुम्बई",
      "दिल्ली",
      "पटना",
      "बंगलुरू"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मुम्बई' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-277",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत में कोयले का सर्वप्रमुख उत्पादक राज्य है-",
    "options": [
      "पश्चिम बंगाल",
      "झारखण्ड",
      "ओडिशा",
      "छत्तीसगढ़"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'झारखण्ड' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-278",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "भारत का प्रथम लौह-इस्पात उत्पादक उद्योग है-",
    "options": [
      "भारतीय लौह और इस्पात कंपनी (IISCO)",
      "टाटा लौह और इस्पात कंपनी (TISCO)",
      "बोकारो स्टील सिटी",
      "विश्वेश्वरैया लौह और इस्पात प्लान्ट"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'टाटा लौह और इस्पात कंपनी (TISCO)' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-279",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "स्वर्णिम चतुर्भुज सम्बन्धित है-",
    "options": [
      "रेलवे से",
      "सड़क मार्ग से",
      "जल मार्ग से",
      "वायु मार्ग से"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सड़क मार्ग से' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-280",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "गण्डक परियोजना है-",
    "options": [
      "बेतिया में",
      "वाल्मीकिनगर में",
      "मोतिहारी में",
      "छपरा में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'वाल्मीकिनगर में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-281",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "हिन्द-चीन पहुँचने वाले प्रथम व्यापारी कौन थे?",
    "options": [
      "इंग्लैण्ड",
      "फ्रांसीसी",
      "पुर्तगाली",
      "डच"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पुर्तगाली' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-282",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "सविनय अवज्ञा आंदोलन कब शुरू हुआ?",
    "options": [
      "1920",
      "1930",
      "1935",
      "1942"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1930' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-283",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "राउरकेला लोहा-इस्पात उद्योग है-",
    "options": [
      "ओडिशा में",
      "झारखंड में",
      "मध्य प्रदेश में",
      "पश्चिम बंगाल में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ओडिशा में' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-284",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "medium",
    "question": "सामंती व्यवस्था से हटकर किस प्रकार की शहरी व्यवस्था की प्रवृत्ति बढ़ी?",
    "options": [
      "प्रगतिशील प्रवृत्ति",
      "आक्रामक प्रवृत्ति",
      "रूढ़िवादी प्रवृत्ति",
      "शोषणकारी प्रवृत्ति"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्रगतिशील प्रवृत्ति' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-285",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "दीर्घकालीन ऋण प्रदान करने वाली संस्था कौन-सी है?",
    "options": [
      "कृषक महाजन",
      "भूमि विकास बैंक",
      "प्राथमिक कृषि साख समिति",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'भूमि विकास बैंक' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-286",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "आर्थिक विकास का तीसरा क्षेत्र क्या है?",
    "options": [
      "कृषि क्षेत्र",
      "विज्ञान क्षेत्र",
      "शिक्षा क्षेत्र",
      "सेवा क्षेत्र"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सेवा क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-287",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "नई आर्थिक नीति में किसे सम्मिलित किया गया?",
    "options": [
      "उदारीकरण",
      "निजीकरण",
      "वैश्वीकरण",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-288",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "उपभोक्ता द्वारा शिकायत करने के लिए आवेदन शुल्क कितना लगता है?",
    "options": [
      "50 रु०",
      "70 रु०",
      "10 रु०",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से कोई नहीं' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-289",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "निम्न में से कौन प्राकृतिक आपदा नहीं है?",
    "options": [
      "सुनामी",
      "बाढ़",
      "आतंकवाद",
      "भूकम्पा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-290",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "कृषि सुखाड़ होता है",
    "options": [
      "जल के अभाव में",
      "मिट्टी के नमी के अभाव में",
      "मिट्टी के क्षय के कारण",
      "मिट्टी की लवणता के कारण"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जल के अभाव में' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-291",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "हीराकुंड बाँध है-",
    "options": [
      "कर्नाटक में",
      "तमिलनाडु में",
      "बिहार में",
      "ओडिशा में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'ओडिशा में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-292",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सुंदरवन है-",
    "options": [
      "कर्नाटक में",
      "पश्चिम बंगाल में",
      "केरल में",
      "महाराष्ट्र में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पश्चिम बंगाल में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-293",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "एल्युमिनियम बनाने में किस खनिज का उपयोग होता है?",
    "options": [
      "टिन",
      "बॉक्साइट",
      "मैंगनीज",
      "लौह अयस्क"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बॉक्साइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-294",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "द्वितीय पृथ्वी सम्मेलन कहाँ हुआ था?",
    "options": [
      "न्यूयार्क",
      "पेरिस",
      "मास्को",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से कोई नहीं' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-295",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "विश्व व्यापार संगठन का मुख्यालय कहाँ है?",
    "options": [
      "जेनेवा",
      "पेरिस",
      "न्यूयार्क",
      "वाशिंगटन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जेनेवा' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-296",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "medium",
    "question": "विश्व व्यापार संगठन (WTO) की स्थापना कब हुई?",
    "options": [
      "1961 ई०",
      "1993 ई०",
      "1995 ई०",
      "1997 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1995 ई०' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-297",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "भारत में मानव अधिकार सुरक्षा अधिनियम कब पारित हुआ?",
    "options": [
      "1991 ई०",
      "1993 ई०",
      "1995 ई०",
      "1997 ई०"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1993 ई०' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-298",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार सम्पन्न है-",
    "options": [
      "खनिजों में",
      "उद्योग में",
      "कृषि में",
      "पशुपालन में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कृषि में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-299",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "वियना काँग्रेस कब हुआ था?",
    "options": [
      "1815 ई०",
      "1818 ई०",
      "1820 ई०",
      "1848 ई०"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1815 ई०' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-300",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "फ्रैंकफर्ट की संधि पर हस्ताक्षर कब हुई थी?",
    "options": [
      "1863 में",
      "1864 में",
      "1871 में",
      "1872 में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1871 में' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-301",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "कार्ल मार्क्स का जन्म कहाँ हुआ था?",
    "options": [
      "जर्मनी",
      "इंग्लैंड",
      "फ्रांस",
      "पोलैंड"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जर्मनी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-302",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "\"दास कैपिटल\" का प्रकाशन किस वर्ष हुआ था?",
    "options": [
      "1848 में",
      "1864 में",
      "1867 में",
      "1883 में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1867 में' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-303",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "बिहार में पंचायती राज व्यवस्था का कार्यकाल है-",
    "options": [
      "4 वर्ष",
      "5 वर्ष",
      "6 वर्ष",
      "7 वर्ष"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '5 वर्ष' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-304",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "जनता दल युनाइटेड पार्टी का गठन कब हुआ?",
    "options": [
      "1992 ई०",
      "1995 ई०",
      "1999 ई०",
      "2003 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1999 ई०' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-305",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "किसके नेतृत्व में 1977 में जनता पार्टी की सरकार का गठन हुआ था?",
    "options": [
      "मोरारजी देसाई",
      "कर्पूरी ठाकुर",
      "जगजीवन राम",
      "चंद्रशेखर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मोरारजी देसाई' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-306",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "सत्रहवीं लोकसभा का चुनाव किस वर्ष हुआ?",
    "options": [
      "2010 ई०",
      "2014 ई०",
      "2015 ई०",
      "2019 ई०"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '2019 ई०' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-307",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "निम्नलिखित में से कौन रबी फसल है?",
    "options": [
      "ज्वार",
      "धान",
      "गेहूँ",
      "जूट"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'गेहूँ' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-308",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "टाटा आयरन एण्ड स्टील कम्पनी की स्थापना हुई थी-",
    "options": [
      "1905 ई० में",
      "1906 ई० में",
      "1907 ई० में",
      "1908 ई० में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1907 ई० में' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-309",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार का सबसे बड़ा नगर कौन है?",
    "options": [
      "पटना",
      "भागलपुर",
      "हाजीपुर",
      "दरभंगा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पटना' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-310",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "कुश्वेश्वरस्थान किस जिला में स्थित है?",
    "options": [
      "वैशाली",
      "बेगूसराय",
      "भागलपुर",
      "दरभंगा"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'दरभंगा' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-311",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "वाष्पचालित रेल इंजन का आविष्कार किया था-",
    "options": [
      "अब्राहम डर्बी बे",
      "जेम्स वाट ने",
      "जार्ज स्टीफेंसन ने",
      "राबर्ट फुल्टन ने"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जेम्स वाट ने' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-312",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "मुम्बई में प्रथम सूती कपड़ा मिल किस वर्ष स्थापित की गई?",
    "options": [
      "1850 ई०",
      "1852 ई०",
      "1854ई०",
      "1858 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1854ई०' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-313",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "बोल्शेविक क्रांति कब हुई?",
    "options": [
      "फरवरी, 1917",
      "नवम्बर, 1917",
      "अप्रैल, 1918",
      "दिसम्बर, 1918"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नवम्बर, 1917' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-314",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "मार्टिन लूथर कौन थे?",
    "options": [
      "दार्शनिक",
      "राजनीतिज्ञ",
      "धर्म सुधारक",
      "समाज सुधारक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'धर्म सुधारक' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-315",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "बहुजन समाज पार्टी के संस्थापक कौन थे?",
    "options": [
      "अम्बेडकर",
      "कांशीराम",
      "मायावती",
      "रामविलास पासवान"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कांशीराम' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-316",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "medium",
    "question": "लोकतंत्र की उपलब्धियों में सबसे अधिक सहायक, क्या है?",
    "options": [
      "निर्धनता",
      "अशिक्षा",
      "विषमता",
      "विकास"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'विकास' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-317",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "दल-बदल कानून लागू होता है।",
    "options": [
      "सांसदों एवं विधायकों पर",
      "उपराष्ट्रपति पर",
      "राष्ट्रपति पर",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सांसदों एवं विधायकों पर' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-318",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "निम्नांकित में कौन बीमारू (BIMARU) राज्य है?",
    "options": [
      "कर्नाटक",
      "छत्तीसगढ़",
      "आंध्र प्रदेश",
      "बिहार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बिहार' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-319",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "तारापुर परमाणु ऊर्जा केन्द्र है-",
    "options": [
      "गुजरात में",
      "मध्य प्रदेश में",
      "छत्तीसगढ़ में",
      "महाराष्ट्र में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'महाराष्ट्र में' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-320",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "किस राज्य में वनों का सबसे अधिक विस्तार है?",
    "options": [
      "मध्य प्रदेश में",
      "उत्तर प्रदेश में",
      "कर्नाटक में",
      "केरल में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मध्य प्रदेश में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-321",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "रेल वर्कशॉप स्थित है-",
    "options": [
      "जमालपुर में",
      "मुंगेर में",
      "भगवानपुर में",
      "दरभंगा में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जमालपुर में' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-322",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "मेट्रो रेल सेवा उपलब्ध है-",
    "options": [
      "धनबाद में",
      "दिल्ली में",
      "रायपुर में",
      "गुवाहाटी में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दिल्ली में' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-323",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन-सा संस्थान भारत में मुद्रा जारी करने के लिए अधिकृत है?",
    "options": [
      "रिजर्व बैंक ऑफ इंडिया",
      "स्टेट बैंक ऑफ इण्डिया",
      "संसद",
      "राष्ट्रपति"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिजर्व बैंक ऑफ इंडिया' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-324",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "निम्नलिखित में कौन मानव-जनित आपदा नहीं है?",
    "options": [
      "आतंकवाद",
      "रेल दुर्घटना",
      "सुनामी",
      "सांप्रदायिक दंगा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सुनामी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-325",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ के समय लोगों को जाना चाहिए-",
    "options": [
      "गाँव के बाहर",
      "खेतों में",
      "उच्च भूमि पर",
      "कहीं नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'उच्च भूमि पर' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-326",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "निम्नलिखित नदियों में किसे 'बिहार का शोक' कहते हैं?",
    "options": [
      "कोसी",
      "गंगा",
      "गंडक",
      "पुनपुन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'कोसी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-327",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "15वीं लोकसभा में महिलाओं की कितनी भागीदारी थी?",
    "options": [
      "10.86 प्रतिशत",
      "12.20 प्रतिशत",
      "13 प्रतिशत",
      "24 प्रतिशत"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '10.86 प्रतिशत' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-328",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "निम्नलिखित में कौन केन्द्र शासित प्रदेश है?",
    "options": [
      "उत्तराखंड",
      "छत्तीसगढ़",
      "चण्डीगढ़",
      "केरल"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चण्डीगढ़' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-329",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बांग्लादेश कब स्वतंत्र हुआ?",
    "options": [
      "1969 ई०",
      "1970 ई०",
      "1971 ई०",
      "1972 ई०"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1971 ई०' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-330",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "पटना नगर निगम के प्रधान को क्या कहा जाता है?",
    "options": [
      "महापौर",
      "नगर प्रधान",
      "नगर सचिव",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'महापौर' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-331",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "विश्वव्यापी आर्थिक संकट किस वर्ष आरम्भ हुआ था?",
    "options": [
      "1914",
      "1922",
      "1929",
      "1927"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1929' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-332",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "राष्ट्रीय स्वयं सेवक संघ की स्थापना कब हुई?",
    "options": [
      "1923 ई०",
      "1925 ई०",
      "1934 ई०",
      "1939 ई०"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1925 ई०' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-333",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "भारतीय राष्ट्रीय कांग्रेस के पहले अध्यक्ष कौन थे?",
    "options": [
      "बाल गंगाधर तिलक",
      "व्योमेश चन्द्र बनर्जी",
      "लाला लाजपत राय",
      "लाला हरदयाल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'व्योमेश चन्द्र बनर्जी' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-334",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "सिपाही विद्रोह कब हुआ था?",
    "options": [
      "1855 ई०",
      "1857 ई०",
      "1885 ई०",
      "1887 ई०"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1857 ई०' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-335",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "'फूट डालो और राज करो' की नीति किसने अपनायी?",
    "options": [
      "अंग्रेजों ने",
      "पारसियों ने",
      "मुसलमानों ने",
      "पंजाबियों ने"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अंग्रेजों ने' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-336",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "medium",
    "question": "मनुष्य के आर्थिक जीवन में सबसे महत्त्वपूर्ण क्या है?",
    "options": [
      "जमीन",
      "मुद्रा",
      "खेतों के कागजात",
      "मालगुजारी के रसीद"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मुद्रा' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-337",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत का केन्द्रीय बैंक कौन है?",
    "options": [
      "पंजाब नेशनल बैंक",
      "क्षेत्रीय ग्रामीण बैंक",
      "स्टेट बैंक ऑफ इण्डिया",
      "रिजर्व बैंक ऑफ इण्डिया"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'रिजर्व बैंक ऑफ इण्डिया' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-338",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "व्यावसायिक बैंकों का राष्ट्रीयकरण कब किया गया?",
    "options": [
      "1965 में",
      "1969 में",
      "1975 में",
      "1980 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1969 में' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-339",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "hard",
    "question": "कौन बीमारू (sick) राज्य नहीं है?",
    "options": [
      "बिहार",
      "मध्य प्रदेश",
      "कर्नाटक",
      "उड़ीसा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कर्नाटक' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-340",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "उपभोक्ता अधिकार दिवस कब मनाया जाता है?",
    "options": [
      "17 मार्च",
      "15 मार्च",
      "19 अप्रैल",
      "22 अप्रैल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '15 मार्च' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-341",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "हिंद-चीन में कोलोन किन्हें कहा जाता धा?",
    "options": [
      "विद्यार्थियों को",
      "सैनिकों को",
      "फ्रांसीसी नागरिकों को",
      "चीनी नागरिकों को"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'फ्रांसीसी नागरिकों को' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-342",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "इटली के एकीकरण में निम्न में से किसका संबंध नहीं है?",
    "options": [
      "बिस्मार्क",
      "कावूर",
      "मेजिनी",
      "गैरीबाल्डी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मेजिनी' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-343",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "'युद्ध और शांति (War and Peace)' पुस्तक किसने लिखी?",
    "options": [
      "प्लेखानोव",
      "टॉल्सटाय",
      "कार्ल मार्क्स",
      "तुर्गनेव"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'टॉल्सटाय' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-344",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "विश्वव्यापी आर्थिक संकट किस वर्ष आरम्भ हुआ था?",
    "options": [
      "1914",
      "1922",
      "1929",
      "1925"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1929' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-345",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "अखिल भारतीय ट्रेड यूनियन कांग्रेस की स्थापना कब हुई?",
    "options": [
      "1848 में",
      "1881 में",
      "1885 में",
      "1920 में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1920 में' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-346",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "hard",
    "question": "भारतीय समाचारपत्रों के 'मुक्तिदाता' के रूप में भारत के कौन गवर्नर जनरल विख्यात हैं?",
    "options": [
      "लिंटन",
      "वेलेस्ली",
      "विलियम बेंटिक",
      "चार्ल्स मेटकाफ"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'चार्ल्स मेटकाफ' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-347",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "नमक कानून तोड़ने के लिए गाँधी जी ने कौन-सा स्थान चुना?",
    "options": [
      "बम्बई",
      "दांडी",
      "सूरत",
      "दिल्ली"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दांडी' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-348",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "बंगाल विभाजन कब हुआ?",
    "options": [
      "1855 में",
      "1857 में",
      "1905 में",
      "1911 में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1905 में' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-349",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "medium",
    "question": "गोलघर का निर्माण कब हुआ?",
    "options": [
      "1757 में",
      "1764 में",
      "1786 में",
      "1857 में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1786 में' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-350",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "राउरकेला लौह इस्पात उद्योग है-",
    "options": [
      "ओडिशा में",
      "झारखंड में",
      "मध्य प्रदेश में",
      "पश्चिम बंगाल में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ओडिशा में' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-351",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "कार्ल मार्क्स की पुस्तक का नाम है-",
    "options": [
      "युद्ध और शांति",
      "दास कैपिटल",
      "कम्यूनिस्ट मैनिफेस्टो",
      "(B) एवं (C) दोनों"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दास कैपिटल' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-352",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "भारत में महिलाओं के लिए 50 प्रतिशत आरक्षण की व्यवस्था निम्नांकित में से किस संस्था में की गई है?",
    "options": [
      "लोक सभा",
      "राज्य सभा",
      "पंचायती राज व्यवस्था",
      "राज्य विधान सभा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंचायती राज व्यवस्था' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-353",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "ग्राम पंचायत का कार्यकाल कितने वर्ष का होता है?",
    "options": [
      "4 वर्ष",
      "5 वर्ष",
      "6 वर्ष",
      "2 वर्ष"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '5 वर्ष' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-354",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "भारत में राजनीतिक दलों का चुनाव चिह्न कौन आवंटित करता है?",
    "options": [
      "दल का नेता",
      "भारत का संविधान",
      "भारत सरकार",
      "चुनाव आयोग"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'चुनाव आयोग' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-355",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "झारखंड राज्य का गठन कब हुआ?",
    "options": [
      "1 नवंबर, 2000 को",
      "9 नवंबर, 2000 को",
      "15 नवंबर, 2000 को",
      "15 नवंबर, 2001 को"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '15 नवंबर, 2000 को' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-356",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "भारतीय संविधान की आठवीं अनुसूची में कितनी भाषाओं को स्थान दिया गया है?",
    "options": [
      "21",
      "22",
      "18",
      "20"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '22' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-357",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "भारत में किस प्रकार की शासन प्रणाली है?",
    "options": [
      "संघीय और अध्यक्षीय",
      "संघीय और संसदीय",
      "एकात्मक और अध्यक्षीय",
      "एकात्मक और संघीय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'संघीय और संसदीय' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-358",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "भारत में पहला नगर निगम कहाँ बना?",
    "options": [
      "पटना में",
      "मद्रास (चेन्नई) में",
      "नागपुर में",
      "बम्बई (मुम्बई) में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मद्रास (चेन्नई) में' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-359",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "भारत में मतदाता होने की न्यूनतम आयु क्या है?",
    "options": [
      "16 वर्ष",
      "17 वर्ष",
      "18 वर्ष",
      "21 वर्ष"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '18 वर्ष' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-360",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "लोकतंत्र का प्राण किसे कहा गया है?",
    "options": [
      "राजनीतिक दल को",
      "संविधान को",
      "न्यायपालिका को",
      "प्रेस को"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राजनीतिक दल को' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-361",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "निम्नलिखित में कौन रबी फसल है?",
    "options": [
      "ज्वार",
      "जूट",
      "गेहूँ",
      "धान"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'गेहूँ' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-362",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "पूर्व मध्य रेल का मुख्यालय कहाँ स्थित है?",
    "options": [
      "कोलकाता",
      "नई दिल्ली",
      "हाजीपुर",
      "मुम्बई"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'हाजीपुर' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-363",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "'बिहार का शोक' किस नदी को कहा जाता है?",
    "options": [
      "गंगा",
      "कोसी",
      "गंडक",
      "सोन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कोसी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-364",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "निम्नलिखित खनिजों में कोडरमा किससे सम्बन्धित है?",
    "options": [
      "बॉक्साइट",
      "अभ्रक",
      "लौह अयस्क",
      "ताँबा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अभ्रक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-365",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "hard",
    "question": "निम्न में से कौन कृषि पर आधारित नहीं है?",
    "options": [
      "चीनी उद्योग",
      "कागज उद्योग",
      "वस्त्र उद्योग",
      "सीमेन्ट उद्योग"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सीमेन्ट उद्योग' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-366",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "लौह अयस्क है-",
    "options": [
      "नवीकरणीय संसाधन",
      "अनवीकरणीय संसाधन",
      "जैव संसाधन",
      "मानवकृत संसाधन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अनवीकरणीय संसाधन' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-367",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "प्राकृतिक गैस पायी जाती है",
    "options": [
      "यूरेनियम के साथ",
      "कोयला के साथ",
      "खनिज तेल के साथ",
      "चूना पत्थर के साथ"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'यूरेनियम के साथ' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-368",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "निम्न में से कौन एशिया का सबसे बड़ा परमाणु शक्ति केन्द्र है?",
    "options": [
      "तारापुर",
      "कलपक्कम",
      "नरौरा",
      "कैगा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'तारापुर' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-369",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "निम्नलिखित उद्योगों में से कौन सार्वजनिक क्षेत्र से सम्बन्धित है?",
    "options": [
      "जे०के०सीमेंट उद्योग",
      "टाटा लौह एवं इस्पात उद्योग है",
      "बोकारो लौह इस्पात उद्योग",
      "रेमण्ड वस्र उद्योग"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'टाटा लौह एवं इस्पात उद्योग है' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-370",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "फाल्टा विशेष आर्थिक क्षेत्र कहाँ स्थित है?",
    "options": [
      "बिहार में",
      "प. बंगाल में",
      "केरल में",
      "ओडिशा में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'प. बंगाल में' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-371",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार में सर्वाधिक आबादी किस जिला में है?",
    "options": [
      "भागलपुर",
      "नालन्दा",
      "पटना",
      "गया"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पटना' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-372",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "विश्व व्यापार संगठन का मुख्यालय कहाँ है?",
    "options": [
      "जेनेवा",
      "पेरिस",
      "न्यूयार्क",
      "वाशिंगटन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जेनेवा' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-373",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "महासागर की तली पर होने वाला कंपन का परिणाम है-",
    "options": [
      "भूस्खलन",
      "चक्रवात",
      "सुनामी",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सुनामी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-374",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "आर्थिक विकास का तीसरा क्षेत्र क्या है?",
    "options": [
      "कृषि क्षेत्र",
      "विज्ञान क्षेत्र",
      "शिक्षा क्षेत्र",
      "सेवा क्षेत्र"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सेवा क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-375",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "सुदूर संवेदी उपग्रह (रिमोट सेंसिंग उपग्रह) का उपयोग होता है-",
    "options": [
      "दूर संचार के लिए",
      "मौसम विज्ञान के लिए",
      "संसाधनों की खोज के लिए",
      "दूरदर्शन के लिए"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'संसाधनों की खोज के लिए' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-376",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "मानव जनित आपदा है-",
    "options": [
      "बाढ़",
      "भूकम्प",
      "आतंकवाद",
      "सुनामी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-377",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "भारत में योजना आयोग का गठन कब किया गया?",
    "options": [
      "15 मार्च, 1950 को",
      "15 सितम्बर, 1950 को",
      "15 अक्टूबर, 1951 को",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '15 मार्च, 1950 को' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-378",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "भारत की वित्तीय राजधानी किस शहर को कहा जाता है?",
    "options": [
      "मुम्बई",
      "दिल्ली",
      "पटना",
      "बंगलौर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मुम्बई' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-379",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "आर्थिक विकास सम्बन्धित है-",
    "options": [
      "परिणात्मक परिवर्तन से",
      "गुणात्मक परिवर्तन से",
      "(A) और (B) दोनों",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '(A) और (B) दोनों' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-380",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "भारत में उपभोक्ता संरक्षण कानून कब लागू हुआ?",
    "options": [
      "1968 में",
      "1986 में",
      "1984 में",
      "1976 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1986 में' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-381",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "hard",
    "question": "निम्नलिखित में से क्या नई आर्थिक नीति का अंग नहीं है?",
    "options": [
      "निजीकरण",
      "वैश्वीकरण",
      "राष्ट्रीयकरण",
      "उदारीकरण"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'राष्ट्रीयकरण' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-382",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत में करेंसी नोट कौन जारी करता है?",
    "options": [
      "वित्त विभाग",
      "वाणिज्यिक बैंक",
      "रिजर्व बैंक ऑफ इंडिया",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'रिजर्व बैंक ऑफ इंडिया' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-383",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "hard",
    "question": "किसने कहा, \"मुद्रा वह है जो मुद्रा का कार्य करती है?",
    "options": [
      "कोलबर्न",
      "नैप",
      "सेलिगमैन",
      "हार्टले विदर्स"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'हार्टले विदर्स' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-384",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "भारत की आर्थिक व्यवस्था कैसी है?",
    "options": [
      "पूँजीवादी",
      "समाजवादी",
      "साम्यवादी",
      "मिश्रित"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'मिश्रित' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-385",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "विकासशील देशों में कार्यशील जनसंख्या अधिकांशतः संलग्न है-",
    "options": [
      "कृषि क्षेत्र में",
      "औद्योगिक क्षेत्र में",
      "सेवा क्षेत्र में",
      "इनमें से सभी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सेवा क्षेत्र में' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-386",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "निम्न में से कौन बहुराष्ट्रीय कंपनी है?",
    "options": [
      "फोर्ड मोटर्स",
      "सैमसंग",
      "कोका-कोला",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-387",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "निम्नलिखित में से कौन छोटे पैमाने का उद्योग है?",
    "options": [
      "चीनी उद्योग",
      "कागज उद्योग",
      "खिलौना उद्योग",
      "विद्युत उपकरण उद्योग"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'खिलौना उद्योग' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-388",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत का प्रथम तेल शोधक कारखाना स्थित है-",
    "options": [
      "मथुरा में",
      "बरौनी में",
      "डिगबोई में",
      "गुवाहाटी में"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'डिगबोई में' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-389",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "एक समाजवादी अर्थव्यवस्था में सर्वाधिक बल किस पर दिया जाता है?",
    "options": [
      "आर्थिक स्वतंत्रता",
      "उत्पाद कुशलता",
      "अधिकतम लाभ अर्जन",
      "लोक कल्याण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'लोक कल्याण' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-390",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "भारतीय योजना आयोग के प्रथम अध्यक्ष कौन थे?",
    "options": [
      "मोरारजी देसाई",
      "लाल बहादुर शास्त्री",
      "पंडित जवाहरलाल नेहरू",
      "राजीव गाँधी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंडित जवाहरलाल नेहरू' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-391",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "medium",
    "question": "नरेगा (NREGA) कार्यक्रम के नाम के साथ किस व्यक्ति का नाम जोड़ा गया है?",
    "options": [
      "मनमोहन सिंह",
      "मोरारजी देसाई",
      "मुरली मनोहर जोशी",
      "महात्मा गाँधी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'महात्मा गाँधी' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-392",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "भारत में किस राज्य की प्रति व्यक्ति आय सर्वाधिक है?",
    "options": [
      "बिहार",
      "पंजाब",
      "हरियाणा",
      "गोवा"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'गोवा' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-393",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "भारतीय मुद्रा बाजार में किस प्रकार के ऋणों का लेन-देन होता",
    "options": [
      "अल्पकाल",
      "दीर्घकाल",
      "(A) एवं (B) दोनों",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अल्पकाल' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-394",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "medium",
    "question": "निम्न में से कौन आर्थिक आधारभूत संरचना का घटक है?",
    "options": [
      "वित्त",
      "शिक्षा",
      "स्वास्थ्य",
      "नागरिक सेवाएँ"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'वित्त' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-395",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "खाद्य पदार्थों की शुद्धता की जाँच के लिए किस मान्यता प्राप्त चिह्न का होना आवश्यक है?",
    "options": [
      "ISI मार्क",
      "हॉल मार्क",
      "एगमार्क",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'एगमार्क' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-396",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "बिहार की किस नदी की उत्पत्ति अमरकंटक से हुई है?",
    "options": [
      "पुनपुन",
      "कोसी",
      "सोन",
      "गण्डक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सोन' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-397",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "आपदा प्रबंधन का प्रमुख घटक है-",
    "options": [
      "स्थानीय प्रशासन",
      "स्वयं सेवी संगठन",
      "गाँव तथा मुहल्ले के लोग",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-398",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "मकान में आग लगने की स्थिति में क्या करना चाहिए?",
    "options": [
      "अग्निशामक यंत्र को बुलाना",
      "दरवाजों एवं खिड़कियों को बंद करना",
      "आग बुझाने तक इंतजार करना",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अग्निशामक यंत्र को बुलाना' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-399",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "इफ्रारेड कैमरा का प्रयोग निम्न में से किस आपदा में किया जाता है?",
    "options": [
      "बाढ़",
      "सुखाड़",
      "भूकंप",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भूकंप' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-400",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "hard",
    "question": "किसने कहा, मुद्रण ईश्ववर की दी हुई महानतम देन है, सबसे बड़ा तोहफा?",
    "options": [
      "महात्मा गाँधी",
      "मार्टिन लूथार",
      "मुहम्मद पैगम्बर",
      "ईसा मसीह"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मार्टिन लूथार' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-401",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार का सबसे बड़ा नगर कौन है?",
    "options": [
      "पटना",
      "गया",
      "भागलपुर",
      "दरभंगा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पटना' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-402",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "महात्मा बुद्ध को ज्ञान की प्राप्ति कहाँ हुई?",
    "options": [
      "राजगीर",
      "बोध गया",
      "वैशाली",
      "सारनाथ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बोध गया' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-403",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "medium",
    "question": "एशिया का पहला निर्यात संवर्द्धन क्षेत्र कहाँ स्थापित किया गया?",
    "options": [
      "भारत",
      "श्रीलंका",
      "बांग्लादेश",
      "नेपाल"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'भारत' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-404",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "भारतीय डाक विभाग की स्थापना कब हुई थी?",
    "options": [
      "1834",
      "1854",
      "1890",
      "1920"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1854' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-405",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "'डेक्कन ऑडेसी' रेलगाड़ी किस राज्य में चलती है?",
    "options": [
      "राजस्थान",
      "कर्नाटक",
      "महाराष्ट्र",
      "तमिलनाडु"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'महाराष्ट्र' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-406",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "भारत का सबसे बड़ा रेलवे क्षेत्र कौन है?",
    "options": [
      "पूर्व रेलवे क्षेत्र",
      "पश्चिम रेलवे क्षेत्र",
      "दक्षिण रेलवे क्षेत्र",
      "उत्तर रेलवे क्षेत्र"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तर रेलवे क्षेत्र' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-407",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "easy",
    "question": "निम्न में से कौन उपभोक्ता उद्योग है?",
    "options": [
      "पेट्रो-रसायन",
      "लौह-इस्पात",
      "चीनी उद्योग",
      "चित्तरंजन लोकोमोटिव"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीनी उद्योग' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-408",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "बोकारो इस्पात संयंत्र किस देश के सहयोग से खोला गया है?",
    "options": [
      "जर्मनी",
      "ब्रिटेन",
      "रूस",
      "संयुक्त राज्य अमेरिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'रूस' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-409",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "भारत का सबसे बड़ा लौह अयस्क उत्पादक राज्य कौन-सा है?",
    "options": [
      "ओडिशा",
      "झारखंड",
      "कर्नाटक",
      "गोवा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कर्नाटक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-410",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "प्राकृतिक संसाधनों के संरक्षण के लिए 1968 में कौन-सा कनवेंशन हुआ था?",
    "options": [
      "अफ्रीकी कनवेंशन",
      "वेटलैंड्स कनवेंशन",
      "विश्व आपदा कनवेंशन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अफ्रीकी कनवेंशन' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-411",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "इटली और जर्मनी के एकीकरण के विरुद्ध निम्न में कौन था?",
    "options": [
      "इंग्लैण्ड",
      "रूस",
      "ऑस्ट्रिया",
      "प्रशा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'ऑस्ट्रिया' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-412",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "जर्मनी के एकीकरण का प्रमुख वास्तुकार कौन था?",
    "options": [
      "मेजिनी",
      "गैरीबाल्डी",
      "लेनिन",
      "बिस्मार्क"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-413",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "किस घटना के विरोध में महात्मा गाँधी ने अपनी 'केसर-ए-हिन्द' की उपाधि त्याग दी?",
    "options": [
      "चौरी-चौरा कांड",
      "जलियांवाला बाग हत्याकांड",
      "गाँधी-इरविन पैक्ट",
      "किसान आन्दोलन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जलियांवाला बाग हत्याकांड' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-414",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "सविनय अवज्ञा आंदोलन की शुरुआत किस यात्रा से हुई है?",
    "options": [
      "दिल्ली यात्रा",
      "चम्पारण यात्रा",
      "दांडी यात्रा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'दांडी यात्रा' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-415",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "विश्व में सर्वप्रथम मुद्रण की शुरुआत कहाँ हुई?",
    "options": [
      "भारत",
      "जापान",
      "चीन",
      "अमेरिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-416",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन राष्ट्रीय दल नहीं है?",
    "options": [
      "भारतीय जनता पार्टी",
      "भारतीय राष्ट्रीय कांग्रेस",
      "बहुजन समाज पार्टी",
      "राष्ट्रीय जनता दल"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'राष्ट्रीय जनता दल' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-417",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "भारत ने गणतांत्रिक संविधान को कब अंगीकार किया?",
    "options": [
      "15 अगस्त, 1947",
      "15 जनवरी, 1950",
      "26 जनवरी, 1950",
      "26 अगस्त, 1950"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '26 जनवरी, 1950' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-418",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "लोक जनशक्ति पार्टी का चुनाव चिह्न क्या है?",
    "options": [
      "लालटेन",
      "तीर",
      "बंगला",
      "साइकिल"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बंगला' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-419",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "medium",
    "question": "सरकार का कौन-सा प्रकार सबसे अच्छा माना जाता है?",
    "options": [
      "राजतंत्र",
      "लोकतंत्र",
      "अधिनायकवाद",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'लोकतंत्र' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-420",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "ग्राम कचहरी का प्रधान कौन होता है?",
    "options": [
      "न्याय मित्र",
      "ग्राम सेवक",
      "महापौर",
      "सरपंच"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सरपंच' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-421",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "medium",
    "question": "एशिया और यूरोप के बीच कौन प्राचीन स्थल व्यापारिक मार्ग था?",
    "options": [
      "सूती मार्ग",
      "रेशम मार्ग",
      "उत्तरी पथ",
      "दक्षिण पथ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'रेशम मार्ग' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-422",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "चौरी-चौरा कांड के बाद गाँधीजी ने निम्नलिखित में से किस आंदोलन को बंद कर दिया?",
    "options": [
      "खिलाफत आंदोलन",
      "सविनय अवज्ञा आंदोलन",
      "असहयोग आंदोलन",
      "भारत छोड़ो आंदोलन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'असहयोग आंदोलन' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-423",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "अन्तर्राष्ट्रीय मजदूर दिवस कब मनाया जाता है?",
    "options": [
      "1 अप्रैल",
      "1 मई",
      "1 जून",
      "1 जुलाई"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1 मई' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-424",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "वर्तमान में भारत में कितने केन्द्र शासित प्रदेश हैं?",
    "options": [
      "7",
      "9",
      "8",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '9' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-425",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "'सूचना का अधिकार' संबंधी कानून कब पारित हुआ था?",
    "options": [
      "2004 में",
      "2005 में",
      "2006 में",
      "2007 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '2005 में' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-426",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "किसने कहा था \"लोकतंत्र जनता का, जनता के द्वारा तथा जनता के लिए शासन' है?",
    "options": [
      "अरस्तू",
      "अब्राहम लिंकन",
      "रूसो",
      "सुकरात"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अब्राहम लिंकन' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-427",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "पंचायती राज संस्थाओं को संवैधानिक दर्जा किस संविधान संशोधन से प्राप्त हुआ?",
    "options": [
      "72 वाँ",
      "73 वाँ",
      "74 वाँ",
      "75 वाँ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '73 वाँ' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-428",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "भारत में लोकतंत्र की सफलता में क्या बाधा है?",
    "options": [
      "अशिक्षा",
      "गरीबी",
      "बेरोजगारी",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-429",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार में रज्जू मार्ग कहाँ है?",
    "options": [
      "बिहार शरीफ",
      "राजगीर",
      "गया",
      "बांका"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'राजगीर' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-430",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "सासाराम नगर का विकास कब हुआ था?",
    "options": [
      "मध्ययुग में",
      "प्राचीन युग में",
      "आधुनिक युग में",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मध्ययुग में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-431",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "गोविंद सागर कृत्रिम जलाशय सम्बन्धित है-",
    "options": [
      "रिहन्द बाँध से",
      "हीराकुंड बाँध से",
      "भाखड़ा नांगल बाँध से",
      "नरौरा बाँध से"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिहन्द बाँध से' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-432",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सर्वाधिक भूस्खलन प्रवण राज्य है-",
    "options": [
      "उत्तराखंड",
      "ओडिशा",
      "झारखंड",
      "मध्य प्रदेश"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'उत्तराखंड' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-433",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बिहार का कौन-सा भाग सर्वाधिक सूखा प्रवण है?",
    "options": [
      "उत्तर बिहार",
      "पूर्वी बिहार",
      "दक्षिण बिहार",
      "इनमें से कोई नही"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'दक्षिण बिहार' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-434",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "1871 में कौन-सी संधि हुई थी?",
    "options": [
      "फ्रैंकफर्ट की संधि",
      "पेरिस की संधि",
      "वियना कांग्रेस",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'फ्रैंकफर्ट की संधि' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-435",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "1830 की क्रांति के बाद फ्रांस में किस प्रकार का शासन स्थापित हुआ?",
    "options": [
      "संघीय शासन व्यवस्था",
      "संवैधानिक राजतंत्र",
      "गणराज्य",
      "अधिनायकवाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अधिनायकवाद' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-436",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "रूस की बोल्शेविक क्रांति का नेतृत्व किसने किया?",
    "options": [
      "केरेन्सकी",
      "ट्रॉटस्की",
      "लेलिन",
      "स्टालिन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'लेलिन' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-437",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "भारत में राष्ट्रीय आय की गणना कौन करता है?",
    "options": [
      "केन्द्रीय सांख्यिकी संगठन (CSO)",
      "रिजर्व बैंक ऑफ इंडिया",
      "वित्त विभाग",
      "राष्ट्रीय विकास परिषद"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'केन्द्रीय सांख्यिकी संगठन (CSO)' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-438",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "निम्न में कौन पिछड़ा राज्य है?",
    "options": [
      "पंजाब",
      "हरियाणा",
      "महाराष्ट्र",
      "बिहार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बिहार' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-439",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "आर्थिक क्रियाओं का क्या उद्देश्य है?",
    "options": [
      "मनोरंजन",
      "समाज सेवा",
      "परोपकार",
      "जीविकोपार्जन"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जीविकोपार्जन' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-440",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "भारत की राष्ट्रीय आय का सर्वप्रथम अनुमान किसने लगाया?",
    "options": [
      "महात्मा गाँधी",
      "जवाहरलाल नेहरू",
      "सरदार पटेल",
      "दादाभाई नौरोजी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'दादाभाई नौरोजी' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-441",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "दीर्घकालीन ऋण प्रदान करने वाली संस्था कौन-सी है?",
    "options": [
      "कृषक महाजन",
      "भूमि विकास बैंक",
      "प्राथमिक कृषि साख समिति",
      "इनमें से सभी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'भूमि विकास बैंक' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-442",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "उपभोक्ता अधिकार दिवस कब मनाया जाता है?",
    "options": [
      "17 मार्च",
      "15 मार्च",
      "19 अप्रैल",
      "22 अप्रैल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '15 मार्च' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-443",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "पंजाब में भूमि निम्नीकरण का मुख्य कारण क्या है?",
    "options": [
      "वनोन्मूलन",
      "गहन खेती",
      "अति पशुचारण",
      "अधिक सिंचाई"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अधिक सिंचाई' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-444",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सोपानी कृषि प्रचलित है-",
    "options": [
      "हरियाणा में",
      "पंजाब में",
      "बिहार के मैदानी क्षेत्रों में",
      "उत्तराखंड में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तराखंड में' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-445",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "बिहार में प्रायः कैसी मिट्टी पाई जाती है?",
    "options": [
      "लाल मिट्टी",
      "काली मिट्टी",
      "जलोढ़ मिट्टी",
      "लैटेराइट मिट्टी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'जलोढ़ मिट्टी' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-446",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "आयुर्वेद का जनक किन्हें कहा जाता है?",
    "options": [
      "पतंजलि",
      "चरक",
      "सुश्रुत",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'चरक' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-447",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "hard",
    "question": "बिहार में कितने प्रतिशत क्षेत्र में वन हैं?",
    "options": [
      "15",
      "20",
      "18",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '7' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-448",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "निम्न में से कौन लौह युक्त खनिज का उदाहरण है?",
    "options": [
      "मैग्नेटाइट",
      "अभ्रक",
      "बॉक्साइट",
      "चूना पत्थर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मैग्नेटाइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-449",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "सबसे घटिया कोयला है-",
    "options": [
      "ऐंथ्रसाइट",
      "बिटुमिनस",
      "लिग्नाइट",
      "पीट"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'पीट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-450",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "hard",
    "question": "निम्न में से कौन रोपण फसल नहीं है?",
    "options": [
      "रबड़",
      "गन्ना",
      "गेहूँ",
      "चाय"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'गेहूँ' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-451",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "भारत की प्रमुख खाद्यान्न फसल कौन है?",
    "options": [
      "गेहूँ",
      "मकई",
      "जौ",
      "धान"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'धान' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-452",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "hard",
    "question": "बिहार में कितना प्रतिशत क्षेत्र में कृषि की जाती है?",
    "options": [
      "50",
      "60",
      "80",
      "36.5"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '80' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-453",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "निम्नांकित में कौन संचार सेवाओं का अंग है?",
    "options": [
      "समाचार पत्र",
      "टेलीफोन",
      "टेलीविजन",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-454",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "मानवीय पूँजी निर्माण का मुख्य घटक है-",
    "options": [
      "स्वास्थ्य सेवाएँ",
      "आवास",
      "शिक्षा एवं प्रशिक्षण",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-455",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "वैश्वीकरण का क्या अर्थ है?",
    "options": [
      "आयात पर नियंत्रण",
      "निर्यात पर नियंत्रण",
      "विश्व अर्थव्यवस्था से समन्वय",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'विश्व अर्थव्यवस्था से समन्वय' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-456",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "अर्थव्यवस्था के किस क्षेत्र से हरित क्रांति सम्बन्धित है?",
    "options": [
      "प्राथमिक क्षेत्र",
      "द्वितीयक क्षेत्र",
      "तृतीयक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राथमिक क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-457",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "hard",
    "question": "निम्नलिखित में से कौन-सा संस्थान भारत में मुद्रा जारी करने के लिए अधिकृत है?",
    "options": [
      "रिजर्व बैंक ऑफ इण्डिया",
      "स्टेट बैंक ऑफ इण्डिया",
      "संसद",
      "राष्ट्रपति"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिजर्व बैंक ऑफ इण्डिया' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-458",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार राज्य है-",
    "options": [
      "उद्योग प्रधान",
      "पशुपालन प्रधान",
      "खनिज प्रधान",
      "कृषि प्रधान"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कृषि प्रधान' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-459",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "निम्नांकित में कौन हमारे रहन-सहन के स्तर को प्रभावित करता",
    "options": [
      "राजकीय आय",
      "राष्ट्रीय आय",
      "प्रति व्यक्ति आय",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'प्रति व्यक्ति आय' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-460",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार में कितने जिले हैं?",
    "options": [
      "32",
      "34",
      "36",
      "38"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '38' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-461",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "'सम्पूर्ण क्रांति' का नेतृत्व किसने किया?",
    "options": [
      "इंदिरा गाँधी",
      "महात्मा गाँधी",
      "जवाहरलाल नेहरू",
      "जय प्रकाश नारायण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जय प्रकाश नारायण' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-462",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बांग्लादेश कब स्वतंत्र हुआ?",
    "options": [
      "1969",
      "1970",
      "1971",
      "1972"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1971' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-463",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "भारत में किस राज्य में सर्वप्रथम पंचायती राज की शुरुआत हुई?",
    "options": [
      "राजस्थान",
      "पंजाब",
      "उत्तर प्रदेश",
      "बिहार"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राजस्थान' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-464",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "निम्नलिखित में से कौन केन्द्र शासित प्रदेश है?",
    "options": [
      "उत्तराखंड",
      "छत्तीसगढ़",
      "चण्डीगढ़",
      "केरल"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चण्डीगढ़' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-465",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "संघ सरकार का उदाहरण है-",
    "options": [
      "अमेरिका",
      "भारत",
      "कनाडा",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अमेरिका' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-466",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत का केन्द्रीय बैंक कौन है?",
    "options": [
      "स्टेट बैंक ऑफ इंडिया",
      "यूनियन बैंक ऑफ इंडिया",
      "रिजर्व बैंक ऑफ इंडिया",
      "पंजाब नेशनल बैंक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'रिजर्व बैंक ऑफ इंडिया' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-467",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "medium",
    "question": "कृषि उत्पादों के मानकीकरण के लिए किस मानक का प्रयोग किया जाता है?",
    "options": [
      "हॉलमार्क",
      "एगमार्क",
      "इको मार्क",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'एगमार्क' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-468",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में से कौन प्राथमिक क्षेत्र से सम्बन्धित है?",
    "options": [
      "सेवा क्षेत्र",
      "औद्योगिक क्षेत्र",
      "कृषि क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कृषि क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-469",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "तीनकठिया प्रणाली किन पर लागू थी?",
    "options": [
      "किसानों पर",
      "श्रमिकों पर",
      "व्यापारियों पर",
      "उद्योगपतियों पर"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'किसानों पर' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-470",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "जलियाँवाला बाग हत्याकांड की जाँच के लिए सरकार ने किस समिति का गठन किया था?",
    "options": [
      "हंटर समिति",
      "डायर समिति",
      "मांटेग्यू समिति",
      "चेम्सफोर्ड समिति"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'हंटर समिति' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-471",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "डॉ० राजेन्द्र प्रसाद का जन्मस्थान कहाँ है?",
    "options": [
      "मध्य प्रदेश",
      "बिहार",
      "उत्तर प्रदेश",
      "गुजरात"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बिहार' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-472",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "ककोलत जलप्रपात बिहार के किस जिले में स्थित है?",
    "options": [
      "पटना",
      "नवादा",
      "मुंगेर",
      "नालंदा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नवादा' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-473",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "किस देश की सीमा बिहार से जुड़ी है?",
    "options": [
      "नेपाल",
      "भूटान",
      "बांग्लादेश",
      "चीन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'नेपाल' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-474",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "गठबंधन की सरकार बनाने के लिए किस प्रकार की दलीय व्यवस्था की जरूरत है?",
    "options": [
      "एकदलीय व्यवस्था",
      "द्विदलीय व्यवस्था",
      "बहुदलीय व्यवस्था",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बहुदलीय व्यवस्था' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-475",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "भारतीय जनता पार्टी के प्रथम अध्यक्ष कौन थे?",
    "options": [
      "लाल कृष्ण आडवानी",
      "मुरली मनोहर जोशी",
      "राजनाथ सिंह",
      "अटल बिहारी वाजपेयॉ"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अटल बिहारी वाजपेयॉ' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-476",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "भारत में राष्ट्रीय आपातकाल की घोषणा कब हुई?",
    "options": [
      "1970",
      "1975",
      "1977",
      "1980"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1975' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-477",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "भूकम्प केन्द्र के उर्ध्ार्धर पृथ्वी पर स्थित केन्द्र को कहते हैं-",
    "options": [
      "भूकंप केन्द्र",
      "अधिकेन्द्र",
      "उपकेन्द्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अधिकेन्द्र' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-478",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सुनामी सम्बन्धित है-",
    "options": [
      "स्थल से",
      "आकाश से",
      "समुद्र से",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'समुद्र से' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-479",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "मलबे के नीचे दबे लोगों का पता लगाने के लिए किस यंत्र का उपयोग होता है?",
    "options": [
      "हेलीकॉप्टर",
      "दूरबीन",
      "इन्फ्फ्रारेड कैमरा",
      "माइक्रोस्कोप"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'इन्फ्फ्रारेड कैमरा' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-480",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "निम्नलिखित में कौन प्राकृतिक आपदा है?",
    "options": [
      "आग लगना",
      "बम विस्फोट",
      "भूकम्प",
      "रासायनिक दुर्घटना"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भूकम्प' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-481",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "निम्न में से कौन खरीफ की फसल है?",
    "options": [
      "गेहूँ",
      "तिलहन",
      "जौ",
      "धान"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'धान' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-482",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "ऑपरेशन फ्लड क्या है?",
    "options": [
      "बाढ़ नियंत्रण",
      "डेयरी विकास",
      "बाँध का रखरखाव",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'डेयरी विकास' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-483",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "रिजर्व बैंक ऑफ इंडिया की स्थापना कब हुई?",
    "options": [
      "1930",
      "1935",
      "1942",
      "1945"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1935' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-484",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "भारत में पहली सूती मिल कहाँ स्थापित की गई?",
    "options": [
      "सूरत",
      "मुम्बई",
      "अहमदाबाद",
      "कोलकाता"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मुम्बई' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-485",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "जर्मनी के एकीकरण के लिए कौन उत्तरदायी था?",
    "options": [
      "काउंट कावूर",
      "बिस्मार्क",
      "गैरीबाल्डी",
      "मेजिनी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-486",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "फ्रैंकफर्ट की संधि किस वर्ष हुई थी?",
    "options": [
      "1864 में",
      "1866 में",
      "1870 में",
      "1871 में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1871 में' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-487",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "सेफ्टी लैम्प का आविष्कार किसने किया?",
    "options": [
      "हम्फ्री डेवी",
      "जॉर्ज स्टीफेंसन",
      "जेम्स वाट",
      "क्रॉम्पटन"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'हम्फ्री डेवी' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-488",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "भारत छोड़ो आंदोलन का प्रसिद्ध नारा क्या था?",
    "options": [
      "इंकलाब जिंदाबाद",
      "करो या मरो",
      "फूट डालो और शासन करो",
      "वन्दे मातरम"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'करो या मरो' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-489",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "समाजवादियों की बाइबिल किसे कहा जाता है?",
    "options": [
      "सोशल कांट्रेक्ट",
      "दास कैपिटल",
      "अप्रैल थीसिस",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दास कैपिटल' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-490",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "भारतीय राष्ट्रीय कांग्रेस की स्थापना कब हुई?",
    "options": [
      "1857 में",
      "1885 में",
      "1920 में",
      "1947 में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1885 में' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-491",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "गाँधीजी ने भारत में सत्याग्रह का पहला प्रयोग कहाँ किया था?",
    "options": [
      "चम्पारण में",
      "खेड़ा में",
      "अहमदाबाद में",
      "कोलकाता में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चम्पारण में' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-492",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "मुद्रण का आविष्कार कहाँ हुआ?",
    "options": [
      "भारत",
      "जापान",
      "चीन",
      "अमेरिका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-493",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "भारत में सबसे लम्बा बाँध है-",
    "options": [
      "रिहन्द बाँध",
      "हीराकुंड बाँध",
      "भाखड़ा नांगल बाँध",
      "नरौरा बाँध"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'हीराकुंड बाँध' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-494",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "किस खनिज को 'उद्योगों की जननी' कहा जाता है?",
    "options": [
      "सोना",
      "ताँबा",
      "लोहा",
      "मैंगनीज"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'लोहा' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-495",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "सर्वोत्तम कोयले का प्रकार कौन-सा है?",
    "options": [
      "एन्फ्थ्रसाइट",
      "पीट",
      "लिग्नाइट",
      "बिटुमिनस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'एन्फ्थ्रसाइट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-496",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "गण्डक परियोजना है-",
    "options": [
      "बेतिया में",
      "वाल्मीकि नगर में",
      "मोतिहारी में",
      "छपरा में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'वाल्मीकि नगर में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-497",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "निम्न राज्यों में से किसमें सर्वाधिक वन-क्षेत्र है?",
    "options": [
      "मध्य प्रदेश",
      "उत्तर प्रदेश",
      "कर्नाटक",
      "केरल"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'मध्य प्रदेश' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-498",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "कहलगाँव तापीय विद्युत परियोजना है-",
    "options": [
      "भागलपुर जिला में",
      "मुंगेर जिला में",
      "बाँका जिला में",
      "मुजफ्फरपुर जिला में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'भागलपुर जिला में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-499",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सूखे के लिए उत्तरदायी कारक है-",
    "options": [
      "वर्षा की कमी",
      "भूकम्प",
      "बाढ़",
      "ज्वालामुखी क्रिया"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'वर्षा की कमी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-500",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बिहार में कौन बाढ़ प्रवण क्षेत्र है?",
    "options": [
      "पूर्वी बिहार",
      "दक्षिण बिहार",
      "पश्चिम बिहार",
      "उत्तरी बिहार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तरी बिहार' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-501",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "hard",
    "question": "हिंदचीन में कौन सा राष्ट्र शामिल नहीं है ?",
    "options": [
      "वियतनाम",
      "लाओस",
      "चीन",
      "कंबोडिया"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'चीन' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-502",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "वियना काँग्रेस कब हुआ था ?",
    "options": [
      "1815",
      "1818",
      "1820",
      "1848"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1815' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-503",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "भारत में गदर पार्टी की स्थापना किसने की ?",
    "options": [
      "गुरदयाल सिंह",
      "चन्द्रशेखर आजाद",
      "लाला हरदयाल",
      "सोहन सिंह भाखना"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'लाला हरदयाल' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-504",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "hard",
    "question": "द्वितीय महायुद्ध के बाद यूरोप में किस संस्था का उदय आर्थिक दुष्प्रभावों को समाप्त करने के लिए हुआ?",
    "options": [
      "सार्क",
      "नाटो",
      "ओपेक",
      "यूरोपीय संघ"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'यूरोपीय संघ' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-505",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "नरोत्तम सिंहानुक किस देश के शासक थे ?",
    "options": [
      "वियतनाम",
      "लाओस",
      "थाइलैण्ड",
      "कम्बोडिया"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कम्बोडिया' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-506",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "वाष्पचालित इंजन का आविष्कार किसने किया था ?",
    "options": [
      "अब्राहम डर्बी",
      "जेम्स वाट",
      "जार्ज स्टीफेंसन",
      "राईट फुल्टन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जेम्स वाट' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-507",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "टाटा आयरन एण्ड स्टील कम्पनी की स्थापना कब की गई ?",
    "options": [
      "1854",
      "1907",
      "1915",
      "1923"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1907' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-508",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "गोलघर कहाँ स्थित है ?",
    "options": [
      "कोलकाता",
      "पटना",
      "दिल्ली",
      "गया"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पटना' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-509",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "easy",
    "question": "किस अमेरिकी राष्ट्रपति ने 'न्यू डील' लागू की ?",
    "options": [
      "वुडरो विल्सन",
      "एफ0 डी0 रूजवेल्ट",
      "अब्राहम लिंकन",
      "जॉन एफ0 कैनेडी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'एफ0 डी0 रूजवेल्ट' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-510",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "नेपोलियन संहिता किस वर्ष लागू की गई ?",
    "options": [
      "1789",
      "1791",
      "1801",
      "1804"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1804' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-511",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "फ्रैंकफर्ट की संधि कब हुई ?",
    "options": [
      "1864",
      "1866",
      "1870",
      "1871"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1871' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-512",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "कार्ल मार्क्स का जन्म कहाँ हुआ था ?",
    "options": [
      "जर्मनी",
      "इंग्लैंड",
      "फ्रांस",
      "पोलैंड"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जर्मनी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-513",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "1991 में निम्न में से कौन अस्तित्व में आया ?",
    "options": [
      "डब्लू टी ओ (WTO)",
      "गैट (GATT)",
      "नई आर्थिक नीति",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नई आर्थिक नीति' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-514",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "hard",
    "question": "इन आर्थिक क्रियाओं में कौन प्राथमिक क्षेत्र से संबंधित नहीं है ?",
    "options": [
      "मत्स्य पालन",
      "बैंकिंग",
      "खनन",
      "वन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बैंकिंग' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-515",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "जमशेदपुर, दुर्गापुर, भिलाई और सलेम किस उद्योग के केन्द्र हैं ?",
    "options": [
      "सीमेंट",
      "चीनी",
      "आयरन और स्टील",
      "वस्त्र"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आयरन और स्टील' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-516",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "प्रति व्यक्ति आय का आशय है :",
    "options": [
      "सम्पूर्ण आय",
      "औसत आय",
      "राष्ट्रीय आय",
      "सीमान्त आय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'औसत आय' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-517",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "राष्ट्रीय विकास परिषद् का गठन कब हुआ ?",
    "options": [
      "1950",
      "1951",
      "1952",
      "1955"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1952' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-518",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "easy",
    "question": "बांग्लादेश की मुद्रा है :",
    "options": [
      "रुपया",
      "डॉलर",
      "क्रोना",
      "टका"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'टका' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-519",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "राष्ट्रीय आय का अर्थ है :",
    "options": [
      "सरकार की आय",
      "पारिवारिक आय",
      "उत्पादन के साधनों की आय",
      "सार्वजनिक उपक्रमों की आय"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'उत्पादन के साधनों की आय' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-520",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "भारत में उपभोक्ता संरक्षण कानून कब लागू हुआ ?",
    "options": [
      "1968",
      "1986",
      "1984",
      "1976"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1986' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-521",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "भूमि विकास बैंक द्वारा किस प्रकार का ऋण प्रदान किया जाता है ?",
    "options": [
      "अल्पकालीन ऋण",
      "मध्यमकालीन ऋण",
      "दीर्घकालीन ऋण",
      "इनमें से सभी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'दीर्घकालीन ऋण' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-522",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "भारत में किस प्रकार की आर्थिक प्रणाली पाई जाती है ?",
    "options": [
      "पूँजीवादी अर्थव्यवस्था",
      "समाजवादी अर्थव्यवस्था",
      "मिश्रित अर्थव्यवस्था",
      "साम्यवादी अर्थव्यवस्था"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मिश्रित अर्थव्यवस्था' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-523",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "नागार्जुन सागर परियोजना सम्बन्धित है :",
    "options": [
      "सतलज से",
      "कावेरी से",
      "नर्मदा से",
      "कृष्णा से"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कृष्णा से' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-524",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "26 दिसम्बर, 2004 को विश्व का कौन भाग सुनामी से प्रभावित हुआ था ?",
    "options": [
      "पश्चिम एशिया",
      "अंटार्कटिक महासागर",
      "अटलांटिक महासागर",
      "बंगाल की खाडी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बंगाल की खाडी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-525",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "सामान्य संचार व्यवस्था के बाधित होने का मुख्य कारण क्या है ?",
    "options": [
      "केबुल का टूट जाना",
      "संचार टावरों की दूरी",
      "टावरों की ऊँचाई में कमी",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'केबुल का टूट जाना' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-526",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ क्षति पहुँचाती है :",
    "options": [
      "फसलों को",
      "पशुओं को",
      "भवनों को",
      "उपरोक्त सभी को"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उपरोक्त सभी को' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-527",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "स्वर्णिम चतुर्भुज सम्बन्धित है :",
    "options": [
      "रेलवे से",
      "सड़क मार्गों से",
      "जल मार्गों से",
      "वायु मार्गों से"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सड़क मार्गों से' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-528",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ के समय लोगों को जाना चाहिए :",
    "options": [
      "गाँव के बाहर",
      "खेतों में",
      "उच्च भूमि पर",
      "कहीं नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'उच्च भूमि पर' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-529",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "निम्न में से कौन क्षेत्रीय राजनीतिक दल है ?",
    "options": [
      "भारतीय जनता पार्टी",
      "भारतीय राष्ट्रीय कांग्रेस",
      "जनता दल (यूनाइटेड)",
      "भारतीय कम्युनिस्ट पार्टी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'भारतीय कम्युनिस्ट पार्टी' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-530",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "पंचायत के चुनाव कौन करवाता है ?",
    "options": [
      "केन्द्र सरकार",
      "जिला परिषद्",
      "राज्य चुनाव आयोग",
      "राज्य सरकार"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'राज्य चुनाव आयोग' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-531",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "भारत के किस राज्य से पंचायती राज की शुरुआत हुई ?",
    "options": [
      "बिहार",
      "उत्तर प्रदेश",
      "पंजाब",
      "राजस्थान"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'राजस्थान' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-532",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "hard",
    "question": "वर्ष 1975 भारतीय राजनीति में किस लिए जाना जाता है ?",
    "options": [
      "इस वर्ष आम चुनाव हुए थे।",
      "श्रीमती इंदिरा गाँधी प्रधानमंत्री बनी थी।",
      "देश में आंतरिक आपातकाल लागू हुआ था।",
      "जनता पार्टी की सरकार बनी थी।"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'देश में आंतरिक आपातकाल लागू हुआ था।' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-533",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "'ताड़ी विरोधी आंदोलन' किस प्रांत से शुरू किया गया ?",
    "options": [
      "बिहार",
      "उत्तर प्रदेश",
      "आंध्र प्रदेश",
      "तमिलनाडु"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आंध्र प्रदेश' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-534",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "easy",
    "question": "धर्म को समुदाय का मुख्य आधार कौन मानता है ?",
    "options": [
      "सांप्रदायिक",
      "नारीवादी",
      "धर्म निरपेक्ष",
      "जातिवादी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सांप्रदायिक' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-535",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "easy",
    "question": "सत्ता में साझेदारी सही है, क्योंकि :",
    "options": [
      "यह विविधता को बढ़ाती है।",
      "देश की एकता को कमजोर करती है।",
      "फैसले लेने में देर करवाती है।",
      "विभिन्न समुदाओं के बीच टकराव कम करती है।"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'विभिन्न समुदाओं के बीच टकराव कम करती है।' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-536",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "नेपाल में सप्तदलीय गठबंधन का मुख्य उद्देश्य क्या है ?",
    "options": [
      "राजा को देश छोड़ने पर मजबूर करना।",
      "लोकतंत्र की स्थापना करना।",
      "भारत-नेपाल के बीच संबंधों को बेहतर बनाना।",
      "सर्वदलीय सरकार की स्थापना करना।"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'लोकतंत्र की स्थापना करना।' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-537",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "भारत के इन राज्यों में कौन कोयले का सबसे बड़ा उत्पादक है ?",
    "options": [
      "पश्चिम बंगाल",
      "झारखण्ड",
      "ओडिशा",
      "छत्तीसगढ़"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'झारखण्ड' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-538",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "सौर ऊर्जा के उत्पादन के लिए सर्वाधिक उपयुक्त राज्य है :",
    "options": [
      "असम",
      "अरूणाचल प्रदेश",
      "राजस्थान",
      "मेघालय"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'राजस्थान' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-539",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "बिहार की पहली नदी घाटी परियोजना कौन है ?",
    "options": [
      "गण्डक नदी घाटी परियोजना",
      "कोसी नदी घाटी परियोजना",
      "बागमती परियोजना",
      "सोन नदी घाटी परियोजना"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सोन नदी घाटी परियोजना' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-540",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सुन्दरवन टाइगर रिजर्व कहाँ है ?",
    "options": [
      "पश्चिम बंगाल",
      "ओडिशा",
      "उत्तराखण्ड",
      "केरल"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पश्चिम बंगाल' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-541",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "भारत में सबसे लम्बा बाँध कौन है ?",
    "options": [
      "भाखड़ा नांगल बाँध",
      "नागार्जुन सागर बाँध",
      "हीराकुंड बाँध",
      "टेहरी बाँध"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'हीराकुंड बाँध' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-542",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "hard",
    "question": "कौन प्राथमिक ऊर्जा का उदाहरण नहीं है ?",
    "options": [
      "कोयला",
      "विद्युत",
      "पेट्रोलियम",
      "प्राकृतिक गैस"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'विद्युत' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-543",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "पूर्व मध्य रेल का मुख्यालय कहाँ है ?",
    "options": [
      "नई दिल्ली",
      "कोलकाता",
      "मुम्बई",
      "हाजीपुर"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'हाजीपुर' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-544",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "चावल है :",
    "options": [
      "खरीफ फसल",
      "रबी फसल",
      "जायद फसल",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'खरीफ फसल' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-545",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "hard",
    "question": "निम्न में से कौन निजी क्षेत्र की कम्पनी नहीं है ?",
    "options": [
      "डाबर",
      "बजाज ऑटो लिमिटेड",
      "सेल",
      "टिस्को"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सेल' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-546",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "कौन खनिज कोडरमा से सम्बन्धित है ?",
    "options": [
      "बॉक्साइट",
      "अभ्रक",
      "लौह अयस्क",
      "ताँबा"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अभ्रक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-547",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "आपरेशन फ्लड का दूसरा नाम क्या है ?",
    "options": [
      "हरित क्रांति",
      "पीली क्रांति",
      "श्वेत क्रांति",
      "नीली क्रांति"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'श्वेत क्रांति' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-548",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "लीची के उत्पादन के लिए बिहार के कौन दो जिले प्रसिद्ध हैं ?",
    "options": [
      "पूर्णिया और कटिहार",
      "गया और नवादा",
      "पटना और नालंदा",
      "मुजफ्फरपुर और वैशाली"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'मुजफ्फरपुर और वैशाली' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-549",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "easy",
    "question": "आय तथा उपभोग का अंतर :",
    "options": [
      "विनिमय कहलाता है।",
      "मुद्रा कहलाता है",
      "बचत कहलाता है।",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बचत कहलाता है।' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-550",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "hard",
    "question": "इनमें से कौन व्यापारिक बैंक की जमा का प्रकार नहीं है ?",
    "options": [
      "स्थायी जमा",
      "चालू जमा",
      "अधिविकर्ष",
      "आवर्ती जमा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अधिविकर्ष' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-551",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "पूँजी बाजार में किस प्रकार के ऋणों का लेन-देन होता है ?",
    "options": [
      "अल्पकाल",
      "दीर्घकाल",
      "A एवं B दोनों",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अल्पकाल' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-552",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "hard",
    "question": "किसने कहा, \"ग्राहक हमारी दुकान में आने वाला सबसे महत्त्वपूर्ण व्यक्ति है। वह हम पर निर्भर नहीं, हम उन पर निर्भर हैं।\"",
    "options": [
      "पंडित जवाहरलाल नेहरू",
      "राजीव गाँधी",
      "महात्मा गाँधी",
      "ए0 पी0 जे0 अब्दुल कलाम"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'महात्मा गाँधी' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-553",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "medium",
    "question": "इनमें से कौन गैर आर्थिक आधारभूत संरचना का घटक है ?",
    "options": [
      "संचार",
      "वित्त",
      "शिक्षा",
      "यातायात"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'वित्त' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-554",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "इनमें से ऊर्जा का गैर–पारम्परिक स्रोत कौन है ?",
    "options": [
      "ज्वारीय ऊर्जा",
      "पेट्रोलियम",
      "कोयला",
      "प्राकृतिक गैस"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ज्वारीय ऊर्जा' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-555",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "गोण्डवाना समूह के कोयले का निर्माण कब हुआ था ?",
    "options": [
      "25 करोड़ वर्ष पूर्व",
      "20 लाख वर्ष पूर्व",
      "20 हजार वर्ष पूर्व",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '20 लाख वर्ष पूर्व' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-556",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "निम्न में से खरीफ की फसल कौन है ?",
    "options": [
      "चावल",
      "मक्का",
      "कपास",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चावल' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-557",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "hard",
    "question": "इनमें से कौन रेशेदार फसल नहीं है ?",
    "options": [
      "कपास",
      "जूट",
      "गन्ना",
      "सन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'गन्ना' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-558",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "कांडला विशेष आर्थिक क्षेत्र कहाँ है ?",
    "options": [
      "महाराष्ट्र",
      "गुजरात",
      "केरल",
      "पश्चिम बंगाल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'गुजरात' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-559",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "गुटेनबर्ग का जन्म हुआ था :",
    "options": [
      "अमेरिका में",
      "जर्मनी में",
      "जापान में",
      "इंग्लैंड में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जर्मनी में' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-560",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "इंग्लैंड में मुद्रणकला की शुरुआत किसने की?",
    "options": [
      "हैमिल्टन",
      "कैक्सटन",
      "एडिसन",
      "स्मिथ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कैक्सटन' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-561",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "1917 की पहली रूसी क्रांति किस नाम से जानी जाती है ?",
    "options": [
      "फरवरी क्रांति",
      "अप्रैल क्रांति",
      "अक्टूबर क्रांति",
      "नवम्बर क्रांति"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अक्टूबर क्रांति' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-562",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "लाल सेना का गठन किसने किया था ?",
    "options": [
      "कार्ल मार्क्स",
      "स्टालिन",
      "ट्रॉटस्की",
      "केरेंस्की"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'ट्रॉटस्की' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-563",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "ऑल इंडिया मुस्लिम लीग की स्थापना कब हुई ?",
    "options": [
      "1921",
      "1906",
      "1929",
      "1936"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1906' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-564",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "तख्त श्री हरमंदरजी साहिब कहाँ स्थित है ?",
    "options": [
      "पटना",
      "अमृतसर",
      "दिल्ली",
      "आगरा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पटना' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-565",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "सिपाही विद्रोह कब हुआ था ?",
    "options": [
      "1855",
      "1857",
      "1885",
      "1887"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1857' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-566",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "श्वेत क्रांति का संबंध अर्थव्यवस्था के किस क्षेत्र से है ?",
    "options": [
      "प्राथमिक क्षेत्र",
      "द्वितीयक क्षेत्र",
      "तृतीयक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राथमिक क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-567",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "बिहार दिवस कब मनाया जाता है ?",
    "options": [
      "20 जनवरी",
      "22 मार्च",
      "23 जून",
      "25 अगस्त"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '22 मार्च' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-568",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "सबसे बड़े पशु मेला का आयोजन किया जाता है :",
    "options": [
      "सोनपुर में",
      "हाजीपुर में",
      "बक्सर में",
      "भागलपुर में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सोनपुर में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-569",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "सासाराम में किस ऐतिहासिक शासक का मकबरा स्थित है ?",
    "options": [
      "अलाउद्दीन खिलजी",
      "औरंगजेब",
      "शेरशाह सूरी",
      "कुतुबुद्दीन ऐबक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'शेरशाह सूरी' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-570",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "easy",
    "question": "फ्लाइंग शटल मशीन का आविष्कार किसने किया ?",
    "options": [
      "जेम्स हारग्रीज",
      "जॉन के",
      "रॉबर्ट फुल्टन",
      "जेम्स वॉट"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जॉन के' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-571",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "दुर्गापुर स्टील प्लांट किस राज्य में स्थित है ?",
    "options": [
      "मध्य प्रदेश",
      "ओडिशा",
      "पश्चिम बंगाल",
      "झारखंड"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पश्चिम बंगाल' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-572",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "सेडान युद्ध कब हुआ ?",
    "options": [
      "1871",
      "1870",
      "1848",
      "1815"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1870' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-573",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "हीगेल कौन था ?",
    "options": [
      "जर्मन चांसलर",
      "राजनीतिज्ञ",
      "दार्शनिक",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'दार्शनिक' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-574",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "hard",
    "question": "मार्च, 1946 में फ्रांस एवं वियतनाम के बीच होने वाला समझौता किस नाम से जाना जाता है ?",
    "options": [
      "जेनेवा समझौता",
      "हनोई समझौता",
      "पेरिस समझौता",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'हनोई समझौता' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-575",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "बंगाल विभाजन कब निरस्त किया गया ?",
    "options": [
      "1905",
      "1911",
      "1915",
      "1922"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1905' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-576",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "किस भूकंपीय तरंग की गहनता सबसे कम होती है ?",
    "options": [
      "पी-तरंग",
      "एस-तरंग",
      "एल-तरंग",
      "टी-तरंग"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पी-तरंग' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-577",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "hard",
    "question": "कुल जल का कितना प्रतिशत भाग महासागरों में है ?",
    "options": [
      "80%",
      "85%",
      "95%",
      "97%"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '97%' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-578",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "hard",
    "question": "बिहार की किस नदी पर नदी घाटी परियोजना नहीं है ?",
    "options": [
      "सोन",
      "गण्डक",
      "कोसी",
      "पुनपुन"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'पुनपुन' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-579",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "गेहूँ फसल है :",
    "options": [
      "खरीफ",
      "रबी",
      "जायद",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'रबी' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-580",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "बलवंत राय मेहता समीति का संबंध इनमें किससे है ?",
    "options": [
      "केन्द्र-राज्य संबंध",
      "पंचायती राज व्यवस्था",
      "वित्तीय व्यवस्था",
      "संघीय व्यवस्था"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पंचायती राज व्यवस्था' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-581",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "medium",
    "question": "हिन्द-चीन में बसने वाले फ्रांसीसी कहे जाते थे :",
    "options": [
      "फ्रांसीसी",
      "शासक वर्ग",
      "कोलोन",
      "व्यापारी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कोलोन' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-582",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "रौलेट एक्ट कब पारित हुआ ?",
    "options": [
      "1919",
      "1920",
      "1922",
      "1930"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1919' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-583",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "जलियाँवाला बाग हत्याकांड के विरोध में किसने अपनी 'नाइट' की उपाधि त्याग दी?",
    "options": [
      "महात्मा गाँधी",
      "सुभाष चन्द्र बोस",
      "रबीन्द्रनाथ टैगोर",
      "पण्डित नेहरू"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'रबीन्द्रनाथ टैगोर' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-584",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "जर्मनी के एकीकरण में किसकी भूमिका महत्त्वपूर्ण थी ?",
    "options": [
      "गैरीबाल्डी",
      "बिस्मार्क",
      "काउंट कापूर",
      "मेजिनी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-585",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "easy",
    "question": "आर्य समाज की स्थापना किसने की ?",
    "options": [
      "स्वामी विवेकानन्द",
      "राम कृष्ण परमहंस",
      "स्वामी दयानंद सरस्वती",
      "राजा राम मोहन राय"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'स्वामी दयानंद सरस्वती' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-586",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "hard",
    "question": "पूर्ण स्वराज की माँग का प्रस्ताव काँग्रेस के किस वार्षिक अधिवेशन में पारित हुआ?",
    "options": [
      "1929 लाहौर",
      "1931 कराची",
      "1933 कलकत्ता",
      "1937 बेलगाम"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1929 लाहौर' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-587",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "easy",
    "question": "भारत में सूती वस्त्र की प्रथम मिल खोली गई :",
    "options": [
      "मद्रास में",
      "बम्बई में",
      "कलकत्ता में",
      "सूरत में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बम्बई में' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-588",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "अखिल भारतीय ट्रेड यूनियन कांग्रेस (AITUC ) के प्रथम अध्यक्ष कौन थे ?",
    "options": [
      "बाल गंगाधर तिलक",
      "लाला लाजपत राय",
      "लाला हरदयाल",
      "घनश्याम दास बिड़ला"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'लाला लाजपत राय' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-589",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "hard",
    "question": "हिन्द-चीन क्षेत्र में अंतिम युद्ध की समाप्ति के समय अमेरिकी राष्ट्रपति कौन थे ?",
    "options": [
      "वाशिंगटन",
      "निक्सन",
      "जार्ज बुश",
      "रूजवेल्ट"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'निक्सन' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-590",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "medium",
    "question": "विक्टर इमैनुएल ने किसे प्रधानमंत्री नियुक्त किया ?",
    "options": [
      "मेजिनी",
      "मेटरनिख",
      "काउंट कावूर",
      "स्टालिन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'काउंट कावूर' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-591",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "'रक्त और लौह की नीति' का अवलम्बन किसने किया ?",
    "options": [
      "मुसोलिनी",
      "विक्टर इमैनुएल",
      "गैरीबाल्डी",
      "बिस्मार्क"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-592",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "नई आर्थिक नीति (NEP) कब लागू हुई ?",
    "options": [
      "1918",
      "1920",
      "1921",
      "1925"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1921' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-593",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "'इंडियन स्टेट्यूटरी कमीशन' का अन्य नाम क्या है ?",
    "options": [
      "हंटर कमीशन",
      "साइमन कमीशन",
      "सारजंट कमीशन",
      "ली कमीशन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'साइमन कमीशन' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-594",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "medium",
    "question": "महात्मा गाँधी ने किस समाचार पत्र का संपादन किया था ?",
    "options": [
      "कॉमनवील",
      "यंग इंडिया",
      "बंगाली",
      "बिहारी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'यंग इंडिया' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-595",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-8",
    "chapter": "अध्याय 8 · प्रेस-संस्कृति एवं राष्ट्रवाद",
    "difficulty": "easy",
    "question": "गुटेनबर्ग ने सर्वप्रथम किस पुस्तक की छपाई की ?",
    "options": [
      "कुरान",
      "गीता",
      "बाइबिल",
      "हदीस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बाइबिल' है। (इतिहास — प्रेस-संस्कृति एवं राष्ट्रवाद)"
  },
  {
    "id": "sst750-596",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "अशोक का अभिलेख किस लिपि में है ?",
    "options": [
      "ब्राह्मी",
      "फारसी",
      "रोमन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ब्राह्मी' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-597",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "बंगाल विभाजन कब वापस लिया गया था ?",
    "options": [
      "1905",
      "1907",
      "1911",
      "1912"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1911' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-598",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "रूस में कब दासत्व समाप्त किया गया ?",
    "options": [
      "1861",
      "1865",
      "1870",
      "1873"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1861' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-599",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "hard",
    "question": "किस सम्मेलन में 1 मई को मजदूर दिवस मनाने का निर्णय लिया गया?",
    "options": [
      "प्रथम अंतरराष्ट्रीय सम्मेलन",
      "द्वितीय अंतरराष्ट्रीय सम्मेलन",
      "क्योटो सम्मेलन",
      "ब्रेटन वुड्स सम्मेलन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'द्वितीय अंतरराष्ट्रीय सम्मेलन' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-600",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "हो-ची-मिन्ह की सरकार थी :",
    "options": [
      "दक्षिणी वियतनाम में",
      "उत्तरी वियतनाम में",
      "पूर्वी वियतनाम में",
      "पश्चिमी वियतनाम में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'उत्तरी वियतनाम में' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-601",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "'वार एण्ड पीस' किसने लिखी ?",
    "options": [
      "कार्ल मार्क्स",
      "टॉलस्टॉय",
      "बर्नार्ड शॉ",
      "दोस्तोवस्की"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'टॉलस्टॉय' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-602",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "सोवियत संघ का विघटन हुआ था :",
    "options": [
      "1991 में",
      "1992 में",
      "1989 में",
      "1990 में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1991 में' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-603",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "पटना को अजीमाबाद नाम किसने दिया ?",
    "options": [
      "अकबर",
      "अजीम-उस-शान",
      "बाबर",
      "हुमायूँ"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अजीम-उस-शान' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-604",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "पाटलिपुत्र नगर की स्थापना किसने की ?",
    "options": [
      "बिन्दुसार",
      "चन्द्रगुप्त मौर्य",
      "अजातशत्रु",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अजातशत्रु' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-605",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "भारत में राष्ट्रीय आय की गणना किस संस्था द्वारा की जाती है ?",
    "options": [
      "केन्द्रीय सांख्यिकी संगठन",
      "भारतीय रिजर्व बैंक",
      "राष्ट्रीय प्रतिदर्श सर्वेक्षण संगठन",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'केन्द्रीय सांख्यिकी संगठन' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-606",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "योजना आयोग का गठन कब हुआ ?",
    "options": [
      "15 मार्च 1950",
      "15 मार्च 1951",
      "1 जनवरी 2015",
      "1 जनवरी 2001"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '15 मार्च 1950' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-607",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "उत्पादन के साधनों पर निजी व्यक्तियों का स्वामित्व होता है :",
    "options": [
      "समाजवादी अर्थव्यवस्था में",
      "पूँजीवादी अर्थव्यवस्था में",
      "साम्यवादी अर्थव्यवस्था में",
      "इनमें से कोई नहीं में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पूँजीवादी अर्थव्यवस्था में' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-608",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "easy",
    "question": "गैस और बिजली उत्पादन किस क्षेत्र का अंग है ?",
    "options": [
      "प्राथमिक क्षेत्र",
      "द्वितीयक क्षेत्र",
      "तृतीयक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राथमिक क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-609",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "easy",
    "question": "बांग्लादेश की मुद्रा क्या है ?",
    "options": [
      "रूपया",
      "टका",
      "क्यात",
      "युआन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'टका' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-610",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "प्रो0 मो0 युनुस का सम्बन्ध किस देश से है ?",
    "options": [
      "भारत",
      "पाकिस्तान",
      "बांग्लादेश",
      "ईरान"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बांग्लादेश' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-611",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "medium",
    "question": "प्राथमिक कृषि साख समिति कृषकों को किस प्रकार का ऋण प्रदान करती है ?",
    "options": [
      "अल्पकालीन",
      "दीर्घकालीन",
      "मध्यकालीन",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अल्पकालीन' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-612",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "medium",
    "question": "जवाहर रोजगार योजना किस वर्ष प्रारम्भ हुई ?",
    "options": [
      "1982",
      "1985",
      "1989",
      "1990"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1989' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-613",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "medium",
    "question": "मनरेगा में एक वर्ष में कितने दिन का रोजगार देने की गारंटी दी जाती है ?",
    "options": [
      "150 दिन",
      "180 दिन",
      "120 दिन",
      "100 दिन"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '100 दिन' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-614",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "easy",
    "question": "उपभोक्ता संरक्षण के लिए कितने राज्य आयोग हैं ?",
    "options": [
      "582",
      "35",
      "24",
      "38"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '35' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-615",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "प्रो0 पी0 सी0 महालनोबिस की अध्यक्षता में किस समिति का गठन किया गया ?",
    "options": [
      "राष्ट्रीय आय समिति",
      "कृषि समिति",
      "विकास समिति",
      "कर समिति"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राष्ट्रीय आय समिति' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-616",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "easy",
    "question": "उपभोग व्यय और बचत का योग कहलाता है :",
    "options": [
      "निवेश",
      "आय",
      "वितरण",
      "माँग"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'आय' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-617",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में कौन आर्थिक क्रिया का चक्रीय प्रवाह है ?",
    "options": [
      "उत्पादन",
      "व्यय",
      "आय",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-618",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "भारत में सर्वप्रथम राष्ट्रीय आय का अनुमान कब लगाया गया ?",
    "options": [
      "1871",
      "1868",
      "1950",
      "1945"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1868' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-619",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "hard",
    "question": "निम्न में से कौन सहकारिता का मूलभूत तत्व नहीं है ?",
    "options": [
      "अनिवार्य सदस्यता",
      "जनतंत्रात्मक आधार",
      "नैतिक तथा सामाजिक तत्व",
      "ऐच्छिक सदस्यता"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अनिवार्य सदस्यता' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-620",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "easy",
    "question": "इनमें से कौन गैर-आर्थिक आधारित संरचना है ?",
    "options": [
      "वित्त",
      "ऊर्जा",
      "स्वास्थ्य",
      "संचार"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'स्वास्थ्य' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-621",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "संविधान का 74वाँ संशोधन सम्बन्धित है :",
    "options": [
      "पंचायती राज व्यवस्था से",
      "नगरीय शासन व्यवस्था से",
      "राज्य स्तरीय शासन व्यवस्था से",
      "राष्ट्र स्तरीय शासन व्यवस्था से"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नगरीय शासन व्यवस्था से' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-622",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "बिहार में एक नगर निगम में अधिकतम कितने वार्ड हो सकते हैं ?",
    "options": [
      "37",
      "52",
      "72",
      "75"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '52' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-623",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "चिपको आंदोलन सम्बन्धित है :",
    "options": [
      "मेधा पाटकर से",
      "लाला लाजपत राय से",
      "सुन्दरलाल बहुगुणा से",
      "अमृता देवी से"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'सुन्दरलाल बहुगुणा से' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-624",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "नेपाल में सप्तदलीय गठबंधन क्यों किया गया ?",
    "options": [
      "लोकतंत्र की स्थापना हेतु",
      "राजतंत्र की स्थापना हेतु",
      "कुलीनतंत्र की स्थापना हेतु",
      "साम्यवाद की स्थापना हेतु"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'लोकतंत्र की स्थापना हेतु' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-625",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "बहुजन समाज पार्टी की स्थापना किसने की ?",
    "options": [
      "मुलायम सिंह",
      "एस0 ए0 डांगे",
      "कांशीराम",
      "ज्योति बसु"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कांशीराम' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-626",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "दल-बदल कानून लागू होता है :",
    "options": [
      "सांसदों एवं विधायकों पर",
      "राष्ट्रपति पर",
      "उप-राष्ट्रपति पर",
      "इनमें से सभी"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सांसदों एवं विधायकों पर' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-627",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "झारखंड बिहार से कब पृथक हुआ ?",
    "options": [
      "15 नवंबर 2000 को",
      "10 नवंबर 2001 को",
      "15 नवंबर 2002 को",
      "10 नवंबर 2002 को"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '15 नवंबर 2000 को' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-628",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "इनमें से कौन संघीय प्रणाली की विशेषता नहीं है ?",
    "options": [
      "लिखित संविधान",
      "इकहरी शासन व्यवस्था",
      "शक्तियों का विभाजन",
      "सर्वोच्च न्यायपालिका"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'इकहरी शासन व्यवस्था' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-629",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "लोक सभा में चुने हुए सदस्यों की संख्या कितनी है ?",
    "options": [
      "545",
      "543",
      "540",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '543' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-630",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "easy",
    "question": "पूर्व में बांग्लादेश जाना जाता था :",
    "options": [
      "पश्चिमी पाकिस्तान",
      "उत्तरी पाकिस्तान",
      "पूर्वी पाकिस्तान",
      "दक्षिणी पाकिस्तान"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पूर्वी पाकिस्तान' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-631",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "easy",
    "question": "वेस्टइंडीज संघ की स्थापना हुई :",
    "options": [
      "1973 में",
      "1965 में",
      "1960 में",
      "1998 में"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1998 में' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-632",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "इंडिका के लेखक हैं :",
    "options": [
      "चाणक्य",
      "फाह्यान",
      "मेगस्थनीज",
      "सेल्यूकस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'मेगस्थनीज' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-633",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "easy",
    "question": "विश्व का सबसे बड़ा लोकतांत्रिक देश कौन है ?",
    "options": [
      "चीन",
      "भारत",
      "रूस",
      "पाकिस्तान"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'भारत' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-634",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "आंग सान सू की किस देश के नागरिक हैं ?",
    "options": [
      "भूटान",
      "बांग्लादेश",
      "म्यांमार",
      "नेपाल"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'म्यांमार' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-635",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "क्षेत्रवाद की भावना का कुपरिणाम है :",
    "options": [
      "अपने क्षेत्र से लगाव",
      "राष्ट्रहित",
      "राष्ट्रीय एकता",
      "अलगाववाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अलगाववाद' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-636",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "दुधवा राष्ट्रीय उद्यान कहाँ है ?",
    "options": [
      "असम",
      "राजस्थान",
      "ओडिशा",
      "उत्तर प्रदेश"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तर प्रदेश' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-637",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "भारत की प्रथम राष्ट्रीय जल नीति कब अपनाई गयी थी ?",
    "options": [
      "सितम्बर 1980",
      "सितम्बर 1987",
      "जून 2002",
      "सितम्बर 2002"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'सितम्बर 2002' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-638",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "विश्व में सर्वाधिक वनावरण वाला देश कौन है ?",
    "options": [
      "रूस",
      "भारत",
      "ब्राजील",
      "कनाडा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'ब्राजील' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-639",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "किस मृदा में ह्यूमस की मात्रा नगण्य होती है ?",
    "options": [
      "लैटेराइट मृदा",
      "जलोढ़ मृदा",
      "काली मृदा",
      "पर्वतीय मृदा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'लैटेराइट मृदा' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-640",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "medium",
    "question": "भारत का सबसे बड़ा खनिज तेल उत्पादक क्षेत्र कौन है ?",
    "options": [
      "डिगबोई",
      "मुम्बई हाई",
      "खम्भात",
      "मंगला"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'डिगबोई' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-641",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "इनमें से कौन रोपण फसल है ?",
    "options": [
      "चाय",
      "रबड़",
      "गन्ना",
      "इनमें से सभी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'गन्ना' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-642",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "medium",
    "question": "जीवन रेखा रेल कब चलाई गई थी ?",
    "options": [
      "1981",
      "1991",
      "1995",
      "2001"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1991' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-643",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "काँवर झील कहाँ है ?",
    "options": [
      "दरभंगा",
      "भागलपुर",
      "बेगूसराय",
      "मुजफ्फरपुर"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बेगूसराय' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-644",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "किस राज्य में संयुक्त वन प्रबंधन का पहला प्रस्ताव पारित किया गया ?",
    "options": [
      "पश्चिम बंगाल",
      "असम",
      "केरल",
      "ओडिशा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'पश्चिम बंगाल' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-645",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "इनमें से कौन अकार्बनिक खनिज है ?",
    "options": [
      "कोयला",
      "पेट्रोलियम",
      "अभ्रक",
      "प्राकृतिक गैस"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'अभ्रक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-646",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "भारत में किस राज्य में सर्वाधिक मैंग्रोव वन है ?",
    "options": [
      "गुजरात",
      "पश्चिम बंगाल",
      "ओडिशा",
      "केरल"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पश्चिम बंगाल' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-647",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "कौन कोयला घटिया किस्म का है ?",
    "options": [
      "ऐंथ्रासाइट",
      "बिटुमिनस",
      "लिग्नाइट",
      "पीट"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'पीट' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-648",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "भारत में चाय की कृषि कहाँ शुरू हुई थी ?",
    "options": [
      "सिक्किम",
      "तमिलनाडु",
      "असम",
      "केरल"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'असम' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-649",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "पाइराइट किस प्रकार का खनिज है ?",
    "options": [
      "धात्विक",
      "अधात्विक",
      "परमाणु",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अधात्विक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-650",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "भारत का पहला परमाणु शक्ति संयंत्र कौन है ?",
    "options": [
      "तारापुर",
      "कलपक्कम",
      "नरौरा",
      "कैगा"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'तारापुर' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-651",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-2",
    "chapter": "अध्याय 2 · खनिज एवं ऊर्जा संसाधन",
    "difficulty": "easy",
    "question": "कोडरमा का सम्बन्ध किस खनिज से है ?",
    "options": [
      "अभ्रक",
      "ताँबा",
      "सोना",
      "लौह अयस्क"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अभ्रक' है। (भूगोल — खनिज एवं ऊर्जा संसाधन)"
  },
  {
    "id": "sst750-652",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "medium",
    "question": "किस देश ने ओपेक (OPEC) की सदस्यता त्याग दी है ?",
    "options": [
      "साऊदी अरब",
      "ईरान",
      "इराक",
      "कतर"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कतर' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-653",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-3",
    "chapter": "अध्याय 3 · कृषि एवं प्रमुख फसलें",
    "difficulty": "easy",
    "question": "इनमें कौन जूट का अग्रणी उत्पादक है ?",
    "options": [
      "भारत",
      "चीन",
      "बंग्लादेश",
      "श्री लंका"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बंग्लादेश' है। (भूगोल — कृषि एवं प्रमुख फसलें)"
  },
  {
    "id": "sst750-654",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "आस्वन बाँध किस नदी से सम्बन्धित है ?",
    "options": [
      "गंगा",
      "ब्रह्मपुत्र",
      "नील",
      "अमेजन"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नील' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-655",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "इनमें से कौन प्राकृतिक आपदा नहीं है ?",
    "options": [
      "सुनामी",
      "बाढ़",
      "भूकंप",
      "आतंकवाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-656",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "विनाशकारी भूकंप से बिहार किस वर्ष प्रभावित हुआ था ?",
    "options": [
      "1920",
      "1966",
      "2004",
      "1934"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1934' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-657",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ के समय कौन स्थान सुरक्षित है ?",
    "options": [
      "ऊँची भूमि",
      "बाढ़ मैदान",
      "डेल्टा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ऊँची भूमि' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-658",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "भूस्खलन से अभिप्राय है :",
    "options": [
      "मलबों का खिसकना",
      "चट्टानों का गिरना",
      "चट्टानों का खिसकना",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-659",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "आकस्मिक प्रबंधन का प्रमुख घटक है :",
    "options": [
      "स्थानीय प्रशासन",
      "स्वयंसेवी संगठन",
      "स्थानीय लोग",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-660",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "भूकम्प सम्भावित क्षेत्रों में भवनों की आकृति कैसी होनी चाहिए ?",
    "options": [
      "अण्डाकार",
      "त्रिभुजाकार",
      "चौकोर",
      "आयताकार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'आयताकार' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-661",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "'रक्त एवं लौह' की नीति का अवलम्बन किसने किया?",
    "options": [
      "मेजिनी",
      "हिटलर",
      "बिस्मार्क",
      "विलियम"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बिस्मार्क' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-662",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "स्पिनिंग जेनी का आविष्कार कब हुआ?",
    "options": [
      "1967",
      "1764",
      "1770",
      "1775"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1770' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-663",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "medium",
    "question": "मरुस्थलीय मृदा का विस्तार निम्न में से कहाँ है?",
    "options": [
      "उत्तर प्रदेश",
      "राजस्थान",
      "कर्नाटक",
      "पंजाब"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'राजस्थान' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-664",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "सीमेंट उद्योग का सबसे प्रमुख कच्चा माल क्या है?",
    "options": [
      "चूना पत्थर",
      "बॉक्साइट",
      "ग्रेनाइट",
      "लौह अयस्क"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'चूना पत्थर' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-665",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "भारत में हुए 1977 के आम चुनाव में किस पार्टी को बहुमत मिला था?",
    "options": [
      "काँग्रेस पार्टी को",
      "जनता पार्टी को",
      "कम्युनिस्ट पार्टी",
      "किसी पार्टी को भी नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'जनता पार्टी को' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-666",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-5",
    "chapter": "अध्याय 5 · लोकतंत्र की चुनौतियाँ",
    "difficulty": "easy",
    "question": "क्षेत्रवाद की भावना का एक कुपरिणाम है-",
    "options": [
      "अपने क्षेत्र से लगाव",
      "राष्ट्रहित",
      "राष्ट्रीय एकता",
      "अलगाववाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'अलगाववाद' है। (नागरिक शास्त्र — लोकतंत्र की चुनौतियाँ)"
  },
  {
    "id": "sst750-667",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "hard",
    "question": "इनमें से कौन प्राकृतिक आपदा नहीं है?",
    "options": [
      "सुनामी",
      "बाढ़",
      "भूकम्प",
      "आतंकवाद"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'आतंकवाद' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-668",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "सूखा किस प्रकार की आपदा है?",
    "options": [
      "प्राकृतिक आपदा",
      "मानव जनित आपदा",
      "सामान्य आपदा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राकृतिक आपदा' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-669",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ क्या है?",
    "options": [
      "प्राकृतिक आपदा",
      "मानव जनित आपदा",
      "सामान्य आपदा",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'प्राकृतिक आपदा' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-670",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ से सबसे अधिक हानि होती है-",
    "options": [
      "फसलों को",
      "पशुओं को",
      "भवनों को",
      "उपरोक्त सभी को"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उपरोक्त सभी को' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-671",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में से कौन को प्राथमिक क्षेत्र कहा जाता है-",
    "options": [
      "सेवा क्षेत्र",
      "कृषि क्षेत्र",
      "औद्योगिक क्षेत्र",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'कृषि क्षेत्र' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-672",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "easy",
    "question": "भारत का केन्द्रीय बैंक कौन है?",
    "options": [
      "रिजर्व बैंक ऑफ इण्डिया",
      "क्षेत्रीय ग्रामीण बैंक",
      "स्टेट बैंक ऑफ इण्डिया",
      "पंजाब नेशनल बैंक"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'रिजर्व बैंक ऑफ इण्डिया' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-673",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "hard",
    "question": "निम्नलिखित व्यक्तियों में कौन लोकतंत्र में रंगभेद के विरोधी नहीं",
    "options": [
      "किंग मार्टिन लुथर",
      "महात्मा गाँधी",
      "ओलंपिक धावक टॉमी स्मिथ एवं जॉन कार्लोस",
      "जेड गुडी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जेड गुडी' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-674",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बिहार में सम्पूर्ण क्रांति का नेतृत्व निम्नलिखित में किसने किया?",
    "options": [
      "मोरारजी देसाई",
      "नीतीश कुमार",
      "इंदिरा गाँधी",
      "जयप्रकाश नारायण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जयप्रकाश नारायण' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-675",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "medium",
    "question": "रूस में कृषक दास प्रथा का अंत कब हुआ?",
    "options": [
      "1861",
      "1862",
      "1860",
      "1870"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1861' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-676",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "medium",
    "question": "लंदन में अनिवार्य प्राथमिक शिक्षा कब लागू हुई?",
    "options": [
      "1850",
      "1855",
      "1860",
      "1870"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1870' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-677",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "hard",
    "question": "बिहार में पंचायती राज संस्थाओं में महिलाओं के लिए कितनी सीटें आरक्षित हैं?",
    "options": [
      "50%",
      "25%",
      "33%",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '50%' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-678",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "सूचना के अधिकार आन्दोलन की शुरुआत किस राज्य से हुई? 1",
    "options": [
      "राजस्थान",
      "दिल्ली",
      "तमिलनाडु",
      "बिहार"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'राजस्थान' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-679",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-5",
    "chapter": "अध्याय 5 · रोजगार एवं सेवाएँ",
    "difficulty": "hard",
    "question": "निम्न में कौन एक बीमारू राज्य नहीं है?",
    "options": [
      "बिहार",
      "मध्य प्रदेश",
      "उड़ीसा",
      "कर्नाटक"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कर्नाटक' है। (अर्थशास्त्र — रोजगार एवं सेवाएँ)"
  },
  {
    "id": "sst750-680",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "वाणिज्यिक बैंकों का राष्ट्रीयकरण कब हुआ था?",
    "options": [
      "1966 ई. में",
      "1969 ई. में",
      "1980 ई० में",
      "1975 ई. में"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1969 ई. में' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-681",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "हिन्द-चीन पहुँचने वाले प्रथम व्यापारी कौन थे?",
    "options": [
      "अंग्रेज",
      "फ्रांसीसी",
      "पुर्तगाली",
      "डच"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पुर्तगाली' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-682",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "रम्पा विद्रोह कब हुआ?",
    "options": [
      "1916 ई. में",
      "1917 ई० में",
      "1918 ई० में",
      "1919 ई. में"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1916 ई. में' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-683",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "मरुस्थलीय मृदा किस राज्य में पाया जाता है?",
    "options": [
      "उत्तर प्रदेश",
      "राजस्थान",
      "कर्नाटक",
      "महाराष्ट्र"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'राजस्थान' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-684",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "medium",
    "question": "बिहार के कितने भौगोलिक क्षेत्र पर वन का फैलाव हे",
    "options": [
      "15%",
      "20%",
      "30%",
      "7%"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '7%' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-685",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "भारत में वित्तीय वर्ष होता है",
    "options": [
      "1 जनवरी से 31 दिसम्बर तक",
      "1 जुलाई से 30 जून तक",
      "1 अप्रैल से 31 मार्च तक",
      "1 सितम्बर से 31 अगस्त तक"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1 अप्रैल से 31 मार्च तक' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-686",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "सोने के आभूषण की शुद्धता की पहचान किस चिह्न से की जाती है?",
    "options": [
      "ट्रेड मार्क",
      "हॉल मार्क",
      "एगमार्क",
      "उल मार्क"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'हॉल मार्क' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-687",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "निम्न में से कौन मानव जनित आपदा है?",
    "options": [
      "साम्प्रदायिक दंगे",
      "आतंकवाद",
      "महामारी",
      "इनमें से सभी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'इनमें से सभी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-688",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "नदियों में बाढ़ आने का प्रमुख कारण क्या है?",
    "options": [
      "जल की अधिकता",
      "नदी की तली में अवसाद का जमाव",
      "वर्षा की अधिकता",
      "सभी"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'वर्षा की अधिकता' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-689",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "सोपानी कृषि किस राज्य में प्रचलित है?",
    "options": [
      "हरियाणा",
      "पंजाब",
      "बिहार का मैदानी क्षेत्र",
      "उत्तराखंड"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तराखंड' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-690",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "देश के बाँधों को किसने 'भारत का मंदिर' कहा था?",
    "options": [
      "महात्मा गाँधी",
      "डॉ. राजेन्द्र प्रसाद",
      "पंडित नेहरू",
      "स्वामी विवेकानन्द"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंडित नेहरू' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-691",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "medium",
    "question": "भारत में औरतों के लिए आरक्षण की व्यवस्था किस संस्था में है?",
    "options": [
      "लोक सभा",
      "विधान सभा",
      "पंचायती राज",
      "राज्य सभा"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंचायती राज' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-692",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "राजनीतिक दलों की नींव सर्वप्रथम किस देश में पड़ी? 1",
    "options": [
      "ब्रिटेन",
      "भारत",
      "फ्रांस",
      "संयुक्त राज्य अमेरिका"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'ब्रिटेन' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-693",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "संचार का सबसे लोकप्रिय साधन है",
    "options": [
      "सार्वजनिक टेलीफोन",
      "मोबाईल फोन",
      "वॉकी-टॉकी",
      "रेडियो"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सार्वजनिक टेलीफोन' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-694",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बिहार का कौन-सा क्षेत्र बाढ़ग्रस्त क्षेत्र है?",
    "options": [
      "पूर्वी बिहार",
      "पश्चिमी बिहार",
      "दक्षिणी बिहार",
      "उत्तरी बिहार"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्तरी बिहार' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-695",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-3",
    "chapter": "अध्याय 3 · हिंद-चीन में राष्ट्रवादी आंदोलन",
    "difficulty": "easy",
    "question": "अंकोरवाट का मंदिर कहाँ स्थित है?",
    "options": [
      "वियतनाम",
      "लाओस",
      "कम्बोडिया",
      "थाईलैण्ड"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'कम्बोडिया' है। (इतिहास — हिंद-चीन में राष्ट्रवादी आंदोलन)"
  },
  {
    "id": "sst750-696",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "सन् 1870 में फ्रांस और प्रशा के बीच युद्ध कहाँ हुआ था?",
    "options": [
      "सेडॉन",
      "सेडोवा",
      "साइडाइन",
      "फ्रैंकफर्ट"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'सेडॉन' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-697",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-4",
    "chapter": "अध्याय 4 · लोकतंत्र की उपलब्धियाँ",
    "difficulty": "hard",
    "question": "\"लोकतंत्र जनता का, जनता द्वारा और जनता के लिए शासन है।\" यह कथन किसका है?",
    "options": [
      "जॉर्ज वाशिंगटन",
      "अब्राहम लिंकन",
      "अरस्तू",
      "लॉर्ड ब्राइस"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'अब्राहम लिंकन' है। (नागरिक शास्त्र — लोकतंत्र की उपलब्धियाँ)"
  },
  {
    "id": "sst750-698",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "medium",
    "question": "बिहार में सम्पूर्ण क्रांति का नेतृत्व निम्नलिखित में से किसने किया?",
    "options": [
      "मोरारजी देसाई",
      "नीतीश कुमार",
      "इन्दिरा गाँधी",
      "जयप्रकाश नारायण"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जयप्रकाश नारायण' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-699",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "medium",
    "question": "सन् 2008-09 के अनुसार भारत की औसत प्रति व्यक्ति आय",
    "options": [
      "22,533 रुपये",
      "25,494 रुपये",
      "6,610 रुपये",
      "54,850 रुपये"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '25,494 रुपये' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-700",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "निम्न में कौन-से देश में मिश्रित अर्थव्यवस्था है?",
    "options": [
      "अमेरिका",
      "चीन",
      "भारत",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'भारत' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-701",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "easy",
    "question": "जर्मन राइन राज्य का निर्माण किसने किया था?",
    "options": [
      "लुई 18वाँ",
      "नेपोलियन बोनापार्ट",
      "नेपोलियन III",
      "बिस्मार्क"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'नेपोलियन बोनापार्ट' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-702",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-4",
    "chapter": "अध्याय 4 · भारत में राष्ट्रवाद",
    "difficulty": "medium",
    "question": "रम्पा विद्रोह कब हुआ?",
    "options": [
      "1916",
      "1917",
      "1918",
      "1919"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) '1916' है। (इतिहास — भारत में राष्ट्रवाद)"
  },
  {
    "id": "sst750-703",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "देश के बाँधों को किसने 'भारत का मंदिर' कहा था?",
    "options": [
      "महात्मा गाँधी",
      "डॉ. राजेन्द्र प्रसाद",
      "पंडित नेहरू",
      "स्वामी विवेकानन्द"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'पंडित नेहरू' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-704",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-6",
    "chapter": "अध्याय 6 · बिहार: कृषि, वन, खनिज एवं उद्योग",
    "difficulty": "easy",
    "question": "कॉवर झील किस जिला में स्थित है?",
    "options": [
      "दरभंगा जिला में",
      "भागलपुर जिला में",
      "बेगूसराय जिला में",
      "मुजफ्फरपुर जिला में।"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'बेगूसराय जिला में' है। (भूगोल — बिहार: कृषि, वन, खनिज एवं उद्योग)"
  },
  {
    "id": "sst750-705",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-1",
    "chapter": "अध्याय 1 · लोकतंत्र में सत्ता की साझेदारी",
    "difficulty": "hard",
    "question": "निम्नलिखित व्यक्तियों में कौन लोकतंत्र में रंगभेद के विरोधी नहीं थे?",
    "options": [
      "मार्टिन लुथर किंग",
      "महात्मा गाँधी",
      "ओलंपिक धावक टोमी स्मिथ एवं जॉन कॉर्लास",
      "जेड गुडी।"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'जेड गुडी।' है। (नागरिक शास्त्र — लोकतंत्र में सत्ता की साझेदारी)"
  },
  {
    "id": "sst750-706",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "संघ सरकार का उदाहरण है",
    "options": [
      "अमेरिका",
      "चीन",
      "ब्रिटेन",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'अमेरिका' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  },
  {
    "id": "sst750-707",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-5",
    "chapter": "अध्याय 5 · अर्थव्यवस्था और आजीविका (औद्योगीकरण)",
    "difficulty": "medium",
    "question": "टाटा आयरन एण्ड स्टील कम्पनी की स्थापना कब की गई ?",
    "options": [
      "1854",
      "1907",
      "1915",
      "1923"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1907' है। (इतिहास — अर्थव्यवस्था और आजीविका (औद्योगीकरण))"
  },
  {
    "id": "sst750-708",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-6",
    "chapter": "अध्याय 6 · शहरीकरण एवं शहरी जीवन",
    "difficulty": "easy",
    "question": "गोलघर कहाँ स्थित है ?",
    "options": [
      "कोलकाता",
      "पटना",
      "दिल्ली",
      "गया"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'पटना' है। (इतिहास — शहरीकरण एवं शहरी जीवन)"
  },
  {
    "id": "sst750-709",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-7",
    "chapter": "अध्याय 7 · व्यापार और भूमंडलीकरण",
    "difficulty": "easy",
    "question": "किस अमेरिकी राष्ट्रपति ने 'न्यूज डील' लागू की?",
    "options": [
      "वुडरो विल्सन",
      "एफ. डी. रूजवेल्ट",
      "अब्राहम लिंकन",
      "जॉन एफ. कैनेडी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'एफ. डी. रूजवेल्ट' है। (इतिहास — व्यापार और भूमंडलीकरण)"
  },
  {
    "id": "sst750-710",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "medium",
    "question": "नेपोलियन संहिता किस वर्ष लागू की गई ?",
    "options": [
      "1789",
      "1791",
      "1801",
      "1804"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1804' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-711",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-1",
    "chapter": "अध्याय 1 · यूरोप में राष्ट्रवाद का उदय",
    "difficulty": "hard",
    "question": "फ्रैंकफर्ट की संधि कब हुई ?",
    "options": [
      "1864",
      "1866",
      "1870",
      "1871"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) '1871' है। (इतिहास — यूरोप में राष्ट्रवाद का उदय)"
  },
  {
    "id": "sst750-712",
    "subjectId": "sst",
    "sstSubject": "history",
    "subjectLabel": "सामाजिक विज्ञान · इतिहास",
    "chapterId": "sst-his-2",
    "chapter": "अध्याय 2 · समाजवाद एवं साम्यवाद",
    "difficulty": "easy",
    "question": "कार्लमार्क्स का जन्म कहाँ हुआ था ?",
    "options": [
      "जर्मनी",
      "इंग्लैंड",
      "फ्रांस",
      "पौलैंड"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'जर्मनी' है। (इतिहास — समाजवाद एवं साम्यवाद)"
  },
  {
    "id": "sst750-713",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-6",
    "chapter": "अध्याय 6 · वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ",
    "difficulty": "easy",
    "question": "1991 में निम्न में से कौन अस्तित्व में आया ?",
    "options": [
      "डब्लू टी ओ (WTO)",
      "गैट (GATT)",
      "नई आर्थिक नीति",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'नई आर्थिक नीति' है। (अर्थशास्त्र — वैश्वीकरण एवं बहुराष्ट्रीय कंपनियाँ)"
  },
  {
    "id": "sst750-714",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "hard",
    "question": "इन आर्थिक क्रियाओं में कौन प्राथमिक क्षेत्र से संबंधित नहीं है?",
    "options": [
      "मत्स्य पालन",
      "बैंकिंग",
      "खनन",
      "वन"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'बैंकिंग' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-715",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-4",
    "chapter": "अध्याय 4 · निर्माण उद्योग",
    "difficulty": "medium",
    "question": "जमशेदपुर, दुर्गापुर, भिलाई और सलेम किस उद्योग के केन्द्र है ?",
    "options": [
      "सीमेंट",
      "चीनी",
      "आयरन और स्टील",
      "वस्त्र"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'आयरन और स्टील' है। (भूगोल — निर्माण उद्योग)"
  },
  {
    "id": "sst750-716",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "प्रति व्यक्ति आय का आशय है-",
    "options": [
      "सम्पूर्ण आय",
      "औसत आय",
      "राष्ट्रीय आय",
      "सीमान्त आय"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'औसत आय' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-717",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "राष्ट्रीय विकास परिषद् का गठन कब हुआ ?",
    "options": [
      "1950",
      "1951",
      "1952",
      "1955"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) '1952' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-718",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-3",
    "chapter": "अध्याय 3 · मुद्रा, बचत एवं साख",
    "difficulty": "easy",
    "question": "बांग्लादेश की मुद्रा है -",
    "options": [
      "रुपया",
      "डॉलर",
      "क्रोना",
      "टका"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'टका' है। (अर्थशास्त्र — मुद्रा, बचत एवं साख)"
  },
  {
    "id": "sst750-719",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-2",
    "chapter": "अध्याय 2 · राज्य एवं राष्ट्र की आय",
    "difficulty": "easy",
    "question": "राष्ट्रीय आय का अर्थ है –",
    "options": [
      "सरकार की आय",
      "पारिवारिक आय",
      "सार्वजनिक उपक्रमों की आय",
      "उत्पादन के साधनों की आय"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उत्पादन के साधनों की आय' है। (अर्थशास्त्र — राज्य एवं राष्ट्र की आय)"
  },
  {
    "id": "sst750-720",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-7",
    "chapter": "अध्याय 7 · उपभोक्ता जागरण एवं संरक्षण",
    "difficulty": "medium",
    "question": "भारत में उपभोक्ता संरक्षण कानून कब लागू हुआ?",
    "options": [
      "1968",
      "1986",
      "1984",
      "1976"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) '1986' है। (अर्थशास्त्र — उपभोक्ता जागरण एवं संरक्षण)"
  },
  {
    "id": "sst750-721",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-4",
    "chapter": "अध्याय 4 · हमारी वित्तीय संस्थाएँ एवं बैंक",
    "difficulty": "medium",
    "question": "भूमि विकास बैंक द्वारा किस प्रकार का ऋण प्रदान किया जाता है ?",
    "options": [
      "अल्पकालीन ऋण",
      "दीर्घकालीन ऋण",
      "मध्यकालीन ऋण",
      "इनमें से सभी"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'दीर्घकालीन ऋण' है। (अर्थशास्त्र — हमारी वित्तीय संस्थाएँ एवं बैंक)"
  },
  {
    "id": "sst750-722",
    "subjectId": "sst",
    "sstSubject": "economics",
    "subjectLabel": "सामाजिक विज्ञान · अर्थशास्त्र",
    "chapterId": "sst-eco-1",
    "chapter": "अध्याय 1 · अर्थव्यवस्था एवं विकास का इतिहास",
    "difficulty": "medium",
    "question": "भारत में किस प्रकार की आर्थिक प्रणाली पाई जाती है?",
    "options": [
      "पूंजीवाद अर्थव्यवस्था",
      "मिश्रित अर्थव्यवस्था",
      "समाजवादी अर्थव्यवस्था",
      "साम्यवादी अर्थव्यवस्था"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'मिश्रित अर्थव्यवस्था' है। (अर्थशास्त्र — अर्थव्यवस्था एवं विकास का इतिहास)"
  },
  {
    "id": "sst750-723",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-1",
    "chapter": "अध्याय 1 · संसाधन, मृदा, जल एवं वन संरक्षण",
    "difficulty": "easy",
    "question": "नागार्जुन सागर परियोजना सम्बन्धित है-",
    "options": [
      "सतलज से",
      "कावेरी से",
      "नर्मदा से",
      "कृष्णा से"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'कृष्णा से' है। (भूगोल — संसाधन, मृदा, जल एवं वन संरक्षण)"
  },
  {
    "id": "sst750-724",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "26 दिसम्बर, 2004 को विश्व का कौन सा भाग सुनामी से प्रभावित हुआ था ?",
    "options": [
      "पश्चिम एशिया",
      "अंटार्कटिक महासागर",
      "अटलांटिक महासागर",
      "बंगाल की खाडी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'बंगाल की खाडी' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-725",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "medium",
    "question": "सामान्य संचार व्यवस्था के बाधित होने का मुख्य कारण क्या है ?",
    "options": [
      "केबुल का टूट जाना",
      "संचार टावरों की दूरी",
      "टावरों की ऊंचाई में कमी",
      "इनमें से कोई नहीं"
    ],
    "correctIndex": 0,
    "explanation": "सही उत्तर विकल्प (A) 'केबुल का टूट जाना' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-726",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ क्षति पहुंचाती है -",
    "options": [
      "फसलों को",
      "पशुओं को",
      "भवनों को",
      "उपरोक्त सभी को"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'उपरोक्त सभी को' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-727",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-5",
    "chapter": "अध्याय 5 · परिवहन, संचार एवं व्यापार",
    "difficulty": "easy",
    "question": "स्वर्णिम चतुर्भुज सम्बन्धित है -",
    "options": [
      "रेलवे से",
      "सड़क मार्गों से",
      "जलं मार्गों से",
      "वायु मार्गों से"
    ],
    "correctIndex": 1,
    "explanation": "सही उत्तर विकल्प (B) 'सड़क मार्गों से' है। (भूगोल — परिवहन, संचार एवं व्यापार)"
  },
  {
    "id": "sst750-728",
    "subjectId": "sst",
    "sstSubject": "geography",
    "subjectLabel": "सामाजिक विज्ञान · भूगोल",
    "chapterId": "sst-geo-7",
    "chapter": "अध्याय 7 · प्राकृतिक आपदा एवं प्रबंधन",
    "difficulty": "easy",
    "question": "बाढ़ के समय लोगों को जाना चाहिए-",
    "options": [
      "गाँव के बाहर",
      "खेतों में",
      "उच्च भूमि पर",
      "कहीं नहीं"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'उच्च भूमि पर' है। (भूगोल — प्राकृतिक आपदा एवं प्रबंधन)"
  },
  {
    "id": "sst750-729",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-3",
    "chapter": "अध्याय 3 · लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष",
    "difficulty": "easy",
    "question": "निम्न में से कौन क्षेत्रीय राजनीतिक दल है?",
    "options": [
      "भारतीय जनता पार्टी",
      "भारतीय राष्ट्रीय कांग्रेस",
      "जनता दल (यूनाइटेड)",
      "भारतीय कम्युनिस्ट पार्टी"
    ],
    "correctIndex": 3,
    "explanation": "सही उत्तर विकल्प (D) 'भारतीय कम्युनिस्ट पार्टी' है। (नागरिक शास्त्र — लोकतंत्र में प्रतिस्पर्धा एवं जन-संघर्ष)"
  },
  {
    "id": "sst750-730",
    "subjectId": "sst",
    "sstSubject": "civics",
    "subjectLabel": "सामाजिक विज्ञान · नागरिक शास्त्र",
    "chapterId": "sst-civ-2",
    "chapter": "अध्याय 2 · सत्ता में साझेदारी की कार्यप्रणाली (संघवाद)",
    "difficulty": "easy",
    "question": "पंचायत के चुनाव कौन करवाता है ?",
    "options": [
      "केन्द्र सरकार",
      "जिला परिषद्",
      "राज्य चुनाव आयोग",
      "राज्य सरकार"
    ],
    "correctIndex": 2,
    "explanation": "सही उत्तर विकल्प (C) 'राज्य चुनाव आयोग' है। (नागरिक शास्त्र — सत्ता में साझेदारी की कार्यप्रणाली (संघवाद))"
  }
];
