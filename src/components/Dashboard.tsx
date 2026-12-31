import { useEffect, useMemo, useState } from 'react';
import { Clapperboard, Search } from 'lucide-react';
import { ALL_STORYBOARDS } from '../data/campaignData';
import { PENDING_DECISIONS } from '../data/coverageData';
import {
  DECISIONS_STORAGE_KEY,
  SHOTS_UPDATED_EVENT,
  SHOT_STORAGE_KEY,
  readCheckedMap,
} from '../lib/nav';

interface DashboardProps {
  onStartShooting: (boardId: string) => void;
  onSearch: () => void;
}

export function Dashboard({ onStartShooting, onSearch }: DashboardProps) {
  const [checkedShots, setCheckedShots] = useState<Record<string, boolean>>(() =>
    readCheckedMap(SHOT_STORAGE_KEY)
  );
  const [checkedDecisions, setCheckedDecisions] = useState<Record<string, boolean>>(() =>
    readCheckedMap(DECISIONS_STORAGE_KEY)
  );

  useEffect(() => {
    const sync = () => {
      setCheckedShots(readCheckedMap(SHOT_STORAGE_KEY));
      setCheckedDecisions(readCheckedMap(DECISIONS_STORAGE_KEY));
    };
    window.addEventListener(SHOTS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener(SHOTS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const totalShots = useMemo(
    () => ALL_STORYBOARDS.reduce((sum, board) => sum + board.shots.length, 0),
    []
  );

  const doneShots = useMemo(
    () =>
      ALL_STORYBOARDS.reduce(
        (sum, board) => sum + board.shots.filter((shot) => checkedShots[shot.id]).length,
        0
      ),
    [checkedShots]
  );

  const nextBoard = useMemo(() => {
    return (
      ALL_STORYBOARDS.find((board) => board.shots.some((shot) => !checkedShots[shot.id])) ??
      ALL_STORYBOARDS[0]
    );
  }, [checkedShots]);

  const resolvedDecisions = PENDING_DECISIONS.filter((d) => checkedDecisions[d.id]).length;
  const shootPercent = totalShots > 0 ? Math.round((doneShots / totalShots) * 100) : 0;

  return (
    <section
      aria-label="لوحة متابعة الإنتاج"
      className="pt-8 pb-4 border-b border-[#cfc9ac] space-y-6 no-print"
    >
      <div className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc9ac] pb-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#0f172a]">لوحة متابعة الإنتاج السريع</h2>
            <p className="text-xs text-[#4b5563]">
              اختر أي لوحة لتشغيل وضع التصوير الميداني أو ابحث فورًا داخل السيناريو واللقطات وتغطية الـ3 أيام.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSearch}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#e8e5c3] text-[#0f172a] border border-[#b4ad8b] rounded-sm hover:border-[#890304] cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[#890304]" />
              <span>بحث سريع</span>
            </button>
            <button
              type="button"
              onClick={() => onStartShooting(nextBoard.id)}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#890304] text-[#f8f2bf] rounded-sm hover:bg-[#6d0203] cursor-pointer whitespace-nowrap"
            >
              <Clapperboard className="w-3.5 h-3.5" />
              <span>بدء التصوير: {nextBoard.title}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 tabular-nums">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#4b5563]">إنجاز لقطات الستوري بورد</span>
              <span className="font-bold text-[#890304]">
                {doneShots} / {totalShots}
              </span>
            </div>
            <div className="w-full h-2 bg-[#e8e5c3] border border-[#cfc9ac] rounded-[2px] overflow-hidden">
              <div
                className="h-full bg-[#890304]"
                style={{ width: `${shootPercent}%` }}
              />
            </div>
            <div className="text-[11px] text-[#4b5563]">{shootPercent}% مكتمل</div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#4b5563]">جاهزية تغطية الـ3 أيام (قبل 3 فبراير)</div>
            <div className="text-xl font-bold text-[#0f172a]">
              {resolvedDecisions} / {PENDING_DECISIONS.length}
            </div>
            <a href="#coverage" className="inline-block text-xs font-semibold text-[#890304] hover:underline">
              مراجعة قائمة القرارات
            </a>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#4b5563]">الأقسام المباشرة</div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-[#0f172a] pt-0.5">
              <a href="#story-guide" className="hover:text-[#890304]">القصة</a>
              <a href="#set-design" className="hover:text-[#890304]">الديكور</a>
              <a href="#episodes-guide" className="hover:text-[#890304]">الحلقات</a>
              <a href="#storyboard" className="hover:text-[#890304]">الستوري بورد</a>
              <a href="#scripts" className="hover:text-[#890304]">السيناريو</a>
              <a href="#hooks" className="hover:text-[#890304]">النشر</a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#cfc9ac] pt-4 space-y-3">
          <div className="text-xs font-semibold text-[#0f172a]">فتح وضع التصوير الميداني للوحة:</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {ALL_STORYBOARDS.map((board) => {
              const boardDone = board.shots.filter((shot) => checkedShots[shot.id]).length;
              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => onStartShooting(board.id)}
                  className="text-right p-3 bg-[#e8e5c3] border border-[#cfc9ac] rounded-sm hover:border-[#890304] cursor-pointer space-y-1"
                >
                  <div className="text-xs font-bold text-[#0f172a] truncate">{board.title}</div>
                  <div className="text-[11px] text-[#4b5563] tabular-nums">
                    {boardDone} / {board.shots.length} لقطة
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
