import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Film, Pause, Play } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { AppPage } from './BottomNav';

interface HomeShowcaseReelProps {
  reduceMotion?: boolean;
  onNavigate: (page: AppPage) => void;
}

const SCENE_DURATION_MS = 5200;

export function HomeShowcaseReel({ reduceMotion = false, onNavigate }: HomeShowcaseReelProps) {
  const { t, tc } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const canvasDimsRef = useRef<{ width: number; height: number }>({ width: 640, height: 360 });
  const isVisibleRef = useRef<boolean>(true);
  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!reduceMotion);

  const scenes = [
    {
      id: 0,
      label: t('homeReelScene1'),
      formula: 'V = I × R   ·   H = I²Rt',
      targetPage: 'lab' as AppPage,
      accent: '#f59e0b',
    },
    {
      id: 1,
      label: t('homeReelScene2'),
      formula: '∠i = ∠r   ·   n₁ sin i = n₂ sin r',
      targetPage: 'lab' as AppPage,
      accent: '#38bdf8',
    },
    {
      id: 2,
      label: t('homeReelScene3'),
      formula: 'Zn + 2HCl → ZnCl₂ + H₂↑',
      targetPage: 'lab' as AppPage,
      accent: '#34d399',
    },
    {
      id: 3,
      label: t('homeReelScene4'),
      formula: 'y = ax² + bx + c   ·   D = b² − 4ac',
      targetPage: 'quiz' as AppPage,
      accent: '#a78bfa',
    },
  ];

  useEffect(() => {
    setIsPlaying(!reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateDims = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvasDimsRef.current = {
          width: Math.max(320, Math.round(rect.width)),
          height: Math.max(180, Math.round(rect.height)),
        };
      }
    };
    updateDims();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateDims) : null;
    ro?.observe(canvas);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisibleRef.current = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    io?.observe(canvas);

    return () => {
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let startTime = performance.now();
    let lastDrawTime = 0;
    let localScene = sceneIdx;

    const drawFrame = (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (isPlaying && !isVisibleRef.current) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      if (isPlaying && lastDrawTime > 0 && now - lastDrawTime < 30) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      lastDrawTime = now;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvasDimsRef.current;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const elapsed = isPlaying ? now - startTime : 1800;
      if (isPlaying && elapsed >= SCENE_DURATION_MS) {
        localScene = (localScene + 1) % 4;
        startTime = now;
        setSceneIdx(localScene);
      }

      const activeElapsed = isPlaying ? now - startTime : 1800;
      const frac = Math.min(1, Math.max(0, activeElapsed / SCENE_DURATION_MS));
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${isPlaying ? Math.round(frac * 100) : 100}%`;
      }

      const tSec = (isPlaying ? now : 2200) * 0.001;

      // Backdrop & Grid
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#09090b');
      bgGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      const step = 28;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width * 0.5;
      const cy = height * 0.52;

      if (localScene === 0) {
        // Scene 0: Animated Electric Circuit & Glowing Heated Wire
        const rw = Math.min(width * 0.68, 360);
        const rh = Math.min(height * 0.54, 170);
        const left = cx - rw / 2;
        const right = cx + rw / 2;
        const top = cy - rh / 2;
        const bottom = cy + rh / 2;

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.strokeRect(left, top, rw, rh);

        // Glowing hot resistor coil on top wire
        const heat = 0.5 + 0.5 * Math.sin(tSec * 2.4);
        ctx.save();
        ctx.shadowColor = `rgba(239, 68, 68, ${0.4 + heat * 0.55})`;
        ctx.shadowBlur = 12 + heat * 18;
        ctx.strokeStyle = heat > 0.55 ? '#ef4444' : '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const coilStart = cx - 54;
        ctx.moveTo(coilStart, top);
        for (let i = 0; i <= 6; i++) {
          const px = coilStart + (i / 6) * 108;
          const py = i === 0 || i === 6 ? top : top + (i % 2 === 0 ? -10 : 10);
          ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        // Moving electrons around circuit perimeter
        const perimeter = 2 * (rw + rh);
        const electronCount = 12;
        for (let i = 0; i < electronCount; i++) {
          const dist = ((tSec * 95 + (i / electronCount) * perimeter) % perimeter);
          let ex = left;
          let ey = top;
          if (dist < rw) {
            ex = left + dist;
            ey = top;
          } else if (dist < rw + rh) {
            ex = right;
            ey = top + (dist - rw);
          } else if (dist < 2 * rw + rh) {
            ex = right - (dist - (rw + rh));
            ey = bottom;
          } else {
            ex = left;
            ey = bottom - (dist - (2 * rw + rh));
          }
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(ex, ey, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Battery symbol on bottom wire
        ctx.fillStyle = '#09090b';
        ctx.fillRect(cx - 26, bottom - 14, 52, 28);
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 10, bottom - 14);
        ctx.lineTo(cx - 10, bottom + 14);
        ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + 10, bottom - 8);
        ctx.lineTo(cx + 10, bottom + 8);
        ctx.stroke();
      } else if (localScene === 1) {
        // Scene 1: Optics Reflection & Refraction Laser Sweep
        ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
        ctx.fillRect(0, cy, width, height - cy);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(30, cy);
        ctx.lineTo(width - 30, cy);
        ctx.stroke();

        // Normal line
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 110);
        ctx.lineTo(cx, cy + 110);
        ctx.stroke();
        ctx.restore();

        const incDeg = 22 + 32 * (0.5 + 0.5 * Math.sin(tSec * 1.5));
        const incRad = (incDeg * Math.PI) / 180;
        const refrRad = Math.asin(Math.sin(incRad) / 1.45);
        const rayLen = Math.min(width, height) * 0.42;

        // Incident Ray
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx - Math.sin(incRad) * rayLen, cy - Math.cos(incRad) * rayLen);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Reflected Ray
        ctx.strokeStyle = '#10b981';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(incRad) * rayLen, cy - Math.cos(incRad) * rayLen);
        ctx.stroke();

        // Refracted Ray
        ctx.strokeStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(refrRad) * rayLen, cy + Math.cos(refrRad) * rayLen);
        ctx.stroke();

        // Moving photon pulse on incident + refracted path
        const pulse = (tSec * 1.4) % 1;
        const px =
          pulse < 0.5
            ? cx - Math.sin(incRad) * rayLen * (1 - pulse * 2)
            : cx + Math.sin(refrRad) * rayLen * ((pulse - 0.5) * 2);
        const py =
          pulse < 0.5
            ? cy - Math.cos(incRad) * rayLen * (1 - pulse * 2)
            : cy + Math.cos(refrRad) * rayLen * ((pulse - 0.5) * 2);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (localScene === 2) {
        // Scene 2: Chemistry Test Tube + Burner Flame + Rising Gas Bubbles
        const tubeX = cx;
        const tubeTop = cy - 72;
        const tubeBot = cy + 44;

        // Burner flame
        const flicker = Math.sin(tSec * 12) * 3.5;
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.moveTo(tubeX - 16, tubeBot + 36);
        ctx.quadraticCurveTo(tubeX, tubeBot + 2 + flicker, tubeX + 16, tubeBot + 36);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(tubeX - 8, tubeBot + 36);
        ctx.quadraticCurveTo(tubeX, tubeBot + 14 + flicker * 0.6, tubeX + 8, tubeBot + 36);
        ctx.closePath();
        ctx.fill();

        // Test tube liquid & glass outline
        ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
        ctx.beginPath();
        ctx.roundRect(tubeX - 20, cy - 10, 40, 52, [4, 4, 20, 20]);
        ctx.fill();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(tubeX - 22, tubeTop, 44, tubeBot - tubeTop, [4, 4, 22, 22]);
        ctx.stroke();

        // Rising bubbles
        for (let b = 0; b < 9; b++) {
          const bFrac = ((tSec * 0.65 + b * 0.13) % 1);
          const bx = tubeX - 10 + Math.sin(b * 2.1 + tSec * 3) * 10;
          const by = tubeBot - 8 - bFrac * 120;
          const br = 2.2 + (b % 3) * 1.4;
          ctx.fillStyle = `rgba(167, 243, 208, ${1 - bFrac * 0.75})`;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Scene 3: Dynamic Quadratic Parabola Curve
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(40, cy + 16);
        ctx.lineTo(width - 40, cy + 16);
        ctx.moveTo(cx, 35);
        ctx.lineTo(cx, height - 35);
        ctx.stroke();

        const shiftX = Math.sin(tSec * 1.4) * 32;
        const shiftY = Math.cos(tSec * 1.1) * 24;
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let dx = -150; dx <= 150; dx += 5) {
          const px = cx + dx;
          const relX = (dx - shiftX) / 26;
          const py = cy + 36 + shiftY - relX * relX * 5.2;
          if (dx === -150) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Vertex dot
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(cx + shiftX, cy + 36 + shiftY, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle Brand Watermark & Formula Overlay inside Canvas
      ctx.fillStyle = 'rgba(9, 9, 11, 0.72)';
      ctx.beginPath();
      ctx.roundRect(14, 14, Math.min(width - 28, 210), 28, 8);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('A.K Study Center', 24, 32);

      const currentFormula = scenes[localScene]?.formula || '';
      ctx.fillStyle = 'rgba(9, 9, 11, 0.78)';
      ctx.beginPath();
      ctx.roundRect(14, height - 40, Math.min(width - 28, 285), 26, 8);
      ctx.fill();
      ctx.fillStyle = scenes[localScene]?.accent || '#38bdf8';
      ctx.font = '600 12px "IBM Plex Mono", monospace';
      ctx.fillText(currentFormula, 24, height - 23);

      ctx.restore();
      if (isPlaying) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, sceneIdx]);

  const activeScene = scenes[sceneIdx] ?? scenes[0];

  return (
    <div className="h-full bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col justify-between">
      {/* Video Header Strip */}
      <div className="px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Film className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-white truncate">
            {t('homeReelTitle')}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
            0{sceneIdx + 1}/04
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? t('homeReelPauseBtn') : t('homeReelPlayBtn')}
            className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 text-xs font-semibold text-zinc-100 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('homeReelPauseBtn')}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('homeReelPlayBtn')}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live 60fps Animated Canvas Stage */}
      <div
        data-lab-stage="true"
        className="relative w-full aspect-[16/10] sm:aspect-video bg-zinc-950"
        dir="ltr"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          role="img"
          aria-label={activeScene.label}
        />
      </div>

      {/* Video Progress Bar & Interactive Scene Selector */}
      <div className="bg-zinc-900/90 border-t border-zinc-800 p-3 space-y-2.5">
        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-amber-400 via-cyan-400 to-violet-400"
            style={{ width: isPlaying ? '0%' : '100%' }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {scenes.map((sc, idx) => {
              const isActive = sceneIdx === idx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setSceneIdx(idx);
                    if (progressBarRef.current) {
                      progressBarRef.current.style.width = '0%';
                    }
                  }}
                  className={`min-h-[30px] px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'ak-brand-btn ak-brand-border text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                  }`}
                >
                  {idx + 1}. {sc.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate(activeScene.targetPage)}
            className="inline-flex items-center gap-1 min-h-[30px] px-3 py-1 text-xs font-semibold text-amber-300 hover:text-white bg-amber-950/40 border border-amber-700/50 hover:border-amber-400 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{tc(activeScene.targetPage === 'quiz' ? 'क्विज़ खोलें' : t('homeReelOpenTargetBtn'))}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
