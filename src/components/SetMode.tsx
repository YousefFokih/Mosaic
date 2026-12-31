import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ALL_STORYBOARDS } from '../data/campaignData';
import {
  SHEET_NATIVE_HEIGHT,
  SHEET_NATIVE_WIDTH,
  STORYBOARD_FRAME_MAPS,
} from '../data/storyboardFrames';
import { SHOT_STORAGE_KEY, readCheckedMap, writeCheckedMap } from '../lib/nav';

interface SetModeProps {
  boardId: string;
  onClose: () => void;
}

export function SetMode({ boardId, onClose }: SetModeProps) {
  const [activeBoardId, setActiveBoardId] = useState(boardId);
  const [shotIndex, setShotIndex] = useState(0);
  const [checkedShots, setCheckedShots] = useState<Record<string, boolean>>(() =>
    readCheckedMap(SHOT_STORAGE_KEY)
  );

  const board = useMemo(
    () => ALL_STORYBOARDS.find((b) => b.id === activeBoardId) ?? ALL_STORYBOARDS[0],
    [activeBoardId]
  );

  const shot = board.shots[shotIndex] ?? board.shots[0];
  const boardDone = board.shots.filter((s) => checkedShots[s.id]).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setShotIndex((prev) => Math.min(prev + 1, board.shots.length - 1));
      } else if (e.key === 'ArrowRight') {
        setShotIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [board.shots.length, onClose]);

  const panelCrop = useMemo(() => {
    if (!board.sheets || !shot) return null;
    for (const sh of board.sheets) {
      const map = STORYBOARD_FRAME_MAPS[sh.src];
      if (!map) continue;
      const panel = map.panels.find((p) => p.panelNumber === shot.shotNumber);
      if (panel) {
        return {
          src: sh.src,
          vx: (panel.x / 100) * SHEET_NATIVE_WIDTH,
          vy: (panel.y / 100) * SHEET_NATIVE_HEIGHT,
          vw: (panel.w / 100) * SHEET_NATIVE_WIDTH,
          vh: (panel.h / 100) * SHEET_NATIVE_HEIGHT,
        };
      }
    }
    return null;
  }, [board.sheets, shot]);

  const toggleShot = (id: string) => {
    setCheckedShots((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeCheckedMap(SHOT_STORAGE_KEY, next);
      return next;
    });
  };

  const switchBoard = (id: string) => {
    setActiveBoardId(id);
    setShotIndex(0);
  };

  const isDone = shot ? Boolean(checkedShots[shot.id]) : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="وضع التصوير الميداني"
      className="fixed inset-0 z-50 h-[100dvh] bg-[#f3f0dc] flex flex-col overflow-hidden no-print"
    >
      {/* Top Bar */}
      <div className="shrink-0 bg-[#e8e5c3] border-b border-[#cfc9ac] pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[#0f172a] truncate">
              وضع التصوير الميداني — {board.title}
            </h2>
            <div className="text-xs text-[#4b5563] tabular-nums">
              {boardDone} / {board.shots.length} لقطة مكتملة · لقطة {shotIndex + 1} من {board.shots.length}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="اختر اللوحة"
              value={activeBoardId}
              onChange={(e) => switchBoard(e.target.value)}
              className="min-h-[38px] px-3 text-xs font-medium bg-[#faf8eb] text-[#0f172a] border border-[#b4ad8b] rounded-sm focus:outline-none focus:border-[#890304]"
            >
              {ALL_STORYBOARDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق وضع التصوير"
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 text-xs font-semibold bg-[#faf8eb] text-[#0f172a] border border-[#cfc9ac] rounded-sm hover:border-[#890304] cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">إغلاق</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto scroll-subtle">
        <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
          {shot && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 bg-[#0f172a] border border-[#cfc9ac] rounded-sm overflow-hidden">
                {panelCrop ? (
                  <svg
                    viewBox={`${panelCrop.vx} ${panelCrop.vy} ${panelCrop.vw} ${panelCrop.vh}`}
                    className="w-full h-auto block"
                    preserveAspectRatio="xMidYMid slice"
                    role="img"
                    aria-label={`كادر ${shot.shotNumber}: ${shot.framing}`}
                  >
                    <image
                      href={panelCrop.src}
                      x={0}
                      y={0}
                      width={SHEET_NATIVE_WIDTH}
                      height={SHEET_NATIVE_HEIGHT}
                    />
                  </svg>
                ) : (
                  <div className="aspect-video flex items-center justify-center p-8 text-xs text-[#e8e5c3]">
                    لا توجد صورة مقتصة لهذا الكادر.
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-[#890304] tabular-nums">
                      كادر {String(shot.shotNumber).padStart(2, '0')} · {shot.timecode} · {shot.duration}
                    </div>
                    <h3 className="text-xl font-bold text-[#0f172a]">{shot.framing}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleShot(shot.id)}
                    className={`min-h-[42px] inline-flex items-center gap-2 px-4 text-xs font-semibold rounded-sm border cursor-pointer shrink-0 ${
                      isDone
                        ? 'bg-[#890304] border-[#890304] text-[#f8f2bf]'
                        : 'bg-[#e8e5c3] border-[#b4ad8b] text-[#0f172a] hover:border-[#890304]'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{isDone ? 'تم التصوير' : 'تحديد كمكتمل'}</span>
                  </button>
                </div>

                <p className="text-sm leading-[1.85] text-[#0f172a]">{shot.action}</p>

                <dl className="divide-y divide-[#cfc9ac] border-t border-b border-[#cfc9ac] text-xs">
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4b5563]">الكاميرا والعدسة</dt>
                    <dd className="font-semibold text-[#0f172a]">
                      {shot.cameraZone} · {shot.lens} ({shot.movement})
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4b5563]">الإضاءة</dt>
                    <dd className="font-semibold text-[#0f172a]">{shot.lighting}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4b5563]">الديكور الظاهر</dt>
                    <dd className="text-[#334155] text-left">{shot.decorCue}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4b5563]">الصوت</dt>
                    <dd className="text-[#334155] text-left">{shot.audio}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {/* Shot Strip */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#4b5563]">كل كادرات اللوحة</div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
              {board.shots.map((s, idx) => {
                const active = idx === shotIndex;
                const done = Boolean(checkedShots[s.id]);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShotIndex(idx)}
                    className={`min-h-[40px] px-2 text-xs font-semibold rounded-sm border tabular-nums cursor-pointer flex items-center justify-center gap-1 ${
                      active
                        ? 'bg-[#890304] border-[#890304] text-[#f8f2bf]'
                        : done
                          ? 'bg-[#e8e5c3] border-[#890304] text-[#890304]'
                          : 'bg-[#faf8eb] border-[#cfc9ac] text-[#0f172a] hover:border-[#890304]'
                    }`}
                  >
                    <span>{String(s.shotNumber).padStart(2, '0')}</span>
                    {done && <Check className="w-3 h-3" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Prev / Next Controls */}
      <div className="shrink-0 bg-[#e8e5c3] border-t border-[#cfc9ac] pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={shotIndex === 0}
            onClick={() => setShotIndex((prev) => Math.max(prev - 1, 0))}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 text-xs font-semibold bg-[#faf8eb] text-[#0f172a] border border-[#b4ad8b] rounded-sm hover:border-[#890304] disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
            <span>السابق</span>
          </button>

          <button
            type="button"
            disabled={shotIndex >= board.shots.length - 1}
            onClick={() => setShotIndex((prev) => Math.min(prev + 1, board.shots.length - 1))}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 text-xs font-semibold bg-[#890304] text-[#f8f2bf] rounded-sm hover:bg-[#6d0203] disabled:opacity-40 cursor-pointer"
          >
            <span>التالي</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
