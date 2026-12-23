import { SubjectId } from './types';
import { QuizDifficulty } from './quizzes';
import { AppLanguage, getLanguageMeta } from '../i18n/languages';
import { UI_TRANSLATIONS } from '../i18n/uiTranslations';

export type StudySurfaceTheme = 'obsidian' | 'navy' | 'oled' | 'white';
export type BrandAccentTheme = 'cobalt' | 'emerald' | 'amber' | 'violet' | 'crimson';
export type ReadingFontScale = 'compact' | 'normal' | 'large';
export type QuizSecondsOption = 0 | 30 | 45 | 60 | 90;
export type AiMarksFormat = 'auto' | '2' | '3' | '5';

export interface StudentSettings {
  language: AppLanguage;
  studentName: string;
  boardName: string;
  targetScorePct: number;
  dailyStudyMinutes: number;
  focusSubject: SubjectId;
  defaultQuizCount: number;
  defaultDifficulty: QuizDifficulty;
  secondsPerQuestion: QuizSecondsOption;
  shuffleQuestions: boolean;
  showInstantExplanation: boolean;
  soundEffects: boolean;
  surfaceTheme: StudySurfaceTheme;
  accentTheme: BrandAccentTheme;
  fontScale: ReadingFontScale;
  reduceMotion: boolean;
  aiBoardStepByStep: boolean;
  aiDefaultMarksFormat: AiMarksFormat;
}

export const SETTINGS_STORAGE_KEY = 'ak_study_center_settings_v1';
const SOUND_DEFAULT_MIGRATION_KEY = 'ak_study_center_sound_v2_enabled';

export const DEFAULT_STUDENT_SETTINGS: StudentSettings = {
  language: 'hi',
  studentName: '',
  boardName: 'बिहार बोर्ड (BSEB) · NCERT',
  targetScorePct: 90,
  dailyStudyMinutes: 90,
  focusSubject: 'maths',
  defaultQuizCount: 10,
  defaultDifficulty: 'medium',
  secondsPerQuestion: 60,
  shuffleQuestions: true,
  showInstantExplanation: true,
  soundEffects: true,
  surfaceTheme: 'obsidian',
  accentTheme: 'cobalt',
  fontScale: 'normal',
  reduceMotion: false,
  aiBoardStepByStep: true,
  aiDefaultMarksFormat: 'auto',
};

export const BOARD_OPTIONS: string[] = [
  'बिहार बोर्ड (BSEB) · NCERT',
  'CBSE बोर्ड · NCERT',
  'UP / MP / झारखंड / राजस्थान बोर्ड',
];

export const SURFACE_OPTIONS: {
  id: StudySurfaceTheme;
  label: string;
  description: string;
  swatch: string;
}[] = [
  {
    id: 'obsidian',
    label: 'ऑब्सिडियन डार्क',
    description: 'संतुलित गहरा स्लेट बैकग्राउंड (डिफ़ॉल्ट)',
    swatch: '#09090b',
  },
  {
    id: 'navy',
    label: 'नेवी नाइट (लोगो थीम)',
    description: 'गहरा रॉयल नेवी बैकग्राउंड जो लोगो से मेल खाता है',
    swatch: '#070f22',
  },
  {
    id: 'oled',
    label: 'प्योर OLED ब्लैक',
    description: 'रात में पढ़ाई के लिए गहरा काला बैकग्राउंड',
    swatch: '#000000',
  },
  {
    id: 'white',
    label: 'वाइट मोड (सफ़ेद)',
    description: 'दिन में पढ़ने के लिए साफ़ सफ़ेद बैकग्राउंड और गहरे अक्षर',
    swatch: '#ffffff',
  },
];

export const ACCENT_OPTIONS: {
  id: BrandAccentTheme;
  label: string;
  swatch: string;
}[] = [
  { id: 'cobalt', label: 'रॉयल नीला', swatch: '#2563eb' },
  { id: 'emerald', label: 'एमराल्ड हरा', swatch: '#059669' },
  { id: 'amber', label: 'गोल्डन एम्बर', swatch: '#d97706' },
  { id: 'violet', label: 'रॉयल बैंगनी', swatch: '#7c3aed' },
  { id: 'crimson', label: 'क्रिमसन लाल', swatch: '#dc2626' },
];

export const FONT_SCALE_OPTIONS: {
  id: ReadingFontScale;
  label: string;
  sizePx: string;
}[] = [
  { id: 'compact', label: 'कॉम्पैक्ट', sizePx: '14.5px' },
  { id: 'normal', label: 'सामान्य', sizePx: '16px' },
  { id: 'large', label: 'बड़ा (स्पष्ट)', sizePx: '17.5px' },
];

export const TIMER_OPTIONS: { id: QuizSecondsOption; label: string }[] = [
  { id: 30, label: '30 सेकंड / प्रश्न' },
  { id: 45, label: '45 सेकंड / प्रश्न' },
  { id: 60, label: '60 सेकंड / प्रश्न' },
  { id: 90, label: '90 सेकंड / प्रश्न' },
  { id: 0, label: 'बिना समय सीमा' },
];

export function loadStudentSettings(): StudentSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(SOUND_DEFAULT_MIGRATION_KEY, '1');
      return DEFAULT_STUDENT_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<StudentSettings>;
    const merged: StudentSettings = {
      ...DEFAULT_STUDENT_SETTINGS,
      ...parsed,
    };
    if (!localStorage.getItem(SOUND_DEFAULT_MIGRATION_KEY)) {
      merged.soundEffects = true;
      localStorage.setItem(SOUND_DEFAULT_MIGRATION_KEY, '1');
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return DEFAULT_STUDENT_SETTINGS;
  }
}

export function saveStudentSettings(settings: StudentSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function applyStudentSettingsToDom(settings: StudentSettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const langMeta = getLanguageMeta(settings.language || 'hi');
  root.lang = langMeta.code;
  root.dir = langMeta.dir;
  document.title = UI_TRANSLATIONS[langMeta.code]?.htmlTitle ?? UI_TRANSLATIONS.hi.htmlTitle;

  root.setAttribute('data-surface', settings.surfaceTheme);
  root.setAttribute('data-accent', settings.accentTheme);
  root.style.colorScheme = settings.surfaceTheme === 'white' ? 'light' : 'dark';
  root.classList.toggle('ak-reduce-motion', settings.reduceMotion);

  const fontMatch = FONT_SCALE_OPTIONS.find((f) => f.id === settings.fontScale);
  root.style.fontSize = fontMatch ? fontMatch.sizePx : '16px';
}

let sharedAudioCtx: AudioContext | null = null;

function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playButtonClickSound(): void {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.036);

    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // ignore audio restriction errors
  }
}

export function playQuizTone(isCorrect: boolean): void {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (isCorrect) {
      // Crisp "tick" followed immediately by bright positive checkmark chime
      const tickOsc = ctx.createOscillator();
      const tickGain = ctx.createGain();
      tickOsc.type = 'sine';
      tickOsc.frequency.setValueAtTime(920, now);
      tickOsc.frequency.exponentialRampToValueAtTime(1240, now + 0.045);
      tickGain.gain.setValueAtTime(0.11, now);
      tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      tickOsc.connect(tickGain);
      tickGain.connect(ctx.destination);
      tickOsc.start(now);
      tickOsc.stop(now + 0.065);

      const chimeOsc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(1046.5, now + 0.055);
      chimeOsc.frequency.exponentialRampToValueAtTime(1567.98, now + 0.14);
      chimeGain.gain.setValueAtTime(0.001, now);
      chimeGain.gain.setValueAtTime(0.11, now + 0.055);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      chimeOsc.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chimeOsc.start(now + 0.055);
      chimeOsc.stop(now + 0.25);
    } else {
      // Clear two-beat low "error" buzz tone
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now);
      filter.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(220, now);
      osc1.frequency.exponentialRampToValueAtTime(175, now + 0.1);
      gain1.gain.setValueAtTime(0.09, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc1.connect(gain1);
      gain1.connect(filter);
      osc1.start(now);
      osc1.stop(now + 0.115);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(175, now + 0.12);
      osc2.frequency.exponentialRampToValueAtTime(125, now + 0.25);
      gain2.gain.setValueAtTime(0.095, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      osc2.connect(gain2);
      gain2.connect(filter);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.28);
    }
  } catch {
    // ignore audio restriction errors
  }
}
