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
      className="fixed inset-0 z-50 bg-[#121b16]/82 backdrop-blur-sm flex items-start justify-center p-4 pt-[max(2.5rem,env(safe-area-inset-top))] no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#1a2921] border border-[#d5ad61]/40 text-[#f5efdf] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#f5efdf]/15 bg-[#121b16]">
          <Search className="w-4 h-4 text-[#d5ad61] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن حلقة، كادر، قاعدة، خطاف، أو دور في تغطية الـ3 أيام..."
            className="w-full bg-transparent text-sm text-[#f5efdf] placeholder:text-[#f5efdf]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="inline-flex items-center justify-center w-8 h-8 border border-[#f5efdf]/20 bg-[#1a2921] text-[#f5efdf]/80 hover:border-[#d5ad61] hover:text-[#d5ad61] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65dvh] overflow-y-auto scroll-subtle divide-y divide-[#f5efdf]/10">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#f5efdf]/60">
              لا توجد نتائج مطابقة لـ «{query}».
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.anchor)}
                className="w-full text-right p-4 sm:px-5 hover:bg-[#24382d] cursor-pointer space-y-1 block transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#f5efdf]">{item.title}</span>
                  <span className="text-[11px] font-semibold text-[#d5ad61] shrink-0">
                    {item.section}
                  </span>
                </div>
                <p className="text-xs text-[#f5efdf]/60 line-clamp-2 leading-relaxed">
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
