import { useEffect, useRef, useState } from 'react';
import { Maximize2, Trash2, X } from 'lucide-react';
import { AiMarksFormat, StudentSettings } from '../data/settings';
import { useI18n } from '../i18n/I18nContext';
import { AiTutorLogo } from './AiTutorLogo';
import { TutorChatPanel } from './TutorChatPanel';
import {
  TutorAttachment,
  TutorMessage,
  TutorSubjectScope,
} from '../utils/tutorChat';

interface FloatingAiTutorProps {
  visible: boolean;
  settings: StudentSettings;
  onUpdateSettings: (next: StudentSettings) => void;
  messages: TutorMessage[];
  onClearMessages: () => void;
  isLoading: boolean;
  subjectScope: TutorSubjectScope;
  questionInput: string;
  onChangeQuestionInput: (val: string) => void;
  attachment: TutorAttachment | null;
  onChangeAttachment: (att: TutorAttachment | null) => void;
  onSubmitQuestion: (
    rawQuestion: string,
    scopeOverride?: TutorSubjectScope,
    modeOverride?: 'step_by_step' | 'hint',
    marksOverride?: AiMarksFormat,
    attachmentOverride?: TutorAttachment | null
  ) => void;
  onExpandFullPage: () => void;
}

const ORB_SIZE = 56;
const MARGIN = 12;
const POS_STORAGE_KEY = 'ak_ai_floating_orb_pos_v1';

interface OrbPos {
  x: number;
  y: number;
}

function clampPos(x: number, y: number): OrbPos {
  if (typeof window === 'undefined') return { x: 16, y: 16 };
  const maxX = Math.max(MARGIN, window.innerWidth - ORB_SIZE - MARGIN);
  const maxY = Math.max(MARGIN, window.innerHeight - ORB_SIZE - MARGIN);
  return {
    x: Math.min(Math.max(MARGIN, x), maxX),
    y: Math.min(Math.max(MARGIN, y), maxY),
  };
}

function getDefaultPos(): OrbPos {
  if (typeof window === 'undefined') return { x: 24, y: 24 };
  return clampPos(window.innerWidth - ORB_SIZE - 18, window.innerHeight - ORB_SIZE - 86);
}

function loadInitialPos(): OrbPos {
  if (typeof window === 'undefined') return { x: 24, y: 24 };
  try {
    const raw = localStorage.getItem(POS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OrbPos>;
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        return clampPos(parsed.x, parsed.y);
      }
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultPos();
}

export function FloatingAiTutor({
  visible,
  settings,
  onUpdateSettings,
  messages,
  onClearMessages,
  isLoading,
  subjectScope,
  questionInput,
  onChangeQuestionInput,
  attachment,
  onChangeAttachment,
  onSubmitQuestion,
  onExpandFullPage,
}: FloatingAiTutorProps) {
  const { tc } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState<OrbPos>(() => loadInitialPos());
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() =>
    typeof window === 'undefined'
      ? { w: 1200, h: 800 }
      : { w: window.innerWidth, h: window.innerHeight }
  );

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  const isStepByStep = settings.aiBoardStepByStep !== false;

  // Keep orb safely inside viewport when resizing
  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      setPos((curr) => clampPos(curr.x, curr.y));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    window.setTimeout(() => inputRef.current?.focus(), 60);
  }, [isOpen]);

  if (!visible) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || !drag.active || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;
    if (!drag.moved && Math.hypot(dx, dy) >= 6) {
      drag.moved = true;
      setIsDragging(true);
    }
    if (drag.moved) {
      const next = clampPos(drag.originX + dx, drag.originY + dy);
      setPos(next);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>, cancelled = false) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragStateRef.current = null;
    setIsDragging(false);

    if (drag.moved) {
      const next = clampPos(
        drag.originX + (e.clientX - drag.startClientX),
        drag.originY + (e.clientY - drag.startClientY)
      );
      setPos(next);
      try {
        localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return;
    }

    if (!cancelled) {
      setIsOpen((prev) => !prev);
    }
  };

  // Compute smart mini-panel position anchored near the orb without overflowing viewport
  const panelWidth = Math.min(viewport.w - 24, 410);
  const panelHeight = Math.min(viewport.h - 104, 510);
  const orbCenterX = pos.x + ORB_SIZE / 2;
  const openLeft =
    orbCenterX > viewport.w / 2
      ? Math.max(12, pos.x + ORB_SIZE - panelWidth)
      : Math.min(viewport.w - panelWidth - 12, pos.x);
  const canOpenAbove = pos.y - panelHeight - 10 >= 12;
  const openTop = canOpenAbove
    ? pos.y - panelHeight - 10
    : Math.min(viewport.h - panelHeight - 12, pos.y + ORB_SIZE + 10);

  return (
    <>
      {/* Compact Draggable-Anchor AI Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={tc('कक्षा 10 NCERT AI सहायक')}
          style={{
            left: `${openLeft}px`,
            top: `${Math.max(12, openTop)}px`,
            width: `${panelWidth}px`,
            height: `${panelHeight}px`,
          }}
          className="fixed z-[86] rounded-2xl bg-zinc-900 border border-zinc-700/90 shadow-[0_20px_60px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden"
        >
          {/* Compact Window Header */}
          <div className="shrink-0 px-3 py-2.5 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <AiTutorLogo size={30} className="shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {tc('कक्षा 10 NCERT AI')}
                </p>
                <p className="text-[10px] text-zinc-400 truncate">
                  {tc('सिर्फ 10वीं सिलेबस · फोटो/PDF से पूछें')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    aiBoardStepByStep: !isStepByStep,
                  })
                }
                title={tc('स्टेप-बाय-स्टेप या संकेत मोड बदलें')}
                className={`px-2 py-1 text-[10px] font-semibold rounded-md border transition-colors cursor-pointer ${
                  isStepByStep
                    ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300'
                    : 'bg-amber-950/60 border-amber-600/60 text-amber-300'
                }`}
              >
                {isStepByStep ? tc('बोर्ड हल') : tc('संकेत')}
              </button>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={onClearMessages}
                  aria-label={tc('चर्चा साफ करें')}
                  title={tc('नई चर्चा शुरू करें')}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onExpandFullPage();
                }}
                aria-label={tc('पूरा AI पेज खोलें')}
                title={tc('पूरा AI पेज खोलें')}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-sky-300 hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={tc('AI विंडो बंद करें')}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <TutorChatPanel
            variant="compact"
            messages={messages}
            isLoading={isLoading}
            subjectScope={subjectScope}
            settings={settings}
            questionInput={questionInput}
            onChangeQuestionInput={onChangeQuestionInput}
            attachment={attachment}
            onChangeAttachment={onChangeAttachment}
            onSubmit={onSubmitQuestion}
            textareaRef={inputRef}
          />
        </div>
      )}

      {/* Draggable Floating Circular AI Orb Logo (Gemini-Live style floating handle) */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: `${ORB_SIZE}px`,
          height: `${ORB_SIZE}px`,
        }}
        aria-label={tc('कक्षा 10 AI सहायक खोलें (खींचकर कहीं भी रखें)')}
        title={tc('टैप करें या खींचकर स्क्रीन पर कहीं भी रखें')}
        className={`fixed z-[87] rounded-full flex items-center justify-center touch-none select-none shadow-[0_10px_28px_rgba(245,158,11,0.32)] ring-2 transition-transform focus-visible:outline-none focus-visible:ring-sky-400 ${
          isDragging
            ? 'scale-110 cursor-grabbing ring-amber-300'
            : isOpen
              ? 'ring-sky-400 cursor-grab hover:scale-105'
              : 'ring-amber-400/75 cursor-grab hover:scale-105'
        }`}
      >
        <AiTutorLogo size={ORB_SIZE} />
      </button>
    </>
  );
}
