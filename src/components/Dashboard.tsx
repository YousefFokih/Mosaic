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
import { ArrowIcon, EditorialLabel } from './MosaicMark';

interface DashboardProps {
  onStartShooting: (boardId: string) => void;
  onSearch: () => void;
}

const BOARD_ACCENTS = [
  '#d8ad59', // Gold
  '#b8c2bd', // Silver
  '#bd7654', // Copper
  '#9b7650', // Wood
  '#cfc5aa', // Linen
  '#89906a', // Oil
  '#a2a097', // Stone
  '#b94f36', // Clay
  '#d5ad61', // Gold
];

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
      className="forest-field border-b border-[#d5ad61]/20 no-print"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-9 py-12 sm:py-16 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f5efdf]/18 pb-8">
          <div className="space-y-3">
            <EditorialLabel number="٠٠" tone="forest">
              غرفة العمليات الميدانية
            </EditorialLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f5efdf]">
              متابعة التصوير <span className="text-[#d5ad61]">لحظة بلحظة.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSearch}
              className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-medium bg-[#1a2921] text-[#f5efdf] border border-[#f5efdf]/22 hover:border-[#d5ad61] hover:text-[#d5ad61] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[#d5ad61]" />
              <span>بحث داخل الدليل</span>
            </button>
            <button
              type="button"
              onClick={() => onStartShooting(nextBoard.id)}
              className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-semibold bg-[#d5ad61] text-[#121b16] hover:bg-[#e5c47c] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Clapperboard className="w-3.5 h-3.5" />
              <span>بدء التصوير: {nextBoard.title.split('(')[0].trim()}</span>
            </button>
          </div>
        </div>

        {/* Open hairline metrics row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 tabular-nums">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#f5efdf]/70">إنجاز كادرات الستوري بورد</span>
              <span className="font-bold text-[#d5ad61]">
                {doneShots} / {totalShots}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#121b16] overflow-hidden">
              <div
                className="h-full bg-[#d5ad61] transition-all duration-300"
                style={{ width: `${shootPercent}%` }}
              />
            </div>
            <p className="text-xs text-[#f5efdf]/55">{shootPercent}% من اللقطات جاهزة</p>
          </div>

          <div className="space-y-2 md:border-r md:border-[#f5efdf]/15 md:pr-8">
            <div className="text-xs text-[#f5efdf]/70">قرارات تغطية الـ3 أيام (قبل 3 فبراير)</div>
            <div className="text-3xl font-bold text-[#f5efdf]">
              {resolvedDecisions}{' '}
              <span className="text-base font-medium text-[#f5efdf]/45">
                / {PENDING_DECISIONS.length}
              </span>
            </div>
            <a
              href="#coverage"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#d5ad61] hover:text-[#e5c47c] transition-colors"
            >
              <span>راجع خطة التغطية</span>
              <ArrowIcon className="w-3.5! h-3.5!" />
            </a>
          </div>

          <div className="space-y-3 md:border-r md:border-[#f5efdf]/15 md:pr-8">
            <div className="text-xs text-[#f5efdf]/70">وصول سريع لأقسام الدليل</div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#f5efdf]/85">
              <a href="#story-guide" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                القصة
              </a>
              <a href="#set-design" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                الديكور
              </a>
              <a href="#episodes-guide" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                الحلقات
              </a>
              <a href="#storyboard" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                الستوري بورد
              </a>
              <a href="#scripts" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                السيناريو
              </a>
              <a href="#hooks" className="hover:text-[#d5ad61] border-b border-transparent hover:border-[#d5ad61] pb-0.5 transition-colors">
                النشر
              </a>
            </div>
          </div>
        </div>

        {/* Open storyboard launch strip */}
        <div className="border-t border-[#f5efdf]/15 pt-8 space-y-4">
          <div className="text-xs text-[#f5efdf]/65">اختر أي لوحة لتشغيل وضع التصوير الميداني:</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ALL_STORYBOARDS.map((board, idx) => {
              const boardDone = board.shots.filter((shot) => checkedShots[shot.id]).length;
              const accent = BOARD_ACCENTS[idx % BOARD_ACCENTS.length];
              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => onStartShooting(board.id)}
                  className="group text-right p-4 bg-[#1a2921]/85 border border-[#f5efdf]/14 hover:border-[#d5ad61] transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-bold tabular-nums"
                      style={{ color: accent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] text-[#f5efdf]/55 tabular-nums">
                      {boardDone}/{board.shots.length}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#f5efdf] group-hover:text-[#d5ad61] transition-colors truncate">
                    {board.title.split('(')[0].trim()}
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
