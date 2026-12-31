import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ALL_HOOKS_AND_CTA,
  ALL_STORYBOARDS,
  CHARACTERS,
  EPISODE_1_SCRIPT,
  EPISODE_7_SCRIPT,
  EPISODES,
  PRODUCTION_RULES,
} from '../data/campaignData';
import { COVERAGE_DAYS, MEDIA_TEAM_ROLES, PENDING_DECISIONS } from '../data/coverageData';

interface SearchItem {
  id: string;
  section: string;
  title: string;
  detail: string;
  anchor: string;
}

interface SearchPaletteProps {
  onClose: () => void;
}

export function SearchPalette({ onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    EPISODES.forEach((ep) => {
      items.push({
        id: `ep-${ep.number}`,
        section: 'الحلقات',
        title: `الحلقة ${ep.number}: ${ep.title} (${ep.materialName})`,
        detail: `${ep.dateLabel} · الشفرة: ${ep.secretWord} · ${ep.summary}`,
        anchor: 'episodes-guide',
      });
    });

    CHARACTERS.forEach((char) => {
      items.push({
        id: `char-${char.id}`,
        section: 'الأدوار',
        title: char.name,
        detail: `${char.role} · ${char.description}`,
        anchor: 'story-guide',
      });
    });

    ALL_STORYBOARDS.forEach((board) => {
      items.push({
        id: `board-${board.id}`,
        section: 'الستوري بورد',
        title: board.title,
        detail: `${board.subtitle} · ${board.shots.length} كادر`,
        anchor: 'storyboard',
      });
      board.shots.forEach((shot) => {
        items.push({
          id: `shot-${shot.id}`,
          section: board.title,
          title: `كادر ${shot.shotNumber}: ${shot.framing} (${shot.timecode})`,
          detail: `${shot.action} · ${shot.lens} · ${shot.cameraZone}`,
          anchor: 'storyboard',
        });
      });
    });

    EPISODE_1_SCRIPT.forEach((beat, idx) => {
      items.push({
        id: `s1-${idx}`,
        section: 'سيناريو ح1',
        title: `${beat.time} — ${beat.visual}`,
        detail: beat.sound,
        anchor: 'scripts',
      });
    });

    EPISODE_7_SCRIPT.forEach((beat, idx) => {
      items.push({
        id: `s7-${idx}`,
        section: 'سيناريو ح7',
        title: `${beat.time} — ${beat.visual}`,
        detail: beat.sound,
        anchor: 'scripts',
      });
    });

    PRODUCTION_RULES.forbidden.forEach((rule, idx) => {
      items.push({
        id: `rf-${idx}`,
        section: 'القواعد الملزمة',
        title: rule,
        detail: 'قاعدة إنتاجية ملزمة أو معدّلة',
        anchor: 'production',
      });
    });

    ALL_HOOKS_AND_CTA.forEach((row) => {
      items.push({
        id: `hook-${row.label}`,
        section: 'الخطافات والنشر',
        title: `${row.label} — ${row.hook}`,
        detail: row.cta,
        anchor: 'hooks',
      });
    });

    COVERAGE_DAYS.forEach((day) => {
      items.push({
        id: `cov-${day.id}`,
        section: 'تغطية 3 أيام',
        title: `${day.dateLabel} — ${day.themeTitle}`,
        detail: `${day.themeSummary} · ${day.liveTitle}`,
        anchor: 'coverage',
      });
    });

    MEDIA_TEAM_ROLES.forEach((role) => {
      items.push({
        id: `role-${role.id}`,
        section: 'فريق الميديا',
        title: `${role.role} (${role.headcount})`,
        detail: `${role.mission} · ${role.sla}`,
        anchor: 'coverage',
      });
    });

    PENDING_DECISIONS.forEach((dec) => {
      items.push({
        id: `dec-${dec.id}`,
        section: 'قبل 3 فبراير',
        title: dec.title,
        detail: `${dec.why} · ${dec.owner}`,
        anchor: 'coverage',
      });
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 14);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [index, query]);

  const navigate = (anchor: string) => {
    window.location.hash = `#${anchor}`;
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="بحث في دليل MOSAIC"
      className="fixed inset-0 z-50 bg-[#0f172a]/70 flex items-start justify-center p-4 pt-[max(2rem,env(safe-area-inset-top))] no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#faf8eb] border border-[#890304] rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#cfc9ac] bg-[#f3f0dc]">
          <Search className="w-4 h-4 text-[#890304] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن حلقة، كادر، قاعدة، خطاف، أو دور في تغطية الـ3 أيام..."
            className="w-full bg-transparent text-sm text-[#0f172a] placeholder:text-[#4b5563] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#cfc9ac] bg-[#faf8eb] text-[#0f172a] hover:border-[#890304] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65dvh] overflow-y-auto scroll-subtle divide-y divide-[#cfc9ac]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#4b5563]">
              لا توجد نتائج مطابقة لـ «{query}».
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.anchor)}
                className="w-full text-right p-4 hover:bg-[#e8e5c3] cursor-pointer space-y-1 block"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-bold text-[#0f172a]">{item.title}</span>
                  <span className="text-[11px] font-semibold text-[#890304] shrink-0">
                    {item.section}
                  </span>
                </div>
                <p className="text-xs text-[#4b5563] line-clamp-2 leading-relaxed">
                  {item.detail}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
