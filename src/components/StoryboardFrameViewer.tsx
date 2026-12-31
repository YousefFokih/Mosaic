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
  panelIndex: number | null;
}

interface InteractiveStoryboardSheetProps {
  src: string;
  alt: string;
  onOpenFull: () => void;
  onOpenPanel: (panelIndex: number) => void;
  compactButtons?: boolean;
}

export const InteractiveStoryboardSheet: React.FC<InteractiveStoryboardSheetProps> = ({
  src,
  alt,
  onOpenFull,
  onOpenPanel,
  compactButtons = false,
}) => {
  const frameMap = STORYBOARD_FRAME_MAPS[src];

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden bg-[#121b16]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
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
                className="pointer-events-auto absolute group/panel border border-transparent hover:border-[#d5ad61] hover:bg-[#d5ad61]/12 focus-visible:border-[#d5ad61] focus-visible:outline-none transition-colors cursor-zoom-in flex items-end justify-center pb-1.5"
              >
                <span className="opacity-0 group-hover/panel:opacity-100 group-focus-visible/panel:opacity-100 transition-opacity bg-[#121b16]/90 text-[#d5ad61] border border-[#d5ad61]/50 text-[10px] font-semibold px-2 py-0.5 whitespace-nowrap">
                  تكبير {panel.panelNumber}
                </span>
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          aria-label="عرض اللوحة كاملة بحجم كبير"
          onClick={(e) => {
            e.stopPropagation();
            onOpenFull();
          }}
          className="absolute bottom-2 left-2 bg-[#121b16]/88 hover:bg-[#d5ad61] hover:text-[#121b16] p-2 text-[#f5efdf] transition-colors cursor-pointer no-print"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {frameMap && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-0.5 no-print"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[#667167] ml-1">تكبير كادر:</span>
            {frameMap.panels.map((panel, idx) => (
              <button
                key={panel.panelNumber}
                type="button"
                onClick={() => onOpenPanel(idx)}
                className={`${
                  compactButtons
                    ? 'min-w-[32px] h-[32px] sm:min-w-[28px] sm:h-[28px] text-xs sm:text-[11px]'
                    : 'min-w-[34px] h-[34px] sm:min-w-[30px] sm:h-[30px] text-xs'
                } px-1.5 border border-[#b6aa8a] bg-[#f5efdf] text-[#1a2921] hover:bg-[#1a2921] hover:border-[#1a2921] hover:text-[#d5ad61] cursor-pointer tabular-nums transition-colors`}
              >
                {panel.panelNumber}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenFull}
            className="text-xs font-semibold text-[#b94f36] hover:text-[#973d28] transition-colors cursor-pointer whitespace-nowrap"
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

  const nativeW = frameMap?.nativeWidth ?? SHEET_NATIVE_WIDTH;
  const nativeH = frameMap?.nativeHeight ?? SHEET_NATIVE_HEIGHT;
  const vx = currentPanel ? (currentPanel.x / 100) * nativeW : 0;
  const vy = currentPanel ? (currentPanel.y / 100) * nativeH : 0;
  const vw = currentPanel ? (currentPanel.w / 100) * nativeW : nativeW;
  const vh = currentPanel ? (currentPanel.h / 100) * nativeH : nativeH;

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] overflow-y-auto flex flex-col items-center justify-center bg-[#121b16]/96 backdrop-blur-sm p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] no-print"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl flex flex-col gap-3 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs sm:text-sm font-medium text-[#f5efdf] truncate">
              {frameMap ? frameMap.sheetTitle : state.title}
            </span>
            {currentPanel && (
              <span className="text-xs text-[#d5ad61] tabular-nums whitespace-nowrap">
                · كادر {currentPanel.panelNumber}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {frameMap && (
              <div className="flex items-center gap-1 bg-[#1a2921] border border-[#f5efdf]/15 p-0.5">
                <button
                  type="button"
                  onClick={() => onChange({ ...state, panelIndex: state.panelIndex ?? 0 })}
                  className={`px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    isSinglePanel
                      ? 'bg-[#d5ad61] text-[#121b16] font-semibold'
                      : 'text-[#f5efdf]/75 hover:text-[#f5efdf]'
                  }`}
                >
                  كادر واحد مكبّر
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ ...state, panelIndex: null })}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    !isSinglePanel
                      ? 'bg-[#d5ad61] text-[#121b16] font-semibold'
                      : 'text-[#f5efdf]/75 hover:text-[#f5efdf]'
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
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-[#f5efdf] bg-[#1a2921] border border-[#f5efdf]/20 hover:border-[#d5ad61] hover:text-[#d5ad61] cursor-pointer"
            >
              <span>إغلاق</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center min-h-[220px] sm:min-h-[300px] max-h-[70dvh] lg:max-h-[72dvh] w-full">
          {isSinglePanel && currentPanel ? (
            <div className="w-full h-[52dvh] sm:h-[64dvh] lg:h-[72dvh] flex items-center justify-center">
              <svg
                viewBox={`${vx} ${vy} ${vw} ${vh}`}
                className="max-w-full max-h-full w-auto h-full border border-[#d5ad61]/40 bg-[#121b16] shadow-2xl"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label={`${currentPanel.label} — ${currentPanel.caption}`}
              >
                <image
                  href={state.src}
                  x="0"
                  y="0"
                  width={nativeW}
                  height={nativeH}
                />
              </svg>
            </div>
          ) : (
            <img
              src={state.src}
              alt={state.title}
              className="w-full max-h-[68dvh] lg:max-h-[72dvh] object-contain bg-[#1a2921] border border-[#f5efdf]/20"
            />
          )}

          {isSinglePanel && totalPanels > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="الكادر السابق"
                className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#121b16]/88 border border-[#f5efdf]/25 text-[#f5efdf] hover:bg-[#d5ad61] hover:text-[#121b16] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="الكادر التالي"
                className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#121b16]/88 border border-[#f5efdf]/25 text-[#f5efdf] hover:bg-[#d5ad61] hover:text-[#121b16] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5efdf]/15 pt-3">
          <div className="min-w-0 max-w-2xl">
            {currentPanel ? (
              <>
                <div className="text-sm font-semibold text-[#f5efdf]">{currentPanel.label}</div>
                <p className="text-xs sm:text-[13px] text-[#f5efdf]/75 mt-0.5 leading-relaxed">
                  {currentPanel.caption}
                </p>
              </>
            ) : (
              <p className="text-xs sm:text-sm text-[#f5efdf]/75">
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
                    className={`min-w-[34px] h-[34px] px-2 text-xs border cursor-pointer tabular-nums transition-colors ${
                      active
                        ? 'bg-[#d5ad61] text-[#121b16] border-[#d5ad61] font-semibold'
                        : 'bg-[#1a2921] text-[#f5efdf]/80 border-[#f5efdf]/20 hover:border-[#d5ad61]'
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
