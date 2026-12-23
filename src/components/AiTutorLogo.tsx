import { useId } from 'react';

interface AiTutorLogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom circular A.K Study Center AI emblem for the draggable floating assistant & tutor header.
 */
export function AiTutorLogo({ size = 44, className = '' }: AiTutorLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `ak_ai_bg_${uid}`;
  const ringGradId = `ak_ai_ring_${uid}`;
  const sparkGradId = `ak_ai_spark_${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={bgGradId} cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
        <linearGradient id={ringGradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id={sparkGradId} x1="20" y1="14" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Circular Outer Medallion */}
      <circle cx="32" cy="32" r="30" fill={`url(#${bgGradId})`} />
      <circle cx="32" cy="32" r="28.5" stroke={`url(#${ringGradId})`} strokeWidth="2.5" />

      {/* Subtle Inner Orbit Ring */}
      <circle
        cx="32"
        cy="32"
        r="23"
        stroke="#38bdf8"
        strokeOpacity="0.24"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Open Class 10 NCERT Book Base */}
      <path
        d="M17 42.5C21.5 39.8 27 40.1 32 43C37 40.1 42.5 39.8 47 42.5V47.2C42.3 44.8 36.8 45.1 32 47.8C27.2 45.1 21.7 44.8 17 47.2V42.5Z"
        fill="#38bdf8"
        fillOpacity="0.2"
        stroke="#7dd3fc"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="32" y1="43" x2="32" y2="47.8" stroke="#bae6fd" strokeWidth="1.5" />

      {/* Crisp Four-Point AI Wisdom Spark */}
      <path
        d="M32 13.5C33.4 22.1 36.2 24.9 44.8 26.3C36.2 27.7 33.4 30.5 32 39.1C30.6 30.5 27.8 27.7 19.2 26.3C27.8 24.9 30.6 22.1 32 13.5Z"
        fill={`url(#${sparkGradId})`}
      />

      {/* Secondary Tiny Guiding Orbit Dot */}
      <circle cx="44.5" cy="17.5" r="2" fill="#38bdf8" />
    </svg>
  );
}
