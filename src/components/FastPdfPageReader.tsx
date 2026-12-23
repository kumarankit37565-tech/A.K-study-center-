import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  FileText,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { StudyLoader } from './StudyLoader';

export interface SiblingPdfChapter {
  id: string;
  chapterNumber: number;
  title: string;
  pdfPages?: number;
}

interface FastPdfPageReaderProps {
  chapterId: string;
  title: string;
  pdfPagesDir: string;
  totalPages: number;
  siblingPdfChapters?: SiblingPdfChapter[];
  onOpenChapter?: (chapterId: string) => void;
}

export function FastPdfPageReader({
  chapterId,
  title,
  pdfPagesDir,
  totalPages,
  siblingPdfChapters = [],
  onOpenChapter,
}: FastPdfPageReaderProps) {
  const { t, tc } = useI18n();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [visiblePage, setVisiblePage] = useState<number>(1);
  const [zoomPct, setZoomPct] = useState<number>(100);
  const [loadedPages, setLoadedPages] = useState<Record<number, true>>({});

  const pageItems = useMemo(
    () =>
      Array.from({ length: totalPages }, (_, idx) => {
        const num = idx + 1;
        const padded = String(num).padStart(2, '0');
        return {
          num,
          src: `${pdfPagesDir}/p${padded}.webp`,
        };
      }),
    [pdfPagesDir, totalPages]
  );

  // Reset scroll to page 1 immediately whenever chapter changes
  useEffect(() => {
    setVisiblePage(1);
    setZoomPct(100);
    setLoadedPages({});
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [chapterId, pdfPagesDir]);

  // Track which page is currently centered in viewport while scrolling
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const p = Number((entry.target as HTMLElement).dataset.pageNum || 0);
            if (p > 0) {
              bestRatio = entry.intersectionRatio;
              bestPage = p;
            }
          }
        }
        if (bestPage !== null) {
          setVisiblePage(bestPage);
        }
      },
      {
        root,
        threshold: [0.25, 0.55],
      }
    );

    for (const el of pageRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [chapterId, totalPages]);

  const scrollToPage = (pageNum: number) => {
    const el = pageRefs.current[pageNum - 1];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setVisiblePage(pageNum);
    }
  };

  const otherPdfChapters = useMemo(
    () => siblingPdfChapters.filter((ch) => ch.id !== chapterId),
    [siblingPdfChapters, chapterId]
  );

  const nextPdfChapter = useMemo(() => {
    const idx = siblingPdfChapters.findIndex((ch) => ch.id === chapterId);
    if (idx >= 0 && idx < siblingPdfChapters.length - 1) {
      return siblingPdfChapters[idx + 1];
    }
    return null;
  }, [siblingPdfChapters, chapterId]);

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-zinc-950">
      {/* Compact Sticky Page Indicator & Zoom Bar */}
      <div className="shrink-0 px-3 sm:px-4 py-2 bg-zinc-900/95 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-zinc-400">{tc('पृष्ठ')}:</span>
          <div
            dir="ltr"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-zinc-950 border border-zinc-700 text-white"
          >
            <label htmlFor="fast-pdf-page-jump" className="sr-only">
              {title}
            </label>
            <select
              id="fast-pdf-page-jump"
              value={visiblePage}
              onChange={(e) => scrollToPage(Number(e.target.value))}
              className="bg-transparent font-semibold text-white focus:outline-none cursor-pointer"
            >
              {pageItems.map((p) => (
                <option key={p.num} value={p.num} className="bg-zinc-900 text-white">
                  {p.num}
                </option>
              ))}
            </select>
            <span className="text-zinc-400">/ {totalPages}</span>
          </div>
          <span className="hidden sm:inline text-zinc-400">
            {tc('नीचे स्क्रॉल करके सभी पृष्ठ पढ़ें')}
          </span>
        </div>

        <div dir="ltr" className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={zoomPct <= 75}
            onClick={() => setZoomPct((z) => Math.max(75, z - 25))}
            aria-label="Zoom out"
            className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-md bg-zinc-950 border border-zinc-700 text-zinc-200 hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-11 text-center font-mono text-zinc-300 tabular-nums">
            {zoomPct}%
          </span>
          <button
            type="button"
            disabled={zoomPct >= 150}
            onClick={() => setZoomPct((z) => Math.min(150, z + 25))}
            aria-label="Zoom in"
            className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-md bg-zinc-950 border border-zinc-700 text-zinc-200 hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Continuous Full-Screen Vertical Scroll Feed of All Pages */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-auto px-2 sm:px-6 py-3 sm:py-4 space-y-3"
      >
        <div
          dir="ltr"
          className="mx-auto space-y-3 transition-[width] duration-150"
          style={{
            width: zoomPct === 100 ? 'min(100%, 820px)' : `${Math.round(8.2 * zoomPct)}px`,
            maxWidth: zoomPct <= 100 ? '100%' : 'none',
          }}
        >
          {pageItems.map((page) => {
            const isLoaded = Boolean(loadedPages[page.num]);
            return (
              <div
                key={`${chapterId}-p-${page.num}`}
                ref={(el) => {
                  pageRefs.current[page.num - 1] = el;
                }}
                data-page-num={page.num}
                className={`relative rounded-lg overflow-hidden shadow-md border border-zinc-800 ${
                  isLoaded ? 'bg-white' : 'bg-zinc-900 min-h-[340px] sm:min-h-[460px]'
                }`}
              >
                {!isLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <StudyLoader
                      variant={page.num === 1 ? 'panel' : 'inline'}
                      label={`${title} — ${page.num}`}
                    />
                  </div>
                )}
                <img
                  src={page.src}
                  alt={`${title} — ${tc('पृष्ठ')} ${page.num}`}
                  loading={page.num <= 2 ? 'eager' : 'lazy'}
                  decoding={page.num === 1 ? 'sync' : 'async'}
                  fetchPriority={page.num === 1 ? 'high' : 'auto'}
                  onLoad={() =>
                    setLoadedPages((prev) =>
                      prev[page.num] ? prev : { ...prev, [page.num]: true }
                    )
                  }
                  onError={() =>
                    setLoadedPages((prev) =>
                      prev[page.num] ? prev : { ...prev, [page.num]: true }
                    )
                  }
                  className={`w-full h-auto block select-none transition-opacity duration-200 ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-[11px] font-mono text-white tabular-nums">
                  {page.num} / {totalPages}
                </span>
              </div>
            );
          })}
        </div>

        {/* Remaining Chapter PDFs Immediately Accessible Below When Scrolling */}
        {otherPdfChapters.length > 0 && onOpenChapter && (
          <div className="mx-auto max-w-[820px] pt-4 pb-6 space-y-3">
            {nextPdfChapter && (
              <button
                type="button"
                onClick={() => onOpenChapter(nextPdfChapter.id)}
                className="w-full p-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="text-start">
                  <p className="text-xs font-mono text-emerald-100">
                    {t('subjNextBtn')} · {t('subjChapterWord')} {nextPdfChapter.chapterNumber}
                  </p>
                  <p className="text-sm sm:text-base font-bold mt-0.5">
                    {tc(nextPdfChapter.title)}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 shrink-0" />
              </button>
            )}

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2.5">
              <p className="text-xs font-semibold text-sky-400">
                {tc('इस विषय के अन्य अध्याय PDF (तुरंत खोलें)')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {otherPdfChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-emerald-500 text-start flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-emerald-400">
                        {t('subjChapterWord')} {ch.chapterNumber}
                        {ch.pdfPages ? ` · ${ch.pdfPages} ${tc('पृष्ठ')}` : ''}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white truncate">
                        {tc(ch.title)}
                      </p>
                    </div>
                    <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
