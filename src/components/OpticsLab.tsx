import { useMemo, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

type OpticsSubMode = 'angles' | 'image-formation';
type SurfaceType = 'plane-mirror' | 'concave-mirror' | 'refraction';
type OpticalDeviceType =
  | 'concave-mirror'
  | 'convex-mirror'
  | 'convex-lens'
  | 'concave-lens';
type ObjectSpriteType =
  | 'candle'
  | 'tree'
  | 'arrow'
  | 'flower'
  | 'pencil'
  | 'bulb';

interface MediumOption {
  id: string;
  label: string;
  n: number;
  tint: string;
}

const MEDIA_OPTIONS: MediumOption[] = [
  { id: 'air', label: 'वायु / निर्वात (n = 1.00)', n: 1.0, tint: '#09090B' },
  { id: 'water', label: 'जल / पानी (n = 1.33)', n: 1.33, tint: '#082F49' },
  { id: 'glass', label: 'काँच / क्राउन ग्लास (n = 1.50)', n: 1.5, tint: '#172554' },
  { id: 'diamond', label: 'हीरा (n = 2.42)', n: 2.42, tint: '#1E1B4B' },
];

const DEVICE_OPTIONS: {
  id: OpticalDeviceType;
  label: string;
  kind: 'mirror' | 'lens';
}[] = [
  { id: 'concave-mirror', label: 'अवतल दर्पण', kind: 'mirror' },
  { id: 'convex-mirror', label: 'उत्तल दर्पण', kind: 'mirror' },
  { id: 'convex-lens', label: 'उत्तल लेंस', kind: 'lens' },
  { id: 'concave-lens', label: 'अवतल लेंस', kind: 'lens' },
];

const OBJECT_OPTIONS: { id: ObjectSpriteType; label: string }[] = [
  { id: 'candle', label: 'मोमबत्ती' },
  { id: 'tree', label: 'पेड़' },
  { id: 'arrow', label: 'तीर' },
  { id: 'flower', label: 'फूल' },
  { id: 'pencil', label: 'पेंसिल' },
  { id: 'bulb', label: 'बल्ब' },
];

interface AngleObservation {
  id: string;
  serial: number;
  modeLabel: string;
  angleI: number;
  angleR: number;
  ratioText: string;
  note: string;
}

const OPTICS_OBS_KEY = 'ak_study_center_optics_observations_v1';

function polarPoint(cx: number, cy: number, radius: number, degFromUp: number) {
  const rad = (degFromUp * Math.PI) / 180;
  return {
    x: cx + radius * Math.sin(rad),
    y: cy - radius * Math.cos(rad),
  };
}

function polarDownPoint(cx: number, cy: number, radius: number, degFromDown: number) {
  const rad = (degFromDown * Math.PI) / 180;
  return {
    x: cx + radius * Math.sin(rad),
    y: cy + radius * Math.cos(rad),
  };
}

/** Draws a ray segment with an explicit directional arrowhead along its path */
function RayWithArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2,
  dashed = false,
  opacity = 1,
  arrowPos = 0.52,
  secondArrowPos,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  dashed?: boolean;
  opacity?: number;
  arrowPos?: number;
  secondArrowPos?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return null;

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const positions =
    secondArrowPos !== undefined ? [arrowPos, secondArrowPos] : [arrowPos];

  return (
    <g opacity={opacity}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinecap="round"
      />
      {positions.map((pos, idx) => {
        const ax = x1 + dx * pos;
        const ay = y1 + dy * pos;
        return (
          <polygon
            key={idx}
            points="-5,-4 6,0 -5,4 -2,0"
            fill={color}
            transform={`translate(${ax.toFixed(1)}, ${ay.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`}
          />
        );
      })}
    </g>
  );
}

/** Canonical SVG object rooted at (0,0) with tip at (0,-100); scales & flips upside-down accurately */
function OpticalObjectGraphic({
  type,
  x,
  axisY,
  signedHeight,
  isVirtual = false,
  isImage = false,
}: {
  type: ObjectSpriteType;
  x: number;
  axisY: number;
  signedHeight: number;
  isVirtual?: boolean;
  isImage?: boolean;
}) {
  if (Math.abs(signedHeight) < 4) return null;
  const sy = signedHeight / 100;
  const sx = Math.max(0.4, Math.min(1.6, Math.abs(signedHeight) / 48));
  const opacity = isVirtual ? 0.65 : isImage ? 0.92 : 1;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${axisY.toFixed(1)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`}
      opacity={opacity}
    >
      {type === 'candle' && (
        <g>
          {/* Stand base */}
          <rect x="-12" y="-7" width="24" height="7" rx="2" fill="#94A3B8" />
          {/* Wax body */}
          <rect
            x="-7"
            y="-64"
            width="14"
            height="57"
            rx="2"
            fill={isImage ? '#FDE68A' : '#F8FAFC'}
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {/* Wax drip */}
          <path d="M -7 -60 Q -3 -51 -2 -57 Q 2 -48 7 -58" fill="#E2E8F0" />
          {/* Wick */}
          <line x1="0" y1="-64" x2="0" y2="-71" stroke="#3F3F46" strokeWidth="2" />
          {/* Outer glow + Flame */}
          <circle cx="0" cy="-84" r="15" fill="#F97316" fillOpacity="0.22" />
          <path
            d="M 0 -100 C 9 -86 10 -74 0 -71 C -10 -74 -9 -86 0 -100 Z"
            fill="#F97316"
          />
          <path
            d="M 0 -94 C 5 -84 5 -76 0 -73 C -5 -76 -5 -84 0 -94 Z"
            fill="#FACC15"
          />
        </g>
      )}

      {type === 'tree' && (
        <g>
          {/* Trunk */}
          <rect x="-5" y="-44" width="10" height="44" rx="2" fill="#92400E" />
          {/* Foliage */}
          <circle cx="-11" cy="-58" r="16" fill="#15803D" />
          <circle cx="11" cy="-58" r="16" fill="#16A34A" />
          <circle cx="0" cy="-79" r="21" fill="#22C55E" />
          <circle cx="-5" cy="-84" r="7" fill="#4ADE80" fillOpacity="0.55" />
        </g>
      )}

      {type === 'arrow' && (
        <g>
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-86"
            stroke={isImage ? '#F87171' : '#38BDF8'}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <polygon
            points="0,-100 -11,-78 11,-78"
            fill={isImage ? '#EF4444' : '#38BDF8'}
          />
        </g>
      )}

      {type === 'flower' && (
        <g>
          {/* Stem & leaves */}
          <line x1="0" y1="0" x2="0" y2="-66" stroke="#22C55E" strokeWidth="4.5" />
          <ellipse
            cx="-10"
            cy="-30"
            rx="10"
            ry="5"
            transform="rotate(-28 -10 -30)"
            fill="#16A34A"
          />
          <ellipse
            cx="10"
            cy="-40"
            rx="10"
            ry="5"
            transform="rotate(28 10 -40)"
            fill="#22C55E"
          />
          {/* Petals */}
          <circle cx="0" cy="-91" r="9" fill="#F43F5E" />
          <circle cx="12" cy="-82" r="9" fill="#FB7185" />
          <circle cx="8" cy="-68" r="9" fill="#F43F5E" />
          <circle cx="-8" cy="-68" r="9" fill="#FB7185" />
          <circle cx="-12" cy="-82" r="9" fill="#F43F5E" />
          <circle cx="0" cy="-79" r="7.5" fill="#FACC15" />
        </g>
      )}

      {type === 'pencil' && (
        <g>
          {/* Eraser & ferrule */}
          <rect x="-7" y="-12" width="14" height="12" rx="2" fill="#FB7185" />
          <rect x="-7" y="-19" width="14" height="7" fill="#94A3B8" />
          {/* Yellow shaft */}
          <rect x="-7" y="-76" width="14" height="57" fill="#FACC15" stroke="#CA8A04" strokeWidth="1" />
          {/* Wood cone + graphite tip */}
          <polygon points="-7,-76 7,-76 0,-100" fill="#FDE68A" />
          <polygon points="-3,-90 3,-90 0,-100" fill="#18181B" />
        </g>
      )}

      {type === 'bulb' && (
        <g>
          {/* Stand */}
          <rect x="-10" y="-8" width="20" height="8" rx="2" fill="#71717A" />
          <rect x="-3" y="-44" width="6" height="36" fill="#A1A1AA" />
          {/* Screw cap */}
          <rect x="-7" y="-56" width="14" height="12" rx="2" fill="#94A3B8" />
          {/* Glow + glass */}
          <circle cx="0" cy="-78" r="22" fill="#FDE047" fillOpacity="0.22" />
          <circle cx="0" cy="-78" r="18" fill="#FEF08A" stroke="#FACC15" strokeWidth="2" />
          <path d="M -6 -68 L -3 -81 L 0 -74 L 3 -81 L 6 -68" fill="none" stroke="#EA580C" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

export function OpticsLab() {
  const { tc } = useI18n();
  const [subMode, setSubMode] = useState<OpticsSubMode>('image-formation');

  // Reflection & Refraction Angles Lab state
  const [surfaceType, setSurfaceType] = useState<SurfaceType>('plane-mirror');
  const [incidentDeg, setIncidentDeg] = useState<number>(38);
  const [medium1Id, setMedium1Id] = useState<string>('air');
  const [medium2Id, setMedium2Id] = useState<string>('glass');
  const [showProtractor, setShowProtractor] = useState<boolean>(true);
  const [obsNotice, setObsNotice] = useState<string | null>(null);
  const [angleObservations, setAngleObservations] = useState<AngleObservation[]>(() => {
    try {
      const raw = localStorage.getItem(OPTICS_OBS_KEY);
      return raw ? (JSON.parse(raw) as AngleObservation[]) : [];
    } catch {
      return [];
    }
  });

  // Mirror & Lens Image Formation state
  const [deviceType, setDeviceType] = useState<OpticalDeviceType>('concave-mirror');
  const [objectType, setObjectType] = useState<ObjectSpriteType>('candle');
  const [focalLength, setFocalLength] = useState<number>(12);
  const [objectDist, setObjectDist] = useState<number>(28);

  const medium1 = MEDIA_OPTIONS.find((m) => m.id === medium1Id) || MEDIA_OPTIONS[0];
  const medium2 = MEDIA_OPTIONS.find((m) => m.id === medium2Id) || MEDIA_OPTIONS[2];

  // Snell's Law calculation
  const sinI = Math.sin((incidentDeg * Math.PI) / 180);
  const sinR = (medium1.n / medium2.n) * sinI;
  const isTotalInternalReflection = surfaceType === 'refraction' && sinR > 1;
  const refractedDeg = isTotalInternalReflection
    ? incidentDeg
    : (Math.asin(Math.min(1, Math.max(-1, sinR))) * 180) / Math.PI;
  const criticalAngleDeg =
    medium1.n > medium2.n
      ? (Math.asin(medium2.n / medium1.n) * 180) / Math.PI
      : null;

  const displayedOutAngle =
    surfaceType === 'refraction' ? refractedDeg : incidentDeg;
  const deviationDeg =
    surfaceType === 'refraction'
      ? isTotalInternalReflection
        ? 180 - 2 * incidentDeg
        : Math.abs(incidentDeg - refractedDeg)
      : 180 - 2 * incidentDeg;

  const saveAngleObs = (next: AngleObservation[]) => {
    setAngleObservations(next);
    try {
      localStorage.setItem(OPTICS_OBS_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  };

  const handleAddAngleObservation = () => {
    const serial =
      angleObservations.length > 0
        ? angleObservations[angleObservations.length - 1].serial + 1
        : 1;
    const sinOut = Math.sin((displayedOutAngle * Math.PI) / 180);
    const ratio =
      surfaceType === 'refraction'
        ? isTotalInternalReflection
          ? 'TIR'
          : sinOut > 0.001
            ? (sinI / sinOut).toFixed(2)
            : '—'
        : '1.00 (∠i = ∠r)';

    const modeLabel =
      surfaceType === 'plane-mirror'
        ? 'समतल दर्पण परावर्तन'
        : surfaceType === 'concave-mirror'
          ? 'अवतल दर्पण परावर्तन'
          : `${medium1.label.split(' ')[0]} → ${medium2.label.split(' ')[0]}`;

    const note =
      surfaceType === 'refraction'
        ? isTotalInternalReflection
          ? 'पूर्ण आंतरिक परावर्तन'
          : medium2.n > medium1.n
            ? 'अभिलंब की ओर मुड़ी'
            : medium2.n < medium1.n
              ? 'अभिलंब से दूर हटी'
              : 'सीधी गमन'
        : 'परावर्तन नियम सत्यापित';

    const next = [
      ...angleObservations,
      {
        id: `${Date.now()}`,
        serial,
        modeLabel,
        angleI: incidentDeg,
        angleR: Number(displayedOutAngle.toFixed(1)),
        ratioText: ratio,
        note,
      },
    ].slice(-20);
    saveAngleObs(next);
    setObsNotice(`कोण रीडिंग #${serial} तालिका में जोड़ी गई`);
    window.setTimeout(() => setObsNotice(null), 2400);
  };

  const handleExportAnglesCsv = () => {
    if (angleObservations.length === 0) return;
    const header = ['S.No', 'Experiment', 'Angle_i_deg', 'Angle_r_deg', 'Ratio_or_Law', 'Observation'];
    const lines = angleObservations.map((r) => [
      r.serial,
      r.modeLabel,
      r.angleI,
      r.angleR,
      r.ratioText,
      r.note,
    ]);
    const csv = [header.join(','), ...lines.map((l) => l.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ak-study-center-optics-angles.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Mirror & Lens image formation physics
  const isLens = deviceType === 'convex-lens' || deviceType === 'concave-lens';
  const fSigned =
    deviceType === 'concave-mirror' || deviceType === 'concave-lens'
      ? -focalLength
      : focalLength;
  const uSigned = -objectDist;
  const invV = isLens ? 1 / fSigned + 1 / uSigned : 1 / fSigned - 1 / uSigned;
  const vSigned = Math.abs(invV) < 1e-4 ? Infinity : 1 / invV;
  const magnification = Number.isFinite(vSigned)
    ? isLens
      ? vSigned / uSigned
      : -vSigned / uSigned
    : Infinity;

  const isVirtualImage =
    Number.isFinite(vSigned) && (isLens ? vSigned < 0 : vSigned > 0);

  const imageNature = useMemo(() => {
    if (!Number.isFinite(vSigned)) {
      return 'अनंत (∞) पर वास्तविक एवं अत्यधिक विवर्धित प्रतिबिंब';
    }
    const absM = Math.abs(magnification);
    const sizeDesc =
      absM > 1.05
        ? 'विवर्धित (वस्तु से बड़ा)'
        : absM < 0.95
          ? 'छोटा (वस्तु से छोटा)'
          : 'वस्तु के बराबर साइज';

    if (isVirtualImage) {
      const sideText = isLens ? 'लेंस के उसी ओर (वस्तु की ओर)' : 'दर्पण के पीछे';
      return `आभासी एवं सीधा (${sideText}) · ${sizeDesc}`;
    }
    const realSideText = isLens ? 'लेंस के दूसरी ओर' : 'दर्पण के सामने';
    return `वास्तविक एवं उल्टा (${realSideText}) · ${sizeDesc}`;
  }, [vSigned, magnification, isVirtualImage, isLens]);

  // SVG coordinates for Reflection & Refraction Protractor Stage
  const cx = 250;
  const cy = 165;
  const rayLen = 140;
  const incPt = polarPoint(cx, cy, rayLen, -incidentDeg);
  const reflPt = polarPoint(cx, cy, rayLen, incidentDeg);
  const refrPt = polarDownPoint(cx, cy, rayLen, refractedDeg);

  return (
    <div className="space-y-6 mb-14">
      {/* Top Quick Selector: Mirrors, Lenses, Angles + Object Picker (Always Visible Above Diagram) */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              {tc('भौतिक विज्ञान अध्याय 9 · दर्पण एवं लेंस (परावर्तन व अपवर्तन)')}
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">
              {tc('नीचे से अवतल/उत्तल दर्पण या उत्तल/अवतल लेंस चुनें और मोमबत्ती, पेड़ आदि रखकर प्रकाश की दिशा देखें।')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {DEVICE_OPTIONS.map((dev) => {
            const active = subMode === 'image-formation' && deviceType === dev.id;
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => {
                  setSubMode('image-formation');
                  setDeviceType(dev.id);
                }}
                className={`min-h-[40px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? dev.kind === 'lens'
                      ? 'bg-sky-600 border-sky-400 text-white'
                      : 'ak-brand-btn ak-brand-border text-white'
                    : 'bg-zinc-950 border-zinc-700 text-zinc-200 hover:border-zinc-500'
                }`}
              >
                {tc(dev.label)}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSubMode('angles')}
            className={`col-span-2 sm:col-span-1 min-h-[40px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
              subMode === 'angles'
                ? 'bg-emerald-600 border-emerald-400 text-white'
                : 'bg-zinc-950 border-zinc-700 text-zinc-200 hover:border-zinc-500'
            }`}
          >
            {tc('कोण व स्नेल नियम')}
          </button>
        </div>

        {subMode === 'image-formation' && (
          <div className="pt-2 border-t border-zinc-800 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-zinc-400 font-semibold me-1">
              {tc('वस्तु चुनें:')}{' '}
            </span>
            {OBJECT_OPTIONS.map((obj) => (
              <button
                key={obj.id}
                type="button"
                onClick={() => setObjectType(obj.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-md border font-semibold transition-colors cursor-pointer ${
                  objectType === obj.id
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-amber-500'
                }`}
              >
                {tc(obj.label)}
              </button>
            ))}
          </div>
        )}
      </div>

      {subMode === 'angles' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Protractor Ray Stage */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-300">
                  {tc('चाँदे (Protractor) द्वारा लाइव कोण व प्रकाश दिशा मापन')}
                </span>
                <span dir="ltr" className="text-xs font-mono font-semibold text-amber-400 tabular-nums">
                  ∠i = {incidentDeg}° ·{' '}
                  {surfaceType === 'refraction'
                    ? isTotalInternalReflection
                      ? `TIR (∠r = ${incidentDeg}°)`
                      : `∠r = ${refractedDeg.toFixed(1)}°`
                    : `∠r = ${incidentDeg}°`}
                </span>
              </div>

              <div dir="ltr">
                <svg
                  viewBox="0 0 500 320"
                  className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
                  role="img"
                  aria-label={tc('आपतन कोण और परावर्तन या अपवर्तन कोण किरण आरेख')}
                >
                  {/* Upper Medium Background */}
                  <rect
                    x="0"
                    y="0"
                    width="500"
                    height={cy}
                    fill={surfaceType === 'refraction' ? medium1.tint : '#09090B'}
                  />
                  {/* Lower Medium / Mirror Backing */}
                  <rect
                    x="0"
                    y={cy}
                    width="500"
                    height={320 - cy}
                    fill={surfaceType === 'refraction' ? medium2.tint : '#111114'}
                  />

                  {/* Medium Labels */}
                  <text x="16" y="24" fontSize="11" fill="#A1A1AA">
                    {surfaceType === 'refraction'
                      ? `${tc('माध्यम 1')}: ${tc(medium1.label)}`
                      : tc('माध्यम: वायु (आपतित व परावर्तित पक्ष)')}
                  </text>
                  <text x="16" y="304" fontSize="11" fill="#A1A1AA">
                    {surfaceType === 'refraction'
                      ? `${tc('माध्यम 2')}: ${tc(medium2.label)}`
                      : surfaceType === 'concave-mirror'
                        ? tc('अवतल परावर्तक सतह (वक्रता केंद्र C पर अभिलंब)')
                        : tc('समतल परावर्तक दर्पण (पॉलिश सतह)')}
                  </text>

                  {/* Protractor Scale around O */}
                  {showProtractor && (
                    <g opacity="0.65">
                      <circle
                        cx={cx}
                        cy={cy}
                        r="96"
                        fill="none"
                        stroke="#3F3F46"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      {[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map((deg) => {
                        const p1 = polarPoint(cx, cy, 90, deg);
                        const p2 = polarPoint(cx, cy, 98, deg);
                        const ptLbl = polarPoint(cx, cy, 110, deg);
                        return (
                          <g key={`up-tick-${deg}`}>
                            <line
                              x1={p1.x}
                              y1={p1.y}
                              x2={p2.x}
                              y2={p2.y}
                              stroke="#52525B"
                              strokeWidth="1"
                            />
                            {Math.abs(deg) % 30 === 0 && (
                              <text
                                x={ptLbl.x}
                                y={ptLbl.y + 3}
                                textAnchor="middle"
                                fontSize="9"
                                fontFamily="IBM Plex Mono, monospace"
                                fill="#71717A"
                              >
                                {Math.abs(deg)}°
                              </text>
                            )}
                          </g>
                        );
                      })}
                      {surfaceType === 'refraction' &&
                        [-60, -30, 0, 30, 60].map((deg) => {
                          const p1 = polarDownPoint(cx, cy, 90, deg);
                          const p2 = polarDownPoint(cx, cy, 98, deg);
                          return (
                            <line
                              key={`dn-tick-${deg}`}
                              x1={p1.x}
                              y1={p1.y}
                              x2={p2.x}
                              y2={p2.y}
                              stroke="#52525B"
                              strokeWidth="1"
                            />
                          );
                        })}
                    </g>
                  )}

                  {/* Interface / Plane Mirror / Concave Mirror */}
                  {surfaceType === 'concave-mirror' ? (
                    <g>
                      <path
                        d={`M 90 ${cy - 34} Q ${cx} ${cy + 34} 410 ${cy - 34}`}
                        fill="none"
                        stroke="#E4E4E7"
                        strokeWidth="4"
                      />
                      <path
                        d={`M 90 ${cy - 28} Q ${cx} ${cy + 40} 410 ${cy - 28}`}
                        fill="none"
                        stroke="#71717A"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <circle cx={cx} cy="34" r="3.5" fill="#A1A1AA" />
                      <text x={cx + 12} y="37" fontSize="10" fill="#A1A1AA">
                        {tc('वक्रता केंद्र (C)')}
                      </text>
                    </g>
                  ) : (
                    <g>
                      <line
                        x1="35"
                        y1={cy}
                        x2="465"
                        y2={cy}
                        stroke={surfaceType === 'refraction' ? '#38BDF8' : '#E4E4E7'}
                        strokeWidth={surfaceType === 'refraction' ? '2.5' : '4'}
                      />
                      {surfaceType === 'plane-mirror' &&
                        Array.from({ length: 24 }).map((_, i) => (
                          <line
                            key={`hatch-${i}`}
                            x1={45 + i * 18}
                            y1={cy}
                            x2={37 + i * 18}
                            y2={cy + 9}
                            stroke="#52525B"
                            strokeWidth="1.5"
                          />
                        ))}
                    </g>
                  )}

                  {/* Normal Line N */}
                  <line
                    x1={cx}
                    y1="22"
                    x2={cx}
                    y2="298"
                    stroke="#A1A1AA"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                  />
                  <text x={cx + 6} y="22" fontSize="11" fontWeight="600" fill="#D4D4D8">
                    {tc('अभिलंब (N)')}
                  </text>

                  {/* Angle Arcs */}
                  {incidentDeg > 2 && (
                    <path
                      d={`M ${cx} ${cy - 44} A 44 44 0 0 0 ${polarPoint(cx, cy, 44, -incidentDeg).x} ${polarPoint(cx, cy, 44, -incidentDeg).y}`}
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                    />
                  )}
                  {surfaceType !== 'refraction' || isTotalInternalReflection ? (
                    incidentDeg > 2 && (
                      <path
                        d={`M ${cx} ${cy - 54} A 54 54 0 0 1 ${polarPoint(cx, cy, 54, incidentDeg).x} ${polarPoint(cx, cy, 54, incidentDeg).y}`}
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2"
                      />
                    )
                  ) : (
                    refractedDeg > 2 && (
                      <path
                        d={`M ${cx} ${cy + 52} A 52 52 0 0 0 ${polarDownPoint(cx, cy, 52, refractedDeg).x} ${polarDownPoint(cx, cy, 52, refractedDeg).y}`}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                      />
                    )
                  )}

                  {/* Glowing Light Source Emitter */}
                  <circle cx={incPt.x} cy={incPt.y} r="9" fill="#FACC15" fillOpacity="0.28" />
                  <circle cx={incPt.x} cy={incPt.y} r="4.5" fill="#FDE047" />
                  <text
                    x={incPt.x}
                    y={incPt.y - 11}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fill="#FDE047"
                  >
                    {tc('प्रकाश स्रोत')}
                  </text>

                  {/* Incident Ray with Arrows */}
                  <RayWithArrow
                    x1={incPt.x}
                    y1={incPt.y}
                    x2={cx}
                    y2={cy}
                    color="#38BDF8"
                    strokeWidth={3}
                    arrowPos={0.42}
                    secondArrowPos={0.76}
                  />
                  <circle cx={cx} cy={cy} r="4.5" fill="#F4F4F5" />
                  <text
                    x={(incPt.x + cx) / 2 - 14}
                    y={(incPt.y + cy) / 2 - 8}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill="#38BDF8"
                  >
                    {tc('आपतित किरण')} (∠i = {incidentDeg}°)
                  </text>

                  {/* Reflected Ray with Arrows */}
                  {(surfaceType !== 'refraction' || isTotalInternalReflection) && (
                    <g>
                      <RayWithArrow
                        x1={cx}
                        y1={cy}
                        x2={reflPt.x}
                        y2={reflPt.y}
                        color="#10B981"
                        strokeWidth={3}
                        arrowPos={0.35}
                        secondArrowPos={0.74}
                      />
                      <text
                        x={(reflPt.x + cx) / 2 + 12}
                        y={(reflPt.y + cy) / 2 - 8}
                        fontSize="11"
                        fontWeight="600"
                        fill="#34D399"
                      >
                        {isTotalInternalReflection
                          ? `${tc('पूर्ण आंतरिक परावर्तन')} (${incidentDeg}°)`
                          : `${tc('परावर्तित किरण')} (∠r = ${incidentDeg}°)`}
                      </text>
                    </g>
                  )}

                  {/* Faint partial reflection during normal refraction */}
                  {surfaceType === 'refraction' && !isTotalInternalReflection && (
                    <RayWithArrow
                      x1={cx}
                      y1={cy}
                      x2={reflPt.x}
                      y2={reflPt.y}
                      color="#34D399"
                      strokeWidth={1.5}
                      dashed
                      opacity={0.35}
                      arrowPos={0.6}
                    />
                  )}

                  {/* Refracted Ray with Arrows */}
                  {surfaceType === 'refraction' && !isTotalInternalReflection && (
                    <g>
                      <RayWithArrow
                        x1={cx}
                        y1={cy}
                        x2={refrPt.x}
                        y2={refrPt.y}
                        color="#F59E0B"
                        strokeWidth={3}
                        arrowPos={0.38}
                        secondArrowPos={0.76}
                      />
                      <text
                        x={(refrPt.x + cx) / 2 + 12}
                        y={(refrPt.y + cy) / 2 + 10}
                        fontSize="11"
                        fontWeight="600"
                        fill="#FBBF24"
                      >
                        {tc('अपवर्तित किरण')} (∠r = {refractedDeg.toFixed(1)}°)
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              {/* 4 Live Readout Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                  <p className="text-xs text-zinc-400">{tc('आपतन कोण (∠i)')}</p>
                  <p className="text-base font-bold font-mono text-sky-400 tabular-nums">
                    {incidentDeg.toFixed(1)}°
                  </p>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                  <p className="text-xs text-zinc-400">
                    {surfaceType === 'refraction' && !isTotalInternalReflection
                      ? tc('अपवर्तन कोण (∠r)')
                      : tc('परावर्तन कोण (∠r)')}
                  </p>
                  <p className="text-base font-bold font-mono text-emerald-400 tabular-nums">
                    {displayedOutAngle.toFixed(1)}°
                  </p>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                  <p className="text-xs text-zinc-400">{tc('विचलन कोण (δ)')}</p>
                  <p className="text-base font-bold font-mono text-amber-400 tabular-nums">
                    {deviationDeg.toFixed(1)}°
                  </p>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                  <p className="text-xs text-zinc-400">
                    {surfaceType === 'refraction' ? 'sin i / sin r' : tc('नियम तुलना')}
                  </p>
                  <p dir="ltr" className="text-sm sm:text-base font-bold font-mono text-white tabular-nums">
                    {surfaceType === 'refraction'
                      ? (medium2.n / medium1.n).toFixed(2)
                      : '∠i = ∠r'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Optics Controls */}
            <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {tc('परावर्तन एवं अपवर्तन कोण प्रयोगशाला')}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {tc('दर्पण या अपवर्तन माध्यम चुनकर आपतन कोण (∠i) बदलें और प्रकाश किरण के आने व जाने की दिशा देखें।')}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-zinc-300 mb-2">
                    {tc('सतह / प्रयोग का प्रकार चुनें')}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'plane-mirror' as const, label: 'समतल दर्पण' },
                      { id: 'concave-mirror' as const, label: 'अवतल दर्पण' },
                      { id: 'refraction' as const, label: 'अपवर्तन (स्नेल)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSurfaceType(opt.id)}
                        className={`min-h-[40px] px-2 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          surfaceType === opt.id
                            ? 'ak-brand-btn ak-brand-border text-white'
                            : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                        }`}
                      >
                        {tc(opt.label)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium mb-1.5">
                    <label htmlFor="incident-angle-slider" className="text-zinc-200">
                      {tc('आपतन कोण (∠i)')}
                    </label>
                    <span className="font-mono text-sky-400 tabular-nums">
                      {incidentDeg}°
                    </span>
                  </div>
                  <input
                    id="incident-angle-slider"
                    type="range"
                    min={0}
                    max={85}
                    step={1}
                    value={incidentDeg}
                    onChange={(e) => setIncidentDeg(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>

                {surfaceType === 'refraction' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="medium-1-select"
                        className="block text-xs font-semibold text-zinc-300 mb-1.5"
                      >
                        {tc('पहला माध्यम (n₁)')}
                      </label>
                      <select
                        id="medium-1-select"
                        value={medium1Id}
                        onChange={(e) => setMedium1Id(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-2 text-xs bg-zinc-950 border border-zinc-700 rounded-lg text-white"
                      >
                        {MEDIA_OPTIONS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {tc(m.label)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="medium-2-select"
                        className="block text-xs font-semibold text-zinc-300 mb-1.5"
                      >
                        {tc('दूसरा माध्यम (n₂)')}
                      </label>
                      <select
                        id="medium-2-select"
                        value={medium2Id}
                        onChange={(e) => setMedium2Id(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-2 text-xs bg-zinc-950 border border-zinc-700 rounded-lg text-white"
                      >
                        {MEDIA_OPTIONS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {tc(m.label)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowProtractor((p) => !p)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      showProtractor
                        ? 'bg-zinc-800 border-amber-400 text-amber-300'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-400'
                    }`}
                  >
                    {tc('चाँदा स्केल')}: {showProtractor ? tc('चालू') : tc('बंद')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIncidentDeg(38);
                      setMedium1Id('air');
                      setMedium2Id('glass');
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{tc('रीसेट')}</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed space-y-1.5">
                <p className="font-semibold text-amber-400">
                  {surfaceType === 'refraction'
                    ? isTotalInternalReflection
                      ? tc('पूर्ण आंतरिक परावर्तन (TIR) घटित हो रहा है!')
                      : tc('स्नेल का अपवर्तन नियम: n₁ sin i = n₂ sin r')
                    : tc('परावर्तन का नियम: आपतन कोण (∠i) = परावर्तन कोण (∠r)')}
                </p>
                <p>
                  {surfaceType === 'refraction'
                    ? criticalAngleDeg !== null
                      ? tc(`सघन माध्यम (${medium1.n}) से विरल माध्यम (${medium2.n}) में जाने पर क्रांतिक कोण θc = ${criticalAngleDeg.toFixed(1)}° है। ∠i > θc होने पर किरण वापस लौट आती है।`)
                      : medium2.n > medium1.n
                        ? tc('विरल से सघन माध्यम में प्रवेश करने पर प्रकाश किरण अभिलंब (Normal) की ओर झुकती है।')
                        : tc('दोनों माध्यमों का अपवर्तनांक समान होने से किरण बिना मुड़े सीधी निकल जाती है।')
                    : tc('आपतित किरण, परावर्तित किरण और आपतन बिंदु पर अभिलंब तीनों एक ही तल में होते हैं तथा कोण हमेशा बराबर रहते हैं।')}
                </p>
              </div>
            </div>
          </div>

          {/* Quantitative Optics Angle Observation Table */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white">
                  {tc('परावर्तन एवं अपवर्तन कोण अवलोकन तालिका')}
                </h4>
                <p className="text-xs text-zinc-400">
                  {tc('अलग-अलग आपतन कोण (∠i) पर परावर्तन/अपवर्तन कोण (∠r) और sin i / sin r का मान रिकॉर्ड करें।')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddAngleObservation}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white ak-brand-btn rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{tc('कोण रीडिंग जोड़ें')}</span>
                </button>
                <button
                  type="button"
                  disabled={angleObservations.length === 0}
                  onClick={handleExportAnglesCsv}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-zinc-200 bg-zinc-950 border border-zinc-700 rounded-lg disabled:opacity-40 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>{tc('CSV डाउनलोड')}</span>
                </button>
                {angleObservations.length > 0 && (
                  <button
                    type="button"
                    onClick={() => saveAngleObs([])}
                    className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-medium text-red-300 bg-red-950/30 border border-red-900/60 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{tc('साफ़ करें')}</span>
                  </button>
                )}
              </div>
            </div>

            {obsNotice && (
              <p className="text-xs font-semibold text-emerald-400">{tc(obsNotice)}</p>
            )}

            {angleObservations.length === 0 ? (
              <div className="py-6 text-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950 text-xs text-zinc-400">
                {tc('अभी कोई कोण रीडिंग दर्ज नहीं है — स्लाइडर बदलकर "कोण रीडिंग जोड़ें" दबाएँ।')}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-zinc-800">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-zinc-950 text-zinc-300 border-b border-zinc-800">
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">{tc('प्रयोग माध्यम')}</th>
                      <th className="py-2.5 px-3">{tc('आपतन कोण (∠i)')}</th>
                      <th className="py-2.5 px-3">{tc('परावर्तन / अपवर्तन (∠r)')}</th>
                      <th className="py-2.5 px-3">sin i / sin r</th>
                      <th className="py-2.5 px-3">{tc('निष्कर्ष')}</th>
                      <th className="py-2.5 px-3 text-right">{tc('हटाएँ')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 bg-zinc-950/60 font-mono tabular-nums">
                    {angleObservations.map((row) => (
                      <tr key={row.id}>
                        <td className="py-2 px-3 text-zinc-400">{row.serial}</td>
                        <td className="py-2 px-3 font-sans text-zinc-200">{tc(row.modeLabel)}</td>
                        <td className="py-2 px-3 text-sky-400 font-bold">{row.angleI}°</td>
                        <td className="py-2 px-3 text-emerald-400 font-bold">{row.angleR}°</td>
                        <td className="py-2 px-3 text-amber-400">{tc(row.ratioText)}</td>
                        <td className="py-2 px-3 font-sans text-zinc-300">{tc(row.note)}</td>
                        <td className="py-2 px-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              saveAngleObs(angleObservations.filter((o) => o.id !== row.id))
                            }
                            aria-label={`${tc('कोण रीडिंग')} ${row.serial}`}
                            className="p-1 text-zinc-400 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Mirror + Lens Image Formation Sub-mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-zinc-300">
                {tc(
                  DEVICE_OPTIONS.find((d) => d.id === deviceType)?.label ||
                    'अवतल दर्पण'
                )}{' '}
                · {tc('किरण आरेख एवं प्रतिबिंब')}
              </span>
              <span dir="ltr" className="text-xs font-mono font-semibold text-amber-400 tabular-nums">
                f = {fSigned > 0 ? `+${fSigned}` : fSigned} cm · u = −{objectDist} cm
              </span>
            </div>

            {(() => {
              const axisY = 160;
              const pxPerCm = isLens ? 4.6 : 5.0;
              const centerX = isLens ? 260 : 340;
              const objH = 44;
              const objX = Math.max(30, centerX - objectDist * pxPerCm);
              const objTopY = axisY - objH;

              const fLeftX = centerX - focalLength * pxPerCm;
              const cLeftX = centerX - 2 * focalLength * pxPerCm;
              const fRightX = centerX + focalLength * pxPerCm;
              const cRightX = centerX + 2 * focalLength * pxPerCm;

              const isFiniteImage =
                Number.isFinite(vSigned) && Math.abs(vSigned) <= 52;
              const imgX = isFiniteImage ? centerX + vSigned * pxPerCm : null;
              const rawImgH = isFiniteImage ? objH * magnification : 0;
              const imgH = isFiniteImage
                ? Math.max(-92, Math.min(92, rawImgH))
                : 0;
              const imgTipY = axisY - imgH;

              return (
                <div dir="ltr" className="space-y-2.5">
                  <svg
                    viewBox="0 0 520 320"
                    className="w-full h-auto bg-zinc-950 border border-zinc-800 rounded-lg"
                    role="img"
                    aria-label={tc('इंटरैक्टिव दर्पण एवं लेंस किरण आरेख')}
                  >
                    {/* Subtle right/left zone shading for mirror back or lens glass */}
                    {!isLens ? (
                      <rect
                        x={centerX}
                        y="0"
                        width={520 - centerX}
                        height="320"
                        fill="#111114"
                        fillOpacity="0.65"
                      />
                    ) : null}

                    {/* Principal Axis */}
                    <line
                      x1="14"
                      y1={axisY}
                      x2="506"
                      y2={axisY}
                      stroke="#52525B"
                      strokeWidth="1.5"
                    />
                    <text x="20" y={axisY + 15} fontSize="10" fill="#71717A">
                      {tc('मुख्य अक्ष')}
                    </text>

                    {/* Optical Device Shape */}
                    {deviceType === 'concave-mirror' && (
                      <g>
                        <path
                          d={`M ${centerX - 10} 45 Q ${centerX + 12} ${axisY} ${centerX - 10} 275`}
                          fill="none"
                          stroke="#E4E4F7"
                          strokeWidth="4"
                        />
                        {Array.from({ length: 14 }).map((_, i) => {
                          const y = 55 + i * 16;
                          return (
                            <line
                              key={`cm-h-${i}`}
                              x1={centerX}
                              y1={y}
                              x2={centerX + 9}
                              y2={y - 6}
                              stroke="#71717A"
                              strokeWidth="1.4"
                            />
                          );
                        })}
                      </g>
                    )}

                    {deviceType === 'convex-mirror' && (
                      <g>
                        <path
                          d={`M ${centerX + 10} 45 Q ${centerX - 12} ${axisY} ${centerX + 10} 275`}
                          fill="none"
                          stroke="#E4E4F7"
                          strokeWidth="4"
                        />
                        {Array.from({ length: 14 }).map((_, i) => {
                          const y = 55 + i * 16;
                          return (
                            <line
                              key={`cxm-h-${i}`}
                              x1={centerX + 2}
                              y1={y}
                              x2={centerX + 10}
                              y2={y - 6}
                              stroke="#71717A"
                              strokeWidth="1.4"
                            />
                          );
                        })}
                      </g>
                    )}

                    {deviceType === 'convex-lens' && (
                      <g>
                        <path
                          d={`M ${centerX} 44 Q ${centerX + 22} ${axisY} ${centerX} 276 Q ${centerX - 22} ${axisY} ${centerX} 44 Z`}
                          fill="#38BDF8"
                          fillOpacity="0.18"
                          stroke="#38BDF8"
                          strokeWidth="2.5"
                        />
                        <line
                          x1={centerX}
                          y1="38"
                          x2={centerX}
                          y2="282"
                          stroke="#38BDF8"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                      </g>
                    )}

                    {deviceType === 'concave-lens' && (
                      <g>
                        <path
                          d={`M ${centerX - 16} 44 Q ${centerX - 3} ${axisY} ${centerX - 16} 276 L ${centerX + 16} 276 Q ${centerX + 3} ${axisY} ${centerX + 16} 44 Z`}
                          fill="#38BDF8"
                          fillOpacity="0.18"
                          stroke="#38BDF8"
                          strokeWidth="2.5"
                        />
                        <line
                          x1={centerX}
                          y1="38"
                          x2={centerX}
                          y2="282"
                          stroke="#38BDF8"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                      </g>
                    )}

                    {/* Optical Points (P/O, F, C/2F) */}
                    <circle cx={centerX} cy={axisY} r="3.5" fill="#F4F4F5" />
                    <text
                      x={centerX + 8}
                      y={axisY + 16}
                      fontSize="11"
                      fontWeight="600"
                      fill="#F4F4F5"
                    >
                      {isLens ? 'O' : 'P'}
                    </text>

                    {isLens ? (
                      <>
                        {cLeftX > 18 && (
                          <>
                            <circle cx={cLeftX} cy={axisY} r="3.5" fill="#A1A1AA" />
                            <text x={cLeftX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#A1A1AA">
                              2F₁
                            </text>
                          </>
                        )}
                        <circle cx={fLeftX} cy={axisY} r="3.5" fill="#FB923C" />
                        <text x={fLeftX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#FB923C">
                          F₁
                        </text>
                        <circle cx={fRightX} cy={axisY} r="3.5" fill="#FB923C" />
                        <text x={fRightX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#FB923C">
                          F₂
                        </text>
                        {cRightX < 502 && (
                          <>
                            <circle cx={cRightX} cy={axisY} r="3.5" fill="#A1A1AA" />
                            <text x={cRightX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#A1A1AA">
                              2F₂
                            </text>
                          </>
                        )}
                      </>
                    ) : deviceType === 'concave-mirror' ? (
                      <>
                        {cLeftX > 18 && (
                          <>
                            <circle cx={cLeftX} cy={axisY} r="3.5" fill="#A1A1AA" />
                            <text x={cLeftX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#A1A1AA">
                              C
                            </text>
                          </>
                        )}
                        <circle cx={fLeftX} cy={axisY} r="3.5" fill="#FB923C" />
                        <text x={fLeftX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#FB923C">
                          F
                        </text>
                      </>
                    ) : (
                      <>
                        <circle cx={fRightX} cy={axisY} r="3.5" fill="#FB923C" />
                        <text x={fRightX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#FB923C">
                          F
                        </text>
                        {cRightX < 502 && (
                          <>
                            <circle cx={cRightX} cy={axisY} r="3.5" fill="#A1A1AA" />
                            <text x={cRightX} y={axisY + 18} textAnchor="middle" fontSize="11" fill="#A1A1AA">
                              C
                            </text>
                          </>
                        )}
                      </>
                    )}

                    {/* Object Sprite (Candle default, Tree, Arrow, etc.) */}
                    <OpticalObjectGraphic
                      type={objectType}
                      x={objX}
                      axisY={axisY}
                      signedHeight={objH}
                    />
                    <text
                      x={objX}
                      y={objTopY - 12}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#38BDF8"
                    >
                      {tc('वस्तु')}
                    </text>

                    {/* ================== RAY DIAGRAMS WITH ARROWS ================== */}
                    {deviceType === 'concave-mirror' && (
                      <>
                        {/* Ray 1 Incident: Object top -> Mirror (parallel) */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={objTopY}
                          color="#FB923C"
                          arrowPos={0.5}
                        />
                        {/* Ray 1 Reflected: from Mirror through F toward Left */}
                        {isFiniteImage && vSigned < 0 && imgX !== null ? (
                          <RayWithArrow
                            x1={centerX}
                            y1={objTopY}
                            x2={imgX}
                            y2={imgTipY}
                            color="#FB923C"
                            arrowPos={0.35}
                            secondArrowPos={0.78}
                          />
                        ) : (
                          <>
                            <RayWithArrow
                              x1={centerX}
                              y1={objTopY}
                              x2={fLeftX - (centerX - fLeftX) * 1.4}
                              y2={axisY + objH * 1.4}
                              color="#FB923C"
                              arrowPos={0.45}
                            />
                            {isFiniteImage && imgX !== null && vSigned > 0 && (
                              <RayWithArrow
                                x1={centerX}
                                y1={objTopY}
                                x2={imgX}
                                y2={imgTipY}
                                color="#FB923C"
                                dashed
                                opacity={0.7}
                                arrowPos={0.55}
                              />
                            )}
                          </>
                        )}

                        {/* Ray 2 Incident: Object top -> Pole P */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={axisY}
                          color="#34D399"
                          arrowPos={0.52}
                        />
                        {/* Ray 2 Reflected */}
                        {isFiniteImage && vSigned < 0 && imgX !== null ? (
                          <RayWithArrow
                            x1={centerX}
                            y1={axisY}
                            x2={imgX}
                            y2={imgTipY}
                            color="#34D399"
                            arrowPos={0.42}
                            secondArrowPos={0.8}
                          />
                        ) : (
                          <>
                            <RayWithArrow
                              x1={centerX}
                              y1={axisY}
                              x2={objX - 40}
                              y2={axisY + objH * ((centerX - (objX - 40)) / Math.max(1, centerX - objX))}
                              color="#34D399"
                              arrowPos={0.45}
                            />
                            {isFiniteImage && imgX !== null && vSigned > 0 && (
                              <RayWithArrow
                                x1={centerX}
                                y1={axisY}
                                x2={imgX}
                                y2={imgTipY}
                                color="#34D399"
                                dashed
                                opacity={0.7}
                                arrowPos={0.55}
                              />
                            )}
                          </>
                        )}
                      </>
                    )}

                    {deviceType === 'convex-mirror' && (
                      <>
                        {/* Ray 1 Incident: Parallel right */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={objTopY}
                          color="#FB923C"
                          arrowPos={0.5}
                        />
                        {/* Ray 1 Reflected diverging up-left as if from right F */}
                        <RayWithArrow
                          x1={centerX}
                          y1={objTopY}
                          x2={Math.max(25, centerX - 180)}
                          y2={objTopY - (180 * objH) / Math.max(20, fRightX - centerX)}
                          color="#FB923C"
                          arrowPos={0.52}
                        />
                        {/* Virtual dashed backward to F */}
                        <RayWithArrow
                          x1={centerX}
                          y1={objTopY}
                          x2={fRightX}
                          y2={axisY}
                          color="#FB923C"
                          dashed
                          opacity={0.7}
                          arrowPos={0.5}
                        />

                        {/* Ray 2 Incident: Towards Pole P */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={axisY}
                          color="#34D399"
                          arrowPos={0.52}
                        />
                        {/* Ray 2 Reflected symmetrically down-left */}
                        <RayWithArrow
                          x1={centerX}
                          y1={axisY}
                          x2={objX}
                          y2={axisY + objH}
                          color="#34D399"
                          arrowPos={0.5}
                        />
                        {/* Virtual dashed behind mirror to image tip */}
                        {imgX !== null && (
                          <RayWithArrow
                            x1={centerX}
                            y1={axisY}
                            x2={imgX}
                            y2={imgTipY}
                            color="#34D399"
                            dashed
                            opacity={0.7}
                            arrowPos={0.55}
                          />
                        )}
                      </>
                    )}

                    {deviceType === 'convex-lens' && (
                      <>
                        {/* Ray 1 Incident: Parallel to axis */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={objTopY}
                          color="#FB923C"
                          arrowPos={0.5}
                        />
                        {/* Ray 1 Refracted through F2 on right */}
                        {isFiniteImage && vSigned > 0 && imgX !== null ? (
                          <RayWithArrow
                            x1={centerX}
                            y1={objTopY}
                            x2={imgX}
                            y2={imgTipY}
                            color="#FB923C"
                            arrowPos={0.35}
                            secondArrowPos={0.78}
                          />
                        ) : (
                          <>
                            <RayWithArrow
                              x1={centerX}
                              y1={objTopY}
                              x2={fRightX + (fRightX - centerX) * 1.3}
                              y2={axisY + objH * 1.3}
                              color="#FB923C"
                              arrowPos={0.48}
                            />
                            {isFiniteImage && imgX !== null && vSigned < 0 && (
                              <RayWithArrow
                                x1={centerX}
                                y1={objTopY}
                                x2={imgX}
                                y2={imgTipY}
                                color="#FB923C"
                                dashed
                                opacity={0.7}
                                arrowPos={0.55}
                              />
                            )}
                          </>
                        )}

                        {/* Ray 2 Incident & Refracted straight through Optical Center O */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={axisY}
                          color="#34D399"
                          arrowPos={0.52}
                        />
                        {isFiniteImage && vSigned > 0 && imgX !== null ? (
                          <RayWithArrow
                            x1={centerX}
                            y1={axisY}
                            x2={imgX}
                            y2={imgTipY}
                            color="#34D399"
                            arrowPos={0.45}
                            secondArrowPos={0.8}
                          />
                        ) : (
                          <>
                            <RayWithArrow
                              x1={centerX}
                              y1={axisY}
                              x2={centerX + 180}
                              y2={axisY + (180 * objH) / Math.max(10, centerX - objX)}
                              color="#34D399"
                              arrowPos={0.52}
                            />
                            {isFiniteImage && imgX !== null && vSigned < 0 && (
                              <RayWithArrow
                                x1={objX}
                                y1={objTopY}
                                x2={imgX}
                                y2={imgTipY}
                                color="#34D399"
                                dashed
                                opacity={0.7}
                                arrowPos={0.55}
                              />
                            )}
                          </>
                        )}
                      </>
                    )}

                    {deviceType === 'concave-lens' && (
                      <>
                        {/* Ray 1 Incident: Parallel */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={objTopY}
                          color="#FB923C"
                          arrowPos={0.5}
                        />
                        {/* Ray 1 Diverging upward-right as if from F1 on left */}
                        <RayWithArrow
                          x1={centerX}
                          y1={objTopY}
                          x2={495}
                          y2={objTopY - ((495 - centerX) * objH) / Math.max(20, centerX - fLeftX)}
                          color="#FB923C"
                          arrowPos={0.48}
                        />
                        {/* Virtual dashed trace back to F1 */}
                        <RayWithArrow
                          x1={centerX}
                          y1={objTopY}
                          x2={fLeftX}
                          y2={axisY}
                          color="#FB923C"
                          dashed
                          opacity={0.7}
                          arrowPos={0.5}
                        />

                        {/* Ray 2 Straight through Optical Center O */}
                        <RayWithArrow
                          x1={objX}
                          y1={objTopY}
                          x2={centerX}
                          y2={axisY}
                          color="#34D399"
                          arrowPos={0.5}
                        />
                        <RayWithArrow
                          x1={centerX}
                          y1={axisY}
                          x2={495}
                          y2={axisY + ((495 - centerX) * objH) / Math.max(10, centerX - objX)}
                          color="#34D399"
                          arrowPos={0.52}
                        />
                      </>
                    )}

                    {/* Image Sprite (Mirrors inverted real OR upright virtual accurately!) */}
                    {isFiniteImage && imgX !== null && (
                      <g>
                        <OpticalObjectGraphic
                          type={objectType}
                          x={imgX}
                          axisY={axisY}
                          signedHeight={imgH}
                          isVirtual={isVirtualImage}
                          isImage
                        />
                        <text
                          x={imgX}
                          y={imgH < 0 ? axisY - imgH + 16 : axisY - imgH - 10}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#F87171"
                        >
                          {tc('प्रतिबिंब')}
                        </text>
                      </g>
                    )}
                  </svg>

                  {/* Ray Direction Legend */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-300">
                    <span className="text-orange-300 font-medium">
                      ▶ {tc('नारंगी किरण: अक्ष के समांतर → फोकस F की दिशा')}
                    </span>
                    <span className="text-emerald-300 font-medium">
                      ▶ {tc(isLens ? 'हरी किरण: प्रकाशिक केंद्र O से सीधी दिशा' : 'हरी किरण: ध्रुव P से परावर्तित दिशा')}
                    </span>
                    <span className="text-zinc-400">
                      ┄ {tc('आभासी विस्तार')}
                    </span>
                  </div>
                </div>
              );
            })()}

            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">{tc('प्रतिबिंब दूरी (v)')}</p>
                <p dir="ltr" className="text-base font-bold font-mono text-red-400 tabular-nums">
                  {Number.isFinite(vSigned) ? `${vSigned > 0 ? '+' : ''}${vSigned.toFixed(1)} cm` : '∞'}
                </p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">{tc('आवर्धन (m)')}</p>
                <p dir="ltr" className="text-base font-bold font-mono text-white tabular-nums">
                  {Number.isFinite(magnification) ? `${magnification.toFixed(2)}×` : '∞'}
                </p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <p className="text-xs text-zinc-400">
                  {isLens ? tc('लेंस क्षमता (P)') : tc('वक्रता त्रिज्या (R)')}
                </p>
                <p dir="ltr" className="text-base font-bold font-mono text-white tabular-nums">
                  {isLens
                    ? `${(100 / fSigned).toFixed(2)} D`
                    : `${(fSigned * 2).toFixed(0)} cm`}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {tc('दर्पण एवं लेंस प्रतिबिंब निर्माण')}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300">
                  {tc('दर्पण या लेंस तथा वस्तु (मोमबत्ती, पेड़, तीर आदि) चुनें और दूरी बदलकर किरणों की दिशा व प्रतिबिंब देखें।')}
                </p>
              </div>

              {/* Optical Device Selector: 2 Mirrors + 2 Lenses */}
              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-2">
                  {tc('दर्पण या लेंस चुनें')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DEVICE_OPTIONS.map((dev) => (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setDeviceType(dev.id)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        deviceType === dev.id
                          ? 'ak-brand-btn ak-brand-border text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {tc(dev.label)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selectable Objects: Candle, Tree, Arrow, Flower, Pencil, Bulb */}
              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-2">
                  {tc('वस्तु (Object) चुनें')}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {OBJECT_OPTIONS.map((obj) => (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => setObjectType(obj.id)}
                      className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        objectType === obj.id
                          ? 'bg-amber-600 border-amber-500 text-white'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-amber-500'
                      }`}
                    >
                      {tc(obj.label)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <label htmlFor="focal-slider" className="text-zinc-200">
                      {tc('फोकस दूरी |f|')}
                    </label>
                    <span dir="ltr" className="font-mono text-orange-400 tabular-nums">{focalLength} cm</span>
                  </div>
                  <input
                    id="focal-slider"
                    type="range"
                    min={8}
                    max={18}
                    step={1}
                    value={focalLength}
                    onChange={(e) => setFocalLength(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <label htmlFor="object-slider" className="text-zinc-200">
                      {tc('वस्तु की दूरी |u|')}
                    </label>
                    <span dir="ltr" className="font-mono text-red-400 tabular-nums">{objectDist} cm</span>
                  </div>
                  <input
                    id="object-slider"
                    type="range"
                    min={5}
                    max={42}
                    step={1}
                    value={objectDist}
                    onChange={(e) => setObjectDist(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-300 mb-2">
                  {tc('प्रमुख NCERT स्थितियाँ')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: isLens ? '2F₁ पर' : 'C पर', u: Math.min(42, focalLength * 2) },
                    {
                      label: isLens ? '2F₁ व F₁ के बीच' : 'C व F के बीच',
                      u: Math.round(focalLength * 1.5),
                    },
                    {
                      label: isLens ? 'F₁ से अंदर' : 'F से अंदर',
                      u: Math.max(5, Math.round(focalLength * 0.6)),
                    },
                  ].map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => setObjectDist(c.u)}
                      className="min-h-[34px] px-3 py-1 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-700 hover:border-amber-400 rounded-lg cursor-pointer"
                    >
                      {tc(c.label)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-lg border border-red-800/80 bg-red-950/50 text-xs font-semibold text-red-200">
                {tc('प्रतिबिंब की प्रकृति')}: {tc(imageNature)}
              </div>

              <button
                type="button"
                onClick={() => {
                  setDeviceType('concave-mirror');
                  setObjectType('candle');
                  setFocalLength(12);
                  setObjectDist(28);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tc('ऑप्टिक्स रीसेट करें')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
