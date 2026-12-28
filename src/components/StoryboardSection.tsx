import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Maximize2, RotateCcw } from 'lucide-react';
import {
  ALL_STORYBOARDS,
  GENERATED_ASSETS,
  REAL_LOCATION_PHOTOS,
  VideoStoryboard,
} from '../data/campaignData';
import { STORYBOARD_FRAME_MAPS } from '../data/storyboardFrames';
import { ShotFramingDiagram } from './ShotFramingDiagram';
import {
  ActiveLightboxState,
  InteractiveStoryboardSheet,
  StoryboardLightbox,
} from './StoryboardFrameViewer';

const STORAGE_KEY = 'mozaik_storyboard_checked_v2';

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
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCheckedShots(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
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
      {/* Compact Set-Decor Continuity Strip (Old Room -> New Transformed Room) */}
      <div className="bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm p-5 sm:p-6 space-y-5 print-surface">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#00113a]">
              مرجع ديكور المكان الجديد الموحّد في كل ألواح الستوري بورد
            </h3>
            <p className="text-xs text-[#002263] mt-1 leading-relaxed">
              كل لوحة ستوري بورد مبنية مباشرة على القاعة المحوّلة: السقف المغطى قماش أسود · الأعمدة الملفوفة خيش وحبل · حيط الخشب والشباك والسلّم · الحاجز المصنفر · الأرضية الملوّنة · مصباح الزيت النحاسي.
            </p>
          </div>
          <span className="text-xs text-[#890304] font-semibold tabular-nums whitespace-nowrap">
            10 ألواح مصوّرة · {totalCampaignShots} كادر كامل
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <figure
            className="relative group rounded-sm overflow-hidden border border-[#cfcaaa] bg-[#faf8eb] cursor-pointer"
            onClick={() =>
              setLightbox({
                title: 'المكان القديم (قبل بناء الديكور)',
                src: REAL_LOCATION_PHOTOS[0].src,
                panelIndex: null,
              })
            }
          >
            <img
              src={REAL_LOCATION_PHOTOS[0].src}
              alt="القاعة قبل بناء الديكور"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] sm:aspect-auto sm:h-40 object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-3">
              <span className="text-xs font-medium text-[#f8f2bf]">المرجع · القاعة القديمة (قبل البناء)</span>
              <Maximize2 className="w-3.5 h-3.5 text-[#f8f2bf] opacity-85" />
            </div>
          </figure>

          <figure
            className="relative group rounded-sm overflow-hidden border border-[#890304] bg-[#faf8eb] cursor-pointer"
            onClick={() =>
              setLightbox({
                title: 'الديكور الجديد المعتمد في كل ألواح الستوري بورد',
                src: GENERATED_ASSETS.setTransformedWide,
                panelIndex: null,
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setTransformedWide}
              alt="القاعة الجديدة بعد بناء الديكور الكامل"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] sm:aspect-auto sm:h-40 object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-3">
              <span className="text-xs font-semibold text-[#f8f2bf]">المعتمد · الديكور الجديد جوه الستوري بورد</span>
              <Maximize2 className="w-3.5 h-3.5 text-[#f8f2bf] opacity-85" />
            </div>
          </figure>
        </div>
      </div>

      {/* Visual Archival Storyboard Sheets Gallery — All 9 Videos (10 Sheets) */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#00113a]">
              ألواح الستوري بورد المصوّرة لكل الـ9 فيديوهات (ح1–ح7 + 7 قادة + 20 ليدر)
            </h3>
            <p className="text-xs text-[#435375]">
              اضغط مباشرة على أي كادر جوه اللوحة (أو أرقام الكادرات تحتها) عشان تفتحه لوحده بحجم كبير وتلقط كل تفاصيل الديكور.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllSheets((prev) => !prev)}
            className="px-3.5 py-2 text-xs font-medium bg-[#e8e5c3] text-[#00113a] border border-[#b6b08d] rounded-sm hover:border-[#890304] transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            {showAllSheets ? 'إخفاء المعرض العام' : `عرض كل الألواح (${allGallerySheets.length})`}
          </button>
        </div>

        {showAllSheets && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allGallerySheets.map((sheet) => (
              <figure
                key={sheet.id}
                className="bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm p-3 space-y-3 hover:border-[#890304] transition-colors print-surface"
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
                <figcaption className="px-1 flex items-baseline justify-between gap-3 border-t border-[#cfcaaa] pt-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#00113a] truncate">{sheet.title}</div>
                    <div className="text-xs text-[#435375] mt-0.5">{sheet.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToBoard(sheet.boardId)}
                    className="text-xs font-semibold text-[#890304] hover:underline whitespace-nowrap shrink-0 cursor-pointer no-print"
                  >
                    الكادرات الكاملة
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Full Shot-by-Shot Storyboard Workspace for ALL 9 Videos */}
      <div ref={checklistRef} className="space-y-6 border-t border-[#cfcaaa] pt-10 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#00113a]">
              تفصيل الكادرات الكاملة لكل فيديو ({totalCampaignShots} كادر مع مخطط الزاوية والديكور)
            </h3>
            <p className="text-xs text-[#435375]">
              كل فيديو هنا متفصّل من الثانية الأولى للأخيرة (8–12 كادر لكل فيديو) — علّم على كل كادر يتصوّر وهيتحفظ تلقائيًا.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums no-print">
            <span className="text-[#435375]">
              الإجمالي: {totalCampaignDone} / {totalCampaignShots}
            </span>
            <span className="text-[#00113a] font-semibold">
              هذا الفيديو: {doneCount} / {totalShots}
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={resetCurrentBoard}
                className="inline-flex items-center gap-1 text-[#890304] hover:text-[#6d0203] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير</span>
              </button>
            )}
          </div>
        </div>

        {/* 9 Video Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 no-print">
          {ALL_STORYBOARDS.map((board) => {
            const isActive = board.id === activeId;
            const bDone = board.shots.filter((s) => checkedShots[s.id]).length;
            return (
              <button
                key={board.id}
                type="button"
                onClick={() => setActiveId(board.id)}
                className={`min-h-[38px] sm:min-h-0 px-3 py-2 text-xs rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#890304] text-[#f8f2bf] border-[#890304] font-semibold'
                    : 'bg-[#e8e5c3] text-[#002263] border-[#cfcaaa] hover:border-[#890304]'
                }`}
              >
                <span>{board.title.split('(')[0].trim()}</span>
                <span
                  className={`mr-1.5 font-mono text-[10.5px] tabular-nums ${
                    isActive ? 'text-[#f8f2bf]/90' : 'text-[#435375]'
                  }`}
                >
                  {bDone > 0 ? `${bDone}/${board.shots.length}` : board.shots.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Video Header & Its Own Storyboard Sheet(s) */}
        <div className="space-y-6">
          <div className="border-b border-[#cfcaaa] pb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-2xl sm:text-3xl text-[#00113a]">{activeBoard.title}</h4>
            <span className="text-xs text-[#435375] tabular-nums">{activeBoard.subtitle}</span>
          </div>

          {activeBoard.sheets && activeBoard.sheets.length > 0 && (
            <div
              className={`grid gap-4 ${
                activeBoard.sheets.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {activeBoard.sheets.map((sh) => (
                <figure
                  key={sh.src}
                  className="bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm p-3 space-y-2.5 hover:border-[#890304] transition-colors print-surface"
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
                  <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-1 pt-2 border-t border-[#cfcaaa] text-xs">
                    <span className="font-semibold text-[#00113a]">{sh.label}</span>
                    <span className="text-[#435375]">{sh.subtitle}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Full Shot-by-Shot Cards with Top-Down Transformed-Room Framing Schematic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeBoard.shots.map((shot) => {
              const isDone = Boolean(checkedShots[shot.id]);
              const matchedPanel = findPanelForShot(activeBoard, shot.shotNumber);
              return (
                <article
                  key={shot.id}
                  onClick={() => toggleShot(shot.id)}
                  className={`rounded-sm border p-4 space-y-3 transition-colors cursor-pointer flex flex-col justify-between print-surface ${
                    isDone
                      ? 'bg-[#e8e5c3] border-[#890304]'
                      : 'bg-[#faf8eb] border-[#cfcaaa] hover:border-[#890304]/60'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top compact framing schematic showing real transformed room & camera placement */}
                    <ShotFramingDiagram
                      zone={shot.cameraZone}
                      shotNumber={shot.shotNumber}
                      lens={shot.lens}
                      warmth={shot.warmth}
                    />

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-xs bg-[#890304] text-[#f8f2bf] px-2 py-0.5 rounded-[2px] tabular-nums shrink-0">
                          {String(shot.shotNumber).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#00113a] truncate">
                            {shot.framing}
                          </div>
                          <div className="text-[11px] text-[#435375] tabular-nums">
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
                        className={`w-6 h-6 sm:w-5 sm:h-5 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-[#890304] border-[#890304] text-[#f8f2bf]'
                            : 'border-[#8d8662] bg-transparent'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </button>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-[1.75] text-[#002263]">
                      {shot.action}
                    </p>
                  </div>

                  <div className="border-t border-[#d8d3b6] pt-2.5 space-y-1.5 text-[11.5px] leading-relaxed">
                    <div className="text-[#002263]">
                      <span className="text-[#890304] font-semibold">الديكور: </span>
                      {shot.decorCue}
                    </div>
                    <div className="text-[#002263]">
                      <span className="text-[#00113a] font-medium">الإضاءة: </span>
                      {shot.lighting}
                    </div>
                    <div className="text-[#002263]">
                      <span className="text-[#435375] font-medium">الصوت: </span>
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
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#890304] hover:text-[#6d0203] transition-colors cursor-pointer"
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

      {/* Fullscreen Single-Frame & Full-Sheet Lightbox */}
      <StoryboardLightbox
        state={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </div>
  );
};
