import React, { useEffect, useState } from 'react';
import { Check, Maximize2, RotateCcw, X } from 'lucide-react';
import { ALL_STORYBOARDS, GENERATED_ASSETS } from '../data/campaignData';

const STORAGE_KEY = 'mozaik_storyboard_checked_v1';

const FEATURED_SHEETS = [
  {
    id: 'ep1',
    title: 'الحلقة 1 — السلك المايل',
    subtitle: '5 كادرات افتتاحية (أول 8 ثواني صامتة + ارتداد السلك)',
    src: GENERATED_ASSETS.storyboardEp1,
  },
  {
    id: 'ep7',
    title: 'الحلقة 7 (النهاية) — الخانة الثامنة',
    subtitle: '5 كادرات ختامية (الظل الميّت + التسليم + البوستر)',
    src: GENERATED_ASSETS.storyboardEp7,
  },
  {
    id: '7leaders',
    title: 'فيديو الـ7 قادة — التمريرة الصامتة',
    subtitle: '5 كادرات متصلة بصف واحد وسبوت متتابع',
    src: GENERATED_ASSETS.storyboard7Leaders,
  },
  {
    id: '20leaders',
    title: 'فيديو الـ20 ليدر — كرسي مش ليك',
    subtitle: '5 كادرات من الضلمة إلى حلقة النور العلوية',
    src: GENERATED_ASSETS.storyboard20Leaders,
  },
];

export const StoryboardSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('ep1');
  const [checkedShots, setCheckedShots] = useState<Record<string, boolean>>({});
  const [zoomedSheet, setZoomedSheet] = useState<{ title: string; src: string } | null>(null);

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

  const activeBoard = ALL_STORYBOARDS.find((b) => b.id === activeId) ?? ALL_STORYBOARDS[0];
  const totalShots = activeBoard.shots.length;
  const doneCount = activeBoard.shots.filter((s) => checkedShots[s.id]).length;

  return (
    <div className="space-y-12">
      {/* Visual Archival Storyboard Sheets Gallery */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="text-base font-semibold text-[#00113a]">
            ألواح الستوري بورد المصوّرة (بنفس تنسيق لوحة الكادرات المرجعية)
          </h3>
          <span className="text-xs text-[#435375]">
            اضغط على أي لوحة لتكبير الكادرات وفحص الإضاءة وزوايا الكاميرا
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_SHEETS.map((sheet) => (
            <figure
              key={sheet.id}
              className="bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm p-3 space-y-3 group cursor-pointer hover:border-[#890304] transition-colors print-surface"
              onClick={() => setZoomedSheet({ title: sheet.title, src: sheet.src })}
            >
              <div className="relative overflow-hidden rounded-sm bg-[#F6F4EF]">
                <img
                  src={sheet.src}
                  alt={`لوحة ستوري بورد ${sheet.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                <div className="absolute bottom-2 left-2 bg-[#00113a]/80 p-1.5 rounded-sm text-[#f8f2bf] opacity-80 group-hover:opacity-100 transition-opacity no-print">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
              <figcaption className="px-1 flex items-baseline justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#00113a]">{sheet.title}</div>
                  <div className="text-xs text-[#38496c] mt-0.5">{sheet.subtitle}</div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveId(sheet.id);
                  }}
                  className="text-xs font-medium text-[#890304] hover:underline whitespace-nowrap shrink-0 cursor-pointer no-print"
                >
                  قائمة الكادرات
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Interactive Shot-by-Shot Checklist for ALL 9 Videos */}
      <div className="space-y-6 border-t border-[#cfcaaa] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#00113a]">
              قائمة كادرات التصوير التفاعلية لكل الـ9 فيديوهات (ح1–ح7 + القادة)
            </h3>
            <p className="text-xs text-[#38496c]">
              تقدر تعلّم على كل كادر يتصوّر يوم التصوير — العلامات بتتحفظ تلقائيًا على جهازك.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs tabular-nums no-print">
            <span className="text-[#00113a]">
              مُنجز: {doneCount} / {totalShots} كادر
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={resetCurrentBoard}
                className="inline-flex items-center gap-1 text-[#38496c] hover:text-[#00113a] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير</span>
              </button>
            )}
          </div>
        </div>

        {/* 9 Video Tabs */}
        <div className="flex flex-wrap gap-1.5 no-print">
          {ALL_STORYBOARDS.map((board) => {
            const isActive = board.id === activeId;
            const bDone = board.shots.filter((s) => checkedShots[s.id]).length;
            return (
              <button
                key={board.id}
                type="button"
                onClick={() => setActiveId(board.id)}
                className={`px-3 py-2 text-xs rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#890304] text-[#f8f2bf] border-[#890304] font-semibold'
                    : 'bg-[#e8e5c3] text-[#002263] border-[#cfcaaa] hover:border-[#a29b75]'
                }`}
              >
                {board.title.split('(')[0].trim()}
                {bDone > 0 && (
                  <span className={`mr-1.5 font-mono text-[10.5px] ${isActive ? 'text-[#f8f2bf]' : 'text-[#890304]'}`}>
                    {bDone}/{board.shots.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Board Header & Shot Cards */}
        <div className="space-y-4">
          <div className="border-b border-[#cfcaaa] pb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-2xl text-[#00113a]">{activeBoard.title}</h4>
            <span className="text-xs text-[#38496c] tabular-nums">{activeBoard.subtitle}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeBoard.shots.map((shot) => {
              const isDone = Boolean(checkedShots[shot.id]);
              return (
                <article
                  key={shot.id}
                  onClick={() => toggleShot(shot.id)}
                  className={`rounded-sm border p-5 space-y-3 transition-colors cursor-pointer print-surface ${
                    isDone
                      ? 'bg-[#ece8ca] border-[#890304]'
                      : 'bg-[#faf8eb] border-[#cfcaaa] hover:border-[#a29b75]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs bg-[#890304] text-[#f8f2bf] px-2 py-0.5 rounded-[2px] tabular-nums">
                        {String(shot.shotNumber).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#00113a]">{shot.framing}</div>
                        <div className="text-[11px] text-[#435375] tabular-nums">
                          {shot.lens} · {shot.movement} · {shot.duration}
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
                      className={`w-5 h-5 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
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

                  <div className="border-t border-[#d8d3b6] pt-2.5 space-y-1 text-[11.5px]">
                    <div className="text-[#002263]">
                      <span className="text-[#00113a]">الإضاءة: </span>
                      {shot.lighting}
                    </div>
                    <div className="text-[#002263]">
                      <span className="text-[#435375]">الصوت: </span>
                      {shot.audio}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Storyboard Sheet Lightbox */}
      {zoomedSheet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8 no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedSheet(null)}
        >
          <div className="relative max-w-6xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomedSheet(null)}
              aria-label="إغلاق اللوحة"
              className="absolute -top-10 left-0 text-[#e8e5c3] hover:text-white inline-flex items-center gap-1.5 text-xs cursor-pointer"
            >
              <span>إغلاق</span>
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedSheet.src}
              alt={zoomedSheet.title}
              className="w-full max-h-[82vh] object-contain rounded-sm bg-[#F6F4EF] border border-[#b6b08d]"
            />
            <p className="text-sm text-[#f8f2bf] text-center">{zoomedSheet.title}</p>
          </div>
        </div>
      )}
    </div>
  );
};
