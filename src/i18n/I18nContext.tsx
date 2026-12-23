import { createContext, ReactNode, useContext, useMemo } from 'react';
import { SubjectId } from '../data/types';
import { SstSubSubjectId } from '../data/sst750Questions';
import { AppLanguage, getLanguageMeta, LanguageMeta } from './languages';
import { UI_TRANSLATIONS, UiKey } from './uiTranslations';
import {
  QUIZ_DECK_TRANSLATIONS,
  QuizDeckLocalized,
  SST_SUB_TRANSLATIONS,
  SstSubLocalized,
  SUBJECT_TRANSLATIONS,
  SubjectLocalizedMeta,
} from './catalogTranslations';
import {
  CHAPTER_TITLE_MAP,
  translateAcademicText,
  translateSettingLabel,
} from './academicTranslator';

interface I18nContextValue {
  lang: AppLanguage;
  meta: LanguageMeta;
  isRtl: boolean;
  t: (key: UiKey) => string;
  tc: (hindiText: string) => string;
  ts: (settingLabel: string) => string;
  tSubject: (subjectId: SubjectId) => SubjectLocalizedMeta;
  tQuizDeck: (subjectId: SubjectId) => QuizDeckLocalized;
  tSstSub: (subId: SstSubSubjectId) => SstSubLocalized;
  tChapterTitle: (chapterId: string, fallbackTitle: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  language,
  children,
}: {
  language: AppLanguage;
  children: ReactNode;
}) {
  const value = useMemo<I18nContextValue>(() => {
    const safeLang: AppLanguage = UI_TRANSLATIONS[language] ? language : 'hi';
    const meta = getLanguageMeta(safeLang);
    const dict = UI_TRANSLATIONS[safeLang];

    return {
      lang: safeLang,
      meta,
      isRtl: meta.dir === 'rtl',
      t: (key: UiKey) => dict[key] ?? UI_TRANSLATIONS.hi[key],
      tc: (hindiText: string) => translateAcademicText(hindiText, safeLang),
      ts: (settingLabel: string) => translateSettingLabel(settingLabel, safeLang),
      tSubject: (subjectId: SubjectId) =>
        SUBJECT_TRANSLATIONS[safeLang]?.[subjectId] ??
        SUBJECT_TRANSLATIONS.hi[subjectId],
      tQuizDeck: (subjectId: SubjectId) =>
        QUIZ_DECK_TRANSLATIONS[safeLang]?.[subjectId] ??
        QUIZ_DECK_TRANSLATIONS.hi[subjectId],
      tSstSub: (subId: SstSubSubjectId) =>
        SST_SUB_TRANSLATIONS[safeLang]?.[subId] ?? SST_SUB_TRANSLATIONS.hi[subId],
      tChapterTitle: (chapterId: string, fallbackTitle: string) => {
        if (safeLang === 'hi') return fallbackTitle;
        const override = CHAPTER_TITLE_MAP[chapterId]?.[safeLang];
        return override ?? translateAcademicText(fallbackTitle, safeLang);
      },
    };
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside <I18nProvider>');
  }
  return ctx;
}
