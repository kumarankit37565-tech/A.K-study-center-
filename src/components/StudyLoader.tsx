import { useId } from 'react';

interface StudyLoaderProps {
  variant?: 'panel' | 'inline';
  label?: string;
  className?: string;
}

export function StudyLoader({
  variant = 'panel',
  label = 'Loading',
  className = '',
}: StudyLoaderProps) {
  const uid = useId().replace(/:/g, '');
  const gradRingA = `ak-ring-a-${uid}`;
  const gradRingB = `ak-ring-b-${uid}`;
  const gradCore = `ak-core-${uid}`;

  if (variant === 'inline') {
    return (
      <span
        role="status"
        aria-label={label}
        className={`inline-flex items-center justify-center gap-1.5 ${className}`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="ak-loader-orbit shrink-0"
        >
          <defs>
            <linearGradient id={gradRingA} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle
            cx="20"
            cy="20"
            r="15"
            stroke={`url(#${gradRingA})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="62 34"
          />
          <circle cx="20" cy="20" r="4.5" fill="#fbbf24" className="ak-loader-core" />
        </svg>
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <div
      role="status"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-4 py-8 px-4 select-none ${className}`}
    >
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Ambient Halo */}
        <div
          aria-hidden="true"
          className="ak-loader-halo absolute inset-2 rounded-full blur-xl opacity-60"
        />

        {/* Orbital Gyroscope & Prism Core */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden="true"
          className="relative z-10 overflow-visible"
        >
          <defs>
            <linearGradient id={gradRingA} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id={gradRingB} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id={gradCore} x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* Subtle Outer Track */}
          <circle
            cx="48"
            cy="48"
            r="41"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            className="text-sky-400"
          />

          {/* Outer Spinning Orbital Arc + Satellite */}
          <g className="ak-loader-orbit" style={{ transformOrigin: '48px 48px' }}>
            <circle
              cx="48"
              cy="48"
              r="39"
              stroke={`url(#${gradRingA})`}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="115 48 32 48"
            />
            <circle cx="48" cy="9" r="3.8" fill="#38bdf8" />
            <circle cx="87" cy="48" r="2.6" fill="#34d399" />
          </g>

          {/* Counter-Rotating Tilted Inner Ring + Amber Comet */}
          <g className="ak-loader-orbit-rev" style={{ transformOrigin: '48px 48px' }}>
            <circle
              cx="48"
              cy="48"
              r="28"
              stroke={`url(#${gradRingB})`}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="78 36 22 40"
            />
            <circle cx="48" cy="76" r="3.4" fill="#fbbf24" />
          </g>

          {/* Breathing Geometric Prism Core */}
          <g className="ak-loader-core" style={{ transformOrigin: '48px 48px' }}>
            <polygon
              points="48,30 63,48 48,66 33,48"
              fill={`url(#${gradCore})`}
              fillOpacity="0.22"
              stroke={`url(#${gradCore})`}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="48,38 56,48 48,58 40,48"
              fill={`url(#${gradCore})`}
            />
            <circle cx="48" cy="48" r="3" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* Harmonic Wave Bars (Zero text, pure motion feedback) */}
      <div aria-hidden="true" className="flex items-center justify-center gap-1.5 h-5">
        <span className="ak-loader-bar ak-bar-1 w-1.5 rounded-full bg-sky-400" />
        <span className="ak-loader-bar ak-bar-2 w-1.5 rounded-full bg-indigo-400" />
        <span className="ak-loader-bar ak-bar-3 w-1.5 rounded-full bg-amber-400" />
        <span className="ak-loader-bar ak-bar-4 w-1.5 rounded-full bg-emerald-400" />
        <span className="ak-loader-bar ak-bar-5 w-1.5 rounded-full bg-violet-400" />
      </div>

      <span className="sr-only">{label}</span>
    </div>
  );
}
