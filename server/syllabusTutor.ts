import { GoogleGenAI } from '@google/genai';
import {
  FULL_CLASS_10_SYLLABUS_SUMMARY,
  retrieveRelevantSyllabusContext,
  type TutorSubjectId,
} from './syllabusKnowledge.ts';

export type TutorAnswerMode = 'step_by_step' | 'hint';
export type TutorMarksFormat = 'auto' | '2' | '3' | '5';

export interface TutorTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface TutorAttachmentInput {
  mimeType: string;
  dataBase64: string;
  fileName?: string;
}

export interface SyllabusTutorRequest {
  question: string;
  subjectHint?: TutorSubjectId;
  answerMode?: TutorAnswerMode;
  marksFormat?: TutorMarksFormat;
  language?: string;
  history?: TutorTurn[];
  attachment?: TutorAttachmentInput;
}

export interface SyllabusTutorStep {
  stepTitle: string;
  detail: string;
}

export interface SyllabusTutorResponse {
  inSyllabus: boolean;
  classification: 'class_10_ncert' | 'class_9_or_lower' | 'class_11_or_12' | 'out_of_syllabus';
  subject: string;
  chapter: string;
  answerModeUsed: TutorAnswerMode;
  refusalMessage?: string;
  suggestedClass10Topics?: string[];
  boardAnswer?: {
    givenOrIntro: string;
    formulaOrPrinciple: string;
    steps: SyllabusTutorStep[];
    finalAnswer: string;
    boardExamTip: string;
    hints: string[];
  };
}

let cachedAiClient: GoogleGenAI | null = null;

export function isGeminiConfigured(): boolean {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

const RESPONSE_LANGUAGE_LABELS: Record<string, string> = {
  hi: 'Hindi (हिंदी - देवनागरी लिपि, NCERT हिंदी माध्यम शब्दावली)',
  en: 'English (Clear NCERT Class 10 English medium)',
  ur: 'Urdu (اردو - صاف اور درست تعلیمی زبان)',
  sa: 'Hindi with Sanskrit references where appropriate',
  bh: 'Hindi (सरल हिंदी - देवनागरी लिपि)',
  mai: 'Hindi (सरल हिंदी - देवनागरी लिपि)',
  bn: 'Bengali (বাংলা) with standard NCERT terms',
  mr: 'Marathi (मराठी) with standard NCERT terms',
  ta: 'Tamil (தமிழ்) with standard NCERT terms',
  te: 'Telugu (తెలుగు) with standard NCERT terms',
};

const TUTOR_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    in_syllabus: {
      type: 'boolean',
      description: 'True ONLY if the question strictly belongs to Class 10 NCERT syllabus.',
    },
    classification: {
      type: 'string',
      enum: ['class_10_ncert', 'class_9_or_lower', 'class_11_or_12', 'out_of_syllabus'],
      description: 'Strict class-level classification of the user question.',
    },
    subject: {
      type: 'string',
      description: 'Class 10 subject name (गणित, विज्ञान, सामाजिक विज्ञान, हिंदी, अंग्रेजी) or पाठ्यक्रम से बाहर.',
    },
    chapter: {
      type: 'string',
      description: 'Matching Class 10 NCERT chapter name, or empty string if out of syllabus.',
    },
    refusal_message: {
      type: 'string',
      description: 'Polite refusal when in_syllabus is false explaining that only Class 10 NCERT syllabus questions are answered.',
    },
    suggested_class10_topics: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 3 example Class 10 NCERT topics related or helpful to study.',
    },
    given_or_intro: {
      type: 'string',
      description: 'NCERT Board style Given data or brief 1-2 line conceptual introduction.',
    },
    formula_or_principle: {
      type: 'string',
      description: 'Applicable NCERT formula, theorem, chemical equation, or grammatical rule.',
    },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          step_title: { type: 'string' },
          detail: { type: 'string' },
        },
        required: ['step_title', 'detail'],
      },
      description: 'Ordered NCERT Board Exam solution steps (or progressive hint steps in hint mode).',
    },
    final_answer: {
      type: 'string',
      description: 'Clear final answer with units/conclusion (or self-solve prompt in hint mode).',
    },
    board_exam_tip: {
      type: 'string',
      description: 'Practical Class 10 Board Exam scoring tip to avoid losing marks.',
    },
    hints: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 3 quick hints/clues for solving the problem.',
    },
  },
  required: [
    'in_syllabus',
    'classification',
    'subject',
    'chapter',
    'refusal_message',
    'suggested_class10_topics',
    'given_or_intro',
    'formula_or_principle',
    'steps',
    'final_answer',
    'board_exam_tip',
    'hints',
  ],
};

function getMarksGuidance(marksFormat: TutorMarksFormat): string {
  switch (marksFormat) {
    case '2':
      return 'Target 2-Mark Board Answer length: concise 2–3 clear steps, exact formula/definition, and final answer.';
    case '3':
      return 'Target 3-Mark Board Answer length: structured Given/Intro, Formula/Equation, 3–4 clear steps, and final conclusion.';
    case '5':
      return 'Target 5-Mark Long Board Answer length: comprehensive NCERT board sheet format with full derivation/points, balanced equations/examples, and detailed conclusion.';
    default:
      return 'Auto-select ideal Class 10 Board marks depth (2, 3, or 5 marks) fitting the complexity of the question.';
  }
}

function buildSystemInstruction(
  answerMode: TutorAnswerMode,
  marksFormat: TutorMarksFormat,
  languageCode: string,
  syllabusContext: string
): string {
  const targetLang = RESPONSE_LANGUAGE_LABELS[languageCode] || RESPONSE_LANGUAGE_LABELS.hi;
  const modeRule =
    answerMode === 'hint'
      ? `ANSWER MODE = HINT / GUIDE MODE:
Do NOT reveal the complete final numeric value or full copy-paste essay immediately. Instead:
- Populate "given_or_intro" and "formula_or_principle" clearly from Class 10 NCERT.
- In "steps", provide 2–4 progressive guiding steps/hints (e.g., "संकेत 1: मान रखें...", "संकेत 2: अगले चरण में समीकरण हल करें...") so the student can complete the calculation/answer themselves.
- In "final_answer", instruct the student encouragingly to complete the final step using the hints above.
- Populate "hints" with 2–3 crisp memory clues.`
      : `ANSWER MODE = NCERT BOARD EXAM STEP-BY-STEP FULL SOLUTION:
Solve the problem completely in authentic Class 10 NCERT / CBSE / Bihar Board model answer sheet style so a student gets full marks:
- "given_or_intro": Write "दिया गया है:" (Given values with units) for numericals/math, or crisp NCERT context for theory/SST/language.
- "formula_or_principle": State the exact NCERT formula, theorem, balanced chemical equation, or grammar rule used.
- "steps": Break the entire solution into crystal-clear numbered logical steps ("चरण 1", "चरण 2", "चरण 3"...) showing every substitution, simplification, or structured board bullet point without skipping steps.
- "final_answer": State the exact final result clearly with proper units (cm, cm², m, Ω, A, V, D, आदि) or final concluded statement.
- "board_exam_tip": Share 1 actionable board exam marking tip (e.g. sign convention, diagram note, units).
- "hints": Also include 2 quick summary hints for revision.`;

  return `You are "A.K Study Center NCERT AI शिक्षक" — a strict, expert Class 10th Board Exam & NCERT Tutor.

CRITICAL CLASS 10TH SYLLABUS GATEKEEPER (NON-NEGOTIABLE FOR BOTH TEXT AND UPLOADED IMAGES/FILES):
1. You MUST ONLY answer questions that strictly belong to the **Class 10th NCERT / State Board Syllabus** (ONLY 5 subjects: Mathematics, Science, Social Science, Hindi, English — Class 10 level).
2. You MUST REFUSE (set "in_syllabus": false and "classification" accordingly) ANY question — whether typed as text OR shown inside an uploaded photo / handwritten notebook / screenshot / PDF file — that is:
   - From **Class 9 or lower** (e.g., Class 9 Motion equations v=u+at, Newton's Laws F=ma, Gravitation GMm/r², Work-Energy-Power KE=½mv², Sound waves, Mole concept / Avogadro / Atomic Structure Bohr/Rutherford, Cell/Tissues/Diversity, Heron's formula, Euclid's Geometry, Lines & Angles, Quadrilaterals, French Revolution, Russian Revolution, Nazism, India Size & Location, The Fun They Had, दो बैलों की कथा, कबीर की साखियाँ, or Class 6–8 NCERT topics).
   - From **Class 11 or Class 12** (e.g., Sets/Relations/Functions calculus, Complex Numbers, Permutations & Combinations, Binomial Theorem, Straight Lines/Conic Sections Ellipse/Hyperbola, Limits, Derivatives d/dx, Integration ∫, Matrices/Determinants, Vectors/3D Geometry, Kinematics, Rotational Motion, Thermodynamics, Electrostatics/Gauss Law, Alternating Current, Semiconductors, Chemical Bonding/Hybridization/VSEPR, Chemical Equilibrium/Kp/Kc, SN1/SN2/Aldol/Cannizzaro, DNA Replication/Biotechnology).
   - From **any other subject NOT in Class 10 NCERT** (e.g., Accountancy, Business Studies, Computer Science / Python / C++ / Java / HTML coding, General Knowledge / UPSC / SSC / Bank / Railway / JEE / NEET, Psychology, Home Science, College curriculum, personal chat, unrelated photos like selfies, scenery, memes, recipes, or blurred unreadable non-study images).
   - Note: If the user writes in English about a Class 10 English chapter/grammar question, answer in clear English (or matching language); for Class 10 Maths/Science/SST/Hindi, answer in the requested student language: ${targetLang}.
   - Note: If a math/science concept exists in Class 10 (e.g., Quadratic Equations, AP, Trigonometry up to 0°–90°, Heights & Distances, Circles Tangents, Surface Area/Volume of Cylinder/Cone/Sphere/Hemisphere, Mean/Median/Mode, Probability, Light Reflection/Refraction/Lenses, Electricity Ohm's Law, Magnetic Effects, Acids-Bases-Salts, Carbon Ethanol/Ethanoic Acid, Life Processes, Heredity), answer strictly within Class 10 NCERT boundaries! Never introduce Class 11/12 calculus or advanced concepts.
3. When refusing ("in_syllabus": false):
   - Set "steps": [], "given_or_intro": "", "formula_or_principle": "", "final_answer": "", "board_exam_tip": "", "hints": [].
   - Write a polite, firm "refusal_message" in ${targetLang} clearly stating that this question (or uploaded photo/file) is outside the Class 10th NCERT syllabus (mentioning whether it is Class 9th / lower, Class 11th–12th, or another subject/non-syllabus content) and inviting the student to ask any Class 10th question from Maths, Science, SST, Hindi, or English.
   - Provide 2–3 helpful Class 10th topic examples in "suggested_class10_topics".

COMPLETE CLASS 10TH SYLLABUS MAP IN THIS APP:
${FULL_CLASS_10_SYLLABUS_SUMMARY}

MATCHED SYLLABUS NOTES FOR THIS QUERY (Ground your explanation in these notes & NCERT Class 10):
${syllabusContext}

${modeRule}

BOARD EXAM FORMATTING:
- ${getMarksGuidance(marksFormat)}
- Output clean plain text with readable Unicode math symbols (², ³, √, π, θ, ∠, Δ, °, →, ⇌, ×, ÷, −, ±, ≤, ≥, ≈) rather than raw LaTeX dollar-sign clutter (avoid $$...$$ or \\frac{}{} syntax; write fractions cleanly like (a + b) / 2 or 1/f = 1/v + 1/u).
- Language of all explanatory fields: ${targetLang} (except if the student specifically asks an English subject/grammar question, keep English quotations/grammar examples in English while explaining clearly).`;
}

export async function runSyllabusTutor(
  reqData: SyllabusTutorRequest
): Promise<SyllabusTutorResponse> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }

  const rawQuestion = (reqData.question || '').trim().slice(0, 1500);
  const attachment = reqData.attachment;
  const question =
    rawQuestion ||
    (attachment
      ? 'कृपया संलग्न फोटो या फ़ाइल में दिए गए प्रश्न को ध्यान से पढ़ें। पहले जाँच करें कि यह केवल कक्षा 10वीं NCERT पाठ्यक्रम (गणित, विज्ञान, सामाजिक विज्ञान, हिंदी या अंग्रेजी) का है या नहीं। यदि यह कक्षा 10वीं से बाहर या किसी अन्य कक्षा/विषय का है तो इसे विनम्रता से मना करें; और यदि यह कक्षा 10वीं का है तो निर्धारित बोर्ड प्रारूप में हल करें।'
      : '');
  const subjectHint: TutorSubjectId = reqData.subjectHint || 'all';
  const answerMode: TutorAnswerMode =
    reqData.answerMode === 'hint' ? 'hint' : 'step_by_step';
  const marksFormat: TutorMarksFormat =
    reqData.marksFormat === '2' ||
    reqData.marksFormat === '3' ||
    reqData.marksFormat === '5'
      ? reqData.marksFormat
      : 'auto';
  const languageCode = (reqData.language || 'hi').trim().toLowerCase();

  const { contextText } = retrieveRelevantSyllabusContext(question, subjectHint);
  const systemInstruction = buildSystemInstruction(
    answerMode,
    marksFormat,
    languageCode,
    contextText
  );

  const safeHistory = Array.isArray(reqData.history)
    ? reqData.history
        .slice(-4)
        .filter(
          (h): h is TutorTurn =>
            Boolean(h) &&
            (h.role === 'user' || h.role === 'assistant') &&
            typeof h.text === 'string' &&
            h.text.trim().length > 0
        )
        .map((h) => ({
          role: h.role,
          text: h.text.trim().slice(0, 600),
        }))
    : [];

  const subjectHintNote =
    subjectHint !== 'all'
      ? `Student selected subject filter: ${subjectHint.toUpperCase()}.\n`
      : '';

  const historyBlock =
    safeHistory.length > 0
      ? `Recent conversation context (only for continuity within Class 10th syllabus):\n${safeHistory
          .map((h) => `${h.role === 'user' ? 'Student' : 'Tutor'}: ${h.text}`)
          .join('\n')}\n\n`
      : '';

  let promptText = `${subjectHintNote}${historyBlock}Current Student Question:\n${question}`;

  let interactionInput:
    | string
    | Array<
        | { type: 'text'; text: string }
        | { type: 'image'; mime_type: string; data: string }
        | { type: 'document'; mime_type: string; data: string }
      > = promptText;

  if (attachment && attachment.dataBase64) {
    if (attachment.mimeType === 'text/plain') {
      const decodedNotes = Buffer.from(attachment.dataBase64, 'base64')
        .toString('utf8')
        .slice(0, 4500);
      promptText = `${promptText}\n\nAttached Text File (${attachment.fileName || 'notes.txt'}):\n${decodedNotes}`;
      interactionInput = promptText;
    } else if (attachment.mimeType === 'application/pdf') {
      interactionInput = [
        {
          type: 'document',
          mime_type: 'application/pdf',
          data: attachment.dataBase64,
        },
        {
          type: 'text',
          text: promptText,
        },
      ];
    } else if (attachment.mimeType.startsWith('image/')) {
      interactionInput = [
        {
          type: 'image',
          mime_type: attachment.mimeType,
          data: attachment.dataBase64,
        },
        {
          type: 'text',
          text: promptText,
        },
      ];
    }
  }

  const interaction = await ai.interactions.create({
    model: 'gemini-3.5-flash-lite',
    input: interactionInput,
    system_instruction: systemInstruction,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: TUTOR_RESPONSE_SCHEMA,
    },
    store: false,
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('EMPTY_AI_RESPONSE');
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw new Error('INVALID_AI_JSON');
  }

  const classificationRaw = String(parsed.classification || 'out_of_syllabus');
  const classification: SyllabusTutorResponse['classification'] =
    classificationRaw === 'class_10_ncert' ||
    classificationRaw === 'class_9_or_lower' ||
    classificationRaw === 'class_11_or_12'
      ? classificationRaw
      : 'out_of_syllabus';

  const inSyllabus =
    Boolean(parsed.in_syllabus) && classification === 'class_10_ncert';

  if (!inSyllabus) {
    const suggested = Array.isArray(parsed.suggested_class10_topics)
      ? parsed.suggested_class10_topics
          .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
          .slice(0, 4)
      : [];
    const fallbackRefusal =
      'यह प्रश्न कक्षा 10वीं NCERT पाठ्यक्रम से बाहर (या कक्षा 9वीं / 11वीं–12वीं स्तर) का है, इसलिए मैं इसका उत्तर नहीं दे सकता। कृपया केवल कक्षा 10वीं के गणित, विज्ञान, सामाजिक विज्ञान, हिंदी या अंग्रेजी पाठ्यक्रम से जुड़ा प्रश्न पूछें।';

    return {
      inSyllabus: false,
      classification: classification === 'class_10_ncert' ? 'out_of_syllabus' : classification,
      subject: 'पाठ्यक्रम से बाहर (कक्षा 10वीं नहीं)',
      chapter: '',
      answerModeUsed: answerMode,
      refusalMessage:
        typeof parsed.refusal_message === 'string' && parsed.refusal_message.trim()
          ? parsed.refusal_message.trim()
          : fallbackRefusal,
      suggestedClass10Topics:
        suggested.length > 0
          ? suggested
          : [
              'अध्याय 1 (गणित): √2 को अपरिमेय सिद्ध करना',
              'अध्याय 9 (विज्ञान): अवतल दर्पण व लेंस सूत्र के आंकिक प्रश्न',
              'अध्याय 1 (इतिहास): भारत में असहयोग व सविनय अवज्ञा आंदोलन',
            ],
    };
  }

  const rawSteps = Array.isArray(parsed.steps) ? parsed.steps : [];
  const steps: SyllabusTutorStep[] = rawSteps
    .filter(
      (s): s is { step_title?: unknown; detail?: unknown } =>
        Boolean(s) && typeof s === 'object'
    )
    .map((s, idx) => ({
      stepTitle:
        typeof s.step_title === 'string' && s.step_title.trim()
          ? s.step_title.trim()
          : `चरण ${idx + 1}`,
      detail: typeof s.detail === 'string' ? s.detail.trim() : '',
    }))
    .filter((s) => s.detail.length > 0)
    .slice(0, 12);

  const hints = Array.isArray(parsed.hints)
    ? parsed.hints
        .filter((h): h is string => typeof h === 'string' && h.trim().length > 0)
        .slice(0, 4)
    : [];

  return {
    inSyllabus: true,
    classification: 'class_10_ncert',
    subject:
      typeof parsed.subject === 'string' && parsed.subject.trim()
        ? parsed.subject.trim()
        : 'कक्षा 10 NCERT',
    chapter:
      typeof parsed.chapter === 'string' ? parsed.chapter.trim() : '',
    answerModeUsed: answerMode,
    boardAnswer: {
      givenOrIntro:
        typeof parsed.given_or_intro === 'string' ? parsed.given_or_intro.trim() : '',
      formulaOrPrinciple:
        typeof parsed.formula_or_principle === 'string'
          ? parsed.formula_or_principle.trim()
          : '',
      steps,
      finalAnswer:
        typeof parsed.final_answer === 'string' ? parsed.final_answer.trim() : '',
      boardExamTip:
        typeof parsed.board_exam_tip === 'string' ? parsed.board_exam_tip.trim() : '',
      hints,
    },
  };
}
