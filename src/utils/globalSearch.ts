import { CHAPTERS, FORMULAS, SUBJECTS, SubjectId } from '../data/curriculum';
import { SCIENCE_EQUATIONS } from '../data/equations/scienceEquations';
import { PYQ_PAPERS } from '../data/pyqPapers';
import { SCIENCE_ANSWER_KEY_PDF } from '../data/scienceChapters';
import {
  MATHS_APPENDIX_A1_PDF,
  MATHS_APPENDIX_A2_PDF,
  MATHS_INTRO_PDF,
} from '../data/mathsChapters';
import { SCIENCE_SUBJECTIVE_QUESTIONS } from '../data/subjective/scienceSubjective';
import { MATHS_SUBJECTIVE_QUESTIONS } from '../data/subjective/mathsSubjective';
import { UiKey } from '../i18n/uiTranslations';
import { QuizSubjectFilter } from '../components/MockQuiz';
import { LabMode } from '../components/ConceptLab';

export type GlobalSearchAction =
  | { type: 'subject'; subjectId: SubjectId }
  | { type: 'chapter'; subjectId: SubjectId; chapterId: string }
  | { type: 'answerKey' }
  | { type: 'mathsIntro' }
  | { type: 'mathsA1' }
  | { type: 'mathsA2' }
  | { type: 'subjective'; chapterId: string; questionId: string }
  | { type: 'equation'; chapterId: string; equationId: string }
  | {
      type: 'pyq';
      subjectId: 'maths' | 'science';
      paperId: string;
      questionIndex: number;
    }
  | { type: 'lab'; labMode: LabMode }
  | {
      type: 'formula';
      category: 'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान';
      formulaId: string;
    }
  | { type: 'quiz'; subjectFilter: QuizSubjectFilter }
  | { type: 'page'; page: 'home' | 'planner' | 'settings' | 'ai' };

export interface GlobalSearchResult {
  id: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  accent: 'sky' | 'amber' | 'emerald' | 'cyan' | 'violet' | 'rose';
  action: GlobalSearchAction;
  score: number;
}

export interface SearchTranslators {
  t: (key: UiKey) => string;
  tc: (hindiText: string) => string;
  tSubject: (subjectId: SubjectId) => {
    name: string;
    bookTitle: string;
    boardWeightage: string;
    summary: string;
  };
  tChapterTitle: (chapterId: string, fallbackTitle: string) => string;
}

const SUBJECT_ALIASES: Record<SubjectId, string> = {
  maths: 'ganit math mathematics algebra trigonometry geometry statistics probability गणित कक्षा 10',
  science: 'vigyan science physics chemistry biology light electricity acid base carbon धातु विज्ञान',
  sst: 'samajik vigyan social science history geography civics economics इतिहास भूगोल नागरिक अर्थशास्त्र',
  english: 'angrezi english grammar letter prose poetry first flight footprints अंग्रेजी ग्रामर',
  hindi: 'hindi vyakaran kshitij kritika kavya gadya alankar हिंदी व्याकरण क्षितिज कृतिका',
  sanskrit: 'sanskrit piyusham mangalam bharat mahima niti shloka mandakini alaskatha karmaveer vyaghra karna shastrakara patliputra lekhika sanskara dayananda vishwashanti संस्कृत पीयूषम् मङ्गलम्',
};

function normalizeSearchText(raw: string): string {
  return raw
    .normalize('NFC')
    .toLowerCase()
    .replace(/[।|•·—–\-_/(),.:;!?'"`~[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeQuery(raw: string): string[] {
  const norm = normalizeSearchText(raw);
  if (!norm) return [];
  return Array.from(new Set(norm.split(' ').filter(Boolean)));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function computeWordMatchScore(
  tokens: string[],
  rawQueryNorm: string,
  titleNorm: string,
  subtitleNorm: string,
  extraNorm: string,
  baseWeight: number
): number {
  const combined = `${titleNorm} ${subtitleNorm} ${extraNorm}`;
  for (const tok of tokens) {
    if (!combined.includes(tok)) {
      return 0;
    }
  }

  let score = baseWeight;
  if (titleNorm === rawQueryNorm) {
    score += 320;
  } else if (titleNorm.startsWith(rawQueryNorm)) {
    score += 200;
  } else if (titleNorm.includes(rawQueryNorm)) {
    score += 130;
  }

  const titleWords = titleNorm.split(' ').filter(Boolean);
  let allInTitle = true;

  for (const tok of tokens) {
    if (titleNorm.includes(tok)) {
      score += 45;
      const exactWord = titleWords.some((w) => w === tok);
      const prefixWord = !exactWord && titleWords.some((w) => w.startsWith(tok));
      if (exactWord) score += 35;
      else if (prefixWord) score += 20;
    } else {
      allInTitle = false;
      if (subtitleNorm.includes(tok)) {
        score += 22;
      } else {
        score += 10;
      }
      const boundaryRe = new RegExp(`(?:^|\\s)${escapeRegExp(tok)}(?:\\s|$)`);
      if (boundaryRe.test(combined)) {
        score += 12;
      }
    }
  }

  if (allInTitle && tokens.length > 1) {
    score += 65;
  }

  return score;
}

export function searchEntireApp(
  query: string,
  translators: SearchTranslators,
  maxResults = 24
): GlobalSearchResult[] {
  const rawNorm = normalizeSearchText(query);
  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return [];

  const { t, tc, tSubject, tChapterTitle } = translators;
  const results: GlobalSearchResult[] = [];

  const tryAdd = (
    item: Omit<GlobalSearchResult, 'score'>,
    extraKeywords: string,
    baseWeight: number
  ) => {
    const titleNorm = normalizeSearchText(item.title);
    const subtitleNorm = normalizeSearchText(item.subtitle);
    const extraNorm = normalizeSearchText(extraKeywords);
    const score = computeWordMatchScore(
      tokens,
      rawNorm,
      titleNorm,
      subtitleNorm,
      extraNorm,
      baseWeight
    );
    if (score > 0) {
      results.push({ ...item, score });
    }
  };

  // 1. All 5 Subjects
  for (const subj of SUBJECTS) {
    const lSubj = tSubject(subj.id);
    tryAdd(
      {
        id: `subj-${subj.id}`,
        categoryLabel: t('navSubjects'),
        title: lSubj.name,
        subtitle: lSubj.bookTitle,
        badge: tc('विषय'),
        accent: 'sky',
        action: { type: 'subject', subjectId: subj.id },
      },
      `${subj.name} ${subj.bookTitle} ${subj.summary} ${lSubj.summary} ${SUBJECT_ALIASES[subj.id]}`,
      95
    );
  }

  // 2. All 38 NCERT Chapters (titles, concepts, formulas, PDFs, important Q&A)
  for (const ch of CHAPTERS) {
    const lSubj = tSubject(ch.subjectId);
    const localizedTitle = tChapterTitle(ch.id, ch.title);
    const conceptText = ch.keyConcepts
      .map((k) => `${k.heading} ${tc(k.heading)} ${k.detail}`)
      .join(' ');
    const formulaText = ch.formulas
      .map((f) => `${f.label} ${tc(f.label)} ${f.expression}`)
      .join(' ');
    const qaText = ch.importantQuestions
      .map((q) => `${q.question} ${q.answer}`)
      .join(' ');

    // Find a contextual snippet if query hits concepts/formulas
    let matchedSnippet = tc(ch.subtitle);
    const firstTok = tokens[0];
    const hitConcept = ch.keyConcepts.find(
      (k) =>
        normalizeSearchText(`${k.heading} ${tc(k.heading)} ${k.detail}`).includes(
          firstTok
        )
    );
    const hitFormula = ch.formulas.find((f) =>
      normalizeSearchText(`${f.label} ${f.expression}`).includes(firstTok)
    );
    if (
      !normalizeSearchText(`${localizedTitle} ${ch.title}`).includes(firstTok)
    ) {
      if (hitConcept) {
        matchedSnippet = `${tc(hitConcept.heading)} — ${tc(ch.subtitle)}`;
      } else if (hitFormula) {
        matchedSnippet = `${tc(hitFormula.label)}: ${hitFormula.expression}`;
      }
    }

    const hasChapterPdf = Boolean((ch.pdfPagesDir && ch.pdfPages) || ch.pdfUrl);

    tryAdd(
      {
        id: `ch-${ch.id}`,
        categoryLabel: `${lSubj.name} · ${t('subjChapterWord')} ${ch.chapterNumber}`,
        title: localizedTitle,
        subtitle: matchedSnippet,
        badge: hasChapterPdf ? tc('PDF + नोट्स') : tc('नोट्स'),
        accent: hasChapterPdf ? 'emerald' : 'sky',
        action: { type: 'chapter', subjectId: ch.subjectId, chapterId: ch.id },
      },
      `${ch.title} ${ch.subtitle} ${ch.summary} ${lSubj.name} अध्याय ${ch.chapterNumber} पाठ ${ch.chapterNumber} chapter ${ch.chapterNumber} ch ${ch.chapterNumber} ${hasChapterPdf ? 'pdf book पुस्तक ncert' : ''} ${conceptText} ${formulaText} ${qaText} ${ch.boardTip}`,
      85
    );
  }

  // 3. Science Answer Key PDF & Maths Introduction PDF
  tryAdd(
    {
      id: SCIENCE_ANSWER_KEY_PDF.id,
      categoryLabel: `${tSubject('science').name} · PDF`,
      title: tc(SCIENCE_ANSWER_KEY_PDF.title),
      subtitle: tc('NCERT कक्षा 10 विज्ञान अभ्यास प्रश्न उत्तरमाला (अध्याय 1 से 13)'),
      badge: 'PDF',
      accent: 'emerald',
      action: { type: 'answerKey' },
    },
    `${SCIENCE_ANSWER_KEY_PDF.title} उत्तरमाला answer key uttarmala solution pdf science vigyan अभ्यास प्रश्न`,
    80
  );

  tryAdd(
    {
      id: MATHS_INTRO_PDF.id,
      categoryLabel: `${tSubject('maths').name} · PDF`,
      title: tc(MATHS_INTRO_PDF.title),
      subtitle: tc('NCERT कक्षा 10 गणित आमुख, प्रस्तावना, विषय सूची एवं उद्देशिका'),
      badge: 'PDF',
      accent: 'sky',
      action: { type: 'mathsIntro' },
    },
    `${MATHS_INTRO_PDF.title} गणित प्रस्तावना परिचय विषय सूची आमुख introduction index syllabus maths pdf`,
    80
  );

  tryAdd(
    {
      id: MATHS_APPENDIX_A1_PDF.id,
      categoryLabel: `${tSubject('maths').name} · PDF`,
      title: tc(MATHS_APPENDIX_A1_PDF.title),
      subtitle: tc('NCERT कक्षा 10 गणित परिशिष्ट A1 — गणितीय उपपत्तियाँ, कथन एवं प्रमेय प्रमाण'),
      badge: 'PDF',
      accent: 'sky',
      action: { type: 'mathsA1' },
    },
    `${MATHS_APPENDIX_A1_PDF.title} परिशिष्ट A1 गणितीय उपपत्तियाँ appendix a1 proofs in mathematics theorem proof maths pdf`,
    80
  );

  tryAdd(
    {
      id: MATHS_APPENDIX_A2_PDF.id,
      categoryLabel: `${tSubject('maths').name} · PDF`,
      title: tc(MATHS_APPENDIX_A2_PDF.title),
      subtitle: tc('NCERT कक्षा 10 गणित परिशिष्ट A2 — गणितीय निदर्शन एवं वास्तविक जीवन समस्या हल'),
      badge: 'PDF',
      accent: 'violet',
      action: { type: 'mathsA2' },
    },
    `${MATHS_APPENDIX_A2_PDF.title} परिशिष्ट A2 गणितीय निदर्शन appendix a2 mathematical modelling maths pdf`,
    80
  );

  // 4. Interactive Concept Lab Experiments (Ohm, Parabola, Optics Mirror+Lens, Chemistry Burner/pH)
  const labEntries: {
    id: LabMode;
    title: string;
    subtitle: string;
    keywords: string;
    badge: string;
  }[] = [
    {
      id: 'ohms',
      title: t('labTitle1'),
      subtitle: t('labHint1'),
      keywords:
        'विद्युत परिपथ ओम का नियम श्रेणी समांतर प्रतिरोध धारा वोल्टेज जूल तापन लाल तार circuit ohms law series parallel resistor current voltage heater bulb physics lab',
      badge: tc('प्रयोग 01'),
    },
    {
      id: 'parabola',
      title: t('labTitle2'),
      subtitle: t('labHint2'),
      keywords:
        'द्विघात परवलय ग्राफ समीकरण विविक्तकर शीर्ष मूल quadratic parabola graph discriminant vertex roots maths lab',
      badge: tc('प्रयोग 02'),
    },
    {
      id: 'optics',
      title: t('labTitle3'),
      subtitle: t('labHint3'),
      keywords:
        'प्रकाश परावर्तन अपवर्तन अवतल दर्पण उत्तल दर्पण उत्तल लेंस अवतल लेंस मोमबत्ती पेड़ तीर फूल पेंसिल बल्ब स्नेल नियम किरण दिशा फोकस प्रतिबिंब optics mirror lens concave convex candle tree bulb ray refraction reflection snell lab',
      badge: tc('प्रयोग 03'),
    },
    {
      id: 'ph',
      title: t('labTitle4'),
      subtitle: t('labHint4'),
      keywords:
        'रसायन विज्ञान लैब बर्नर परखनली स्टैंड अम्ल क्षारक लवण pH स्केल लिटमस गैस परीक्षण अभिक्रिया chemistry burner test tube acid base salt litmus reaction lab',
      badge: tc('प्रयोग 04'),
    },
  ];

  for (const lab of labEntries) {
    tryAdd(
      {
        id: `lab-${lab.id}`,
        categoryLabel: t('navLab'),
        title: lab.title,
        subtitle: lab.subtitle,
        badge: lab.badge,
        accent: 'cyan',
        action: { type: 'lab', labMode: lab.id },
      },
      `${lab.keywords} प्रयोग experiment lab`,
      90
    );
  }

  // 5. All 24 Key Formulas (ConceptLab Formula Reference)
  for (const f of FORMULAS) {
    tryAdd(
      {
        id: `formula-${f.id}`,
        categoryLabel: `${tc('सूत्र')} · ${tc(f.category)}`,
        title: tc(f.title),
        subtitle: `${f.formula} · ${tc(f.chapter)}`,
        badge: tc('सूत्र'),
        accent: 'violet',
        action: { type: 'formula', category: f.category, formulaId: f.id },
      },
      `${f.title} ${f.formula} ${f.variables} ${f.chapter} ${f.category} sutra formula`,
      75
    );
  }

  // 6. Science Subjective Q&A Bank (Ch 1-5)
  for (const sq of SCIENCE_SUBJECTIVE_QUESTIONS) {
    tryAdd(
      {
        id: `subq-${sq.id}`,
        categoryLabel: `${tSubject('science').name} · ${tc(sq.sourceTag)}`,
        title: tc(sq.question),
        subtitle: `${tc(sq.chapterLabel)} · ${tc(sq.marks)}${sq.equation ? ` · ${sq.equation}` : ''}`,
        badge: tc('प्रश्नोत्तर'),
        accent: 'sky',
        action: {
          type: 'subjective',
          chapterId: sq.chapterId,
          questionId: sq.id,
        },
      },
      `${sq.question} ${sq.answer} ${sq.equation || ''} ${sq.chapterLabel} ${sq.sourceTag} subjective प्रश्न उत्तर`,
      65
    );
  }

  // 6B. Maths Chapter 1 Subjective Q&A Bank
  for (const mq of MATHS_SUBJECTIVE_QUESTIONS) {
    tryAdd(
      {
        id: `msubq-${mq.id}`,
        categoryLabel: `${tSubject('maths').name} · ${tc(mq.sourceTag)}`,
        title: tc(mq.question),
        subtitle: `${tc(mq.topicLabel)} · ${tc(mq.marks)} · [${mq.examDate}]`,
        badge: tc('प्रश्नोत्तर'),
        accent: 'emerald',
        action: {
          type: 'subjective',
          chapterId: mq.chapterId,
          questionId: mq.id,
        },
      },
      `${mq.question} ${mq.answer} ${mq.formula || ''} ${mq.topicLabel} ${mq.sourceTag} ${mq.examDate} maths subjective वास्तविक संख्याएँ प्रश्न उत्तर`,
      66
    );
  }

  // 7. Science Chemical Equations Bank (Ch 1-5)
  for (const eq of SCIENCE_EQUATIONS) {
    tryAdd(
      {
        id: `eq-${eq.id}`,
        categoryLabel: `${tSubject('science').name} · ${tc('समीकरण')}`,
        title: tc(eq.title),
        subtitle: `${eq.equation} · ${tc(eq.type)}`,
        badge: tc('समीकरण'),
        accent: 'emerald',
        action: {
          type: 'equation',
          chapterId: eq.chapterId,
          equationId: eq.id,
        },
      },
      `${eq.title} ${eq.equation} ${eq.type} ${eq.observation} ${eq.condition || ''} ${eq.chapterLabel} equation samikaran reaction`,
      68
    );
  }

  // 8. Board Previous Year Question Papers & Individual Questions (PYQs)
  for (const paper of PYQ_PAPERS) {
    const subjName = tSubject(paper.subjectId).name;
    tryAdd(
      {
        id: `pyq-paper-${paper.id}`,
        categoryLabel: `${subjName} · PYQ`,
        title: `${subjName} ${tc(paper.year)} (${paper.paperCode})`,
        subtitle: tc(paper.totalMarks),
        badge: 'PYQ',
        accent: 'amber',
        action: {
          type: 'pyq',
          subjectId: paper.subjectId,
          paperId: paper.id,
          questionIndex: 0,
        },
      },
      `${paper.subjectName} ${paper.year} ${paper.paperCode} pyq previous year paper model question`,
      72
    );

    paper.questions.forEach((pq, idx) => {
      tryAdd(
        {
          id: `pyq-q-${paper.id}-${idx}`,
          categoryLabel: `${subjName} ${tc(paper.year)} · PYQ`,
          title: tc(pq.question),
          subtitle: `${tc(pq.section)} · ${tc(paper.paperCode)}`,
          badge: tc(pq.marks),
          accent: 'amber',
          action: {
            type: 'pyq',
            subjectId: paper.subjectId,
            paperId: paper.id,
            questionIndex: idx,
          },
        },
        `${pq.question} ${pq.solution} ${pq.section} ${paper.year} pyq solved board`,
        62
      );
    });
  }

  // 9. Quiz & Mock Tests
  const quizTopics: {
    id: QuizSubjectFilter;
    title: string;
    subtitle: string;
    keywords: string;
  }[] = [
    {
      id: 'all',
      title: `${t('navMockTest')} — ${t('subjAllTabPrefix')}`,
      subtitle: tc('सभी विषयों के मिश्रित MCQ प्रश्न, टाइमर और स्कोर रिपोर्ट'),
      keywords: 'quiz mock test mcq practice test series सभी विषय क्विज़ मॉक टेस्ट परीक्षा',
    },
    ...SUBJECTS.map((s) => ({
      id: s.id as QuizSubjectFilter,
      title: `${tSubject(s.id).name} ${t('navQuiz')}`,
      subtitle: `${tSubject(s.id).bookTitle} · MCQ ${t('navMockTest')}`,
      keywords: `${s.name} ${SUBJECT_ALIASES[s.id]} quiz mock test mcq objective क्विज़ टेस्ट`,
    })),
  ];

  for (const qItem of quizTopics) {
    tryAdd(
      {
        id: `quiz-${qItem.id}`,
        categoryLabel: t('navMockTest'),
        title: qItem.title,
        subtitle: qItem.subtitle,
        badge: t('navQuiz'),
        accent: 'violet',
        action: { type: 'quiz', subjectFilter: qItem.id },
      },
      qItem.keywords,
      78
    );
  }

  // 10. Study Planner & Settings Sections
  tryAdd(
    {
      id: 'page-home',
      categoryLabel: t('navHome'),
      title: t('navHome'),
      subtitle: tc('मुख्य डैशबोर्ड, प्रमुख विषय और परिचय'),
      badge: tc('पेज'),
      accent: 'amber',
      action: { type: 'page', page: 'home' },
    },
    'home main dashboard mukhya page होम मुख्य पेज',
    55
  );

  tryAdd(
    {
      id: 'page-planner',
      categoryLabel: t('navPlanner'),
      title: t('plannerTitle'),
      subtitle: tc('दैनिक अध्ययन कार्य, पूर्ण अध्याय प्रतिशत और बोर्ड लक्ष्य'),
      badge: t('navPlanner'),
      accent: 'emerald',
      action: { type: 'page', page: 'planner' },
    },
    'planner progress daily tasks study plan tracker प्रगति दैनिक कार्य लक्ष्य टाइमटेबल',
    76
  );

  tryAdd(
    {
      id: 'page-ai-tutor',
      categoryLabel: t('navAiTutor'),
      title: tc('कक्षा 10 NCERT AI हल एवं संकेत सहायक'),
      subtitle: tc('केवल कक्षा 10 सिलेबस के प्रश्नों का बोर्ड परीक्षा जैसा स्टेप-बाय-स्टेप हल और संकेत'),
      badge: t('navAiTutor'),
      accent: 'amber',
      action: { type: 'page', page: 'ai' },
    },
    'ai tutor doubt solver ncert board step by step hint एआई हल सहायक संकेत स्टेप बाय स्टेप प्रश्न उत्तर',
    84
  );

  const settingsEntries = [
    {
      id: 'settings-main',
      title: t('settingsTitle'),
      subtitle: tc('भाषा, ध्वनि, थीम, अक्षर आकार, ईमेल खाता व डेटा बैकअप'),
      keywords:
        'settings preferences customize profile backup reset सेटिंग्स भाषा साउंड थीम प्रोफ़ाइल',
    },
    {
      id: 'settings-lang',
      title: t('settingsSecLangTitle'),
      subtitle: tc('हिन्दी, English, اردو, संस्कृत, বাংলা, मराठी, ગુજરાતી, ਪੰਜਾਬੀ, தமிழ், తెలుగు'),
      keywords:
        'language bhasha hindi english urdu sanskrit bengali marathi gujarati punjabi tamil telugu भाषा बदलें',
    },
    {
      id: 'settings-sound-theme',
      title: `${t('settingsSoundTitle')} · ${t('settingsSec3Title')}`,
      subtitle: tc('क्लिक साउंड ऑन/ऑफ, बैकग्राउंड थीम, रंग और टेक्स्ट आकार'),
      keywords:
        'sound audio click mute volume theme dark color font size text zoom साउंड ध्वनि आवाज थीम रंग फॉन्ट',
    },
  ];

  for (const st of settingsEntries) {
    tryAdd(
      {
        id: st.id,
        categoryLabel: t('navSettings'),
        title: st.title,
        subtitle: st.subtitle,
        badge: t('navSettings'),
        accent: 'rose',
        action: { type: 'page', page: 'settings' },
      },
      st.keywords,
      74
    );
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.title.length - b.title.length;
  });

  return results.slice(0, maxResults);
}
