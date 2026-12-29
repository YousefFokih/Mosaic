import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { EpisodeData, EPISODES } from '../data/campaignData';
import { EPISODE_POSTERS } from '../data/campaignMedia';

interface EpisodeShowcaseProps {
  revealSecrets: boolean;
  onToggleReveal: () => void;
}

type TrackFilter = 'all' | 'scout' | 'public';

export const EpisodeShowcase: React.FC<EpisodeShowcaseProps> = ({
  revealSecrets,
  onToggleReveal,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

  const activeEpisode: EpisodeData = EPISODES[activeIndex];
  const activePoster = EPISODE_POSTERS[activeEpisode.number];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc9ac] pb-6 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfc9ac] p-1 rounded-sm max-w-full">
          <button
            type="button"
            onClick={() => setTrackFilter('all')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'all'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#890304]'
            }`}
          >
            المسارين معًا
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('scout')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'scout'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#890304]'
            }`}
          >
            التيمات الكشفية
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('public')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'public'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#890304]'
            }`}
          >
            الجمهور العام
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0f172a] bg-[#faf8eb] border border-[#b4ad8b] rounded-sm hover:border-[#890304] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {revealSecrets ? (
            <EyeOff className="w-3.5 h-3.5 text-[#890304]" />
          ) : (
            <Eye className="w-3.5 h-3.5 text-[#890304]" />
          )}
          <span>{revealSecrets ? 'إخفاء الجملة السرية أثناء العرض' : 'كشف الجملة السرية'}</span>
        </button>
      </div>

      {/* 7 Real Episode Posters Grid (click any poster to inspect its episode) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 no-print">
        {EPISODES.map((ep, idx) => {
          const isActive = idx === activeIndex;
          const poster = EPISODE_POSTERS[ep.number];
          return (
            <button
              key={ep.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`min-w-0 text-right rounded-sm border overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#890304] ${
                isActive
                  ? 'bg-[#e8e5c3] border-[#890304]'
                  : 'bg-[#faf8eb] border-[#cfc9ac] hover:border-[#890304]'
              }`}
            >
              {poster && (
                <div className="aspect-[3/4] w-full bg-[#0f172a] overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </div>
              )}
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                  <span className={isActive ? 'text-[#890304] font-semibold' : 'text-[#4b5563]'}>
                    {String(ep.number).padStart(2, '0')}
                  </span>
                  <span className="text-[#4b5563] truncate">{ep.daysLeft}</span>
                </div>
                <div className="text-sm font-semibold text-[#0f172a] truncate">
                  {ep.materialName}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Episode Details paired with its real poster */}
      <article className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 print-surface no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {activePoster && (
            <div className="lg:col-span-4 space-y-2">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#cfc9ac] bg-[#0f172a]">
                <img
                  src={activePoster.src}
                  alt={activePoster.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>
              <p className="text-xs text-[#4b5563]">{activePoster.caption}</p>
            </div>
          )}

          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#cfc9ac] pb-4">
              <div className="space-y-1">
                <div className="text-xs text-[#4b5563] flex flex-wrap items-center gap-2 tabular-nums">
                  <span>الحلقة {activeEpisode.number} من 7</span>
                  <span aria-hidden="true">·</span>
                  <span>خامة {activeEpisode.materialName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.duration}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a] editorial-balance">
                  {activeEpisode.title}
                </h3>
              </div>

              <div className="text-right sm:text-left">
                <div className="text-xs text-[#4b5563]">كلمة الشفرة</div>
                <div className="text-2xl font-bold text-[#890304] min-w-[72px]">
                  {revealSecrets ? activeEpisode.secretWord : '••••'}
                </div>
              </div>
            </div>

            <p className="text-[15px] leading-[1.85] text-[#334155]">
              {activeEpisode.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#cfc9ac] pt-6">
              <div>
                <div className="text-xs text-[#4b5563] mb-1">مزاج الإضاءة</div>
                <div className="text-sm font-semibold text-[#0f172a]">
                  {activeEpisode.lightingMood.name}
                </div>
                <p className="text-xs leading-relaxed text-[#4b5563] mt-1">
                  {activeEpisode.lightingMood.description}
                </p>
              </div>

              <div>
                <div className="text-xs text-[#4b5563] mb-1">مصدر صوت المعلّم</div>
                <div className="text-sm font-medium text-[#0f172a] leading-relaxed">
                  {activeEpisode.voiceSource}
                </div>
              </div>

              <div>
                <div className="text-xs text-[#4b5563] mb-1">زاوية التصوير الرئيسية</div>
                <div className="text-sm font-medium text-[#0f172a] leading-relaxed">
                  {activeEpisode.primaryAngle}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#cfc9ac] pt-6">
              {(trackFilter === 'all' || trackFilter === 'scout') && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#890304]">
                    مسار التيمات الكشفية · {activeEpisode.scoutCipher.type}
                  </div>
                  <p className="text-sm leading-[1.8] text-[#334155]">
                    {revealSecrets
                      ? activeEpisode.scoutCipher.detail
                      : 'تم إخفاء تفاصيل فك الشفرة مؤقتًا لتشجيع النقاش أثناء العرض — اضغط «كشف الجملة السرية» لعرض الحل.'}
                  </p>
                </div>
              )}

              {(trackFilter === 'all' || trackFilter === 'public') && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#890304]">
                    مسار الجمهور العام · اللغز البصري
                  </div>
                  <p className="text-sm font-medium text-[#0f172a]">{activeEpisode.visualPuzzle.clue}</p>
                  <p className="text-sm leading-[1.8] text-[#4b5563]">
                    {revealSecrets
                      ? activeEpisode.visualPuzzle.hiddenMark
                      : 'العلامة الخفية تظهر بوضوح أكبر عند تجميع الحلقات السبع معًا في النهاية.'}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#cfc9ac] pt-6">
              <div>
                <div className="text-xs text-[#4b5563] mb-1">لحظة الأومج البصرية</div>
                <p className="text-sm leading-[1.8] text-[#0f172a]">{activeEpisode.omgMoment}</p>
              </div>
              <div>
                <div className="text-xs text-[#4b5563] mb-1">الخطاف (آخر 3 ثواني — حركة + صوت)</div>
                <p className="text-sm leading-[1.8] font-semibold text-[#890304]">
                  {activeEpisode.hookActionSound}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Modern Comparison Slate Grid (replaces plain Word-style table) */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#cfc9ac] pb-4">
          <h3 className="text-lg font-bold text-[#0f172a]">
            مقارنة الحلقات السبع في نظرة واحدة
          </h3>
          <span className="text-xs text-[#4b5563] no-print">
            اضغط على أي حلقة لعرض بوسترها وتفاصيلها الكاملة بالأعلى
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EPISODES.map((ep, idx) => {
            const isSelected = idx === activeIndex;
            const isFinale = ep.number === 7;
            return (
              <article
                key={ep.number}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`rounded-sm border flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#890304] ${
                  isFinale ? 'md:col-span-2' : ''
                } ${
                  isSelected
                    ? 'bg-[#e8e5c3] border-[#890304]'
                    : 'bg-[#faf8eb] border-[#cfc9ac] hover:border-[#890304]'
                }`}
              >
                {/* Header Band */}
                <div className="p-6 pb-4 flex flex-wrap items-start justify-between gap-4 border-b border-[#cfc9ac]">
                  <div className="flex items-start gap-4 min-w-0">
                    <span
                      className={`text-2xl font-bold leading-none tabular-nums shrink-0 ${
                        isSelected || isFinale ? 'text-[#890304]' : 'text-[#0f172a]'
                      }`}
                    >
                      {String(ep.number).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h4 className="text-base font-bold text-[#0f172a] leading-snug">
                        {ep.title}
                      </h4>
                      <div className="text-xs text-[#4b5563] flex flex-wrap items-center gap-2 tabular-nums">
                        <span className="font-semibold text-[#334155]">{ep.materialName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ep.dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ep.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ep.daysLeft}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right sm:text-left shrink-0">
                    <div className="text-[11px] text-[#4b5563]">الكلمة السرية</div>
                    <div className="text-lg font-bold text-[#890304] tabular-nums">
                      {revealSecrets ? ep.secretWord : '••••'}
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1">
                  <p className="text-sm leading-[1.8] text-[#334155]">{ep.summary}</p>

                  <div
                    className={`grid grid-cols-1 gap-4 pt-4 border-t border-[#cfc9ac] ${
                      trackFilter === 'all' ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    {(trackFilter === 'all' || trackFilter === 'scout') && (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold text-[#890304]">
                          الشفرة الكشفية · {ep.scoutCipher.type}
                        </div>
                        <p className="text-xs leading-[1.75] text-[#334155]">
                          {revealSecrets ? ep.scoutCipher.detail : 'مخفي أثناء العرض'}
                        </p>
                      </div>
                    )}

                    {(trackFilter === 'all' || trackFilter === 'public') && (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold text-[#0f172a]">
                          اللغز البصري
                        </div>
                        <p className="text-xs leading-[1.75] text-[#334155]">
                          {ep.visualPuzzle.clue}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Footer Strip */}
                <div
                  className={`px-6 py-4 border-t border-[#cfc9ac] grid grid-cols-1 sm:grid-cols-3 gap-4 ${
                    isSelected ? 'bg-[#faf8eb]' : 'bg-[#e8e5c3]'
                  }`}
                >
                  <div className="sm:col-span-2 space-y-1">
                    <div className="text-[11px] text-[#4b5563]">الخطاف (آخر 3 ثواني)</div>
                    <p className="text-xs font-semibold leading-relaxed text-[#890304]">
                      {ep.hookActionSound}
                    </p>
                  </div>
                  <div className="space-y-1 sm:border-r sm:border-[#cfc9ac] sm:pr-4">
                    <div className="text-[11px] text-[#4b5563]">مزاج الإضاءة</div>
                    <p className="text-xs font-semibold text-[#0f172a]">
                      {ep.lightingMood.name}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
