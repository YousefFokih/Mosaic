import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Maximize2, RotateCcw } from 'lucide-react';
import {
  ALL_STORYBOARDS,
  GENERATED_ASSETS,
  VideoStoryboard,
} from '../data/campaignData';
import { STORYBOARD_FRAME_MAPS } from '../data/storyboardFrames';
import { ShotFramingDiagram } from './ShotFramingDiagram';
import {
  ActiveLightboxState,
  InteractiveStoryboardSheet,
  StoryboardLightbox,
} from './StoryboardFrameViewer';
import { SHOTS_UPDATED_EVENT, SHOT_STORAGE_KEY } from '../lib/nav';

const STORAGE_KEY = SHOT_STORAGE_KEY;

interface GallerySheetItem {
  id: string;
  boardId: string;
  title: string;
  subtitle: string;
  src: string;
}

export const StoryboardSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('ep1');
  const [showAllSheets, setShowAllSheets] = useState<boolean>(true);
  const [checkedShots, setCheckedShots] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<ActiveLightboxState | null>(null);
  const checklistRef = useRef<HTMLDivElement | null>(null);

  const findPanelForShot = (board: VideoStoryboard, shotNumber: number) => {
    if (!board.sheets) return null;
    for (const sh of board.sheets) {
      const map = STORYBOARD_FRAME_MAPS[sh.src];
      if (!map) continue;
      const idx = map.panels.findIndex((p) => p.panelNumber === shotNumber);
      if (idx !== -1) {
        return { src: sh.src, title: `${board.title} — ${sh.label}`, panelIndex: idx };
      }
    }
    return null;
  };

  useEffect(() => {
    const sync = () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) setCheckedShots(JSON.parse(saved));
      } catch {
        // ignore storage errors
      }
    };
    sync();
    window.addEventListener(SHOTS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SHOTS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const allGallerySheets: GallerySheetItem[] = useMemo(() => {
    const items: GallerySheetItem[] = [];
    ALL_STORYBOARDS.forEach((board) => {
      if (board.sheets && board.sheets.length > 0) {
        board.sheets.forEach((sh, idx) => {
          items.push({
            id: `${board.id}-${idx}`,
            boardId: board.id,
            title: board.sheets!.length > 1 ? `${board.title} — ${sh.label}` : board.title,
            subtitle: sh.subtitle,
            src: sh.src,
          });
        });
      }
    });
    return items;
  }, []);

  const totalCampaignShots = useMemo(
    () => ALL_STORYBOARDS.reduce((sum, b) => sum + b.shots.length, 0),
    []
  );

  const totalCampaignDone = useMemo(
    () =>
      ALL_STORYBOARDS.reduce(
        (sum, b) => sum + b.shots.filter((s) => checkedShots[s.id]).length,
        0
      ),
    [checkedShots]
  );

  const toggleShot = (shotId: string) => {
    setCheckedShots((prev) => {
      const next = { ...prev, [shotId]: !prev[shotId] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(SHOTS_UPDATED_EVENT));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetCurrentBoard = () => {
    const active = ALL_STORYBOARDS.find((b) => b.id === activeId);
    if (!active) return;
    setCheckedShots((prev) => {
      const next = { ...prev };
      active.shots.forEach((s) => delete next[s.id]);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(SHOTS_UPDATED_EVENT));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const jumpToBoard = (boardId: string) => {
    setActiveId(boardId);
    checklistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeBoard = ALL_STORYBOARDS.find((b) => b.id === activeId) ?? ALL_STORYBOARDS[0];
  const totalShots = activeBoard.shots.length;
  const doneCount = activeBoard.shots.filter((s) => checkedShots[s.id]).length;

  return (
    <div className="space-y-12">
      {/* Set-Decor Continuity Strip (Forest band) */}
      <div className="forest-field border border-[#d5ad61]/25 p-6 sm:p-8 space-y-6 print-surface">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f5efdf]/15 pb-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#f5efdf]">
              مرجع ديكور «مين الخامس؟» الموحّد في كل ألواح الستوري بورد
            </h3>
            <p className="text-xs text-[#f5efdf]/70 leading-relaxed max-w-3xl">
              كل لوحة مبنية على الورشة الجديدة: سقف أسود مكشكش · أعمدة خيش وحبل · حيط ألواح خشب بشق نهار بارد · فانوس نحاسي · دفتر مخيّط · صورة أبيض وأسود · خرزة زرقا · تلفزيون أحمر ورف كؤوس.
            </p>
          </div>
          <span className="text-xs text-[#d5ad61] font-semibold tabular-nums whitespace-nowrap">
            {allGallerySheets.length} ألواح مصوّرة · {totalCampaignShots} كادر كامل
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <figure
            className="overflow-hidden border border-[#f5efdf]/20 bg-[#121b16] cursor-pointer group"
            onClick={() =>
              setLightbox({
                title: 'الديكور الجديد — الوايد الرئيسي (A1)',
                src: GENERATED_ASSETS.setTransformedWide,
                panelIndex: null,
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setTransformedWide}
              alt="الديكور الجديد — المنظر الرئيسي الواسع"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] sm:h-48 object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="p-3.5 border-t border-[#f5efdf]/12 flex items-center justify-between gap-2 text-xs font-medium text-[#f5efdf]/85">
              <span>المعتمد · الوايد الرئيسي وشق النهار البارد</span>
              <Maximize2 className="w-3.5 h-3.5 text-[#d5ad61]" />
            </figcaption>
          </figure>

          <figure
            className="overflow-hidden border border-[#d5ad61]/70 bg-[#121b16] cursor-pointer group"
            onClick={() =>
              setLightbox({
                title: 'الديكور الجديد — زاوية الترابيزة والخرزة الزرقا',
                src: GENERATED_ASSETS.setTableAngle,
                panelIndex: null,
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setTableAngle}
              alt="زاوية الترابيزة الرئيسية بالدفتر والصورة والمنديل ذي الخرزة الزرقا"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] sm:h-48 object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="p-3.5 border-t border-[#d5ad61]/25 flex items-center justify-between gap-2 text-xs font-semibold text-[#d5ad61]">
              <span>التفاصيل · الترابيزة، الصورة والخرزة الزرقا</span>
              <Maximize2 className="w-3.5 h-3.5 text-[#d5ad61]" />
            </figcaption>
          </figure>
        </div>

        {/* 7-Slot Continuity Tracker + Director Note */}
        <div className="pt-4 border-t border-[#f5efdf]/14 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#d5ad61]">تدرّج امتلاء الخانات الـ7 عبر الحلقات (ح1 ← ح7)</span>
            <span className="text-[#f5efdf]/65">التصوير الفعلي: 7 خانات فقط · 4 عيال + ضِلّ في الصورة · بنت واحدة في ح3</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {[
              { ep: 'ح1', word: 'عينك', fill: '1/7', color: '#d8ad59' },
              { ep: 'ح2', word: 'تشوف', fill: '2/7', color: '#c5cbd2' },
              { ep: 'ح3', word: 'مكان', fill: '3/7', color: '#bd7654' },
              { ep: 'ح4', word: 'غيرك', fill: '4/7', color: '#9b7650' },
              { ep: 'ح5', word: 'فتبان', fill: '5/7', color: '#e0c068' },
              { ep: 'ح6', word: 'الصورة', fill: '6/7', color: '#89906a' },
              { ep: 'ح7', word: 'كلها', fill: '7/7', color: '#4d87c9' },
            ].map((slot) => (
              <div
                key={slot.ep}
                className="bg-[#121b16] border border-[#f5efdf]/18 p-2 text-center space-y-1"
              >
                <div className="h-1.5 w-full" style={{ backgroundColor: slot.color }} />
                <div className="text-[11px] font-bold text-[#f5efdf] tabular-nums">{slot.ep}</div>
                <div className="text-[10px] text-[#d5ad61] font-semibold">{slot.word}</div>
                <div className="text-[9px] text-[#f5efdf]/55 tabular-nums">{slot.fill}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Archival Storyboard Sheets Gallery */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc5aa] pb-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#1a2921]">
              ألواح الستوري بورد المصوّرة <span className="text-[#b94f36]">(9 فيديوهات)</span>
            </h3>
            <p className="text-xs text-[#667167]">
              اضغط مباشرة على أي كادر جوه اللوحة (أو أرقام الكادرات تحتها) عشان تفتحه لوحده بحجم كبير.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllSheets((prev) => !prev)}
            className="min-h-[40px] px-4 py-2 text-xs font-semibold bg-[#1a2921] text-[#d5ad61] hover:bg-[#24382d] whitespace-nowrap shrink-0 cursor-pointer no-print transition-colors"
          >
            {showAllSheets ? 'إخفاء المعرض العام' : `عرض كل الألواح (${allGallerySheets.length})`}
          </button>
        </div>

        {showAllSheets && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allGallerySheets.map((sheet) => (
              <figure
                key={sheet.id}
                className="bg-[#f5efdf] border border-[#cfc5aa] p-4 sm:p-5 space-y-4 print-surface"
              >
                <InteractiveStoryboardSheet
                  src={sheet.src}
                  alt={`لوحة ستوري بورد ${sheet.title}`}
                  compactButtons
                  onOpenFull={() =>
                    setLightbox({ title: sheet.title, src: sheet.src, panelIndex: null })
                  }
                  onOpenPanel={(panelIndex) =>
                    setLightbox({ title: sheet.title, src: sheet.src, panelIndex })
                  }
                />
                <figcaption className="flex items-baseline justify-between gap-4 border-t border-[#cfc5aa] pt-3">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#1a2921] truncate">{sheet.title}</div>
                    <div className="text-xs text-[#667167] mt-0.5">{sheet.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToBoard(sheet.boardId)}
                    className="text-xs font-bold text-[#b94f36] hover:text-[#973d28] whitespace-nowrap shrink-0 cursor-pointer no-print"
                  >
                    الكادرات الكاملة
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Full Shot-by-Shot Storyboard Workspace */}
      <div ref={checklistRef} className="space-y-6 border-t border-[#cfc5aa] pt-10 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#1a2921]">
              تفصيل الكادرات الكاملة <span className="text-[#b94f36]">({totalCampaignShots} كادر)</span>
            </h3>
            <p className="text-xs text-[#667167]">
              كل فيديو متفصّل من الثانية الأولى للأخيرة — علّم على كل كادر يتصوّر وهيتحفظ تلقائيًا.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums no-print">
            <span className="text-[#667167]">
              الإجمالي: <strong className="text-[#1a2921]">{totalCampaignDone}</strong> / {totalCampaignShots}
            </span>
            <span className="text-[#b94f36] font-bold">
              هذا الفيديو: {doneCount} / {totalShots}
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={resetCurrentBoard}
                className="inline-flex items-center gap-1 text-[#b94f36] hover:text-[#973d28] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير</span>
              </button>
            )}
          </div>
        </div>

        {/* 9 Video Selector Tabs */}
        <div className="flex flex-wrap gap-2 no-print">
          {ALL_STORYBOARDS.map((board) => {
            const isActive = board.id === activeId;
            const bDone = board.shots.filter((s) => checkedShots[s.id]).length;
            return (
              <button
                key={board.id}
                type="button"
                onClick={() => setActiveId(board.id)}
                className={`min-h-[38px] px-3.5 py-2 text-xs border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#1a2921] text-[#d5ad61] border-[#1a2921] font-semibold'
                    : 'bg-[#f5efdf] text-[#465349] border-[#cfc5aa] hover:border-[#b94f36]'
                }`}
              >
                <span>{board.title.split('(')[0].trim()}</span>
                <span
                  className={`mr-1.5 text-[11px] tabular-nums ${
                    isActive ? 'text-[#f5efdf]/75' : 'text-[#667167]'
                  }`}
                >
                  {bDone > 0 ? `${bDone}/${board.shots.length}` : board.shots.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Video Header & Sheets */}
        <div className="space-y-6">
          <div className="border-b border-[#cfc5aa] pb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-2xl font-bold text-[#1a2921]">{activeBoard.title}</h4>
            <span className="text-xs text-[#667167] tabular-nums">{activeBoard.subtitle}</span>
          </div>

          {activeBoard.sheets && activeBoard.sheets.length > 0 && (
            <div
              className={`grid gap-6 ${
                activeBoard.sheets.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {activeBoard.sheets.map((sh) => (
                <figure
                  key={sh.src}
                  className="bg-[#f5efdf] border border-[#b94f36]/45 p-4 sm:p-5 space-y-3 print-surface"
                >
                  <InteractiveStoryboardSheet
                    src={sh.src}
                    alt={`${activeBoard.title} — ${sh.label}`}
                    onOpenFull={() =>
                      setLightbox({
                        title: `${activeBoard.title} — ${sh.label}`,
                        src: sh.src,
                        panelIndex: null,
                      })
                    }
                    onOpenPanel={(panelIndex) =>
                      setLightbox({
                        title: `${activeBoard.title} — ${sh.label}`,
                        src: sh.src,
                        panelIndex,
                      })
                    }
                  />
                  <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pt-3 border-t border-[#cfc5aa] text-xs">
                    <span className="font-bold text-[#1a2921]">{sh.label}</span>
                    <span className="text-[#667167]">{sh.subtitle}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Shot-by-Shot Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeBoard.shots.map((shot) => {
              const isDone = Boolean(checkedShots[shot.id]);
              const matchedPanel = findPanelForShot(activeBoard, shot.shotNumber);
              return (
                <article
                  key={shot.id}
                  onClick={() => toggleShot(shot.id)}
                  className={`border p-5 space-y-4 cursor-pointer flex flex-col justify-between transition-colors print-surface ${
                    isDone
                      ? 'bg-[#e4dbc6] border-[#1a2921]'
                      : 'bg-[#f5efdf] border-[#cfc5aa] hover:border-[#b94f36]'
                  }`}
                >
                  <div className="space-y-4">
                    <ShotFramingDiagram
                      zone={shot.cameraZone}
                      shotNumber={shot.shotNumber}
                      lens={shot.lens}
                      warmth={shot.warmth}
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="text-sm font-bold text-[#b94f36] tabular-nums shrink-0">
                          {String(shot.shotNumber).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#1a2921] truncate">
                            {shot.framing}
                          </div>
                          <div className="text-[11px] text-[#667167] tabular-nums">
                            {shot.timecode} · {shot.movement} · {shot.duration}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleShot(shot.id);
                        }}
                        aria-label={`تحديد الكادر ${shot.shotNumber}`}
                        className={`w-6 h-6 sm:w-5 sm:h-5 border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                          isDone
                            ? 'bg-[#1a2921] border-[#1a2921] text-[#d5ad61]'
                            : 'border-[#8e856d] bg-transparent'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </button>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-[1.8] text-[#465349]">
                      {shot.action}
                    </p>
                  </div>

                  <div className="border-t border-[#cfc5aa] pt-3 space-y-1.5 text-[11.5px] leading-relaxed">
                    <div className="text-[#465349]">
                      <span className="text-[#b94f36] font-semibold">الديكور: </span>
                      {shot.decorCue}
                    </div>
                    <div className="text-[#465349]">
                      <span className="text-[#1a2921] font-semibold">الإضاءة: </span>
                      {shot.lighting}
                    </div>
                    <div className="text-[#465349]">
                      <span className="text-[#667167] font-semibold">الصوت: </span>
                      {shot.audio}
                    </div>
                    {matchedPanel && (
                      <div className="pt-2 no-print">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightbox(matchedPanel);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b94f36] hover:text-[#973d28] cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>تكبير صورة الكادر {shot.shotNumber}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <StoryboardLightbox
        state={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </div>
  );
};
