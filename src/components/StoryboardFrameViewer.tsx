import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Grid2X2, Maximize2, X } from 'lucide-react';
import {
  PanelCropBox,
  SHEET_NATIVE_HEIGHT,
  SHEET_NATIVE_WIDTH,
  STORYBOARD_FRAME_MAPS,
} from '../data/storyboardFrames';

export interface ActiveLightboxState {
  src: string;
  title: string;
  /** When null, shows the full storyboard sheet; when number, zooms into that 0-based panel index */
  panelIndex: number | null;
}

interface InteractiveStoryboardSheetProps {
  src: string;
  alt: string;
  onOpenFull: () => void;
  onOpenPanel: (panelIndex: number) => void;
  compactButtons?: boolean;
}

/**
 * Displays a storyboard sheet image where every individual frame is directly
 * clickable to zoom into high-resolution single-panel inspection.
 */
export const InteractiveStoryboardSheet: React.FC<InteractiveStoryboardSheetProps> = ({
  src,
  alt,
  onOpenFull,
  onOpenPanel,
  compactButtons = false,
}) => {
  const frameMap = STORYBOARD_FRAME_MAPS[src];

  return (
    <div className="space-y-2.5">
      <div className="relative overflow-hidden rounded-sm bg-[#f6f4ef]">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-auto block cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onOpenFull();
          }}
        />

        {/* Direct clickable hitboxes over every individual frame panel */}
        {frameMap && (
          <div className="absolute inset-0 pointer-events-none no-print">
            {frameMap.panels.map((panel, idx) => (
              <button
                key={panel.panelNumber}
                type="button"
                aria-label={`تكبير الكادر ${panel.panelNumber}: ${panel.label}`}
                title={`تكبير الكادر ${panel.panelNumber}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenPanel(idx);
                }}
                style={{
                  left: `${panel.x}%`,
                  top: `${panel.y}%`,
                  width: `${panel.w}%`,
                  height: `${panel.h}%`,
                }}
                className="pointer-events-auto absolute group/panel border border-transparent hover:border-[#890304] hover:bg-[#890304]/10 focus-visible:border-[#890304] focus-visible:outline-none rounded-[2px] transition-colors cursor-zoom-in flex items-end justify-center pb-1.5"
              >
                <span className="opacity-0 group-hover/panel:opacity-100 group-focus-visible/panel:opacity-100 transition-opacity bg-[#890304] text-[#f8f2bf] text-[10px] font-medium px-2 py-0.5 rounded-[2px] whitespace-nowrap shadow">
                  تكبير {panel.panelNumber}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Full-sheet expand button in bottom-left */}
        <button
          type="button"
          aria-label="عرض اللوحة كاملة بحجم كبير"
          onClick={(e) => {
            e.stopPropagation();
            onOpenFull();
          }}
          className="absolute bottom-2 left-2 bg-[#00113a]/85 hover:bg-[#890304] p-1.5 rounded-sm text-[#f8f2bf] transition-colors cursor-pointer no-print"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Touch-friendly single-frame jump strip below sheet */}
      {frameMap && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-0.5 no-print"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[11px] text-[#435375] ml-1">تكبير كادر:</span>
            {frameMap.panels.map((panel, idx) => (
              <button
                key={panel.panelNumber}
                type="button"
                onClick={() => onOpenPanel(idx)}
                className={`${
                  compactButtons
                    ? 'min-w-[34px] h-[34px] sm:min-w-[26px] sm:h-[26px] text-xs sm:text-[11px]'
                    : 'min-w-[34px] h-[34px] sm:min-w-[28px] sm:h-[28px] text-xs'
                } px-1.5 font-mono rounded-[2px] border border-[#b6b08d] bg-[#faf8eb] text-[#00113a] hover:bg-[#890304] hover:border-[#890304] hover:text-[#f8f2bf] transition-colors cursor-pointer tabular-nums`}
              >
                {panel.panelNumber}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenFull}
            className="text-[11px] text-[#002263] hover:text-[#890304] transition-colors cursor-pointer whitespace-nowrap"
          >
            اللوحة كاملة
          </button>
        </div>
      )}
    </div>
  );
};

interface StoryboardLightboxProps {
  state: ActiveLightboxState | null;
  onClose: () => void;
  onChange: (next: ActiveLightboxState) => void;
}

/**
 * Full-screen lightbox supporting both full contact-sheet inspection and
 * crisp lossless SVG-cropped single-frame zoom with Prev/Next navigation.
 */
export const StoryboardLightbox: React.FC<StoryboardLightboxProps> = ({
  state,
  onClose,
  onChange,
}) => {
  const frameMap = state ? STORYBOARD_FRAME_MAPS[state.src] : undefined;
  const isSinglePanel =
    state !== null &&
    state.panelIndex !== null &&
    Boolean(frameMap && frameMap.panels[state.panelIndex]);

  const currentPanel: PanelCropBox | null =
    isSinglePanel && frameMap && state?.panelIndex !== null
      ? frameMap.panels[state.panelIndex]
      : null;

  const totalPanels = frameMap?.panels.length ?? 0;

  const goPrev = () => {
    if (!state || !frameMap || state.panelIndex === null) return;
    const prevIdx = (state.panelIndex - 1 + totalPanels) % totalPanels;
    onChange({ ...state, panelIndex: prevIdx });
  };

  const goNext = () => {
    if (!state || !frameMap || state.panelIndex === null) return;
    const nextIdx = (state.panelIndex + 1) % totalPanels;
    onChange({ ...state, panelIndex: nextIdx });
  };

  useEffect(() => {
    if (!state) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && isSinglePanel) {
        goNext();
      } else if (e.key === 'ArrowRight' && isSinglePanel) {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!state) return null;

  const vx = currentPanel ? (currentPanel.x / 100) * SHEET_NATIVE_WIDTH : 0;
  const vy = currentPanel ? (currentPanel.y / 100) * SHEET_NATIVE_HEIGHT : 0;
  const vw = currentPanel ? (currentPanel.w / 100) * SHEET_NATIVE_WIDTH : SHEET_NATIVE_WIDTH;
  const vh = currentPanel ? (currentPanel.h / 100) * SHEET_NATIVE_HEIGHT : SHEET_NATIVE_HEIGHT;

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] overflow-y-auto flex flex-col items-center justify-center bg-black/94 p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] no-print"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl flex flex-col gap-3 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar: Mode toggle + Close */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs sm:text-sm font-medium text-[#f8f2bf] truncate">
              {frameMap ? frameMap.sheetTitle : state.title}
            </span>
            {currentPanel && (
              <span className="font-mono text-xs text-[#e8e5c3]/80 tabular-nums whitespace-nowrap">
                · كادر {currentPanel.panelNumber}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {frameMap && (
              <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-sm">
                <button
                  type="button"
                  onClick={() => onChange({ ...state, panelIndex: state.panelIndex ?? 0 })}
                  className={`px-2.5 py-1 text-xs rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                    isSinglePanel
                      ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                      : 'text-[#e8e5c3] hover:text-white'
                  }`}
                >
                  كادر واحد مكبّر
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ ...state, panelIndex: null })}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                    !isSinglePanel
                      ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                      : 'text-[#e8e5c3] hover:text-white'
                  }`}
                >
                  <Grid2X2 className="w-3 h-3" />
                  <span>اللوحة كاملة</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المعاينة"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#e8e5c3] hover:text-white bg-white/10 rounded-sm cursor-pointer"
            >
              <span>إغلاق</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex items-center justify-center min-h-[220px] sm:min-h-[300px] max-h-[70dvh] lg:max-h-[72dvh] w-full">
          {isSinglePanel && currentPanel ? (
            <div className="w-full h-[52dvh] sm:h-[64dvh] lg:h-[72dvh] flex items-center justify-center">
              <svg
                viewBox={`${vx} ${vy} ${vw} ${vh}`}
                className="max-w-full max-h-full w-auto h-full rounded-sm border border-[#b6b08d]/60 bg-[#0d0e12] shadow-2xl"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label={`${currentPanel.label} — ${currentPanel.caption}`}
              >
                <image
                  href={state.src}
                  x="0"
                  y="0"
                  width={SHEET_NATIVE_WIDTH}
                  height={SHEET_NATIVE_HEIGHT}
                />
              </svg>
            </div>
          ) : (
            <img
              src={state.src}
              alt={state.title}
              className="w-full max-h-[68dvh] lg:max-h-[72dvh] object-contain rounded-sm bg-[#f6f4ef] border border-[#b6b08d]"
            />
          )}

          {/* Prev / Next arrows in single-panel zoom mode */}
          {isSinglePanel && totalPanels > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="الكادر السابق"
                className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-sm bg-[#00113a]/85 border border-[#e8e5c3]/30 text-[#f8f2bf] hover:bg-[#890304] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="الكادر التالي"
                className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-sm bg-[#00113a]/85 border border-[#e8e5c3]/30 text-[#f8f2bf] hover:bg-[#890304] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Caption + Quick Frame Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3">
          <div className="min-w-0 max-w-2xl">
            {currentPanel ? (
              <>
                <div className="text-sm font-semibold text-[#f8f2bf]">{currentPanel.label}</div>
                <p className="text-xs sm:text-[13px] text-[#e8e5c3]/90 mt-0.5 leading-relaxed">
                  {currentPanel.caption}
                </p>
              </>
            ) : (
              <p className="text-xs sm:text-sm text-[#e8e5c3]">
                {frameMap
                  ? 'اضغط على أي رقم بالأسفل أو اختر «كادر واحد مكبّر» لفحص تفاصيل الديكور داخل كل لقطة لوحدها.'
                  : state.title}
              </p>
            )}
          </div>

          {frameMap && (
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {frameMap.panels.map((p, idx) => {
                const active = isSinglePanel && state.panelIndex === idx;
                return (
                  <button
                    key={p.panelNumber}
                    type="button"
                    onClick={() => onChange({ ...state, panelIndex: idx })}
                    className={`min-w-[34px] h-[34px] px-2 font-mono text-xs rounded-sm border transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#890304] text-[#f8f2bf] border-[#890304] font-semibold'
                        : 'bg-white/10 text-[#e8e5c3] border-white/25 hover:bg-white/20'
                    }`}
                  >
                    {p.panelNumber}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
