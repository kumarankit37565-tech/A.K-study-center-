import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Atom,
  ChevronRight,
  FlaskConical,
  Lightbulb,
  Maximize2,
  Minimize2,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import { FORMULAS } from '../data/curriculum';
import {
  exitBrowserFullscreen,
  requestBrowserFullscreen,
} from '../utils/fullscreen';
import { ElectricityCircuitLab } from './ElectricityCircuitLab';
import { OpticsLab } from './OpticsLab';
import { ChemistryWorkbenchLab } from './ChemistryWorkbenchLab';
import { useI18n } from '../i18n/I18nContext';
import { UiKey } from '../i18n/uiTranslations';

export type LabMode = 'ohms' | 'parabola' | 'optics' | 'ph';
type FormulaFilter = 'सभी' | 'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान';

interface ConceptLabProps {
  soundEffects?: boolean;
  initialLab?: LabMode | null;
  onClearInitialLab?: () => void;
  initialFormulaRequest?: {
    category: 'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान';
    formulaId: string;
    nonce: number;
  } | null;
  onClearInitialFormula?: () => void;
}

const LAB_OPTIONS: {
  id: LabMode;
  index: string;
  titleKey: UiKey;
  hintKey: UiKey;
  icon: typeof Lightbulb;
  activeCard: string;
  activeBadge: string;
  textClass: string;
  statusText: string;
  ringClass: string;
}[] = [
  {
    id: 'ohms',
    index: '01',
    titleKey: 'labTitle1',
    hintKey: 'labHint1',
    icon: Lightbulb,
    activeCard: 'bg-amber-950/40 border-amber-500 text-white shadow-[0_6px_24px_-10px_rgba(245,158,11,0.45)]',
    activeBadge: 'bg-amber-600 text-white',
    textClass: 'text-amber-400',
    statusText: 'text-amber-300',
    ringClass: 'focus-visible:ring-amber-500',
  },
  {
    id: 'parabola',
    index: '02',
    titleKey: 'labTitle2',
    hintKey: 'labHint2',
    icon: TrendingUp,
    activeCard: 'bg-blue-950/45 border-sky-500 text-white shadow-[0_6px_24px_-10px_rgba(14,165,233,0.45)]',
    activeBadge: 'bg-blue-600 text-white',
    textClass: 'text-sky-400',
    statusText: 'text-sky-300',
    ringClass: 'focus-visible:ring-sky-500',
  },
  {
    id: 'optics',
    index: '03',
    titleKey: 'labTitle3',
    hintKey: 'labHint3',
    icon: Atom,
    activeCard: 'bg-violet-950/45 border-violet-500 text-white shadow-[0_6px_24px_-10px_rgba(139,92,246,0.45)]',
    activeBadge: 'bg-violet-600 text-white',
    textClass: 'text-violet-400',
    statusText: 'text-violet-300',
    ringClass: 'focus-visible:ring-violet-500',
  },
  {
    id: 'ph',
    index: '04',
    titleKey: 'labTitle4',
    hintKey: 'labHint4',
    icon: FlaskConical,
    activeCard: 'bg-emerald-950/45 border-emerald-500 text-white shadow-[0_6px_24px_-10px_rgba(16,185,129,0.45)]',
    activeBadge: 'bg-emerald-600 text-white',
    textClass: 'text-emerald-400',
    statusText: 'text-emerald-300',
    ringClass: 'focus-visible:ring-emerald-500',
  },
];

const FORMULA_CATEGORY_STYLES: Record<
  'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान',
  { label: string; code: string; borderHover: string; activeTab: string }
> = {
  'गणित': {
    label: 'text-sky-400',
    code: 'text-sky-300 border-sky-900/60',
    borderHover: 'hover:border-sky-500/70',
    activeTab: 'bg-blue-600 text-white',
  },
  'भौतिक विज्ञान': {
    label: 'text-amber-400',
    code: 'text-amber-300 border-amber-900/60',
    borderHover: 'hover:border-amber-500/70',
    activeTab: 'bg-amber-600 text-white',
  },
  'रसायन विज्ञान': {
    label: 'text-emerald-400',
    code: 'text-emerald-300 border-emerald-900/60',
    borderHover: 'hover:border-emerald-500/70',
    activeTab: 'bg-emerald-600 text-white',
  },
};

export function ConceptLab({
  soundEffects = false,
  initialLab = null,
  onClearInitialLab,
  initialFormulaRequest = null,
  onClearInitialFormula,
}: ConceptLabProps) {
  const { t, tc } = useI18n();
  const [activeLab, setActiveLab] = useState<LabMode | null>(initialLab);
  const [isLabFullscreen, setIsLabFullscreen] = useState<boolean>(false);
  const fullscreenStageRef = useRef<HTMLDivElement | null>(null);

  const [coeffA, setCoeffA] = useState<number>(1);
  const [coeffB, setCoeffB] = useState<number>(-2);
  const [coeffC, setCoeffC] = useState<number>(-3);

  const [formulaFilter, setFormulaFilter] = useState<FormulaFilter>('सभी');
  const [highlightedFormulaId, setHighlightedFormulaId] = useState<string | null>(null);

  useEffect(() => {
    if (!initialLab) return;
    setActiveLab(initialLab);
    setIsLabFullscreen(false);
    void exitBrowserFullscreen();
    window.scrollTo({ top: 0, behavior: 'auto' });
    onClearInitialLab?.();
  }, [initialLab, onClearInitialLab]);

  useEffect(() => {
    if (!initialFormulaRequest) return;
    setActiveLab(null);
    setIsLabFullscreen(false);
    setFormulaFilter(initialFormulaRequest.category);
    setHighlightedFormulaId(initialFormulaRequest.formulaId);
    const targetId = `formula-card-${initialFormulaRequest.formulaId}`;
    onClearInitialFormula?.();

    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
    const timer = window.setTimeout(() => {
      setHighlightedFormulaId((curr) =>
        curr === initialFormulaRequest.formulaId ? null : curr
      );
    }, 2400);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [initialFormulaRequest, onClearInitialFormula]);

  useEffect(() => {
    if (!isLabFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLabFullscreen(false);
        void exitBrowserFullscreen();
      }
    };
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        // Keep user in control; only exit if they exited native fullscreen via Esc
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [isLabFullscreen]);

  const toggleLabFullscreen = () => {
    if (!isLabFullscreen) {
      setIsLabFullscreen(true);
      void requestBrowserFullscreen(fullscreenStageRef.current);
    } else {
      setIsLabFullscreen(false);
      void exitBrowserFullscreen();
    }
  };

  const openExperimentPage = (labId: LabMode) => {
    setActiveLab(labId);
    setIsLabFullscreen(false);
    void exitBrowserFullscreen();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeExperimentPage = () => {
    setIsLabFullscreen(false);
    void exitBrowserFullscreen();
    setActiveLab(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeLabInfo =
    LAB_OPTIONS.find((item) => item.id === activeLab) || LAB_OPTIONS[0];

  const effectiveA = coeffA === 0 ? 0.5 : coeffA;
  const discriminant = coeffB * coeffB - 4 * effectiveA * coeffC;
  const vertexX = -coeffB / (2 * effectiveA);
  const vertexY = effectiveA * vertexX * vertexX + coeffB * vertexX + coeffC;

  const rootInfo = useMemo(() => {
    if (discriminant > 0) {
      const r1 = (-coeffB - Math.sqrt(discriminant)) / (2 * effectiveA);
      const r2 = (-coeffB + Math.sqrt(discriminant)) / (2 * effectiveA);
      return {
        label: t('parabolaRootTwoDistinct'),
        statusColor: 'text-emerald-300 bg-emerald-950/60 border-emerald-800',
        roots: [r1, r2],
      };
    }
    if (discriminant === 0) {
      const r = -coeffB / (2 * effectiveA);
      return {
        label: t('parabolaRootTwoEqual'),
        statusColor: 'text-orange-300 bg-orange-950/60 border-orange-800',
        roots: [r],
      };
    }
    return {
      label: t('parabolaRootNone'),
      statusColor: 'text-red-300 bg-red-950/60 border-red-800',
      roots: [] as number[],
    };
  }, [discriminant, coeffB, effectiveA, t]);

  const parabolaPath = useMemo(() => {
    const pts: string[] = [];
    const width = 480;
    const height = 300;
    const scaleX = width / 16;
    const scaleY = height / 20;

    for (let px = -8; px <= 8; px += 0.25) {
      const py = effectiveA * px * px + coeffB * px + coeffC;
      const sx = width / 2 + px * scaleX;
      const sy = height / 2 - py * scaleY;
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [effectiveA, coeffB, coeffC]);

  const visibleFormulas = useMemo(
    () =>
      FORMULAS.filter(
        (f) => formulaFilter === 'सभी' || f.category === formulaFilter
      ),
    [formulaFilter]
  );

  const renderActiveLabContent = () => (
    <>
      {activeLab === 'ohms' ? (
        <ElectricityCircuitLab soundEffects={soundEffects} />
      ) : activeLab === 'optics' ? (
        <OpticsLab />
      ) : activeLab === 'ph' ? (
        <ChemistryWorkbenchLab soundEffects={soundEffects} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            {activeLab === 'parabola' && (
              <>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-sky-300">
                    {t('parabolaHeader')}
                  </span>
                  <span dir="ltr" className="text-xs font-mono font-semibold text-sky-400 tabular-nums">
                    y = {effectiveA}x² {coeffB >= 0 ? `+ ${coeffB}` : `− ${Math.abs(coeffB)}`}x{' '}
                    {coeffC >= 0 ? `+ ${coeffC}` : `− ${Math.abs(coeffC)}`}
                  </span>
                </div>

                <div dir="ltr">
                <svg
                  viewBox="0 0 480 300"
                  className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
                  role="img"
                  aria-label={t('parabolaHeader')}
                >
                  {[-6, -4, -2, 2, 4, 6].map((gx) => (
                    <line
                      key={`vx-${gx}`}
                      x1={240 + gx * 30}
                      y1="0"
                      x2={240 + gx * 30}
                      y2="300"
                      stroke="#18181B"
                      strokeWidth="1"
                    />
                  ))}
                  {[-8, -6, -4, -2, 2, 4, 6, 8].map((gy) => (
                    <line
                      key={`hy-${gy}`}
                      x1="0"
                      y1={150 - gy * 15}
                      x2="480"
                      y2={150 - gy * 15}
                      stroke="#18181B"
                      strokeWidth="1"
                    />
                  ))}

                  <line x1="0" y1="150" x2="480" y2="150" stroke="#52525B" strokeWidth="1.5" />
                  <line x1="240" y1="0" x2="240" y2="300" stroke="#52525B" strokeWidth="1.5" />

                  <path d={parabolaPath} fill="none" stroke="#38BDF8" strokeWidth="2.8" />

                  <circle
                    cx={240 + vertexX * 30}
                    cy={150 - vertexY * 15}
                    r="4.5"
                    fill="#F59E0B"
                  />

                  {rootInfo.roots.map((r, idx) => (
                    <g key={idx}>
                      <circle cx={240 + r * 30} cy="150" r="5.5" fill="#10B981" />
                      <text
                        x={240 + r * 30}
                        y="138"
                        textAnchor="middle"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                        fill="#34D399"
                      >
                        {r.toFixed(1)}
                      </text>
                    </g>
                  ))}
                </svg>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                  <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                    <p className="text-xs text-zinc-400">{t('parabolaDiscriminant')}</p>
                    <p className="text-base font-bold font-mono text-sky-400 tabular-nums">
                      {discriminant.toFixed(1)}
                    </p>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                    <p className="text-xs text-zinc-400">{t('parabolaVertex')}</p>
                    <p dir="ltr" className="text-base font-bold font-mono text-white tabular-nums">
                      ({vertexX.toFixed(1)}, {vertexY.toFixed(1)})
                    </p>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                    <p className="text-xs text-zinc-400">{t('parabolaRealRoots')}</p>
                    <p className="text-base font-bold font-mono text-white tabular-nums">
                      {rootInfo.roots.length > 0
                        ? rootInfo.roots.map((r) => r.toFixed(2)).join(', ')
                        : t('parabolaNoRoots')}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Control & Concept Deck */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">

            {activeLab === 'parabola' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {t('parabolaRightTitle')}
                  </h3>
                  <p className="text-sm text-zinc-300">
                    {t('parabolaRightDesc')}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <label htmlFor="coeff-a" className="text-zinc-200">
                        {t('parabolaCoeffA')}
                      </label>
                      <span className="font-mono text-sky-400 tabular-nums">{effectiveA}</span>
                    </div>
                    <input
                      id="coeff-a"
                      type="range"
                      min={-3}
                      max={3}
                      step={0.5}
                      value={coeffA}
                      onChange={(e) => setCoeffA(Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <label htmlFor="coeff-b" className="text-zinc-200">
                        {t('parabolaCoeffB')}
                      </label>
                      <span className="font-mono text-amber-400 tabular-nums">{coeffB}</span>
                    </div>
                    <input
                      id="coeff-b"
                      type="range"
                      min={-6}
                      max={6}
                      step={1}
                      value={coeffB}
                      onChange={(e) => setCoeffB(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <label htmlFor="coeff-c" className="text-zinc-200">
                        {t('parabolaCoeffC')}
                      </label>
                      <span className="font-mono text-emerald-400 tabular-nums">{coeffC}</span>
                    </div>
                    <input
                      id="coeff-c"
                      type="range"
                      min={-6}
                      max={6}
                      step={1}
                      value={coeffC}
                      onChange={(e) => setCoeffC(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className={`p-3.5 rounded-lg border text-xs font-semibold ${rootInfo.statusColor}`}>
                  {t('parabolaStatusPrefix')} {rootInfo.label} (D = {discriminant.toFixed(1)})
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCoeffA(1);
                    setCoeffB(-2);
                    setCoeffC(-3);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('parabolaResetBtn')}</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );

  const formulaCategoryLabel: Record<
    'गणित' | 'भौतिक विज्ञान' | 'रसायन विज्ञान',
    string
  > = {
    'गणित': t('formulaFilterMaths'),
    'भौतिक विज्ञान': t('formulaFilterPhysics'),
    'रसायन विज्ञान': t('formulaFilterChemistry'),
  };

  if (activeLab) {
    return (
      <section id="concept-lab" className="py-6 sm:py-8 bg-zinc-950 min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dedicated Experiment Page Top Bar */}
          <div className="mb-5 pb-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={closeExperimentPage}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs sm:text-sm font-semibold text-zinc-100 hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{tc('सभी प्रयोग')}</span>
              </button>

              <div className="min-w-0">
                <p className={`font-mono text-xs font-bold ${activeLabInfo.textClass} tabular-nums`}>
                  {t('labExperimentPrefix')} {activeLabInfo.index}
                </p>
                <h2 className="text-base sm:text-xl font-bold text-white truncate">
                  {t(activeLabInfo.titleKey)}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Quick Experiment Switcher Pills */}
              <div className="hidden md:flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
                {LAB_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openExperimentPage(item.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer ${
                      activeLab === item.id
                        ? item.activeBadge
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.index}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleLabFullscreen}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                <span>{t('fullscreenLabModeBtn')}</span>
              </button>
            </div>
          </div>

          {/* Active Experiment Workbench Immediately Visible at Top */}
          {!isLabFullscreen && renderActiveLabContent()}

          {/* Fullscreen Immersive Overlay for Active Experiment */}
          {isLabFullscreen && (
            <div
              ref={fullscreenStageRef}
              className="fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label={`${t(activeLabInfo.titleKey)} · ${t('fullscreenBtn')}`}
            >
              <div className="sticky top-0 z-30 bg-zinc-950 border-b border-zinc-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`font-mono text-xs font-bold ${activeLabInfo.textClass} tabular-nums shrink-0`}>
                      {t('labExperimentPrefix')} {activeLabInfo.index}
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white truncate">
                      {t(activeLabInfo.titleKey)}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={toggleLabFullscreen}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Minimize2 className="w-4 h-4 shrink-0" />
                      <span>{t('fullscreenExitBtn')}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {renderActiveLabContent()}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="concept-lab" className="py-10 lg:py-14 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & 4 Experiments Menu Page */}
        <div className="mb-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-cyan-400 mb-1.5">
                {t('labKicker')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t('labTitle')}
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              {tc('किसी भी प्रयोग पर टैप करें — वह सीधे नए पेज में शुरू हो जाएगा।')}
            </p>
          </div>

          {/* 4 Lab Experiment Cards */}
          <div className="flex flex-col gap-3">
            {LAB_OPTIONS.map((labItem) => {
              const Icon = labItem.icon;
              return (
                <button
                  key={labItem.id}
                  type="button"
                  onClick={() => openExperimentPage(labItem.id)}
                  className={`w-full min-h-[64px] px-4 py-3.5 rounded-xl border text-start flex items-center justify-between gap-3 bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-900/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${labItem.ringClass}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums bg-zinc-950 border border-zinc-800 ${labItem.textClass}`}
                    >
                      {labItem.index}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 shrink-0 ${labItem.textClass}`} />
                        <span className="text-sm sm:text-base font-bold text-white leading-snug">
                          {t(labItem.titleKey)}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-snug">
                        {t(labItem.hintKey)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${labItem.activeBadge} whitespace-nowrap`}
                    >
                      <span>{t('labOpenBadge')}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Formula & Reaction Cheat Sheet Directly Below Experiments */}
        <div id="formulas" className="pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-violet-400 mb-1">
                {t('formulasKicker')} ({visibleFormulas.length} {t('formulasCountSuffix')})
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {t('formulasTitle')}
              </h3>
              <p className="text-sm text-zinc-400 mt-0.5">
                {t('formulasSubtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg self-start md:self-auto">
              {(
                [
                  { id: 'सभी', label: t('formulaFilterAll') },
                  { id: 'गणित', label: t('formulaFilterMaths') },
                  { id: 'भौतिक विज्ञान', label: t('formulaFilterPhysics') },
                  { id: 'रसायन विज्ञान', label: t('formulaFilterChemistry') },
                ] as { id: FormulaFilter; label: string }[]
              ).map((tab) => {
                const activeBg =
                  tab.id === 'सभी'
                    ? 'bg-violet-600 text-white'
                    : FORMULA_CATEGORY_STYLES[tab.id].activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormulaFilter(tab.id)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      formulaFilter === tab.id
                        ? `${activeBg} shadow-sm`
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleFormulas.map((item, idx) => {
              const catClr = FORMULA_CATEGORY_STYLES[item.category];
              return (
                <div
                  key={item.id}
                  id={`formula-card-${item.id}`}
                  className={`p-4 rounded-xl border ${
                    highlightedFormulaId === item.id
                      ? 'border-amber-400 ring-2 ring-amber-400/75 shadow-[0_0_24px_rgba(245,158,11,0.3)]'
                      : `border-zinc-800 ${catClr.borderHover}`
                  } bg-zinc-900 flex flex-col justify-between transition-all`}
                >
                  <div>
                    <p className={`text-xs ${catClr.label} mb-1 tabular-nums`}>
                      {String(idx + 1).padStart(2, '0')}. {formulaCategoryLabel[item.category]} · {tc(item.chapter)}
                    </p>
                    <p className="text-sm font-semibold text-white mb-2.5">{tc(item.title)}</p>
                    <div
                      dir="ltr"
                      className={`p-2.5 rounded-lg bg-zinc-950 border ${catClr.code} font-mono text-xs sm:text-sm break-words mb-2.5`}
                    >
                      {item.formula}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{tc(item.variables)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
