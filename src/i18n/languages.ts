export type AppLanguage =
  | 'hi'
  | 'en'
  | 'ur'
  | 'sa'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'pa'
  | 'ta'
  | 'te';

export interface LanguageMeta {
  code: AppLanguage;
  nativeName: string;
  englishName: string;
  hindiName: string;
  scriptTag: string;
  dir: 'ltr' | 'rtl';
  badgeColor: string;
}

export const LANGUAGE_OPTIONS: LanguageMeta[] = [
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    hindiName: 'हिन्दी',
    scriptTag: 'देवनागरी',
    dir: 'ltr',
    badgeColor: 'text-amber-400 border-amber-500/50 bg-amber-950/35',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    hindiName: 'अंग्रेज़ी',
    scriptTag: 'Latin',
    dir: 'ltr',
    badgeColor: 'text-sky-400 border-sky-500/50 bg-sky-950/35',
  },
  {
    code: 'ur',
    nativeName: 'اردو',
    englishName: 'Urdu',
    hindiName: 'उर्दू',
    scriptTag: 'نستعلیق / RTL',
    dir: 'rtl',
    badgeColor: 'text-emerald-400 border-emerald-500/50 bg-emerald-950/35',
  },
  {
    code: 'sa',
    nativeName: 'संस्कृतम्',
    englishName: 'Sanskrit',
    hindiName: 'संस्कृत',
    scriptTag: 'देवनागरी',
    dir: 'ltr',
    badgeColor: 'text-orange-400 border-orange-500/50 bg-orange-950/35',
  },
  {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    hindiName: 'बांग्ला',
    scriptTag: 'বাংলা',
    dir: 'ltr',
    badgeColor: 'text-cyan-400 border-cyan-500/50 bg-cyan-950/35',
  },
  {
    code: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    hindiName: 'मराठी',
    scriptTag: 'देवनागरी',
    dir: 'ltr',
    badgeColor: 'text-violet-400 border-violet-500/50 bg-violet-950/35',
  },
  {
    code: 'gu',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    hindiName: 'गुजराती',
    scriptTag: 'ગુજરાતી',
    dir: 'ltr',
    badgeColor: 'text-teal-400 border-teal-500/50 bg-teal-950/35',
  },
  {
    code: 'pa',
    nativeName: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    hindiName: 'पंजाबी',
    scriptTag: 'ગુરુમુખી / ਗੁਰਮੁਖੀ',
    dir: 'ltr',
    badgeColor: 'text-indigo-400 border-indigo-500/50 bg-indigo-950/35',
  },
  {
    code: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    hindiName: 'तमिल',
    scriptTag: 'தமிழ்',
    dir: 'ltr',
    badgeColor: 'text-rose-400 border-rose-500/50 bg-rose-950/35',
  },
  {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    hindiName: 'तेलुगु',
    scriptTag: 'తెలుగు',
    dir: 'ltr',
    badgeColor: 'text-lime-400 border-lime-500/50 bg-lime-950/35',
  },
];

export function getLanguageMeta(code: AppLanguage): LanguageMeta {
  return LANGUAGE_OPTIONS.find((l) => l.code === code) ?? LANGUAGE_OPTIONS[0];
}
