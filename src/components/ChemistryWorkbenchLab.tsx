import { useMemo, useState } from 'react';
import {
  Atom,
  CheckCircle2,
  Flame,
  FlaskConical,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { playQuizTone } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';

type ChemSubMode = 'workbench' | 'elements' | 'ph';

type ElementKey =
  | 'Na'
  | 'Zn'
  | 'Fe'
  | 'Mg'
  | 'Cu'
  | 'Au'
  | 'N2'
  | 'C'
  | 'CaCO3'
  | 'FeSO4'
  | 'PbNO3';

type ReagentKey = 'hcl' | 'water' | 'cuso4' | 'air-heat' | 'h2-catalyst';

interface ChemElementCard {
  id: ElementKey;
  symbol: string;
  atomicNo: string;
  name: string;
  category: string;
  appearance: string;
  swatch: string;
  sampleColor: string;
  uses: string;
  reactivity: string;
}

interface ReagentOption {
  id: ReagentKey;
  name: string;
  formula: string;
  liquidColor: string;
}

interface ReactionOutcome {
  happens: boolean;
  requiresBurner: boolean;
  equation: string;
  reactionType: string;
  gasFormula: string;
  gasName: string;
  gasColor: string;
  solutionAfterColor: string;
  precipitateText: string;
  popTestResult: string;
  limeWaterResult: string;
  litmusResult: string;
  explanation: string;
}

const LAB_ELEMENTS: ChemElementCard[] = [
  {
    id: 'Na',
    symbol: 'Na',
    atomicNo: '11',
    name: 'सोडियम',
    category: 'क्षार धातु (अत्यधिक क्रियाशील)',
    appearance: 'चाँदी जैसा मुलायम ठोस (केरोसीन में सुरक्षित)',
    swatch: '#E2E8F0',
    sampleColor: '#CBD5E1',
    uses: 'नमक (NaCl), बेकिंग सोडा, सोडियम वाष्प लैंप',
    reactivity: 'अत्यंत तीव्र · ठंडे जल से भी विस्फोटक अभिक्रिया',
  },
  {
    id: 'Au',
    symbol: 'Au',
    atomicNo: '79',
    name: 'गोल्ड (सोना)',
    category: 'उत्कृष्ट / अक्रिय धातु',
    appearance: 'चमकदार पीला ठोस',
    swatch: '#FACC15',
    sampleColor: '#EAB308',
    uses: 'आभूषण, इलेक्ट्रॉनिक संपर्क, केवल एक्वा-रेजिया में घुलता है',
    reactivity: 'अत्यंत कम · जल, वायु या तनु HCl से कोई अभिक्रिया नहीं',
  },
  {
    id: 'N2',
    symbol: 'N₂',
    atomicNo: '7',
    name: 'नाइट्रोजन',
    category: 'अधातु (त्रिक सहसंयोजक बंध)',
    appearance: 'रंगहीन, गंधहीन निष्क्रिय गैस (वायु में 78%)',
    swatch: '#38BDF8',
    sampleColor: '#7DD3FC',
    uses: 'उर्वरक (अमोनिया), चिप्स पैकेट में ऑक्सीकरण रोकने हेतु',
    reactivity: 'कमरे के ताप पर निष्क्रिय · उच्च ताप व Fe उत्प्रेरक से NH₃ बनता है',
  },
  {
    id: 'Zn',
    symbol: 'Zn',
    atomicNo: '30',
    name: 'जिंक (जस्ता)',
    category: 'संक्रमण धातु',
    appearance: 'नीला-सफेद दानेदार ठोस',
    swatch: '#94A3B8',
    sampleColor: '#94A3B8',
    uses: 'गैल्वनीकरण (लोहे को जंग से बचाना), शुष्क सेल',
    reactivity: 'मध्यम तीव्र · तनु HCl व CuSO₄ दोनों से क्रिया',
  },
  {
    id: 'Fe',
    symbol: 'Fe',
    atomicNo: '26',
    name: 'आयरन (लोहा)',
    category: 'संक्रमण धातु',
    appearance: 'भूरा-धूसर चुंबकीय ठोस (कील)',
    swatch: '#71717A',
    sampleColor: '#78716C',
    uses: 'इस्पात निर्माण, हीमोग्लोबिन, अमोनिया निर्माण में उत्प्रेरक',
    reactivity: 'मध्यम · CuSO₄ से ताँबे को विस्थापित करता है',
  },
  {
    id: 'Mg',
    symbol: 'Mg',
    atomicNo: '12',
    name: 'मैग्नीशियम',
    category: 'क्षारीय मृदा धातु',
    appearance: 'चमकदार सफेद रिबन',
    swatch: '#F8FAFC',
    sampleColor: '#E2E8F0',
    uses: 'आतिशबाजी (चमकदार श्वेत लौ), मिल्क ऑफ मैग्नीशिया',
    reactivity: 'तीव्र · ऑक्सीजन में जलकर श्वेत MgO राख बनाता है',
  },
  {
    id: 'Cu',
    symbol: 'Cu',
    atomicNo: '29',
    name: 'कॉपर (ताँबा)',
    category: 'संक्रमण धातु',
    appearance: 'लाल-भूरा चमकदार ठोस',
    swatch: '#EA580C',
    sampleColor: '#C2410C',
    uses: 'विद्युत तार, बर्तन, पीतल व काँसा मिश्रधातु',
    reactivity: 'कम · तनु HCl से H₂ विस्थापित नहीं कर सकता; गर्म करने पर काला CuO बनता है',
  },
  {
    id: 'C',
    symbol: 'C',
    atomicNo: '6',
    name: 'कार्बन (कोयला)',
    category: 'अधातु',
    appearance: 'काला ठोस (ग्रेफाइट / चारकोल)',
    swatch: '#27272A',
    sampleColor: '#3F3F46',
    uses: 'ईंधन, हीरा व ग्रेफाइट अपररूप, कार्बनिक यौगिक',
    reactivity: 'बर्नर ताप पर O₂ में जलकर CO₂ गैस बनाता है',
  },
  {
    id: 'CaCO3',
    symbol: 'CaCO₃',
    atomicNo: 'यौगिक',
    name: 'संगमरमर / कैल्शियम कार्बोनेट',
    category: 'धातु कार्बोनेट लवण',
    appearance: 'सफेद चूर्ण / संगमरमर के टुकड़े',
    swatch: '#F1F5F9',
    sampleColor: '#E2E8F0',
    uses: 'सीमेंट, चाक, बिना बुझा चूना (CaO) बनाने में',
    reactivity: 'तनु HCl या गर्म करने पर तेज CO₂ गैस निकलती है',
  },
  {
    id: 'FeSO4',
    symbol: 'FeSO₄',
    atomicNo: 'यौगिक',
    name: 'फेरस सल्फेट क्रिस्टल',
    category: 'सल्फेट लवण (हरा कसीस)',
    appearance: 'हल्के हरे रंग के क्रिस्टल',
    swatch: '#4ADE80',
    sampleColor: '#4ADE80',
    uses: 'ऊष्मीय अपघटन प्रयोग (NCERT अध्याय 1)',
    reactivity: 'गर्म करने पर लाल-भूरा Fe₂O₃ तथा SO₂ + SO₃ गैस बनती है',
  },
  {
    id: 'PbNO3',
    symbol: 'Pb(NO₃)₂',
    atomicNo: 'यौगिक',
    name: 'लेड नाइट्रेट',
    category: 'नाइट्रेट लवण',
    appearance: 'सफेद क्रिस्टलीय चूर्ण',
    swatch: '#E4E4E7',
    sampleColor: '#F4F4F5',
    uses: 'ऊष्मीय अपघटन में भूरी NO₂ गैस परीक्षण',
    reactivity: 'बर्नर से गर्म करने पर लाल-भूरी NO₂ व O₂ गैस निकलती है',
  },
];

const EXTRA_PERIODIC_ELEMENTS = [
  { symbol: 'H', atomicNo: '1', name: 'हाइड्रोजन', group: 'अधातु गैस', note: 'सबसे हल्की गैस, पॉप ध्वनि के साथ जलती है।' },
  { symbol: 'O', atomicNo: '8', name: 'ऑक्सीजन', group: 'अधातु गैस', note: 'दहन में सहायक, सुलगती तीली को तेज जलाती है।' },
  { symbol: 'Al', atomicNo: '13', name: 'ऐलुमिनियम', group: 'धातु (उभयधर्मी)', note: 'Al₂O₃ उभयधर्मी ऑक्साइड बनाता है।' },
  { symbol: 'S', atomicNo: '16', name: 'सल्फर (गंधक)', group: 'पीली अधातु', note: 'जलकर अम्लीय SO₂ गैस बनाता है।' },
  { symbol: 'Cl', atomicNo: '17', name: 'क्लोरीन', group: 'हैलोजन गैस', note: 'विरंजक चूर्ण (CaOCl₂) व कीटाणुनाशक में प्रयुक्त।' },
  { symbol: 'Ag', atomicNo: '47', name: 'चाँदी (सिल्वर)', group: 'उत्कृष्ट धातु', note: 'विद्युत की सर्वोत्तम चालक; सल्फर से काली पड़ती है।' },
];

const REAGENT_OPTIONS: ReagentOption[] = [
  { id: 'hcl', name: 'तनु हाइड्रोक्लोरिक अम्ल', formula: 'तनु HCl', liquidColor: '#BAE6FD' },
  { id: 'water', name: 'ठंडा जल', formula: 'H₂O', liquidColor: '#38BDF8' },
  { id: 'cuso4', name: 'कॉपर सल्फेट विलयन', formula: 'CuSO₄ (नीला)', liquidColor: '#2563EB' },
  { id: 'air-heat', name: 'शुष्क वायु / तापन', formula: 'वायु + Δ', liquidColor: '#18181B' },
  { id: 'h2-catalyst', name: 'हाइड्रोजन + Fe उत्प्रेरक', formula: 'H₂ / Fe', liquidColor: '#1E293B' },
];

const LAB_APPARATUS = [
  { name: 'परखनली (Test Tube)', role: 'रासायनिक अभिक्रिया कराने और छोटे नमूनों को गर्म करने का काँच पात्र।' },
  { name: 'रिटोर्ट स्टैंड (Retort Stand)', role: 'क्लैंप की सहायता से परखनली को सुरक्षित ऊँचाई पर सीधा पकड़े रखने का स्टैंड।' },
  { name: 'बुनसन बर्नर (Bunsen Burner)', role: 'ऊष्मीय अपघटन व दहन अभिक्रियाओं हेतु नियंत्रित नीली लौ प्रदान करता है।' },
  { name: 'निकास नली (Delivery Tube)', role: 'परखनली में बनी गैस को दूसरी परखनली या चूने के पानी तक पहुँचाती है।' },
  { name: 'गैस जार / संग्राहक नली', role: 'निकलने वाली गैस (H₂, CO₂, NO₂, NH₃) को एकत्रित कर रंग व परीक्षण दिखाती है।' },
  { name: 'बीकर व ड्रॉपर (Beaker & Dropper)', role: 'अम्ल या विलयन को मापकर बूँद-बूँद परखनली में डालने के लिए उपयोगी।' },
];

const PH_PRESETS = [
  { label: 'सांद्र HCl', ph: 1.0 },
  { label: 'नींबू रस', ph: 2.2 },
  { label: 'शुद्ध जल', ph: 7.0 },
  { label: 'बेकिंग सोडा', ph: 8.5 },
  { label: 'NaOH विलयन', ph: 13.5 },
];

const PH_COLORS = [
  '#DC2626', '#EA580C', '#F59E0B', '#EAB308', '#84CC16',
  '#22C55E', '#10B981', '#14B8A6', '#06B6D4', '#0EA5E9',
  '#3B82F6', '#6366F1', '#7C3AED', '#9333EA', '#7E22CE',
];

function resolveReaction(
  el: ElementKey,
  reagent: ReagentKey,
  burnerOn: boolean
): ReactionOutcome {
  // Gold (Au) — Noble metal
  if (el === 'Au') {
    return {
      happens: false,
      requiresBurner: false,
      equation: 'Au + अभिकर्मक → कोई अभिक्रिया नहीं (उत्कृष्ट धातु)',
      reactionType: 'अक्रिय / अभिक्रिया नहीं',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'कोई गैस नहीं निकलती',
      gasColor: 'transparent',
      solutionAfterColor: REAGENT_OPTIONS.find((r) => r.id === reagent)?.liquidColor || '#38BDF8',
      precipitateText: 'सोना (Au) बिना किसी बदलाव के चमकदार पीला रहता है।',
      popTestResult: 'तीली में कोई पॉप आवाज नहीं — हाइड्रोजन गैस नहीं बनी।',
      limeWaterResult: 'चूने का पानी बिल्कुल साफ रहता है (CO₂ अनुपस्थित)।',
      litmusResult: 'लिटमस पेपर के रंग में कोई बदलाव नहीं।',
      explanation:
        'गोल्ड (Au) सक्रियता श्रेणी में सबसे नीचे स्थित उत्कृष्ट धातु है। यह न तो जल से, न ही तनु HCl और न CuSO₄ से अभिक्रिया करता है (यह केवल 3:1 सांद्र HCl + HNO₃ यानी अम्लराज में घुलता है)।',
    };
  }

  // Sodium (Na)
  if (el === 'Na' && reagent === 'water') {
    return {
      happens: true,
      requiresBurner: false,
      equation: '2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)↑ + ऊष्मा',
      reactionType: 'ऊष्माक्षेपी विस्थापन अभिक्रिया',
      gasFormula: 'H₂',
      gasName: 'हाइड्रोजन गैस (H₂)',
      gasColor: '#E0F2FE',
      solutionAfterColor: '#60A5FA',
      precipitateText: 'क्षारीय NaOH विलयन बनता है व ऊष्मा से H₂ जलने लगती है।',
      popTestResult: 'जलती तीली ले जाने पर तेज "पॉप (Pop)" ध्वनि के साथ नीली लौ जलती है!',
      limeWaterResult: 'चूने के पानी में कोई दूधियापन नहीं।',
      litmusResult: 'बना हुआ NaOH विलयन लाल लिटमस को नीला (क्षारीय) कर देता है।',
      explanation:
        'सोडियम (Na) अत्यंत अभिक्रियाशील धातु है जो ठंडे जल के साथ तुरंत तीव्र ऊष्माक्षेपी अभिक्रिया कर हाइड्रोजन गैस मुक्त करती है।',
    };
  }
  if (el === 'Na' && reagent === 'hcl') {
    return {
      happens: true,
      requiresBurner: false,
      equation: '2Na(s) + 2HCl(aq) → 2NaCl(aq) + H₂(g)↑ + तीव्र ऊष्मा',
      reactionType: 'तीव्र अम्ल-धातु विस्थापन',
      gasFormula: 'H₂',
      gasName: 'हाइड्रोजन गैस (H₂)',
      gasColor: '#E0F2FE',
      solutionAfterColor: '#BAE6FD',
      precipitateText: 'सोडियम क्लोराइड (NaCl) लवण विलयन बनता है।',
      popTestResult: 'तेज पॉप (Pop) ध्वनि के साथ H₂ गैस की पुष्टि होती है।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'लवण उदासीन (NaCl) बनता है।',
      explanation:
        'सोडियम अम्ल से हाइड्रोजन को अत्यंत विस्फोटक गति से विस्थापित कर H₂ गैस मुक्त करता है।',
    };
  }
  if (el === 'Na' && reagent === 'air-heat') {
    return {
      happens: true,
      requiresBurner: false,
      equation: '4Na(s) + O₂(g) → 2Na₂O(s)  (सुनहरी-पीली लौ)',
      reactionType: 'संयोजन / ऑक्सीकरण अभिक्रिया',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'ठोस सोडियम ऑक्साइड धुआँ',
      gasColor: '#FDE68A',
      solutionAfterColor: '#18181B',
      precipitateText: 'सफेद Na₂O राख बनती है और पीली लौ दिखती है।',
      popTestResult: 'गैस उत्पाद नहीं (पॉप ध्वनि नहीं)।',
      limeWaterResult: 'कोई दूधियापन नहीं।',
      litmusResult: 'Na₂O को जल में घोलने पर लाल लिटमस नीला (क्षारीय) होता है।',
      explanation:
        'सोडियम हवा की ऑक्सीजन से भी तेजी से क्रिया कर लेता है, इसलिए इसे केरोसीन तेल में डुबोकर रखा जाता है।',
    };
  }

  // Zinc (Zn)
  if (el === 'Zn' && reagent === 'hcl') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
      reactionType: 'एकल विस्थापन (धातु + अम्ल)',
      gasFormula: 'H₂',
      gasName: 'हाइड्रोजन गैस (H₂)',
      gasColor: '#E0F2FE',
      solutionAfterColor: '#CBD5E1',
      precipitateText: 'जस्ते के दानों पर तेजी से रंगहीन बुलबुले बनते हैं।',
      popTestResult: 'जलती माचिस के पास लाने पर "पॉप" ध्वनि आती है — H₂ प्रमाणित!',
      limeWaterResult: 'चूने का पानी साफ रहता है।',
      litmusResult: 'उदासीन गैस — लिटमस अपरिवर्तित।',
      explanation:
        'सक्रियता श्रेणी में Zn, हाइड्रोजन से ऊपर है; इसलिए यह तनु HCl से हाइड्रोजन गैस को विस्थापित कर जिंक क्लोराइड बनाता है।',
    };
  }
  if (el === 'Zn' && reagent === 'cuso4') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'Zn(s) + CuSO₄(aq, नीला) → ZnSO₄(aq, रंगहीन) + Cu(s, भूरा)',
      reactionType: 'विस्थापन अभिक्रिया',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'गैस नहीं (विलयन का रंग बदला)',
      gasColor: 'transparent',
      solutionAfterColor: '#E2E8F0',
      precipitateText: 'नीला रंग गायब होकर रंगहीन ZnSO₄ बनता है और लाल-भूरा ताँबा जमता है।',
      popTestResult: 'कोई गैस नहीं निकली।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'लिटमस पर कोई विशेष प्रभाव नहीं।',
      explanation:
        'जिंक ताँबे से अधिक अभिक्रियाशील है, इसलिए यह CuSO₄ विलयन से Cu को विस्थापित कर रंगहीन ZnSO₄ बना देता है।',
    };
  }

  // Iron (Fe)
  if (el === 'Fe' && reagent === 'cuso4') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'Fe(s) + CuSO₄(aq, नीला) → FeSO₄(aq, हल्का हरा) + Cu(s, लाल-भूरा)',
      reactionType: 'विस्थापन अभिक्रिया (NCERT प्रमुख प्रयोग)',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'गैस नहीं (नीला → हरा रंग परिवर्तन)',
      gasColor: 'transparent',
      solutionAfterColor: '#86EFAC',
      precipitateText: 'नीला CuSO₄ हल्का हरा FeSO₄ हो जाता है व लोहे पर भूरा Cu जम जाता है।',
      popTestResult: 'कोई गैस नहीं बनी।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'अपरिवर्तित।',
      explanation:
        'लोहा (Fe) ताँबे (Cu) से अधिक अभिक्रियाशील होने के कारण कॉपर सल्फेट से कॉपर को विस्थापित कर हरा फेरस सल्फेट बनाता है।',
    };
  }
  if (el === 'Fe' && reagent === 'hcl') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'Fe(s) + 2HCl(aq) → FeCl₂(aq, हल्का हरा) + H₂(g)↑',
      reactionType: 'विस्थापन अभिक्रिया',
      gasFormula: 'H₂',
      gasName: 'हाइड्रोजन गैस (H₂)',
      gasColor: '#E0F2FE',
      solutionAfterColor: '#86EFAC',
      precipitateText: 'हल्के हरे रंग का FeCl₂ विलयन व H₂ बुलबुले।',
      popTestResult: 'पॉप ध्वनि के साथ H₂ गैस की पुष्टि होती है!',
      limeWaterResult: 'कोई दूधियापन नहीं।',
      litmusResult: 'उदासीन गैस।',
      explanation:
        'आयरन तनु अम्ल से मध्यम गति से हाइड्रोजन गैस विस्थापित करता है।',
    };
  }

  // Magnesium (Mg)
  if (el === 'Mg' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: '2Mg + O₂ —(बर्नर ताप Δ आवश्यक)—→ 2MgO',
        reactionType: 'दहन हेतु बर्नर चालू करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बुनसन बर्नर जलाएँ (ON करें)',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'मैग्नीशियम रिबन जलाने के लिए नीचे से बर्नर ऑन करें।',
        popTestResult: 'प्रतिक्रिया प्रारंभ नहीं हुई।',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation:
          'मैग्नीशियम रिबन को वायु में जलाने (संयोजन अभिक्रिया) के लिए बुनसन बर्नर से प्रारंभिक ऊष्मा दें।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: '2Mg(s) + O₂(g) —(Δ)→ 2MgO(s, श्वेत चूर्ण)',
      reactionType: 'संयोजन व ऑक्सीकरण अभिक्रिया',
      gasFormula: 'श्वेत प्रकाश व धुआँ',
      gasName: 'चकाचौंध श्वेत लौ + MgO राख',
      gasColor: '#F8FAFC',
      solutionAfterColor: '#18181B',
      precipitateText: 'परखनली में सफेद मैग्नीशियम ऑक्साइड (MgO) राख बनती है।',
      popTestResult: 'कोई हाइड्रोजन गैस नहीं।',
      limeWaterResult: 'कोई CO₂ नहीं।',
      litmusResult: 'MgO को जल में घोलने पर लाल लिटमस नीला (क्षारीय ऑक्साइड) होता है।',
      explanation:
        'यह NCERT अध्याय 1 का प्रथम प्रयोग है: मैग्नीशियम रिबन चमकदार श्वेत लौ के साथ जलकर श्वेत MgO बनाता है।',
    };
  }
  if (el === 'Mg' && reagent === 'hcl') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)↑',
      reactionType: 'तीव्र धातु-अम्ल अभिक्रिया',
      gasFormula: 'H₂',
      gasName: 'हाइड्रोजन गैस (H₂)',
      gasColor: '#E0F2FE',
      solutionAfterColor: '#CBD5E1',
      precipitateText: 'तेज झाग के साथ हाइड्रोजन गैस निकलती है।',
      popTestResult: 'पॉप ध्वनि के साथ H₂ गैस की पुष्टि होती है!',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'उदासीन गैस।',
      explanation:
        'मैग्नीशियम बहुत क्रियाशील है और तनु अम्ल से तुरंत H₂ गैस मुक्त करता है।',
    };
  }

  // Copper (Cu)
  if (el === 'Cu' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: '2Cu + O₂ —(बर्नर Δ आवश्यक)—→ 2CuO (काला)',
        reactionType: 'तापन आवश्यक (बर्नर चालू करें)',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बुनसन बर्नर ऑन करें',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'ताँबे के ऑक्सीकरण के लिए बर्नर ऑन करें।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation: 'कमरे के ताप पर ताँबा वायु से क्रिया नहीं करता; गर्म करने पर काली CuO परत बनती है।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: '2Cu(s, भूरा) + O₂(g) —(Δ)→ 2CuO(s, काला कॉपर ऑक्साइड)',
      reactionType: 'उपचयन (ऑक्सीकरण) अभिक्रिया',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'काली CuO परत जमती है',
      gasColor: 'transparent',
      solutionAfterColor: '#18181B',
      precipitateText: 'चमकदार लाल-भूरे ताँबे पर काले रंग की कॉपर(II) ऑक्साइड परत बनती है।',
      popTestResult: 'कोई गैस नहीं।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'क्षारीय धातु ऑक्साइड।',
      explanation:
        'ताँबे को गर्म करने पर उस पर ऑक्सीजन जुड़ती है (उपचयन) जिससे काला CuO बनता है।',
    };
  }
  if (el === 'Cu' && (reagent === 'hcl' || reagent === 'water')) {
    return {
      happens: false,
      requiresBurner: false,
      equation: 'Cu + तनु HCl / H₂O → कोई अभिक्रिया नहीं',
      reactionType: 'सक्रियता श्रेणी से नीचे (अभिक्रिया नहीं)',
      gasFormula: 'कोई गैस नहीं',
      gasName: 'कोई गैस नहीं निकलती',
      gasColor: 'transparent',
      solutionAfterColor: REAGENT_OPTIONS.find((r) => r.id === reagent)?.liquidColor || '#38BDF8',
      precipitateText: 'ताँबा जल या तनु HCl से हाइड्रोजन विस्थापित नहीं कर पाता।',
      popTestResult: 'पॉप ध्वनि नहीं।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'कोई परिवर्तन नहीं।',
      explanation:
        'सक्रियता श्रेणी में Cu, हाइड्रोजन (H) से नीचे है; अतः यह तनु HCl या जल से H₂ गैस मुक्त नहीं कर सकता।',
    };
  }

  // Nitrogen (N2)
  if (el === 'N2' && reagent === 'h2-catalyst') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: 'N₂ + 3H₂ ⇌ 2NH₃  (Fe उत्प्रेरक + उच्च ताप Δ आवश्यक)',
        reactionType: 'हैबर प्रक्रम — बर्नर चालू करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बर्नर चालू कर अभिक्रिया शुरू करें',
        gasColor: 'transparent',
        solutionAfterColor: '#1E293B',
        precipitateText: 'नाइट्रोजन में मजबूत N≡N त्रिक बंध तोड़ने हेतु ताप आवश्यक है।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation:
          'नाइट्रोजन गैस सामान्य ताप पर निष्क्रिय रहती है; Fe उत्प्रेरक व उच्च ताप पर H₂ से जुड़कर अमोनिया (NH₃) बनाती है।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: 'N₂(g) + 3H₂(g) ⇌(Fe, Δ) 2NH₃(g) (अमोनिया गैस)',
      reactionType: 'संयोजन अभिक्रिया (हैबर प्रक्रम)',
      gasFormula: 'NH₃',
      gasName: 'तीखी गंध वाली अमोनिया गैस (NH₃)',
      gasColor: '#C4B5FD',
      solutionAfterColor: '#1E293B',
      precipitateText: 'तीखी गंध वाली क्षारीय अमोनिया गैस निकास नली से निकलती है।',
      popTestResult: 'NH₃ ज्वलनशील नहीं है (पॉप ध्वनि नहीं)।',
      limeWaterResult: 'चूने का पानी दूधिया नहीं होता।',
      litmusResult: 'गीले लाल लिटमस को नीला कर देती है (एकमात्र क्षारीय गैस)!',
      explanation:
        'नाइट्रोजन (N₂) और हाइड्रोजन (H₂) लोहे के उत्प्रेरक की उपस्थिति में गर्म करने पर अमोनिया (NH₃) गैस बनाती हैं।',
    };
  }
  if (el === 'N2') {
    return {
      happens: false,
      requiresBurner: false,
      equation: 'N₂(g) + सामान्य माध्यम → निष्क्रिय (N≡N त्रिक बंध)',
      reactionType: 'सामान्य परिस्थिति में अक्रिय गैस',
      gasFormula: 'N₂ (अपरिवर्तित)',
      gasName: 'कोई नई गैस नहीं (केवल H₂ + उत्प्रेरक के साथ अमोनिया बनाती है)',
      gasColor: 'transparent',
      solutionAfterColor: REAGENT_OPTIONS.find((r) => r.id === reagent)?.liquidColor || '#38BDF8',
      precipitateText: 'नाइट्रोजन सामान्य जल या अम्ल से अभिक्रिया नहीं करती।',
      popTestResult: 'कोई पॉप ध्वनि नहीं (यह दहन नहीं करती)।',
      limeWaterResult: 'कोई परिवर्तन नहीं।',
      litmusResult: 'लिटमस पर उदासीन।',
      explanation:
        'N₂ अणु में N≡N त्रिक सहसंयोजक बंध अत्यंत मजबूत होता है। प्रयोग करने के लिए "हाइड्रोजन + Fe उत्प्रेरक" चुनकर बर्नर चालू करें।',
    };
  }

  // Carbon (C)
  if (el === 'C' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: 'C(s) + O₂(g) —(दहन Δ आवश्यक)—→ CO₂(g)',
        reactionType: 'बर्नर चालू करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'कोयले के दहन हेतु बर्नर ऑन करें',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'दहन शुरू करने के लिए बर्नर ऑन करें।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation: 'कार्बन को ऑक्सीजन में जलाने पर CO₂ गैस बनती है।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: 'C(s) + O₂(g) —(Δ)→ CO₂(g)↑ + ऊष्मा',
      reactionType: 'दहन व संयोजन अभिक्रिया',
      gasFormula: 'CO₂',
      gasName: 'कार्बन डाइऑक्साइड गैस (CO₂)',
      gasColor: '#D4D4D8',
      solutionAfterColor: '#18181B',
      precipitateText: 'कार्बन लाल दहककर जलता है और CO₂ निकास नली में जाती है।',
      popTestResult: 'जलती माचिस की तीली को तुरंत बुझा देती है!',
      limeWaterResult: 'चूने के पानी [Ca(OH)₂] को दूधिया (CaCO₃) बना देती है!',
      litmusResult: 'गीला नीला लिटमस हल्का लाल (अम्लीय ऑक्साइड)।',
      explanation:
        'कोयले का दहन एक संयोजन व ऊष्माक्षेपी अभिक्रिया है जिससे CO₂ गैस बनती है।',
    };
  }

  // Calcium Carbonate (CaCO3)
  if (el === 'CaCO3' && reagent === 'hcl') {
    return {
      happens: true,
      requiresBurner: false,
      equation: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑',
      reactionType: 'कार्बोनेट + अम्ल अभिक्रिया',
      gasFormula: 'CO₂',
      gasName: 'कार्बन डाइऑक्साइड गैस (CO₂) — तेज बुदबुदाहट',
      gasColor: '#E4E4E7',
      solutionAfterColor: '#E2E8F0',
      precipitateText: 'संगमरमर में अम्ल डालने पर तेज फदफदाहट के साथ CO₂ गैस निकलती है।',
      popTestResult: 'जलती तीली पास लाने पर आग बुझ जाती है।',
      limeWaterResult: 'निकास नली से जाने पर चूने का पानी तुरंत दूधिया हो जाता है!',
      litmusResult: 'गीले नीले लिटमस को हल्का लाल कर देती है।',
      explanation:
        'धातु कार्बोनेट अम्लों से क्रिया करके लवण, जल और कार्बन डाइऑक्साइड (CO₂) गैस बनाते हैं।',
    };
  }
  if (el === 'CaCO3' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: 'CaCO₃(s) —(ऊष्मा Δ)—→ CaO(s) + CO₂(g)↑',
        reactionType: 'ऊष्मीय अपघटन — बर्नर चालू करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बर्नर चालू कर गर्म करें',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'चूना पत्थर को वियोजित करने हेतु बर्नर ऑन करें।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation: 'चूना पत्थर को तेज गर्म करने पर बिना बुझा चूना (CaO) और CO₂ बनते हैं।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: 'CaCO₃(s) —(Δ)→ CaO(s, बिना बुझा चूना) + CO₂(g)↑',
      reactionType: 'ऊष्मीय अपघटन (वियोजन) अभिक्रिया',
      gasFormula: 'CO₂',
      gasName: 'कार्बन डाइऑक्साइड गैस (CO₂)',
      gasColor: '#E4E4E7',
      solutionAfterColor: '#18181B',
      precipitateText: 'परखनली में सफेद CaO (सीमेंट उद्योग का आधार) शेष बचता है।',
      popTestResult: 'जलती तीली को बुझा देती है।',
      limeWaterResult: 'चूने का पानी दूधिया हो जाता है!',
      litmusResult: 'नीले लिटमस को हल्का लाल करती है।',
      explanation:
        'ऊष्मा द्वारा एकल अभिकारक CaCO₃ का दो सरल उत्पादों CaO और CO₂ में टूटना ऊष्मीय वियोजन है।',
    };
  }

  // Ferrous Sulphate (FeSO4)
  if (el === 'FeSO4' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: '2FeSO₄(s, हरा) —(बर्नर Δ)—→ Fe₂O₃(भूरा) + SO₂↑ + SO₃↑',
        reactionType: 'ऊष्मीय वियोजन — बर्नर ऑन करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बर्नर चालू करें',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'हरे फेरस सल्फेट क्रिस्टल को गर्म करने हेतु बर्नर ऑन करें।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation: 'बर्नर जलाते ही क्रिस्टल जल उड़कर सफेद होता है और फिर भूरे Fe₂O₃ व गंधक जैसी गंध वाली गैसें निकलती हैं।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: '2FeSO₄(s) —(Δ)→ Fe₂O₃(s, लाल-भूरा) + SO₂(g)↑ + SO₃(g)↑',
      reactionType: 'ऊष्मीय वियोजन अभिक्रिया',
      gasFormula: 'SO₂ + SO₃',
      gasName: 'जलते गंधक की गंध वाली SO₂ व SO₃ गैसें',
      gasColor: '#FDE047',
      solutionAfterColor: '#18181B',
      precipitateText: 'हरे क्रिस्टल लाल-भूरे फेरिक ऑक्साइड (Fe₂O₃) में बदल जाते हैं।',
      popTestResult: 'तीली को बुझा देती है (दहन समर्थक नहीं)।',
      limeWaterResult: 'SO₂ चूने के पानी को हल्का दूधिया कर सकती है।',
      litmusResult: 'गीले नीले लिटमस को तुरंत लाल (प्रबल अम्लीय गैसें) करती हैं!',
      explanation:
        'गर्म करने पर FeSO₄ टूटकर फेरिक ऑक्साइड और सल्फर डाइऑक्साइड/ट्राइऑक्साइड जैसी अम्लीय गैसें देता है।',
    };
  }

  // Lead Nitrate (Pb(NO3)2)
  if (el === 'PbNO3' && reagent === 'air-heat') {
    if (!burnerOn) {
      return {
        happens: false,
        requiresBurner: true,
        equation: '2Pb(NO₃)₂(s) —(बर्नर Δ)—→ 2PbO(s) + 4NO₂(g)↑ + O₂(g)↑',
        reactionType: 'ऊष्मीय वियोजन — बर्नर ऑन करें',
        gasFormula: 'प्रतीक्षारत',
        gasName: 'बर्नर चालू करें',
        gasColor: 'transparent',
        solutionAfterColor: '#18181B',
        precipitateText: 'लेड नाइट्रेट को गर्म करने के लिए बुनसन बर्नर ऑन करें।',
        popTestResult: '—',
        limeWaterResult: '—',
        litmusResult: '—',
        explanation: 'गर्म करते ही परखनली से लाल-भूरी NO₂ गैस का धुआँ निकलता है।',
      };
    }
    return {
      happens: true,
      requiresBurner: true,
      equation: '2Pb(NO₃)₂(s) —(Δ)→ 2PbO(s, पीला) + 4NO₂(g, भूरी)↑ + O₂(g)↑',
      reactionType: 'ऊष्मीय वियोजन अभिक्रिया',
      gasFormula: 'NO₂ + O₂',
      gasName: 'लाल-भूरी नाइट्रोजन डाइऑक्साइड (NO₂) व ऑक्सीजन (O₂)',
      gasColor: '#B45309',
      solutionAfterColor: '#18181B',
      precipitateText: 'परखनली की तली में पीला लेड ऑक्साइड (PbO) अवशेष बचता है।',
      popTestResult: 'साथ बनी O₂ के कारण सुलगती तीली फिर से चमक उठती है।',
      limeWaterResult: 'चूने का पानी दूधिया नहीं होता।',
      litmusResult: 'NO₂ अम्लीय है — गीले नीले लिटमस को लाल कर देती है!',
      explanation:
        'लेड नाइट्रेट को बर्नर पर गर्म करने से भूरी नाइट्रोजन डाइऑक्साइड (NO₂) और ऑक्सीजन (O₂) गैसें निकलती हैं।',
    };
  }

  // Fallback general combinations
  return {
    happens: false,
    requiresBurner: false,
    equation: `${LAB_ELEMENTS.find((e) => e.id === el)?.symbol} + ${
      REAGENT_OPTIONS.find((r) => r.id === reagent)?.formula
    } → सामान्य अवस्था में विशेष गैस/विस्थापन नहीं`,
    reactionType: 'कोई प्रमुख अभिक्रिया नहीं (अन्य उपयुक्त अभिकर्मक चुनें)',
    gasFormula: 'कोई गैस नहीं',
    gasName: 'कोई गैस नहीं निकलती',
    gasColor: 'transparent',
    solutionAfterColor: REAGENT_OPTIONS.find((r) => r.id === reagent)?.liquidColor || '#38BDF8',
    precipitateText:
      'इस संयोजन से कोई नई गैस नहीं बनी — तनु HCl, वायु + Δ, या CuSO₄ आज़माकर देखें।',
    popTestResult: 'कोई पॉप ध्वनि नहीं।',
    limeWaterResult: 'चूने का पानी साफ है।',
    litmusResult: 'कोई परिवर्तन नहीं।',
    explanation:
      'रासायनिक अभिक्रिया होने के लिए सही अभिकारक और आवश्यक ताप (जैसे Mg/C/Pb(NO₃)₂/FeSO₄ के लिए बर्नर Δ, या Zn/Na/CaCO₃ के लिए तनु HCl) चुनना आवश्यक है।',
  };
}

export function ChemistryWorkbenchLab({
  soundEffects = false,
}: {
  soundEffects?: boolean;
}) {
  const { tc } = useI18n();
  const [subMode, setSubMode] = useState<ChemSubMode>('workbench');

  // Reaction Workbench State
  const [selectedElement, setSelectedElement] = useState<ElementKey>('Zn');
  const [selectedReagent, setSelectedReagent] = useState<ReagentKey>('hcl');
  const [burnerOn, setBurnerOn] = useState<boolean>(false);
  const [activeGasTest, setActiveGasTest] = useState<
    'none' | 'pop' | 'lime' | 'litmus'
  >('none');

  // Student Gas Identification Practice
  const [practiceMode, setPracticeMode] = useState<boolean>(false);
  const [practiceGuess, setPracticeGuess] = useState<string | null>(null);

  // pH Scale State
  const [phValue, setPhValue] = useState<number>(2.2);

  const elInfo =
    LAB_ELEMENTS.find((e) => e.id === selectedElement) || LAB_ELEMENTS[0];
  const reagentInfo =
    REAGENT_OPTIONS.find((r) => r.id === selectedReagent) || REAGENT_OPTIONS[0];
  const outcome = useMemo(
    () => resolveReaction(selectedElement, selectedReagent, burnerOn),
    [selectedElement, selectedReagent, burnerOn]
  );

  const phProfile = useMemo(() => {
    if (phValue < 3.5) {
      return {
        nature: 'प्रबल अम्लीय (Strong Acid)',
        shortNature: 'प्रबल अम्ल',
        litmus: 'नीला → गहरा लाल',
        ionLevel: 'H⁺ आयन अत्यधिक उच्च',
        dailyContext:
          'हमारे उदर (पेट) में HCl का pH ≈ 1.2 होता है। pH 5.5 से कम होने पर दाँतों का इनेमल संक्षारित होने लगता है और वर्षा का pH 5.6 से कम हो तो उसे अम्लीय वर्षा कहते हैं।',
      };
    }
    if (phValue < 7) {
      return {
        nature: 'दुर्बल अम्लीय (Weak Acid)',
        shortNature: 'दुर्बल अम्ल',
        litmus: 'नीला → हल्का लाल',
        ionLevel: 'H⁺ > OH⁻ (अम्लीय)',
        dailyContext:
          'नींबू (2.2), सिरका (3.0) और टमाटर (4.2) दुर्बल अम्ल के उदाहरण हैं। मधुमक्खी का डंक भी मेथेनोइक अम्ल छोड़ता है।',
      };
    }
    if (phValue === 7) {
      return {
        nature: 'उदासीन विलयन (Neutral)',
        shortNature: 'उदासीन',
        litmus: 'कोई परिवर्तन नहीं',
        ionLevel: 'H⁺ = OH⁻ (संतुलित)',
        dailyContext:
          'शुद्ध आसुत जल तथा उदासीन लवण (जैसे NaCl विलयन) का pH ठीक 7.0 होता है। हमारा शरीर 7.0 से 7.8 pH परास के बीच कार्य करता है।',
      };
    }
    if (phValue <= 10.5) {
      return {
        nature: 'दुर्बल क्षारीय (Weak Base)',
        shortNature: 'दुर्बल क्षारक',
        litmus: 'लाल → हल्का नीला',
        ionLevel: 'OH⁻ > H⁺ (क्षारीय)',
        dailyContext:
          'बेकिंग सोडा (8.5) और मिल्क ऑफ मैग्नीशिया Mg(OH)₂ (pH ≈ 10) दुर्बल क्षारक हैं जो एसिडिटी को उदासीन करने हेतु ऐन्टैसिड के रूप में प्रयुक्त होते हैं।',
      };
    }
    return {
      nature: 'प्रबल क्षारीय (Strong Base)',
      shortNature: 'प्रबल क्षारक',
      litmus: 'लाल → गहरा नीला',
      ionLevel: 'OH⁻ आयन अत्यधिक उच्च',
      dailyContext:
        'सोडियम हाइड्रॉक्साइड (NaOH, pH ≈ 13.5–14) प्रबल क्षारक है जो फीनॉल्फथेलिन सूचक को तुरंत गुलाबी कर देता है।',
    };
  }, [phValue]);

  const loadExperimentPreset = (
    el: ElementKey,
    reag: ReagentKey,
    heat: boolean
  ) => {
    setSelectedElement(el);
    setSelectedReagent(reag);
    setBurnerOn(heat);
    setActiveGasTest('none');
    setPracticeGuess(null);
  };

  const practiceChoices = [
    { id: 'H₂', label: 'हाइड्रोजन (H₂)' },
    { id: 'CO₂', label: 'कार्बन डाइऑक्साइड (CO₂)' },
    { id: 'NO₂ + O₂', label: 'नाइट्रोजन डाइऑक्साइड (NO₂)' },
    { id: 'SO₂ + SO₃', label: 'सल्फर ऑक्साइड (SO₂/SO₃)' },
    { id: 'NH₃', label: 'अमोनिया (NH₃)' },
    { id: 'कोई गैस नहीं', label: 'कोई गैस नहीं / रंग परिवर्तन' },
  ];

  const isGuessCorrect =
    practiceGuess !== null && practiceGuess === outcome.gasFormula;

  return (
    <div className="space-y-6 mb-14">
      {/* Sub-mode Navigation */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-amber-400">
            {tc('रसायन विज्ञान प्रयोगशाला · उपकरण, तत्व एवं रासायनिक अभिक्रियाएँ')}
          </p>
          <p className="text-xs text-zinc-400 mt-0.5">
            {tc('परखनली, स्टैंड, बुनसन बर्नर और तत्वों को जोड़कर लाइव अभिक्रिया, गैस निर्माण व pH परीक्षण करें।')}
          </p>
        </div>

        <div
          className="flex flex-col sm:inline-flex sm:flex-row items-stretch sm:items-center gap-1.5 p-1 bg-zinc-950 border border-zinc-800 rounded-lg w-full sm:w-auto shrink-0"
          role="tablist"
          aria-label={tc('रसायन प्रयोग चुनें')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'workbench'}
            onClick={() => setSubMode('workbench')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-left sm:text-center whitespace-nowrap cursor-pointer ${
              subMode === 'workbench'
                ? 'ak-brand-btn text-white'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            {tc('अभिक्रिया व उपकरण लैब')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'elements'}
            onClick={() => setSubMode('elements')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-left sm:text-center whitespace-nowrap cursor-pointer ${
              subMode === 'elements'
                ? 'ak-brand-btn text-white'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            {tc('तत्व व उपकरण कोष')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'ph'}
            onClick={() => setSubMode('ph')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-left sm:text-center whitespace-nowrap cursor-pointer ${
              subMode === 'ph'
                ? 'ak-brand-btn text-white'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            {tc('pH स्केल रसायन लैब')}
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE CHEMICAL WORKBENCH */}
      {subMode === 'workbench' && (
        <div className="space-y-6">
          {/* Quick NCERT Experiments Strip */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-400 whitespace-nowrap">
                {tc('त्वरित प्रयोग:')}
              </span>
              <button
                type="button"
                onClick={() => loadExperimentPreset('Zn', 'hcl', false)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg cursor-pointer"
              >
                {tc('Zn + HCl (H₂ गैस)')}
              </button>
              <button
                type="button"
                onClick={() => loadExperimentPreset('CaCO3', 'hcl', false)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg cursor-pointer"
              >
                {tc('CaCO₃ + HCl (CO₂ गैस)')}
              </button>
              <button
                type="button"
                onClick={() => loadExperimentPreset('PbNO3', 'air-heat', true)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-amber-300 bg-amber-950/40 border border-amber-700/70 hover:border-amber-400 rounded-lg cursor-pointer"
              >
                {tc('Pb(NO₃)₂ तापन (भूरी NO₂)')}
              </button>
              <button
                type="button"
                onClick={() => loadExperimentPreset('N2', 'h2-catalyst', true)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-sky-300 bg-sky-950/40 border border-sky-700/70 hover:border-sky-400 rounded-lg cursor-pointer"
              >
                {tc('N₂ + H₂ (अमोनिया NH₃)')}
              </button>
              <button
                type="button"
                onClick={() => loadExperimentPreset('Au', 'hcl', false)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-yellow-300 bg-yellow-950/40 border border-yellow-700/70 hover:border-yellow-400 rounded-lg cursor-pointer"
              >
                {tc('गोल्ड (Au) परीक्षण')}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setPracticeMode((p) => !p);
                setPracticeGuess(null);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                practiceMode
                  ? 'bg-emerald-700 border-emerald-500 text-white'
                  : 'bg-zinc-950 border-zinc-700 text-zinc-200 hover:border-emerald-500'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{tc('अभ्यास चुनौती')}: {practiceMode ? tc('चालू') : tc('शुरू करें')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left SVG Apparatus Bench */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-300">
                  {tc('लाइव प्रयोगशाला बेंच · रिटोर्ट स्टैंड, परखनली, बर्नर व निकास नली')}
                </span>
                <span dir="ltr" className="text-xs font-mono font-semibold text-amber-400">
                  {elInfo.symbol} + {tc(reagentInfo.formula)} {burnerOn ? '+ Δ' : ''}
                </span>
              </div>

              <div dir="ltr">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
                role="img"
                aria-label={tc('रसायन विज्ञान उपकरण कार्यशाला: परखनली, स्टैंड, बुनसन बर्नर और गैस संग्रह नली')}
              >
                {/* Lab Workbench Tabletop */}
                <rect x="20" y="322" width="600" height="16" rx="4" fill="#27272A" />
                <line x1="20" y1="322" x2="620" y2="322" stroke="#52525B" strokeWidth="1.5" />

                {/* Retort Stand Base & Vertical Rod + Clamp */}
                <rect x="65" y="308" width="115" height="14" rx="3" fill="#52525B" />
                <rect x="85" y="45" width="9" height="265" rx="2" fill="#71717A" />
                <text x="89" y="36" textAnchor="middle" fontSize="10.5" fill="#A1A1AA">
                  {tc('स्टैंड')}
                </text>
                {/* Clamp Arm holding Test Tube */}
                <rect x="94" y="128" width="64" height="7" rx="2" fill="#94A3B8" />
                <rect x="155" y="122" width="44" height="19" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="3" />

                {/* Bunsen Burner under Main Test Tube */}
                <g
                  onClick={() => setBurnerOn((b) => !b)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect x="152" y="308" width="52" height="14" rx="3" fill="#52525B" />
                  <rect x="171" y="256" width="14" height="52" rx="2" fill="#94A3B8" />
                  <circle cx="178" cy="296" r="4" fill="#18181B" />
                  {burnerOn && (
                    <g>
                      <path
                        d="M 178 212 Q 194 236 178 256 Q 162 236 178 212 Z"
                        fill="#F97316"
                        fillOpacity="0.82"
                      />
                      <path
                        d="M 178 228 Q 186 242 178 256 Q 170 242 178 228 Z"
                        fill="#38BDF8"
                      />
                    </g>
                  )}
                  <text
                    x="178"
                    y="350"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={burnerOn ? '#FB923C' : '#A1A1AA'}
                  >
                    {tc('बुनसन बर्नर')} ({burnerOn ? tc('चालू') : tc('बंद')})
                  </text>
                </g>

                {/* Main Test Tube (परखनली 1) */}
                <g>
                  {/* Liquid / Solution inside Test Tube */}
                  {selectedReagent !== 'air-heat' && selectedReagent !== 'h2-catalyst' && (
                    <path
                      d="M 157 154 L 157 198 Q 157 220 177 220 Q 197 220 197 198 L 197 154 Z"
                      fill={outcome.solutionAfterColor}
                      fillOpacity="0.58"
                    />
                  )}
                  {/* Solid / Element Sample at Bottom */}
                  <rect
                    x="166"
                    y="204"
                    width="22"
                    height="11"
                    rx="4"
                    fill={elInfo.sampleColor}
                    stroke="#09090B"
                    strokeWidth="1"
                  />
                  {/* Evolving Gas Bubbles */}
                  {outcome.happens && outcome.gasColor !== 'transparent' && (
                    <g fill={outcome.gasColor} fillOpacity="0.85">
                      <circle cx="171" cy="188" r="2.8" />
                      <circle cx="182" cy="175" r="3.4" />
                      <circle cx="174" cy="160" r="3" />
                      <circle cx="184" cy="144" r="3.2" />
                      <circle cx="176" cy="116" r="3.5" />
                    </g>
                  )}
                  {/* Glass Body */}
                  <path
                    d="M 155 88 L 155 198 Q 155 223 177 223 Q 199 223 199 198 L 199 88"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                  />
                  {/* Rubber Cork + Delivery Tube */}
                  <rect x="155" y="76" width="44" height="14" rx="2" fill="#78350F" />
                  <text x="177" y="68" textAnchor="middle" fontSize="11" fill="#E4E4E7">
                    {tc('परखनली')} ({elInfo.symbol})
                  </text>
                </g>

                {/* Delivery Tube (निकास नली) to Secondary Collector */}
                <path
                  d="M 177 76 L 177 52 L 420 52 L 420 185"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 177 76 L 177 52 L 420 52 L 420 185"
                  fill="none"
                  stroke={
                    outcome.happens && outcome.gasColor !== 'transparent'
                      ? outcome.gasColor
                      : '#18181B'
                  }
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={outcome.happens ? '6 5' : undefined}
                />
                <text x="298" y="42" textAnchor="middle" fontSize="11" fill="#A1A1AA">
                  {tc('निकास नली (Delivery Tube)')}
                </text>

                {/* Secondary Collector / Test Tube 2 (गैस संग्रह व चूना जल पात्र) */}
                <g>
                  {/* Gas cloud inside jar */}
                  {outcome.happens && outcome.gasColor !== 'transparent' && (
                    <rect
                      x="384"
                      y="128"
                      width="72"
                      height="110"
                      rx="6"
                      fill={outcome.gasColor}
                      fillOpacity="0.28"
                    />
                  )}
                  {/* Liquid (Lime water when lime test is active, else water seal) */}
                  <rect
                    x="384"
                    y="238"
                    width="72"
                    height="80"
                    rx="4"
                    fill={
                      activeGasTest === 'lime' && outcome.gasFormula === 'CO₂'
                        ? '#F8FAFC'
                        : activeGasTest === 'lime'
                          ? '#E0F2FE'
                          : '#0EA5E9'
                    }
                    fillOpacity={
                      activeGasTest === 'lime' && outcome.gasFormula === 'CO₂'
                        ? '0.88'
                        : '0.28'
                    }
                  />
                  {/* Collector Jar Walls */}
                  <path
                    d="M 382 118 L 382 320 L 458 320 L 458 118"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                  />
                  <line x1="376" y1="118" x2="464" y2="118" stroke="#94A3B8" strokeWidth="3" />
                  <text x="420" y="347" textAnchor="middle" fontSize="11" fill="#E4E4E7">
                    {tc('गैस संग्रह जार / परखनली-2')}
                  </text>

                  {/* Gas Testing Visuals */}
                  {activeGasTest === 'pop' && (
                    <g>
                      <line x1="420" y1="92" x2="462" y2="66" stroke="#D97706" strokeWidth="3" />
                      <circle
                        cx="416"
                        cy="96"
                        r={outcome.gasFormula === 'H₂' ? '15' : '6'}
                        fill={outcome.gasFormula === 'H₂' ? '#38BDF8' : '#F97316'}
                        fillOpacity="0.75"
                      />
                      <text x="530" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FDE047">
                        {outcome.gasFormula === 'H₂'
                          ? tc('पॉप (Pop!) ध्वनि')
                          : outcome.gasFormula === 'CO₂'
                            ? tc('तीली बुझ गई')
                            : tc('कोई पॉप नहीं')}
                      </text>
                    </g>
                  )}

                  {activeGasTest === 'litmus' && (
                    <g>
                      <rect
                        x="475"
                        y="138"
                        width="14"
                        height="58"
                        rx="2"
                        fill={
                          outcome.gasFormula === 'NH₃'
                            ? '#3B82F6'
                            : outcome.gasFormula === 'CO₂' ||
                                outcome.gasFormula === 'SO₂ + SO₃' ||
                                outcome.gasFormula === 'NO₂ + O₂'
                              ? '#EF4444'
                              : '#A855F7'
                        }
                      />
                      <text x="545" y="168" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#E4E4E7">
                        {outcome.gasFormula === 'NH₃'
                          ? tc('नीला (क्षारीय)')
                          : outcome.gasFormula === 'CO₂' ||
                              outcome.gasFormula === 'SO₂ + SO₃' ||
                              outcome.gasFormula === 'NO₂ + O₂'
                            ? tc('लाल (अम्लीय)')
                            : tc('लिटमस अपरिवर्तित')}
                      </text>
                    </g>
                  )}
                </g>

                {/* Reagent Beaker on Right */}
                <g>
                  <rect
                    x="512"
                    y="258"
                    width="64"
                    height="62"
                    rx="4"
                    fill={reagentInfo.liquidColor}
                    fillOpacity="0.32"
                  />
                  <path
                    d="M 508 232 L 508 320 L 580 320 L 580 232"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="2.2"
                  />
                  <text x="544" y="347" textAnchor="middle" fontSize="11" fill="#A1A1AA">
                    {tc('बीकर')} ({tc(reagentInfo.formula)})
                  </text>
                </g>
              </svg>
              </div>

              {/* Gas Identification Test Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-300">{tc('गैस परीक्षण करें:')}</span>
                  {[
                    { id: 'pop' as const, label: 'जलती तीली (पॉप टेस्ट)' },
                    { id: 'lime' as const, label: 'चूने का पानी टेस्ट' },
                    { id: 'litmus' as const, label: 'गीला लिटमस टेस्ट' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveGasTest(t.id)}
                      className={`min-h-[36px] px-3 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        activeGasTest === t.id
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-amber-400'
                      }`}
                    >
                      {tc(t.label)}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setBurnerOn((b) => !b)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    burnerOn
                      ? 'bg-orange-600 border-orange-400 text-white'
                      : 'bg-zinc-950 border-zinc-700 text-zinc-200 hover:border-orange-400'
                  }`}
                >
                  <Flame className="w-4 h-4" />
                  <span>{tc('बर्नर')}: {burnerOn ? tc('जल रहा (ON)') : tc('बंद (OFF)')}</span>
                </button>
              </div>

              {activeGasTest !== 'none' && (
                <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200">
                  <span className="font-bold text-amber-400">{tc('परीक्षण परिणाम')}: </span>
                  {tc(
                    activeGasTest === 'pop'
                      ? outcome.popTestResult
                      : activeGasTest === 'lime'
                        ? outcome.limeWaterResult
                        : outcome.litmusResult
                  )}
                </div>
              )}
            </div>

            {/* Right Controls: Select Elements + Reagents + Reaction Output */}
            <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {tc('1. तत्व / यौगिक चुनें (परखनली में डालें)')}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {LAB_ELEMENTS.map((el) => {
                      const active = selectedElement === el.id;
                      return (
                        <button
                          key={el.id}
                          type="button"
                          onClick={() => {
                            setSelectedElement(el.id);
                            setActiveGasTest('none');
                            setPracticeGuess(null);
                          }}
                          className={`min-h-[44px] px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                            active
                              ? 'ak-brand-btn ak-brand-border text-white'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-zinc-500'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 font-mono text-xs font-bold">
                            <span>{el.symbol}</span>
                            <span className="text-[10px] opacity-80">{tc(el.atomicNo)}</span>
                          </div>
                          <p className="text-[11px] font-medium truncate mt-0.5">{tc(el.name)}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {tc('2. अभिकर्मक / माध्यम चुनें')}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {REAGENT_OPTIONS.map((r) => {
                      const active = selectedReagent === r.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setSelectedReagent(r.id);
                            setActiveGasTest('none');
                            setPracticeGuess(null);
                          }}
                          className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-sky-700 border-sky-400 text-white'
                              : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                          }`}
                        >
                          {tc(r.formula)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Reaction Output OR Practice Challenge */}
              {practiceMode ? (
                <div className="p-4 rounded-xl bg-zinc-950 border border-emerald-700/60 space-y-3">
                  <p className="text-xs font-bold text-emerald-400">
                    {tc('अभ्यास चुनौती · ऊपर उपकरण व गैस परीक्षण चलाकर बताएं कौन सा मुख्य उत्पाद/गैस बना?')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {practiceChoices.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setPracticeGuess(ch.id);
                          if (soundEffects) {
                            playQuizTone(ch.id === outcome.gasFormula);
                          }
                        }}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg border text-left cursor-pointer ${
                          practiceGuess === ch.id
                            ? ch.id === outcome.gasFormula
                              ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                              : 'bg-red-950/60 border-red-500 text-red-200'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-zinc-500'
                        }`}
                      >
                        {tc(ch.label)}
                      </button>
                    ))}
                  </div>
                  {practiceGuess && (
                    <div className="flex items-start gap-2 text-xs pt-1">
                      {isGuessCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      )}
                      <p className={isGuessCorrect ? 'text-emerald-300' : 'text-red-300'}>
                        {isGuessCorrect
                          ? `${tc('बिल्कुल सही! समीकरण:')} ${tc(outcome.equation)}`
                          : `${tc('गलत उत्तर! सही उत्पाद/गैस')} "${tc(outcome.gasName)}" · ${tc(outcome.equation)}`}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-amber-400">{tc(outcome.reactionType)}</span>
                    <span className="font-mono font-semibold text-emerald-400">
                      {tc('गैस')}: {tc(outcome.gasFormula)}
                    </span>
                  </div>
                  <div dir="ltr" className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs sm:text-sm text-white break-words">
                    {tc(outcome.equation)}
                  </div>
                  <p className="text-zinc-200 font-medium">{tc(outcome.precipitateText)}</p>
                  <p className="text-zinc-400 leading-relaxed">{tc(outcome.explanation)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: ELEMENTS & APPARATUS ENCYCLOPEDIA */}
      {subMode === 'elements' && (
        <div className="space-y-8">
          {/* Interactive Lab Elements Grid */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Atom className="w-5 h-5 text-amber-400" />
                <span>{tc('प्रमुख रासायनिक तत्व एवं यौगिक (तुरंत लैब में आज़माएँ)')}</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                {tc('सोडियम (Na), गोल्ड (Au), नाइट्रोजन (N₂), जिंक, लोहा, मैग्नीशियम, कॉपर सहित सभी प्रमुख तत्व अलग-अलग दिए गए हैं।')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {LAB_ELEMENTS.map((el) => (
                <div
                  key={el.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-10 h-10 rounded-lg font-mono font-bold text-sm text-zinc-950 flex items-center justify-center shrink-0"
                          style={{ backgroundColor: el.swatch }}
                        >
                          {el.symbol}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">{tc(el.name)}</p>
                          <p className="text-[11px] text-amber-400">
                            {tc('परमाणु क्रमांक')}: {tc(el.atomicNo)} · {tc(el.category)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed mb-1">
                      <span className="font-semibold text-white">{tc('प्रकृति')}:</span> {tc(el.appearance)}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-1">
                      <span className="font-semibold text-zinc-200">{tc('उपयोग')}:</span> {tc(el.uses)}
                    </p>
                    <p className="text-xs text-emerald-400 leading-relaxed">
                      {tc(el.reactivity)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedElement(el.id);
                      if (el.id === 'N2') {
                        setSelectedReagent('h2-catalyst');
                        setBurnerOn(true);
                      } else if (el.id === 'Mg' || el.id === 'C' || el.id === 'FeSO4' || el.id === 'PbNO3') {
                        setSelectedReagent('air-heat');
                        setBurnerOn(true);
                      } else if (el.id === 'Fe') {
                        setSelectedReagent('cuso4');
                        setBurnerOn(false);
                      } else if (el.id === 'Na') {
                        setSelectedReagent('water');
                        setBurnerOn(false);
                      } else {
                        setSelectedReagent('hcl');
                        setBurnerOn(false);
                      }
                      setSubMode('workbench');
                    }}
                    className="w-full min-h-[38px] px-3 py-1.5 text-xs font-semibold text-white ak-brand-btn rounded-lg cursor-pointer"
                  >
                    {tc('परखनली लैब में अभिक्रिया देखें')}
                  </button>
                </div>
              ))}
            </div>

            {/* Extra Periodic Reference Elements */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
              {EXTRA_PERIODIC_ELEMENTS.map((item) => (
                <div
                  key={item.symbol}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 space-y-1"
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold text-amber-400">
                    <span>{item.symbol}</span>
                    <span className="text-zinc-400">#{item.atomicNo}</span>
                  </div>
                  <p className="text-xs font-bold text-white">{tc(item.name)}</p>
                  <p className="text-[11px] text-zinc-400">{tc(item.group)}</p>
                  <p className="text-[11px] text-zinc-300 leading-snug">{tc(item.note)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chemistry Lab Apparatus Guide */}
          <div className="space-y-4 pt-6 border-t border-zinc-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-amber-400" />
              <span>{tc('रसायन विज्ञान प्रयोगशाला के प्रमुख उपकरण')}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {LAB_APPARATUS.map((app) => (
                <div
                  key={app.name}
                  className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1.5"
                >
                  <p className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{tc(app.name)}</span>
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed">{tc(app.role)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: UNIVERSAL INDICATOR pH SCALE LAB */}
      {subMode === 'ph' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-zinc-400">
                {tc('रसायन विज्ञान अध्याय 2 · सार्वत्रिक सूचक pH स्केल')}
              </span>
              <span dir="ltr" className="text-xs font-mono font-semibold text-red-400 tabular-nums">
                pH = {phValue.toFixed(1)} · {tc(phProfile.shortNature)}
              </span>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-5 space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                  <span>{tc('अम्लीय (H⁺ अधिक)')}</span>
                  <span>{tc('उदासीन (7)')}</span>
                  <span>{tc('क्षारीय (OH⁻ अधिक)')}</span>
                </div>

                <div dir="ltr" className="relative pt-6">
                  <div
                    className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-200"
                    style={{ left: `${(phValue / 14) * 100}%` }}
                  >
                    <span className="text-xs font-mono font-bold text-white tabular-nums">
                      {phValue.toFixed(1)}
                    </span>
                    <div className="w-0.5 h-3 bg-white" />
                  </div>

                  <div className="grid grid-cols-15 gap-0.5 rounded-md overflow-hidden border border-zinc-800">
                    {PH_COLORS.map((hex, num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPhValue(num)}
                        style={{ backgroundColor: hex }}
                        aria-label={`pH ${num}`}
                        className={`h-10 flex items-center justify-center text-xs font-mono font-bold text-white transition-opacity cursor-pointer ${
                          Math.round(phValue) === num ? 'ring-2 ring-white z-10' : 'opacity-90 hover:opacity-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800">
                  <p className="text-xs font-medium text-zinc-400 mb-2">
                    {tc('आयन सांद्रता संतुलन (H⁺ बनाम OH⁻)')}
                  </p>
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-red-400 font-mono">H⁺ ({tc('हाइड्रोजन आयन')})</span>
                        <span className="text-zinc-300 font-mono tabular-nums">
                          {Math.round(((14 - phValue) / 14) * 100)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500 transition-all duration-200"
                          style={{ width: `${((14 - phValue) / 14) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-sky-400 font-mono">OH⁻ ({tc('हाइड्रॉक्साइड आयन')})</span>
                        <span className="text-zinc-300 font-mono tabular-nums">
                          {Math.round((phValue / 14) * 100)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-500 transition-all duration-200"
                          style={{ width: `${(phValue / 14) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center gap-4">
                  <div
                    className="w-14 h-20 rounded-b-xl rounded-t-sm border-2 border-zinc-600 relative overflow-hidden shrink-0"
                    title={tc('सार्वत्रिक सूचक रंग')}
                  >
                    <div
                      className="absolute inset-x-0 bottom-0 h-14 transition-colors duration-300"
                      style={{
                        backgroundColor: PH_COLORS[Math.min(14, Math.max(0, Math.round(phValue)))],
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 mb-0.5">{tc('सूचक विलयन का रंग')}</p>
                    <p className="text-sm font-bold text-white">{tc(phProfile.nature)}</p>
                    <p className="text-xs text-orange-400 mt-1">
                      {tc('लिटमस')}: {tc(phProfile.litmus)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">{tc('विलयन प्रकृति')}</p>
                <p className="text-sm sm:text-base font-bold text-red-400">
                  {tc(phProfile.shortNature)}
                </p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">{tc('आयन स्थिति')}</p>
                <p className="text-xs sm:text-sm font-bold font-mono text-white">
                  {tc(phProfile.ionLevel)}
                </p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">{tc('लिटमस पेपर')}</p>
                <p className="text-xs sm:text-sm font-bold text-orange-400">
                  {tc(phProfile.litmus)}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {tc('अम्ल-क्षारक एवं दैनिक जीवन में pH')}
                </h3>
                <p className="text-sm text-zinc-300">
                  {tc('सामान्य पदार्थों को चुनें या स्लाइडर से pH मान बदलकर H⁺ व OH⁻ आयनों और लिटमस परीक्षण में बदलाव देखें।')}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-2">
                  {tc('प्रयोगशाला मानक विलयन चुनें')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {PH_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setPhValue(preset.ph)}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        Math.abs(phValue - preset.ph) < 0.05
                          ? 'bg-red-600 text-white border-red-500'
                          : 'bg-zinc-950 text-zinc-300 border-zinc-700 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      {tc(preset.label)} ({preset.ph})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <label htmlFor="ph-slider" className="text-zinc-200">
                    {tc('pH मान समायोजित करें')}
                  </label>
                  <span className="font-mono text-red-400 tabular-nums">
                    pH {phValue.toFixed(1)}
                  </span>
                </div>
                <input
                  id="ph-slider"
                  type="range"
                  min={0}
                  max={14}
                  step={0.5}
                  value={phValue}
                  onChange={(e) => setPhValue(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                <span className="font-semibold text-red-400 block mb-1">
                  {tc('NCERT दैनिक जीवन संदर्भ:')}
                </span>
                {tc(phProfile.dailyContext)}
              </div>

              <button
                type="button"
                onClick={() => setPhValue(7.0)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tc('उदासीन (pH 7.0) पर रीसेट करें')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
