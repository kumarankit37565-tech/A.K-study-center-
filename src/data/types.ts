export type SubjectId = 'maths' | 'science' | 'sst' | 'english' | 'hindi' | 'sanskrit';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  bookTitle: string;
  boardWeightage: string;
  totalChapters: number;
  image?: string;
  accentColor: string;
  summary: string;
}

export interface ChapterQuestion {
  year?: string;
  question: string;
  marks: string;
  answer: string;
}

export interface ChapterFormula {
  label: string;
  expression: string;
  note?: string;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  chapterNumber: number;
  title: string;
  subtitle: string;
  weightage: string;
  studyTime: string;
  summary: string;
  keyConcepts: { heading: string; detail: string }[];
  formulas: ChapterFormula[];
  importantQuestions: ChapterQuestion[];
  boardTip: string;
  pdfUrl?: string;
  pdfPages?: number;
  pdfPagesDir?: string;
}

export interface FormulaItem {
  id: string;
  category: 'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान';
  chapter: string;
  title: string;
  formula: string;
  variables: string;
}
