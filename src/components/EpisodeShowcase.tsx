import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { EpisodeData, EPISODES } from '../data/campaignData';
import { EPISODE_POSTERS } from '../data/campaignMedia';

interface EpisodeShowcaseProps {
  revealSecrets: boolean;
  onToggleReveal: () => void;
}

type TrackFilter = 'all' | 'scout' | 'public';

const MATERIAL_ACCENTS: Record<string, string> = {
  gold: '#d8ad59',
  silver: '#b8c2bd',
  bronze: '#bd7654',
  wood: '#9b7650',
  linen: '#cfc5aa',
  oil: '#89906a',
  stone: '#a2a097',
};

export const EpisodeShowcase: React.FC<EpisodeShowcaseProps> = ({
  revealSecrets,
  onToggleReveal,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

  const activeEpisode: EpisodeData = EPISODES[activeIndex];
  const activePoster = EPISODE_POSTERS[activeEpisode.number];
  const activeAccent = MATERIAL_ACCENTS[activeEpisode.materialId] ?? '#d5ad61';

  return (
    <div className="space-y-12">
      {/* Filter + Secret Toggle Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f5efdf]/18 pb-6 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#121b16] border border-[#f5efdf]/15 p-1 max-w-full">
          {(
            [
              { id: 'all', label: 'المسارين معًا' },
              { id: 'scout', label: 'التيمات الكشفية' },
              { id: 'public', label: 'الجمهور العام' },
            ] as { id: TrackFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTrackFilter(tab.id)}
              className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                trackFilter === tab.id
                  ? 'bg-[#d5ad61] text-[#121b16] font-semibold'
                  : 'text-[#f5efdf]/70 hover:text-[#f5efdf]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#d5ad61] bg-[#1a2921] border border-[#d5ad61]/40 hover:border-[#d5ad61] hover:text-[#e5c47c] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          {revealSecrets ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{revealSecrets ? 'إخفاء الجملة السرية أثناء العرض' : 'كشف الجملة السرية'}</span>
        </button>
      </div>

      {/* 7 Real Episode Posters Grid — material accent underline matching LandingPage */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 no-print">
        {EPISODES.map((ep, idx) => {
          const isActive = idx === activeIndex;
          const poster = EPISODE_POSTERS[ep.number];
          const accent = MATERIAL_ACCENTS[ep.materialId] ?? '#d5ad61';
          return (
            <button
              key={ep.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group min-w-0 text-right border overflow-hidden cursor-pointer transition-colors focus-visible:outline-none ${
                isActive
                  ? 'bg-[#1a2921] border-[#d5ad61]'
                  : 'bg-[#121b16]/80 border-[#f5efdf]/14 hover:border-[#f5efdf]/45'
              }`}
            >
              {poster && (
                <div className="aspect-[3/4] w-full bg-[#121b16] overflow-hidden relative">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover block transition-transform duration-500 ${
                      isActive ? 'scale-[1.03]' : 'opacity-80 group-hover:opacity-100 group-hover:scale-[1.04]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px]"
                    style={{ backgroundColor: isActive ? accent : 'transparent' }}
                  />
                </div>
              )}
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                  <span className="font-bold" style={{ color: accent }}>
                    {String(ep.number).padStart(2, '0')}
                  </span>
                  <span className="text-[#f5efdf]/50 truncate">{ep.daysLeft}</span>
                </div>
                <div
                  className={`text-sm font-semibold truncate transition-colors ${
                    isActive ? 'text-[#f5efdf]' : 'text-[#f5efdf]/75 group-hover:text-[#f5efdf]'
                  }`}
                >
                  {ep.materialName}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Episode Spotlight Stage */}
      <article className="bg-[#1a2921]/90 border border-[#f5efdf]/16 p-6 sm:p-8 print-surface no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {activePoster && (
            <div className="lg:col-span-4 space-y-3">
              <div className="mosaic-frame-sm aspect-[3/4] w-full bg-[#121b16]">
                <img
                  src={activePoster.src}
                  alt={activePoster.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>
              <p className="text-xs text-[#f5efdf]/60">{activePoster.caption}</p>
            </div>
          )}

          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f5efdf]/16 pb-5">
              <div className="space-y-1.5">
                <div className="text-xs text-[#f5efdf]/60 flex flex-wrap items-center gap-2 tabular-nums">
                  <span style={{ color: activeAccent }} className="font-semibold">
                    الحلقة {activeEpisode.number} من 7
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>خامة {activeEpisode.materialName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.duration}</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold text-[#f5efdf] editorial-balance leading-snug">
                  {activeEpisode.title}
                </h3>
              </div>

              <div className="text-right sm:text-left shrink-0">
                <div className="text-[11px] text-[#f5efdf]/55">كلمة الشفرة</div>
                <div
                  className="text-3xl font-bold min-w-[72px]"
                  style={{ color: activeAccent }}
                >
                  {revealSecrets ? activeEpisode.secretWord : '؟'}
                </div>
              </div>
            </div>

            <p className="text-base leading-[1.95] text-[#f5efdf]/85 max-w-2xl">
              {activeEpisode.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#f5efdf]/14 pt-6">
              <div className="space-y-1">
                <div className="text-[11px] text-[#f5efdf]/50">مزاج الإضاءة</div>
                <div className="text-sm font-semibold text-[#f5efdf]">
                  {activeEpisode.lightingMood.name}
                </div>
                <p className="text-xs leading-relaxed text-[#f5efdf]/65 pt-0.5">
                  {activeEpisode.lightingMood.description}
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] text-[#f5efdf]/50">مصدر صوت المعلّم</div>
                <div className="text-sm font-medium text-[#f5efdf] leading-relaxed">
                  {activeEpisode.voiceSource}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] text-[#f5efdf]/50">زاوية التصوير الرئيسية</div>
                <div className="text-sm font-medium text-[#f5efdf] leading-relaxed">
                  {activeEpisode.primaryAngle}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#f5efdf]/14 pt-6">
              {(trackFilter === 'all' || trackFilter === 'scout') && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold" style={{ color: activeAccent }}>
                    مسار التيمات الكشفية · {activeEpisode.scoutCipher.type}
                  </div>
                  <p className="text-sm leading-[1.85] text-[#f5efdf]/80">
                    {revealSecrets
                      ? activeEpisode.scoutCipher.detail
                      : 'تم إخفاء تفاصيل فك الشفرة مؤقتًا لتشجيع النقاش أثناء العرض — اضغط «كشف الجملة السرية» لعرض الحل.'}
                  </p>
                </div>
              )}

              {(trackFilter === 'all' || trackFilter === 'public') && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#d5ad61]">
                    مسار الجمهور العام · اللغز البصري
                  </div>
                  <p className="text-sm font-medium text-[#f5efdf]">{activeEpisode.visualPuzzle.clue}</p>
                  <p className="text-sm leading-[1.85] text-[#f5efdf]/65">
                    {revealSecrets
                      ? activeEpisode.visualPuzzle.hiddenMark
                      : 'العلامة الخفية تظهر بوضوح أكبر عند تجميع الحلقات السبع معًا في النهاية.'}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#f5efdf]/14 pt-6">
              <div className="space-y-1">
                <div className="text-[11px] text-[#f5efdf]/50">لحظة الأومج البصرية</div>
                <p className="text-sm leading-[1.85] text-[#f5efdf]/90">{activeEpisode.omgMoment}</p>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-[#f5efdf]/50">الخطاف (آخر 3 ثواني — حركة + صوت)</div>
                <p className="text-sm leading-[1.85] font-semibold" style={{ color: activeAccent }}>
                  {activeEpisode.hookActionSound}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Modern 7-Episode Editorial Comparison Grid */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f5efdf]/18 pb-4">
          <h3 className="text-xl font-bold text-[#f5efdf]">
            الحلقات السبع في نظرة واحدة
          </h3>
          <span className="text-xs text-[#f5efdf]/55 no-print">
            اضغط على أي حلقة لتكبير بوسترها وتفاصيلها بالأعلى
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EPISODES.map((ep, idx) => {
            const isSelected = idx === activeIndex;
            const isFinale = ep.number === 7;
            const accent = MATERIAL_ACCENTS[ep.materialId] ?? '#d5ad61';
            const poster = EPISODE_POSTERS[ep.number];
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
                className={`border flex flex-col justify-between overflow-hidden cursor-pointer transition-colors focus-visible:outline-none ${
                  isFinale ? 'md:col-span-2' : ''
                } ${
                  isSelected
                    ? 'bg-[#1a2921] border-[#d5ad61]'
                    : 'bg-[#121b16]/75 border-[#f5efdf]/14 hover:border-[#f5efdf]/40'
                }`}
              >
                <div className="p-6 flex items-start gap-5 border-b border-[#f5efdf]/12">
                  {poster && (
                    <img
                      src={poster.src}
                      alt={ep.title}
                      loading="lazy"
                      decoding="async"
                      className="w-14 sm:w-16 aspect-[3/4] object-cover shrink-0 bg-[#121b16] hidden sm:block"
                    />
                  )}
                  <div className="flex-1 min-w-0 flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2.5 text-xs tabular-nums">
                        <span className="font-bold" style={{ color: accent }}>
                          {String(ep.number).padStart(2, '0')}
                        </span>
                        <span className="text-[#f5efdf]/65 font-medium">{ep.materialName}</span>
                        <span aria-hidden="true" className="text-[#f5efdf]/30">·</span>
                        <span className="text-[#f5efdf]/50">{ep.dateLabel}</span>
                        <span aria-hidden="true" className="text-[#f5efdf]/30">·</span>
                        <span className="text-[#f5efdf]/50">{ep.duration}</span>
                      </div>
                      <h4 className="text-lg font-bold text-[#f5efdf] leading-snug">
                        {ep.title}
                      </h4>
                    </div>

                    <div className="text-right sm:text-left shrink-0">
                      <div className="text-[10px] text-[#f5efdf]/45">الشفرة</div>
                      <div className="text-lg font-bold" style={{ color: accent }}>
                        {revealSecrets ? ep.secretWord : '؟'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1">
                  <p className="text-sm leading-[1.85] text-[#f5efdf]/80">{ep.summary}</p>

                  <div
                    className={`grid grid-cols-1 gap-4 pt-4 border-t border-[#f5efdf]/12 ${
                      trackFilter === 'all' ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    {(trackFilter === 'all' || trackFilter === 'scout') && (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold" style={{ color: accent }}>
                          الشفرة الكشفية · {ep.scoutCipher.type}
                        </div>
                        <p className="text-xs leading-[1.75] text-[#f5efdf]/70">
                          {revealSecrets ? ep.scoutCipher.detail : 'مخفي أثناء العرض'}
                        </p>
                      </div>
                    )}

                    {(trackFilter === 'all' || trackFilter === 'public') && (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold text-[#d5ad61]">
                          اللغز البصري
                        </div>
                        <p className="text-xs leading-[1.75] text-[#f5efdf]/70">
                          {ep.visualPuzzle.clue}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#f5efdf]/12 bg-[#121b16]/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <div className="text-[11px] text-[#f5efdf]/45">الخطاف (آخر 3 ثواني)</div>
                    <p className="text-xs font-semibold leading-relaxed text-[#d5ad61]">
                      {ep.hookActionSound}
                    </p>
                  </div>
                  <div className="space-y-1 sm:border-r sm:border-[#f5efdf]/12 sm:pr-4">
                    <div className="text-[11px] text-[#f5efdf]/45">مزاج الإضاءة</div>
                    <p className="text-xs font-semibold text-[#f5efdf]">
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
