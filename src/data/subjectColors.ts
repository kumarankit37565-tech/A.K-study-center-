import { SubjectId } from './types';

export interface SubjectColorStyle {
  text: string;
  mutedText: string;
  bgSolid: string;
  bgHover: string;
  bgSoft: string;
  border: string;
  hoverBorder: string;
  ring: string;
  progressBar: string;
  bannerGradient: string;
  bannerBorder: string;
}

export const SUBJECT_COLORS: Record<SubjectId, SubjectColorStyle> = {
  maths: {
    text: 'text-sky-400',
    mutedText: 'text-sky-300',
    bgSolid: 'bg-blue-600',
    bgHover: 'hover:bg-blue-700',
    bgSoft: 'bg-blue-950/50',
    border: 'border-sky-500',
    hoverBorder: 'hover:border-sky-400',
    ring: 'ring-sky-500',
    progressBar: 'bg-sky-500',
    bannerGradient: 'from-blue-700 via-indigo-800 to-zinc-900',
    bannerBorder: 'border-sky-500/45',
  },
  science: {
    text: 'text-emerald-400',
    mutedText: 'text-emerald-300',
    bgSolid: 'bg-emerald-600',
    bgHover: 'hover:bg-emerald-700',
    bgSoft: 'bg-emerald-950/50',
    border: 'border-emerald-500',
    hoverBorder: 'hover:border-emerald-400',
    ring: 'ring-emerald-500',
    progressBar: 'bg-emerald-500',
    bannerGradient: 'from-emerald-700 via-teal-800 to-zinc-900',
    bannerBorder: 'border-emerald-500/45',
  },
  sst: {
    text: 'text-amber-400',
    mutedText: 'text-amber-300',
    bgSolid: 'bg-amber-600',
    bgHover: 'hover:bg-amber-700',
    bgSoft: 'bg-amber-950/45',
    border: 'border-amber-500',
    hoverBorder: 'hover:border-amber-400',
    ring: 'ring-amber-500',
    progressBar: 'bg-amber-500',
    bannerGradient: 'from-amber-600 via-orange-800 to-zinc-900',
    bannerBorder: 'border-amber-500/45',
  },
  english: {
    text: 'text-violet-400',
    mutedText: 'text-violet-300',
    bgSolid: 'bg-violet-600',
    bgHover: 'hover:bg-violet-700',
    bgSoft: 'bg-violet-950/50',
    border: 'border-violet-500',
    hoverBorder: 'hover:border-violet-400',
    ring: 'ring-violet-500',
    progressBar: 'bg-violet-500',
    bannerGradient: 'from-violet-700 via-purple-800 to-zinc-900',
    bannerBorder: 'border-violet-500/45',
  },
  hindi: {
    text: 'text-rose-400',
    mutedText: 'text-rose-300',
    bgSolid: 'bg-rose-600',
    bgHover: 'hover:bg-rose-700',
    bgSoft: 'bg-rose-950/50',
    border: 'border-rose-500',
    hoverBorder: 'hover:border-rose-400',
    ring: 'ring-rose-500',
    progressBar: 'bg-rose-500',
    bannerGradient: 'from-rose-700 via-pink-800 to-zinc-900',
    bannerBorder: 'border-rose-500/45',
  },
  sanskrit: {
    text: 'text-orange-400',
    mutedText: 'text-orange-300',
    bgSolid: 'bg-orange-600',
    bgHover: 'hover:bg-orange-700',
    bgSoft: 'bg-orange-950/50',
    border: 'border-orange-500',
    hoverBorder: 'hover:border-orange-400',
    ring: 'ring-orange-500',
    progressBar: 'bg-orange-500',
    bannerGradient: 'from-orange-700 via-amber-800 to-zinc-900',
    bannerBorder: 'border-orange-500/45',
  },
};

export const ALL_SUBJECT_COLOR: SubjectColorStyle = {
  text: 'text-cyan-400',
  mutedText: 'text-cyan-300',
  bgSolid: 'bg-cyan-600',
  bgHover: 'hover:bg-cyan-700',
  bgSoft: 'bg-cyan-950/50',
  border: 'border-cyan-500',
  hoverBorder: 'hover:border-cyan-400',
  ring: 'ring-cyan-500',
  progressBar: 'bg-cyan-500',
  bannerGradient: 'from-cyan-700 via-indigo-800 to-zinc-900',
  bannerBorder: 'border-cyan-500/45',
};

export function getSubjectColor(subjectId: SubjectId | 'all'): SubjectColorStyle {
  if (subjectId === 'all') return ALL_SUBJECT_COLOR;
  return SUBJECT_COLORS[subjectId] ?? SUBJECT_COLORS.maths;
}
