import { useEffect, useRef, useState } from 'react';

interface AppSplashScreenProps {
  onFinish?: () => void;
}

const SPLASH_HOLD_MS = 1950;
const SPLASH_EXIT_MS = 480;

export function AppSplashScreen({ onFinish }: AppSplashScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>('visible');
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | undefined>(undefined);
  const doneTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    exitTimerRef.current = window.setTimeout(() => {
      setPhase('exiting');
    }, SPLASH_HOLD_MS);

    doneTimerRef.current = window.setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setPhase('done');
      onFinish?.();
    }, SPLASH_HOLD_MS + SPLASH_EXIT_MS);

    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
    };
  }, [onFinish]);

  const handleSkip = () => {
    if (phase !== 'visible') return;
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
    setPhase('exiting');
    doneTimerRef.current = window.setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setPhase('done');
      onFinish?.();
    }, SPLASH_EXIT_MS);
  };

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      data-splash="true"
      role="status"
      aria-live="polite"
      aria-label="A.K Study Center"
      onClick={handleSkip}
      className={`ak-splash-overlay fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 select-none overflow-hidden ${
        phase === 'exiting' ? 'ak-splash-overlay--exiting' : ''
      }`}
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="ak-splash-halo pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-amber-500/25 via-orange-500/15 to-sky-400/20 blur-3xl"
      />

      {/* Central Emblem Stage */}
      <div className="relative flex items-center justify-center w-40 h-40 sm:w-48 sm:h-48">
        <span
          aria-hidden="true"
          className="ak-splash-ripple pointer-events-none absolute inset-5 rounded-full border border-amber-400/40"
        />
        <span
          aria-hidden="true"
          className="ak-splash-ripple-delay pointer-events-none absolute inset-5 rounded-full border border-sky-400/35"
        />

        {/* Dual Counter-Rotating Orbital Arcs */}
        <svg
          width="192"
          height="192"
          viewBox="0 0 192 192"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="ak-splash-arc-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="52%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="ak-splash-arc-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>

          <g className="ak-loader-orbit" style={{ transformOrigin: '96px 96px' }}>
            <circle
              cx="96"
              cy="96"
              r="84"
              stroke="url(#ak-splash-arc-a)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="160 120 75 170"
            />
            <circle cx="96" cy="12" r="4.2" fill="#fbbf24" />
          </g>

          <g className="ak-loader-orbit-rev" style={{ transformOrigin: '96px 96px' }}>
            <circle
              cx="96"
              cy="96"
              r="72"
              stroke="url(#ak-splash-arc-b)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="110 90 50 180"
              opacity="0.85"
            />
            <circle cx="96" cy="168" r="3.2" fill="#38bdf8" />
          </g>
        </svg>

        {/* Official A.K Study Center Logo / Figure */}
        <div className="ak-splash-logo relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1.5 ring-2 ring-amber-400/90 shadow-[0_0_40px_rgba(245,158,11,0.45)] overflow-hidden flex items-center justify-center">
          <img
            src="/pwa-512x512.png"
            alt="A.K Study Center"
            className="w-full h-full object-contain rounded-full"
          />
          <span
            aria-hidden="true"
            className="ak-splash-sheen pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div className="mt-6 text-center space-y-1.5">
        <h1
          className="ak-splash-title text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
            A.K
          </span>{' '}
          <span className="ak-splash-white-text text-white">Study Center</span>
        </h1>
        <p className="ak-splash-subtitle ak-splash-muted-text text-xs sm:text-sm font-medium text-zinc-300 tracking-wide">
          कक्षा 10वीं NCERT एवं बोर्ड परीक्षा पोर्टल
        </p>
      </div>

      {/* Sleek Shimmer Progress Bar */}
      <div className="ak-splash-progress-wrap mt-7 w-44 sm:w-52 h-1 rounded-full bg-white/10 overflow-hidden">
        <div className="ak-splash-progress-bar h-full w-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400" />
      </div>
    </div>
  );
}
