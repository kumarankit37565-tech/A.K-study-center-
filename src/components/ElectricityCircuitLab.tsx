import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Download,
  Flame,
  Lightbulb,
  Pause,
  Play,
  Plus,
  Power,
  RotateCcw,
  Trash2,
  Zap,
} from 'lucide-react';
import { playQuizTone } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';

type CircuitType = 'series' | 'parallel';
type SourceMode = 'voltage' | 'current';
type WireMaterialId = 'nichrome' | 'copper' | 'tungsten';
type FlowDirectionMode = 'conventional' | 'electron';
type FuseLimitOption = 0 | 5 | 10;

interface MaterialConfig {
  id: WireMaterialId;
  label: string;
  shortLabel: string;
  resistivityLabel: string;
  thermalMultiplier: number;
  note: string;
}

const MATERIAL_CONFIGS: Record<WireMaterialId, MaterialConfig> = {
  nichrome: {
    id: 'nichrome',
    label: 'नाइक्रोम (उच्च प्रतिरोध हीटर तार)',
    shortLabel: 'नाइक्रोम',
    resistivityLabel: 'ρ = 1.1 × 10⁻⁶ Ω·m',
    thermalMultiplier: 1.9,
    note: 'मिश्रधातु होने के कारण प्रतिरोधकता अधिक होती है और धारा बहने पर यह शीघ्र लाल-तप्त हो जाता है।',
  },
  copper: {
    id: 'copper',
    label: 'ताँबा / कॉपर (कम प्रतिरोध चालक)',
    shortLabel: 'ताँबा',
    resistivityLabel: 'ρ = 1.68 × 10⁻⁸ Ω·m',
    thermalMultiplier: 0.45,
    note: 'ताँबे की प्रतिरोधकता बहुत कम होती है; सामान्य धारा पर यह ठंडा रहता है और बहुत उच्च धारा पर ही गर्म होता है।',
  },
  tungsten: {
    id: 'tungsten',
    label: 'टंगस्टन (उच्च गलनांक फिलामेंट)',
    shortLabel: 'टंगस्टन',
    resistivityLabel: 'ρ = 5.6 × 10⁻⁸ Ω·m',
    thermalMultiplier: 2.35,
    note: 'गलनांक 3380°C होने के कारण अत्यधिक ऊष्मा पर यह चमकदार लाल-नारंगी होकर प्रकाश भी उत्सर्जित करता है।',
  },
};

export interface ObservationRow {
  id: string;
  serial: number;
  circuitType: CircuitType;
  sourceMode: SourceMode;
  material: WireMaterialId;
  rValues: number[];
  rEq: number;
  voltage: number;
  current: number;
  power: number;
  heatJoules: number;
  maxTempC: number;
}

interface ElectricityCircuitLabProps {
  soundEffects?: boolean;
}

const OBSERVATION_STORAGE_KEY = 'ak_study_center_circuit_observations_v1';

function getThermalVisual(tempC: number, isActive: boolean): {
  stroke: string;
  glowOpacity: number;
  glowColor: string;
  label: string;
  badgeClass: string;
} {
  if (!isActive || tempC < 52) {
    return {
      stroke: '#94A3B8',
      glowOpacity: 0,
      glowColor: '#EF4444',
      label: 'सामान्य / ठंडा',
      badgeClass: 'text-zinc-300 bg-zinc-900 border-zinc-700',
    };
  }
  if (tempC < 140) {
    return {
      stroke: '#F59E0B',
      glowOpacity: 0.25,
      glowColor: '#F59E0B',
      label: 'हल्का गर्म',
      badgeClass: 'text-amber-300 bg-amber-950/60 border-amber-700',
    };
  }
  if (tempC < 300) {
    return {
      stroke: '#F97316',
      glowOpacity: 0.48,
      glowColor: '#EA580C',
      label: 'गर्म (नारंगी-लाल)',
      badgeClass: 'text-orange-300 bg-orange-950/60 border-orange-700',
    };
  }
  if (tempC < 580) {
    return {
      stroke: '#EF4444',
      glowOpacity: 0.78,
      glowColor: '#DC2626',
      label: 'लाल-गर्म (Red Hot)',
      badgeClass: 'text-red-300 bg-red-950/70 border-red-600',
    };
  }
  return {
    stroke: '#FCA5A5',
    glowOpacity: 0.98,
    glowColor: '#EF4444',
    label: 'अति तप्त चमकदार लाल',
    badgeClass: 'text-red-200 bg-red-900/70 border-red-500',
  };
}

function buildResistorPolyline(cx: number, cy: number, span: number = 76): string {
  const startX = cx - span / 2;
  const step = span / 8;
  const amp = 10;
  return [
    `${startX},${cy}`,
    `${startX + step},${cy - amp}`,
    `${startX + step * 2},${cy + amp}`,
    `${startX + step * 3},${cy - amp}`,
    `${startX + step * 4},${cy + amp}`,
    `${startX + step * 5},${cy - amp}`,
    `${startX + step * 6},${cy + amp}`,
    `${startX + step * 7},${cy - amp * 0.5}`,
    `${startX + span},${cy}`,
  ].join(' ');
}

function wrapUnit(val: number): number {
  return ((val % 1) + 1) % 1;
}

function getSeriesLoopPoint(t: number): { x: number; y: number } {
  const left = 70;
  const right = 590;
  const top = 115;
  const bottom = 310;
  const w = right - left;
  const h = bottom - top;
  const p = 2 * (w + h);
  const d = wrapUnit(t) * p;
  if (d < w) return { x: left + d, y: top };
  if (d < w + h) return { x: right, y: top + (d - w) };
  if (d < 2 * w + h) return { x: right - (d - w - h), y: bottom };
  return { x: left, y: bottom - (d - 2 * w - h) };
}

function getParallelOuterPoint(t: number): { x: number; y: number } {
  const left = 70;
  const right = 590;
  const midY = 145;
  const bottom = 310;
  const leftUp = bottom - midY;
  const leftFeed = 195 - left;
  const rightReturn = right - 575;
  const rightDown = bottom - midY;
  const bottomWidth = right - left;
  const total = leftUp + leftFeed + rightReturn + rightDown + bottomWidth;
  const d = wrapUnit(t) * total;
  if (d < leftUp) return { x: left, y: bottom - d };
  if (d < leftUp + leftFeed) return { x: left + (d - leftUp), y: midY };
  if (d < leftUp + leftFeed + rightReturn) {
    return { x: 575 + (d - leftUp - leftFeed), y: midY };
  }
  if (d < leftUp + leftFeed + rightReturn + rightDown) {
    return { x: right, y: midY + (d - leftUp - leftFeed - rightReturn) };
  }
  return {
    x: right - (d - leftUp - leftFeed - rightReturn - rightDown),
    y: bottom,
  };
}

export function ElectricityCircuitLab({
  soundEffects = false,
}: ElectricityCircuitLabProps) {
  const { tc } = useI18n();
  const [circuitType, setCircuitType] = useState<CircuitType>('series');
  const [sourceMode, setSourceMode] = useState<SourceMode>('voltage');
  const [material, setMaterial] = useState<WireMaterialId>('nichrome');
  const [resistorCount, setResistorCount] = useState<2 | 3>(2);
  const [branchEnabled, setBranchEnabled] = useState<[boolean, boolean, boolean]>([
    true,
    true,
    true,
  ]);
  const [showLoadBulb, setShowLoadBulb] = useState<boolean>(true);

  const [voltageSet, setVoltageSet] = useState<number>(12);
  const [currentSet, setCurrentSet] = useState<number>(2.0);
  const [r1, setR1] = useState<number>(4);
  const [r2, setR2] = useState<number>(12);
  const [r3, setR3] = useState<number>(6);
  const [durationSec, setDurationSec] = useState<number>(10);

  const [isSwitchClosed, setIsSwitchClosed] = useState<boolean>(true);
  const [fuseLimit, setFuseLimit] = useState<FuseLimitOption>(10);
  const [isFuseBlown, setIsFuseBlown] = useState<boolean>(false);
  const [flowDirection, setFlowDirection] = useState<FlowDirectionMode>('conventional');
  const [isFlowPlaying, setIsFlowPlaying] = useState<boolean>(true);
  const [flowPhase, setFlowPhase] = useState<number>(0);
  const [branchPhases, setBranchPhases] = useState<[number, number, number]>([0, 0.33, 0.66]);
  const [recordFeedback, setRecordFeedback] = useState<string | null>(null);

  const [observations, setObservations] = useState<ObservationRow[]>(() => {
    try {
      const raw = localStorage.getItem(OBSERVATION_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ObservationRow[]) : [];
    } catch {
      return [];
    }
  });

  const activeResistors = useMemo(
    () => (resistorCount === 3 ? [r1, r2, r3] : [r1, r2]),
    [resistorCount, r1, r2, r3]
  );

  const isAnySeriesBranchOpen = useMemo(() => {
    if (circuitType !== 'series') return false;
    return activeResistors.some((_, idx) => !branchEnabled[idx]);
  }, [circuitType, activeResistors, branchEnabled]);

  const closedParallelResistors = useMemo(() => {
    return activeResistors.filter((_, idx) => branchEnabled[idx]);
  }, [activeResistors, branchEnabled]);

  const isCircuitClosedByBranches = useMemo(() => {
    if (circuitType === 'series') return !isAnySeriesBranchOpen;
    return closedParallelResistors.length > 0;
  }, [circuitType, isAnySeriesBranchOpen, closedParallelResistors]);

  const rEq = useMemo(() => {
    if (circuitType === 'series') {
      return activeResistors.reduce((acc, r) => acc + r, 0);
    }
    if (closedParallelResistors.length === 0) return Infinity;
    const invSum = closedParallelResistors.reduce((acc, r) => acc + 1 / r, 0);
    return 1 / invSum;
  }, [circuitType, activeResistors, closedParallelResistors]);

  const rawLiveCurrent = useMemo(() => {
    if (!isSwitchClosed || !isCircuitClosedByBranches || !Number.isFinite(rEq)) {
      return 0;
    }
    if (sourceMode === 'voltage') {
      return voltageSet / rEq;
    }
    return currentSet;
  }, [isSwitchClosed, isCircuitClosedByBranches, rEq, sourceMode, voltageSet, currentSet]);

  useEffect(() => {
    if (fuseLimit > 0 && isSwitchClosed && !isFuseBlown && rawLiveCurrent > fuseLimit) {
      setIsFuseBlown(true);
      if (soundEffects) {
        playQuizTone(false);
      }
    }
  }, [fuseLimit, isSwitchClosed, isFuseBlown, rawLiveCurrent, soundEffects]);

  const isCircuitActive =
    isSwitchClosed && !isFuseBlown && isCircuitClosedByBranches && Number.isFinite(rEq);
  const totalCurrent = isCircuitActive ? rawLiveCurrent : 0;
  const totalVoltage = isCircuitActive
    ? sourceMode === 'voltage'
      ? voltageSet
      : totalCurrent * rEq
    : sourceMode === 'voltage'
      ? voltageSet
      : 0;

  const branchMetrics = useMemo(() => {
    const matFactor = MATERIAL_CONFIGS[material].thermalMultiplier;
    return activeResistors.map((rVal, idx) => {
      const enabled = branchEnabled[idx];
      if (!isCircuitActive || !enabled) {
        return {
          name: `R${idx + 1}`,
          resistance: rVal,
          enabled,
          current: 0,
          voltageDrop: 0,
          power: 0,
          heat: 0,
          tempC: 28,
        };
      }
      const bCurrent =
        circuitType === 'series' ? totalCurrent : totalVoltage / rVal;
      const bVoltage =
        circuitType === 'series' ? totalCurrent * rVal : totalVoltage;
      const bPower = bCurrent * bCurrent * rVal;
      const bHeat = bPower * durationSec;
      const tempC = Math.min(1150, 28 + bPower * 8.6 * matFactor);
      return {
        name: `R${idx + 1}`,
        resistance: rVal,
        enabled,
        current: bCurrent,
        voltageDrop: bVoltage,
        power: bPower,
        heat: bHeat,
        tempC,
      };
    });
  }, [
    activeResistors,
    branchEnabled,
    circuitType,
    durationSec,
    isCircuitActive,
    material,
    totalCurrent,
    totalVoltage,
  ]);

  const totalPower = isCircuitActive ? totalVoltage * totalCurrent : 0;
  const totalHeatJoules = totalPower * durationSec;
  const energyKwh10Hr = (totalPower * 10) / 1000;
  const maxTempC = useMemo(
    () =>
      branchMetrics.reduce((max, item) => Math.max(max, item.tempC), 28),
    [branchMetrics]
  );

  const wireTempC = useMemo(() => {
    if (!isCircuitActive) return 28;
    const matFactor = MATERIAL_CONFIGS[material].thermalMultiplier;
    const baseBusHeat = totalCurrent * totalCurrent * 1.45 * matFactor;
    const conductedHeat = (maxTempC - 28) * 0.28;
    return Math.min(980, 28 + baseBusHeat + conductedHeat);
  }, [isCircuitActive, material, totalCurrent, maxTempC]);

  const wireVisual = getThermalVisual(wireTempC, isCircuitActive);
  const bulbBrightness = isCircuitActive ? Math.min(1, totalPower / 95) : 0;

  useEffect(() => {
    if (!isCircuitActive || !isFlowPlaying || totalCurrent <= 0) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const dir = flowDirection === 'conventional' ? 1 : -1;
      const mainSpeed = Math.min(totalCurrent * 0.14, 1.4) * dir;
      setFlowPhase((prev) => wrapUnit(prev + dt * mainSpeed));
      setBranchPhases((prev) => [
        wrapUnit(prev[0] + dt * Math.min((branchMetrics[0]?.current || 0) * 0.22, 1.8) * dir),
        wrapUnit(prev[1] + dt * Math.min((branchMetrics[1]?.current || 0) * 0.22, 1.8) * dir),
        wrapUnit(prev[2] + dt * Math.min((branchMetrics[2]?.current || 0) * 0.22, 1.8) * dir),
      ]);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isCircuitActive, isFlowPlaying, totalCurrent, flowDirection, branchMetrics]);

  const toggleBranch = (idx: number) => {
    setIsFuseBlown(false);
    setBranchEnabled((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[idx] = !next[idx];
      return next;
    });
  };

  const saveObservations = (next: ObservationRow[]) => {
    setObservations(next);
    try {
      localStorage.setItem(OBSERVATION_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleRecordObservation = () => {
    if (!Number.isFinite(rEq)) return;
    const nextSerial =
      observations.length > 0
        ? observations[observations.length - 1].serial + 1
        : 1;
    const row: ObservationRow = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      serial: nextSerial,
      circuitType,
      sourceMode,
      material,
      rValues: [...activeResistors],
      rEq,
      voltage: totalVoltage,
      current: totalCurrent,
      power: totalPower,
      heatJoules: totalHeatJoules,
      maxTempC,
    };
    const next = [...observations, row].slice(-25);
    saveObservations(next);
    setRecordFeedback(`रीडिंग #${nextSerial} तालिका व V-I ग्राफ़ पर सहेजी गई`);
    window.setTimeout(() => setRecordFeedback(null), 2600);
  };

  const handleDownloadCsv = () => {
    if (observations.length === 0) return;
    const header = [
      'S.No',
      'Circuit_Order',
      'Wire_Material',
      'Resistors_Ohm',
      'Equivalent_Req_Ohm',
      'Voltage_V',
      'Current_I_A',
      'Power_W',
      'Heat_J',
      'Max_Temp_C',
      'Measured_V_by_I_Ohm',
    ];
    const rows = observations.map((row) => [
      row.serial,
      row.circuitType === 'series' ? 'Series' : 'Parallel',
      row.material,
      row.rValues.join('+'),
      row.rEq.toFixed(2),
      row.voltage.toFixed(2),
      row.current.toFixed(2),
      row.power.toFixed(2),
      row.heatJoules.toFixed(1),
      Math.round(row.maxTempC),
      row.current > 0 ? (row.voltage / row.current).toFixed(2) : '0.00',
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ak-study-center-circuit-observations.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const applyPreset = (
    preset: 'series-heat' | 'parallel-home' | 'red-hot-coil' | 'fuse-trip'
  ) => {
    setIsFuseBlown(false);
    setIsSwitchClosed(true);
    setBranchEnabled([true, true, true]);
    setIsFlowPlaying(true);

    if (preset === 'series-heat') {
      setCircuitType('series');
      setSourceMode('current');
      setMaterial('nichrome');
      setResistorCount(2);
      setCurrentSet(3.5);
      setR1(2);
      setR2(16);
      setFuseLimit(10);
    } else if (preset === 'parallel-home') {
      setCircuitType('parallel');
      setSourceMode('voltage');
      setMaterial('copper');
      setResistorCount(3);
      setVoltageSet(12);
      setR1(6);
      setR2(12);
      setR3(4);
      setFuseLimit(10);
    } else if (preset === 'red-hot-coil') {
      setCircuitType('series');
      setSourceMode('current');
      setMaterial('tungsten');
      setResistorCount(2);
      setCurrentSet(4.5);
      setR1(5);
      setR2(20);
      setFuseLimit(10);
    } else {
      setCircuitType('parallel');
      setSourceMode('voltage');
      setMaterial('nichrome');
      setResistorCount(3);
      setVoltageSet(22);
      setR1(2);
      setR2(2);
      setR3(3);
      setFuseLimit(10);
    }
  };

  const handleResetLab = () => {
    setCircuitType('series');
    setSourceMode('voltage');
    setMaterial('nichrome');
    setResistorCount(2);
    setBranchEnabled([true, true, true]);
    setShowLoadBulb(true);
    setVoltageSet(12);
    setCurrentSet(2.0);
    setR1(4);
    setR2(12);
    setR3(6);
    setDurationSec(10);
    setIsSwitchClosed(true);
    setFuseLimit(10);
    setIsFuseBlown(false);
    setFlowDirection('conventional');
    setIsFlowPlaying(true);
  };

  const parallelBranchYs =
    resistorCount === 3 ? [68, 145, 222] : [92, 198];

  const seriesResistorXs =
    resistorCount === 3 ? [255, 385, 515] : [305, 470];

  const ammeterNeedleAngle = -110 + Math.min(1, totalCurrent / 12) * 220;
  const voltmeterNeedleAngle = -110 + Math.min(1, totalVoltage / 30) * 220;

  // V-I graph scaling (I up to 10A, V up to 30V)
  const viMaxI = Math.max(10, Math.ceil(totalCurrent + 1));
  const viMaxV = Math.max(25, Math.ceil(totalVoltage + 5));
  const viLineEndI = Number.isFinite(rEq) && rEq > 0 ? Math.min(viMaxI, viMaxV / rEq) : 0;
  const viLineEndV = Number.isFinite(rEq) ? viLineEndI * rEq : 0;

  return (
    <div className="space-y-8 mb-14">
      {/* Top Quick Experiment Presets & Mode Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-lg"
            role="group"
            aria-label={tc('परिपथ क्रम चुनें')}
          >
            <button
              type="button"
              onClick={() => {
                setIsFuseBlown(false);
                setCircuitType('series');
              }}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                circuitType === 'series'
                  ? 'ak-brand-btn text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {tc('श्रेणी क्रम (Series)')}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFuseBlown(false);
                setCircuitType('parallel');
              }}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                circuitType === 'parallel'
                  ? 'ak-brand-btn text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {tc('समांतर क्रम (Parallel)')}
            </button>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-lg"
            role="group"
            aria-label={tc('स्रोत मोड चुनें')}
          >
            <button
              type="button"
              onClick={() => {
                setIsFuseBlown(false);
                setSourceMode('voltage');
              }}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sourceMode === 'voltage'
                  ? 'bg-zinc-800 text-white border border-zinc-600'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tc('बैटरी मोड (नियत V)')}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFuseBlown(false);
                setSourceMode('current');
              }}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sourceMode === 'current'
                  ? 'bg-zinc-800 text-white border border-zinc-600'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tc('जूल तापन मोड (नियत I)')}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-400 whitespace-nowrap">{tc('त्वरित प्रयोग:')}</span>
          <button
            type="button"
            onClick={() => applyPreset('series-heat')}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {tc('श्रेणी तापन तुलना')}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('parallel-home')}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {tc('समांतर शाखा धारा')}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('red-hot-coil')}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-red-300 bg-red-950/40 border border-red-700/70 hover:border-red-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {tc('लाल-तप्त हीटर तार')}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('fuse-trip')}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-orange-300 bg-orange-950/40 border border-orange-700/70 hover:border-orange-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {tc('फ्यूज़ सुरक्षा परीक्षण')}
          </button>
        </div>
      </div>

      {/* Main Two-Zone Simulation Stage + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Live Circuit Stage */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-zinc-300">
              {tc('भौतिक विज्ञान अध्याय 11')} ·{' '}
              {circuitType === 'series'
                ? tc('श्रेणी क्रम परिपथ') + ' (R = R₁ + R₂' + (resistorCount === 3 ? ' + R₃)' : ')')
                : tc('समांतर क्रम परिपथ') + ' (1/R = 1/R₁ + 1/R₂' + (resistorCount === 3 ? ' + 1/R₃)' : ')')}
            </span>
            <div dir="ltr" className="flex items-center gap-3 text-xs font-mono tabular-nums">
              <span className="text-amber-400 font-semibold">
                Rₑq = {Number.isFinite(rEq) ? `${rEq.toFixed(2)} Ω` : `∞ (${tc('खुला')})`}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-red-400 font-semibold">
                I = {totalCurrent.toFixed(2)} A
              </span>
            </div>
          </div>

          {isFuseBlown && (
            <div className="p-3 rounded-lg bg-red-950/70 border border-red-500 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-red-200 font-semibold">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  {tc(`अधिक धारा (${rawLiveCurrent.toFixed(2)} A > ${fuseLimit} A फ्यूज़ सीमा) के कारण सुरक्षा फ्यूज़ उड़ गया है!`)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsFuseBlown(false);
                  if (circuitType === 'parallel' && rawLiveCurrent > fuseLimit && Number.isFinite(rEq)) {
                    setVoltageSet(Math.max(4, Math.floor((fuseLimit * rEq) * 0.8)));
                  }
                }}
                className="min-h-[34px] px-3 py-1 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-md whitespace-nowrap cursor-pointer"
              >
                {tc('फ्यूज़ बदलें व पुनः चलाएँ')}
              </button>
            </div>
          )}

          {!isCircuitClosedByBranches && isSwitchClosed && !isFuseBlown && (
            <div className="p-3 rounded-lg bg-amber-950/60 border border-amber-600/70 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-amber-200 font-medium">
                {circuitType === 'series'
                  ? tc('श्रेणी क्रम में एक शाखा स्विच खुली होने से पूरा परिपथ टूट गया है (I = 0 A) — यही श्रेणी क्रम की मुख्य विशेषता है।')
                  : tc('समांतर क्रम की सभी शाखाओं के स्विच बंद हैं — कम से कम एक शाखा चालू करें।')}
              </p>
              <button
                type="button"
                onClick={() => setBranchEnabled([true, true, true])}
                className="min-h-[32px] px-3 py-1 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md whitespace-nowrap cursor-pointer"
              >
                {tc('सभी शाखाएँ जोड़ें')}
              </button>
            </div>
          )}

          {/* Live SVG Circuit Schematic Workbench */}
          <div dir="ltr">
          <svg
            viewBox="0 0 660 365"
            className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
            role="img"
            aria-label={tc(`${circuitType === 'series' ? 'श्रेणी क्रम' : 'समांतर क्रम'} लाइव विद्युत परिपथ आरेख`)}
          >
            <defs>
              <pattern id="lab-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path
                  d="M 22 0 L 0 0 0 22"
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="0.9"
                />
              </pattern>
              <filter id="thermal-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="bulb-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="660" height="365" fill="url(#lab-grid)" />

            {/* Outer Loop Base Wires */}
            {circuitType === 'series' ? (
              <>
                {wireVisual.glowOpacity > 0 && (
                  <rect
                    x="70"
                    y="115"
                    width="520"
                    height="195"
                    fill="none"
                    stroke={wireVisual.glowColor}
                    strokeOpacity={wireVisual.glowOpacity * 0.42}
                    strokeWidth="9"
                    rx="6"
                    filter="url(#thermal-glow)"
                  />
                )}
                <rect
                  x="70"
                  y="115"
                  width="520"
                  height="195"
                  fill="none"
                  stroke={wireVisual.stroke}
                  strokeWidth="3.2"
                  rx="6"
                />
              </>
            ) : (
              <>
                {wireVisual.glowOpacity > 0 && (
                  <path
                    d="M 70 310 L 70 145 L 195 145 M 575 145 L 590 145 L 590 310 L 70 310"
                    fill="none"
                    stroke={wireVisual.glowColor}
                    strokeOpacity={wireVisual.glowOpacity * 0.42}
                    strokeWidth="9"
                    strokeLinejoin="round"
                    filter="url(#thermal-glow)"
                  />
                )}
                <path
                  d="M 70 310 L 70 145 L 195 145 M 575 145 L 590 145 L 590 310 L 70 310"
                  fill="none"
                  stroke={wireVisual.stroke}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="195"
                  y1={parallelBranchYs[0]}
                  x2="195"
                  y2={parallelBranchYs[parallelBranchYs.length - 1]}
                  stroke={wireVisual.stroke}
                  strokeWidth="3.2"
                />
                <line
                  x1="575"
                  y1={parallelBranchYs[0]}
                  x2="575"
                  y2={parallelBranchYs[parallelBranchYs.length - 1]}
                  stroke={wireVisual.stroke}
                  strokeWidth="3.2"
                />
                <circle cx="195" cy="145" r="4.5" fill="#F4F4F5" />
                <circle cx="575" cy="145" r="4.5" fill="#F4F4F5" />
              </>
            )}

            {/* Parallel Individual Branch Wires + Clickable Branch Switches + Resistors */}
            {circuitType === 'parallel' &&
              branchMetrics.map((bm, idx) => {
                const y = parallelBranchYs[idx];
                const tv = getThermalVisual(bm.tempC, isCircuitActive && bm.enabled);
                const phase = branchPhases[idx];
                return (
                  <g key={bm.name}>
                    {tv.glowOpacity > 0 && (
                      <line
                        x1="195"
                        y1={y}
                        x2="575"
                        y2={y}
                        stroke={tv.glowColor}
                        strokeOpacity={tv.glowOpacity * 0.45}
                        strokeWidth="8"
                        filter="url(#thermal-glow)"
                      />
                    )}
                    <line
                      x1="195"
                      y1={y}
                      x2="575"
                      y2={y}
                      stroke={bm.enabled ? tv.stroke : '#3F3F46'}
                      strokeDasharray={bm.enabled ? undefined : '5 4'}
                      strokeWidth="3"
                    />
                    <circle cx="195" cy={y} r="3.5" fill="#E4E4E7" />
                    <circle cx="575" cy={y} r="3.5" fill="#E4E4E7" />

                    {/* Animated charges on branch */}
                    {isCircuitActive &&
                      bm.enabled &&
                      [0, 0.25, 0.5, 0.75].map((off, pIdx) => {
                        const pos = (phase + off) % 1;
                        return (
                          <circle
                            key={pIdx}
                            cx={195 + pos * 380}
                            cy={y}
                            r="3.8"
                            fill={flowDirection === 'conventional' ? '#FB923C' : '#38BDF8'}
                          />
                        );
                      })}

                    {/* Clickable Branch Mini-Switch S_k */}
                    <g
                      onClick={() => toggleBranch(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      <rect x="214" y={y - 11} width="32" height="22" fill="#09090B" />
                      <circle cx="218" cy={y} r="3" fill="#E4E4E7" />
                      <circle cx="242" cy={y} r="3" fill="#E4E4E7" />
                      <line
                        x1="218"
                        y1={y}
                        x2={bm.enabled ? '242' : '238'}
                        y2={bm.enabled ? y : y - 11}
                        stroke={bm.enabled ? '#22C55E' : '#EF4444'}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <text
                        x="230"
                        y={y + 18}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={bm.enabled ? '#4ADE80' : '#F87171'}
                      >
                        S{idx + 1}
                      </text>
                    </g>

                    {/* Resistor housing + glowing coil */}
                    <rect x="336" y={y - 16} width="88" height="32" fill="#09090B" />
                    {tv.glowOpacity > 0.2 && (
                      <polyline
                        points={buildResistorPolyline(380, y, 80)}
                        fill="none"
                        stroke={tv.glowColor}
                        strokeOpacity={tv.glowOpacity}
                        strokeWidth="6.5"
                        strokeLinejoin="round"
                        filter="url(#thermal-glow)"
                      />
                    )}
                    <polyline
                      points={buildResistorPolyline(380, y, 80)}
                      fill="none"
                      stroke={bm.enabled ? tv.stroke : '#52525B'}
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />

                    {/* Heat waves */}
                    {isCircuitActive && bm.enabled && bm.tempC >= 200 && (
                      <path
                        d={`M 366 ${y - 21} q 4 -6 0 -11 M 380 ${y - 21} q 4 -6 0 -11 M 394 ${y - 21} q 4 -6 0 -11`}
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Live labels */}
                    <text
                      x="292"
                      y={y - 10}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={bm.enabled ? '#FDBA74' : '#71717A'}
                    >
                      I{idx + 1}={bm.current.toFixed(2)}A
                    </text>
                    <text
                      x="380"
                      y={y + 27}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={bm.enabled ? '#F4F4F5' : '#71717A'}
                    >
                      {bm.name}={bm.resistance}Ω · {Math.round(bm.tempC)}°C
                    </text>
                    <text
                      x="505"
                      y={y - 10}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#A1A1AA"
                    >
                      P{idx + 1}={bm.power.toFixed(1)}W
                    </text>
                  </g>
                );
              })}

            {/* Series Resistors + Clickable Component Fault Switches */}
            {circuitType === 'series' &&
              branchMetrics.map((bm, idx) => {
                const cx = seriesResistorXs[idx];
                const cy = 115;
                const tv = getThermalVisual(bm.tempC, isCircuitActive);
                return (
                  <g key={bm.name}>
                    <rect x={cx - 44} y={cy - 18} width="88" height="36" fill="#09090B" />
                    {tv.glowOpacity > 0.2 && (
                      <polyline
                        points={buildResistorPolyline(cx, cy, 80)}
                        fill="none"
                        stroke={tv.glowColor}
                        strokeOpacity={tv.glowOpacity}
                        strokeWidth="7"
                        strokeLinejoin="round"
                        filter="url(#thermal-glow)"
                      />
                    )}
                    <polyline
                      points={buildResistorPolyline(cx, cy, 80)}
                      fill="none"
                      stroke={bm.enabled ? tv.stroke : '#52525B'}
                      strokeDasharray={bm.enabled ? undefined : '4 3'}
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {isCircuitActive && bm.tempC >= 200 && (
                      <path
                        d={`M ${cx - 14} ${cy - 22} q 4 -6 0 -12 M ${cx} ${cy - 22} q 4 -6 0 -12 M ${cx + 14} ${cy - 22} q 4 -6 0 -12`}
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    )}
                    <text
                      x={cx}
                      y={cy - 36}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={bm.tempC >= 200 ? '#FCA5A5' : '#F4F4F5'}
                    >
                      {bm.name} = {bm.resistance} Ω
                    </text>
                    <text
                      x={cx}
                      y={cy - 21}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#FDBA74"
                    >
                      V{idx + 1}={bm.voltageDrop.toFixed(1)}V · {bm.power.toFixed(1)}W
                    </text>
                    <text
                      x={cx}
                      y={cy + 30}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={bm.tempC >= 140 ? '#F87171' : '#A1A1AA'}
                    >
                      {bm.enabled ? `${Math.round(bm.tempC)}°C` : tc('खुला (OFF)')}
                    </text>
                  </g>
                );
              })}

            {/* Moving Particles on Main Outer Loop */}
            {isCircuitActive &&
              [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((offset, idx) => {
                const pt =
                  circuitType === 'series'
                    ? getSeriesLoopPoint((flowPhase + offset) % 1)
                    : getParallelOuterPoint((flowPhase + offset) % 1);
                return (
                  <circle
                    key={`main-p-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="4.2"
                    fill={flowDirection === 'conventional' ? '#FB923C' : '#38BDF8'}
                  />
                );
              })}

            {/* Glowing Load Bulb on Right Rail */}
            {showLoadBulb && (
              <g transform="translate(590, 212)">
                {bulbBrightness > 0.05 && (
                  <circle
                    cx="0"
                    cy="0"
                    r={22 + bulbBrightness * 24}
                    fill="url(#bulb-halo)"
                    opacity={0.35 + bulbBrightness * 0.65}
                  />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r="17"
                  fill={bulbBrightness > 0.1 ? '#27200A' : '#09090B'}
                  stroke={bulbBrightness > 0.2 ? '#FACC15' : '#52525B'}
                  strokeWidth="2.2"
                />
                <path
                  d="M -7 4 Q -3 -7 0 2 Q 3 -7 7 4"
                  fill="none"
                  stroke={bulbBrightness > 0.08 ? '#FEF08A' : '#71717A'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <text
                  x="24"
                  y="3"
                  fontSize="10.5"
                  fontWeight="600"
                  fill={bulbBrightness > 0.2 ? '#FDE047' : '#A1A1AA'}
                >
                  {tc('बल्ब')} ({Math.round(bulbBrightness * 100)}%)
                </text>
              </g>
            )}

            {/* Clickable Switch K on Left Rail */}
            <g
              onClick={() => {
                if (isFuseBlown) setIsFuseBlown(false);
                setIsSwitchClosed((prev) => !prev);
              }}
              style={{ cursor: 'pointer' }}
            >
              <rect x="46" y="205" width="48" height="54" fill="#09090B" />
              <circle cx="70" cy="212" r="4" fill="#E4E4E7" />
              <circle cx="70" cy="252" r="4" fill="#E4E4E7" />
              <line
                x1="70"
                y1="252"
                x2={isSwitchClosed ? '70' : '89'}
                y2={isSwitchClosed ? '212' : '216'}
                stroke={isSwitchClosed ? '#22C55E' : '#EF4444'}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <text
                x="38"
                y="232"
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fill={isSwitchClosed ? '#4ADE80' : '#F87171'}
              >
                K ({isSwitchClosed ? 'ON' : 'OFF'})
              </text>
            </g>

            {/* Safety Fuse Box on Left Upper Rail */}
            <g>
              <rect
                x="56"
                y="152"
                width="28"
                height="40"
                rx="4"
                fill="#18181B"
                stroke={isFuseBlown ? '#EF4444' : '#52525B'}
                strokeWidth="1.8"
              />
              {!isFuseBlown ? (
                <path
                  d="M 70 156 Q 76 172 70 188"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.2"
                />
              ) : (
                <path
                  d="M 70 156 L 65 166 M 74 178 L 70 188"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="2.2"
                />
              )}
              <text
                x="48"
                y="175"
                textAnchor="end"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
                fill={isFuseBlown ? '#F87171' : '#A1A1AA'}
              >
                {fuseLimit > 0 ? `${tc('फ्यूज़')} ${fuseLimit}A` : tc('फ्यूज़ बंद')}
              </text>
            </g>

            {/* Main Analog + Digital Ammeter A */}
            <g
              transform={`translate(${circuitType === 'series' ? 148 : 132}, ${
                circuitType === 'series' ? 115 : 145
              })`}
            >
              <circle cx="0" cy="0" r="21" fill="#09090B" stroke="#FB923C" strokeWidth="2.4" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-14"
                stroke="#FB923C"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${ammeterNeedleAngle})`}
              />
              <circle cx="0" cy="0" r="3" fill="#FDBA74" />
              <text
                x="0"
                y="13"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
                fill="#FDBA74"
              >
                A
              </text>
              <text
                x="0"
                y="-28"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
                fill="#E4E4E7"
              >
                {totalCurrent.toFixed(2)} A
              </text>
            </g>

            {/* Parallel Analog + Digital Voltmeter V Across Network */}
            <g>
              <path
                d={
                  circuitType === 'series'
                    ? 'M 215 115 L 215 245 L 555 245 L 555 115'
                    : 'M 225 222 L 225 268 L 545 268 L 545 222'
                }
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
              <g
                transform={`translate(385, ${circuitType === 'series' ? 245 : 268})`}
              >
                <circle cx="0" cy="0" r="18" fill="#09090B" stroke="#38BDF8" strokeWidth="2.2" />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-12"
                  stroke="#38BDF8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  transform={`rotate(${voltmeterNeedleAngle})`}
                />
                <circle cx="0" cy="0" r="2.6" fill="#BAE6FD" />
                <text
                  x="0"
                  y="12"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#38BDF8"
                >
                  V
                </text>
                <text
                  x="30"
                  y="-12"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#BAE6FD"
                >
                  {totalVoltage.toFixed(2)} V
                </text>
              </g>
            </g>

            {/* Battery / Power Supply on Bottom Rail */}
            <g>
              <rect x="290" y="292" width="80" height="36" fill="#09090B" />
              <line x1="308" y1="296" x2="308" y2="324" stroke="#F4F4F5" strokeWidth="3.8" />
              <line x1="322" y1="303" x2="322" y2="317" stroke="#F4F4F5" strokeWidth="2.4" />
              <line x1="336" y1="296" x2="336" y2="324" stroke="#F4F4F5" strokeWidth="3.8" />
              <line x1="350" y1="303" x2="350" y2="317" stroke="#F4F4F5" strokeWidth="2.4" />
              <text x="294" y="303" fontSize="11" fontWeight="700" fill="#FB923C">
                +
              </text>
              <text x="360" y="303" fontSize="12" fontWeight="700" fill="#94A3B8">
                −
              </text>
              <text
                x="330"
                y="347"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
                fill="#F4F4F5"
              >
                {sourceMode === 'voltage'
                  ? `${tc('बैटरी स्रोत')}: ${voltageSet} V`
                  : `${tc('नियत धारा स्रोत')}: ${currentSet.toFixed(1)} A (${totalVoltage.toFixed(1)} V)`}
              </text>
            </g>
          </svg>
          </div>

          {/* 4 Live Readout Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <p className="text-xs text-zinc-400">{tc('तुल्य प्रतिरोध (Rₑq)')}</p>
              <p dir="ltr" className="text-base font-bold font-mono text-white tabular-nums">
                {Number.isFinite(rEq) ? `${rEq.toFixed(2)} Ω` : '∞'}
              </p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <p className="text-xs text-zinc-400">{tc('कुल धारा (I)')}</p>
              <p dir="ltr" className="text-base font-bold font-mono text-red-400 tabular-nums">
                {totalCurrent.toFixed(2)} A
              </p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <p className="text-xs text-zinc-400">{tc('शक्ति · ऊर्जा (10h)')}</p>
              <p dir="ltr" className="text-sm sm:text-base font-bold font-mono text-orange-400 tabular-nums">
                {totalPower.toFixed(1)} W · {energyKwh10Hr.toFixed(2)} kWh
              </p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <p className="text-xs text-zinc-400">{tc('अधिकतम तार ताप')}</p>
              <p
                dir="ltr"
                className={`text-sm sm:text-base font-bold font-mono tabular-nums ${
                  maxTempC >= 250
                    ? 'text-red-400'
                    : maxTempC >= 100
                      ? 'text-orange-400'
                      : 'text-zinc-200'
                }`}
              >
                {Math.round(maxTempC)} °C
              </p>
            </div>
          </div>

          {/* Per-Component Live Cards with Branch Switch Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {branchMetrics.map((bm, idx) => {
              const tv = getThermalVisual(bm.tempC, isCircuitActive && bm.enabled);
              return (
                <div
                  key={`metric-${bm.name}`}
                  className={`p-3 rounded-lg border text-xs flex flex-col gap-1.5 ${
                    bm.enabled ? tv.badgeClass : 'text-zinc-400 bg-zinc-950 border-zinc-800'
                  }`}
                >
                  <div dir="ltr" className="flex items-center justify-between gap-2 font-mono font-bold">
                    <span>
                      {bm.name} = {bm.resistance} Ω
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Flame className="w-3.5 h-3.5 shrink-0" />
                      {Math.round(bm.tempC)}°C
                    </span>
                  </div>
                  <p dir="ltr" className="font-mono text-[11px] opacity-90 tabular-nums">
                    I = {bm.current.toFixed(2)} A · V = {bm.voltageDrop.toFixed(1)} V · P ={' '}
                    {bm.power.toFixed(1)} W
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                    <span className="font-semibold text-[11px]">
                      {bm.enabled ? tc(tv.label) : tc('स्विच खुली')}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBranch(idx)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded border cursor-pointer ${
                        bm.enabled
                          ? 'bg-emerald-950/70 border-emerald-600 text-emerald-300'
                          : 'bg-red-950/70 border-red-600 text-red-300'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      S{idx + 1}: {bm.enabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Control & Physics Parameter Deck */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                {tc('परिपथ नियंत्रण व जूल तापन प्रयोगशाला')}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {tc('श्रेणी व समांतर क्रम, शाखा स्विच S₁–S₃, प्रतिरोध मान और तार का पदार्थ बदलकर धारा विभाजन व लाल-तप्त तापन देखें।')}
              </p>
            </div>

            {/* Wire Material + Resistor Count */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-1.5">
                  {tc('तार / प्रतिरोधक पदार्थ')}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['nichrome', 'copper', 'tungsten'] as WireMaterialId[]).map((matId) => (
                    <button
                      key={matId}
                      type="button"
                      onClick={() => setMaterial(matId)}
                      className={`min-h-[38px] px-2 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        material === matId
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {tc(MATERIAL_CONFIGS[matId].shortLabel)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-1.5">
                  {tc('प्रतिरोधकों की संख्या')}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {([2, 3] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setResistorCount(cnt)}
                      className={`min-h-[38px] px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        resistorCount === cnt
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {cnt} {tc('प्रतिरोधक')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3.5">
              {sourceMode === 'voltage' ? (
                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                    <label htmlFor="lab-voltage-slider" className="text-zinc-200">
                      {tc('बैटरी वोल्टेज (V)')}
                    </label>
                    <span dir="ltr" className="font-mono text-orange-400 tabular-nums">
                      {voltageSet} V
                    </span>
                  </div>
                  <input
                    id="lab-voltage-slider"
                    type="range"
                    min={1}
                    max={24}
                    step={1}
                    value={voltageSet}
                    onChange={(e) => setVoltageSet(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                    <label htmlFor="lab-current-slider" className="text-zinc-200">
                      {tc('नियत धारा मान (I) · H = I²Rt')}
                    </label>
                    <span dir="ltr" className="font-mono text-orange-400 tabular-nums">
                      {currentSet.toFixed(1)} A
                    </span>
                  </div>
                  <input
                    id="lab-current-slider"
                    type="range"
                    min={0.5}
                    max={5}
                    step={0.5}
                    value={currentSet}
                    onChange={(e) => setCurrentSet(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                  <label htmlFor="lab-r1-slider" className="text-zinc-200">
                    {tc('प्रतिरोध')} R₁
                  </label>
                  <span dir="ltr" className="font-mono text-red-400 tabular-nums">{r1} Ω</span>
                </div>
                <input
                  id="lab-r1-slider"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={r1}
                  onChange={(e) => setR1(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                  <label htmlFor="lab-r2-slider" className="text-zinc-200">
                    {tc('प्रतिरोध')} R₂
                  </label>
                  <span dir="ltr" className="font-mono text-red-400 tabular-nums">{r2} Ω</span>
                </div>
                <input
                  id="lab-r2-slider"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={r2}
                  onChange={(e) => setR2(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              {resistorCount === 3 && (
                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                    <label htmlFor="lab-r3-slider" className="text-zinc-200">
                      {tc('प्रतिरोध')} R₃
                    </label>
                    <span dir="ltr" className="font-mono text-red-400 tabular-nums">{r3} Ω</span>
                  </div>
                  <input
                    id="lab-r3-slider"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={r3}
                    onChange={(e) => setR3(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between text-xs sm:text-sm font-medium mb-1">
                  <label htmlFor="lab-time-slider" className="text-zinc-200">
                    {tc('तापन समय (t)')} · {tc('ऊष्मा')} H = {totalHeatJoules.toFixed(0)} J
                  </label>
                  <span className="font-mono text-amber-400 tabular-nums">
                    {durationSec} {tc('सेकंड')}
                  </span>
                </div>
                <input
                  id="lab-time-slider"
                  type="range"
                  min={1}
                  max={60}
                  step={1}
                  value={durationSec}
                  onChange={(e) => setDurationSec(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Switch, Fuse, Flow & Bulb Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-1.5">
                  {tc('सुरक्षा फ्यूज़ सीमा')}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {([5, 10, 0] as FuseLimitOption[]).map((lim) => (
                    <button
                      key={lim}
                      type="button"
                      onClick={() => {
                        setIsFuseBlown(false);
                        setFuseLimit(lim);
                      }}
                      className={`min-h-[36px] px-2 py-1 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${
                        fuseLimit === lim
                          ? 'bg-zinc-800 border-amber-400 text-amber-300'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {lim === 0 ? tc('बंद') : `${lim} A`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-1.5">
                  {tc('धारा प्रवाह दिशा')}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFlowDirection('conventional')}
                    className={`min-h-[36px] px-2 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      flowDirection === 'conventional'
                        ? 'bg-orange-950/60 border-orange-500 text-orange-300'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tc('पारंपरिक (+→−)')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlowDirection('electron')}
                    className={`min-h-[36px] px-2 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      flowDirection === 'electron'
                        ? 'bg-sky-950/60 border-sky-500 text-sky-300'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tc('इलेक्ट्रॉन (−→+)')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-zinc-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isFuseBlown) setIsFuseBlown(false);
                  setIsSwitchClosed((s) => !s);
                }}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isSwitchClosed && !isFuseBlown
                    ? 'bg-emerald-700 border-emerald-500 text-white'
                    : 'bg-zinc-950 border-red-500 text-red-300'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{tc('कुंजी K')}: {isSwitchClosed && !isFuseBlown ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLoadBulb((b) => !b)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  showLoadBulb
                    ? 'bg-amber-950/60 border-amber-500 text-amber-300'
                    : 'bg-zinc-950 border-zinc-700 text-zinc-400'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{tc('बल्ब लोड')}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlowPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold text-white ak-brand-btn rounded-lg transition-colors cursor-pointer"
              >
                {isFlowPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isFlowPlaying ? tc('रोकें') : tc('चलाएँ')}</span>
              </button>

              <button
                type="button"
                onClick={handleResetLab}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tc('रीसेट')}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-amber-400">
                  {tc(MATERIAL_CONFIGS[material].label)}
                </span>
                <span dir="ltr" className="font-mono text-[11px] text-zinc-400">
                  {MATERIAL_CONFIGS[material].resistivityLabel}
                </span>
              </div>
              {tc(MATERIAL_CONFIGS[material].note)}{' '}
              {circuitType === 'series'
                ? tc('श्रेणी क्रम में सभी प्रतिरोधकों में समान धारा (I) बहती है, इसलिए जिसका प्रतिरोध R अधिक होता है वह H = I²Rt के अनुसार अधिक गर्म व लाल होता है।')
                : tc('समांतर क्रम में सभी शाखाओं पर समान वोल्टेज (V) रहता है और किसी एक शाखा स्विच (S₁/S₂/S₃) को बंद करने पर बाकी शाखाएँ चालू रहती हैं।')}
            </div>
          </div>
        </div>
      </div>

      {/* Live V-I Characteristic Curve + Quantitative Observation Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live V-I Curve & Recorded Plotter */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div>
            <h3 className="text-base font-bold text-white">
              {tc('लाइव V–I अभिलक्षण ग्राफ़ (ओम का नियम)')}
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              {tc('लाल बिंदु वर्तमान मान है और हरे बिंदु तालिका में रिकॉर्ड किए गए प्रयोग दर्शाते हैं।')}
            </p>
          </div>

          <div dir="ltr">
          <svg
            viewBox="0 0 320 220"
            className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
            role="img"
            aria-label={tc('वोल्टेज बनाम विद्युत धारा लाइव ग्राफ़')}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => (
              <g key={`grid-${idx}`}>
                <line
                  x1="44"
                  y1={20 + frac * 165}
                  x2="300"
                  y2={20 + frac * 165}
                  stroke="#18181B"
                  strokeWidth="1"
                />
                <line
                  x1={44 + frac * 256}
                  y1="20"
                  x2={44 + frac * 256}
                  y2="185"
                  stroke="#18181B"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Axes */}
            <line x1="44" y1="185" x2="300" y2="185" stroke="#52525B" strokeWidth="1.5" />
            <line x1="44" y1="20" x2="44" y2="185" stroke="#52525B" strokeWidth="1.5" />

            {/* Theoretical V = I * R_eq Line */}
            {Number.isFinite(rEq) && rEq > 0 && (
              <line
                x1="44"
                y1="185"
                x2={44 + (viLineEndI / viMaxI) * 256}
                y2={185 - (viLineEndV / viMaxV) * 165}
                stroke="#F59E0B"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            )}

            {/* Recorded Observation Points */}
            {observations.map((obs) => {
              const px = 44 + Math.min(1, obs.current / viMaxI) * 256;
              const py = 185 - Math.min(1, obs.voltage / viMaxV) * 165;
              return (
                <circle
                  key={`plot-${obs.id}`}
                  cx={px}
                  cy={py}
                  r="4"
                  fill="#10B981"
                  stroke="#09090B"
                  strokeWidth="1.2"
                />
              );
            })}

            {/* Current Live Operating Point */}
            {isCircuitActive && (
              <g>
                <circle
                  cx={44 + Math.min(1, totalCurrent / viMaxI) * 256}
                  cy={185 - Math.min(1, totalVoltage / viMaxV) * 165}
                  r="7"
                  fill="#EF4444"
                  fillOpacity="0.28"
                />
                <circle
                  cx={44 + Math.min(1, totalCurrent / viMaxI) * 256}
                  cy={185 - Math.min(1, totalVoltage / viMaxV) * 165}
                  r="4.5"
                  fill="#EF4444"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                />
              </g>
            )}

            <text x="172" y="208" textAnchor="middle" fontSize="11" fill="#A1A1AA">
              {tc('विद्युत धारा I (A)')} (0–{viMaxI}A)
            </text>
            <text
              x="14"
              y="102"
              textAnchor="middle"
              fontSize="11"
              fill="#A1A1AA"
              transform="rotate(-90 14 102)"
            >
              {tc('वोल्टेज V')} (0–{viMaxV}V)
            </text>
          </svg>
          </div>

          <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 flex items-center justify-between font-mono tabular-nums">
            <span>{tc('ढाल')} (V / I = Rₑq):</span>
            <span dir="ltr" className="text-amber-400 font-bold">
              {Number.isFinite(rEq) ? `${rEq.toFixed(2)} Ω` : tc('खुला परिपथ')}
            </span>
          </div>
        </div>

        {/* Quantitative Observation Table & Experiment Recording Instructions */}
        <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">
                {tc('परिणात्मक अवलोकन तालिका एवं डेटा रिकॉर्डिंग')}
              </h3>
              <p className="text-xs text-zinc-300 mt-1">
                {tc('कॉम्पोनेंट की सटीक वैल्यू बदलकर नीचे तालिका में वास्तविक समय का डेटा रिकॉर्ड करें।')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={!Number.isFinite(rEq)}
                onClick={handleRecordObservation}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white ak-brand-btn rounded-lg transition-colors disabled:opacity-40 whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{tc('वर्तमान रीडिंग जोड़ें')}</span>
              </button>

              <button
                type="button"
                disabled={observations.length === 0}
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>{tc('CSV डाउनलोड')}</span>
              </button>

              {observations.length > 0 && (
                <button
                  type="button"
                  onClick={() => saveObservations([])}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-red-300 bg-red-950/30 border border-red-900/60 hover:bg-red-950/60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{tc('साफ़ करें')}</span>
                </button>
              )}
            </div>
          </div>

          {/* Step-by-Step Experiment Instructions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-zinc-950 border border-zinc-800 rounded-lg p-3.5">
            <div>
              <p className="font-bold text-amber-300 mb-0.5">
                {tc('1. क्रम व मान सेट करें')}
              </p>
              <p className="text-zinc-300 leading-relaxed">
                {tc('श्रेणी/समांतर क्रम चुनें और R₁, R₂, R₃ व V/I स्लाइडर से सटीक मान सेट करें।')}
              </p>
            </div>
            <div>
              <p className="font-bold text-orange-300 mb-0.5">
                {tc('2. लाल-तापन व बल्ब देखें')}
              </p>
              <p className="text-zinc-300 leading-relaxed">
                {tc('अधिक प्रतिरोध व जूल तापन पर लाल तार, बल्ब की चमक और अमीटर/वोल्टमीटर सूचक देखें।')}
              </p>
            </div>
            <div>
              <p className="font-bold text-emerald-300 mb-0.5">
                {tc('3. रीडिंग रिकॉर्ड करें')}
              </p>
              <p className="text-zinc-300 leading-relaxed">
                {tc('"वर्तमान रीडिंग जोड़ें" दबाएँ — मान तालिका और V–I ग्राफ़ दोनों में जुड़ जाएँगे।')}
              </p>
            </div>
          </div>

          {recordFeedback && (
            <p className="text-xs font-semibold text-emerald-400">{tc(recordFeedback)}</p>
          )}

          {observations.length === 0 ? (
            <div className="py-7 px-4 text-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950">
              <p className="text-sm font-semibold text-zinc-200">
                {tc('अभी कोई अवलोकन रीडिंग रिकॉर्ड नहीं की गई है')}
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                {tc('ऊपर "वर्तमान रीडिंग जोड़ें" बटन दबाकर अपनी पहली रीडिंग तालिका और V–I ग्राफ़ पर दर्ज करें।')}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-zinc-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-950 text-zinc-300 border-b border-zinc-800 font-semibold">
                    <th className="py-2.5 px-2.5 whitespace-nowrap">#</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">{tc('क्रम / पदार्थ')}</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">{tc('प्रतिरोध (Ω)')}</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">Rₑq</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">V</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">I (A)</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">V/I</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">{tc('शक्ति')}</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">{tc('ऊष्मा')}</th>
                    <th className="py-2.5 px-2.5 whitespace-nowrap">{tc('ताप')}</th>
                    <th className="py-2.5 px-2.5 text-right whitespace-nowrap">{tc('हटाएँ')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 bg-zinc-950/60 font-mono tabular-nums">
                  {observations.map((row) => {
                    const ratioText =
                      row.current > 0 ? (row.voltage / row.current).toFixed(2) : '0.00';
                    return (
                      <tr key={row.id} className="hover:bg-zinc-900/80 transition-colors">
                        <td className="py-2 px-2.5 text-zinc-400">{row.serial}</td>
                        <td className="py-2 px-2.5 font-sans text-zinc-200 whitespace-nowrap">
                          {row.circuitType === 'series' ? tc('श्रेणी') : tc('समांतर')} ·{' '}
                          {tc(MATERIAL_CONFIGS[row.material].shortLabel)}
                        </td>
                        <td dir="ltr" className="py-2 px-2.5 text-zinc-200 whitespace-nowrap">
                          {row.rValues.map((v, i) => `R${i + 1}:${v}`).join(' · ')}
                        </td>
                        <td className="py-2 px-2.5 text-amber-400 font-bold">
                          {row.rEq.toFixed(2)}
                        </td>
                        <td className="py-2 px-2.5 text-sky-300">{row.voltage.toFixed(1)}</td>
                        <td className="py-2 px-2.5 text-red-400 font-bold">
                          {row.current.toFixed(2)}
                        </td>
                        <td className="py-2 px-2.5 text-emerald-400 font-semibold">
                          {ratioText}
                        </td>
                        <td className="py-2 px-2.5 text-white">{row.power.toFixed(1)}W</td>
                        <td className="py-2 px-2.5 text-orange-300">
                          {row.heatJoules.toFixed(0)}J
                        </td>
                        <td
                          className={`py-2 px-2.5 font-semibold ${
                            row.maxTempC >= 250
                              ? 'text-red-400'
                              : row.maxTempC >= 120
                                ? 'text-orange-400'
                                : 'text-zinc-300'
                          }`}
                        >
                          {Math.round(row.maxTempC)}°C
                        </td>
                        <td className="py-2 px-2.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              saveObservations(
                                observations.filter((item) => item.id !== row.id)
                              )
                            }
                            aria-label={`${tc('रीडिंग')} ${row.serial}`}
                            className="p-1 text-zinc-400 hover:text-red-400 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
