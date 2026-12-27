import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { EpisodeData, EPISODES } from '../data/campaignData';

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

  return (
    <div className="space-y-10">
      {/* Control strip: Pitch secret toggle + track view filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#254172] pb-5 no-print">
        <div className="flex items-center gap-1 bg-[#001a4e] border border-[#254172] p-1 rounded-sm">
          <button
            type="button"
            onClick={() => setTrackFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'all'
                ? 'bg-[#002263] text-[#e8e5c3]'
                : 'text-[#b5b6a5] hover:text-[#e8e5c3]'
            }`}
          >
            المسارين معًا
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('scout')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'scout'
                ? 'bg-[#002263] text-[#e8e5c3]'
                : 'text-[#b5b6a5] hover:text-[#e8e5c3]'
            }`}
          >
            التيمات الكشفية
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('public')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'public'
                ? 'bg-[#002263] text-[#e8e5c3]'
                : 'text-[#b5b6a5] hover:text-[#e8e5c3]'
            }`}
          >
            الجمهور العام
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#e8e5c3] bg-[#001a4e] border border-[#41597e] rounded-sm hover:border-[#f8f2bf] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {revealSecrets ? <EyeOff className="w-3.5 h-3.5 text-[#f8f2bf]" /> : <Eye className="w-3.5 h-3.5 text-[#f8f2bf]" />}
          <span>{revealSecrets ? 'إخفاء الجملة السرية أثناء العرض' : 'كشف الجملة السرية'}</span>
        </button>
      </div>

      {/* Interactive 7-material selector rail */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 no-print">
        {EPISODES.map((ep, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={ep.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-right p-3.5 rounded-sm border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f8f2bf] ${
                isActive
                  ? 'bg-[#890304]/40 border-[#f8f2bf]'
                  : 'bg-[#001a4e] border-[#254172] hover:border-[#41597e]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] text-[#b5b6a5] tabular-nums">
                  {String(ep.number).padStart(2, '0')}
                </span>
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/30"
                  style={{ backgroundColor: ep.materialHex }}
                  aria-hidden="true"
                />
              </div>
              <div className="text-sm font-semibold text-[#e8e5c3] truncate">
                {ep.materialName}
              </div>
              <div className="text-[11px] text-[#9ea197] mt-0.5 tabular-nums truncate">
                {ep.daysLeft}
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Screening Detail View */}
      <article className="bg-[#001a4e] border border-[#254172] rounded-sm p-6 sm:p-8 print-surface no-print">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#254172] pb-5 mb-6">
          <div>
            <div className="text-xs text-[#b5b6a5] flex flex-wrap items-center gap-2 mb-2 tabular-nums">
              <span>الحلقة {activeEpisode.number} من 7</span>
              <span aria-hidden="true">·</span>
              <span>خامة {activeEpisode.materialName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.duration}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-[#e8e5c3] editorial-balance">
              {activeEpisode.title}
            </h3>
          </div>

          <div className="text-right sm:text-left">
            <div className="text-[11px] text-[#9ea197] mb-1">كلمة الشفرة</div>
            <div className="font-display text-2xl sm:text-3xl text-[#f8f2bf] min-w-[84px]">
              {revealSecrets ? activeEpisode.secretWord : '••••'}
            </div>
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.85] text-[#e8e5c3] max-w-3xl mb-7">
          {activeEpisode.summary}
        </p>

        {/* Lighting Mood Swatch Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#254172] pt-6 mb-6">
          <div>
            <div className="text-xs text-[#b5b6a5] mb-2">مزاج الإضاءة</div>
            <div className="flex items-center gap-1.5 mb-2" aria-hidden="true">
              {activeEpisode.lightingMood.palette.map((hex) => (
                <span
                  key={hex}
                  className="h-2.5 flex-1 rounded-sm border border-white/10"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <div className="text-sm font-medium text-[#e8e5c3]">
              {activeEpisode.lightingMood.name}
            </div>
            <p className="text-xs leading-relaxed text-[#b5b6a5] mt-1">
              {activeEpisode.lightingMood.description}
            </p>
          </div>

          <div>
            <div className="text-xs text-[#b5b6a5] mb-2">مصدر صوت المعلم</div>
            <div className="text-sm font-medium text-[#e8e5c3] leading-relaxed">
              {activeEpisode.voiceSource}
            </div>
          </div>

          <div>
            <div className="text-xs text-[#b5b6a5] mb-2">زاوية التصوير الرئيسية</div>
            <div className="text-sm font-medium text-[#e8e5c3] leading-relaxed">
              {activeEpisode.primaryAngle}
            </div>
          </div>
        </div>

        {/* Dual Track Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#254172] pt-6">
          {(trackFilter === 'all' || trackFilter === 'scout') && (
            <div className="space-y-2">
              <div className="text-xs text-[#f8f2bf]">مسار التيمات الكشفية · {activeEpisode.scoutCipher.type}</div>
              <p className="text-sm leading-[1.8] text-[#e8e5c3]">
                {revealSecrets
                  ? activeEpisode.scoutCipher.detail
                  : 'تم إخفاء تفاصيل فك الشفرة مؤقتًا لتشجيع النقاش أثناء العرض — اضغط «كشف الجملة السرية» لعرض الحل.'}
              </p>
            </div>
          )}

          {(trackFilter === 'all' || trackFilter === 'public') && (
            <div className="space-y-2">
              <div className="text-xs text-[#f8f2bf]">مسار الجمهور العام · اللغز البصري</div>
              <p className="text-sm font-medium text-[#e8e5c3]">{activeEpisode.visualPuzzle.clue}</p>
              <p className="text-sm leading-[1.8] text-[#b5b6a5]">
                {revealSecrets
                  ? activeEpisode.visualPuzzle.hiddenMark
                  : 'العلامة الخفية تظهر بوضوح أكبر عند تجميع الحلقات السبع معًا في النهاية.'}
              </p>
            </div>
          )}
        </div>

        {/* OMG moment + Closing hook */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#254172] pt-6 mt-6">
          <div>
            <div className="text-xs text-[#b5b6a5] mb-1.5">لحظة الأومج البصرية</div>
            <p className="text-sm leading-[1.8] text-[#e8e5c3]">{activeEpisode.omgMoment}</p>
          </div>
          <div>
            <div className="text-xs text-[#b5b6a5] mb-1.5">الخطاف (آخر 3 ثواني — حركة + صوت)</div>
            <p className="text-sm leading-[1.8] text-[#f8f2bf]">{activeEpisode.hookActionSound}</p>
          </div>
        </div>
      </article>

      {/* Complete 7-Episode Summary Table (always visible & printed) */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-[#e8e5c3] tracking-wide">
          جدول المقارنة الكامل للحلقات السبع
        </h3>
        <div className="overflow-x-auto scroll-subtle border border-[#254172] rounded-sm">
          <table className="w-full text-right text-sm border-collapse min-w-[920px]">
            <thead>
              <tr className="bg-[#001a4e] text-xs text-[#b5b6a5] border-b border-[#254172]">
                <th className="py-3.5 px-4 font-medium whitespace-nowrap">الحلقة / الخامة</th>
                <th className="py-3.5 px-4 font-medium whitespace-nowrap">التاريخ / العدّاد</th>
                <th className="py-3.5 px-4 font-medium">ما يحدث</th>
                {(trackFilter === 'all' || trackFilter === 'scout') && (
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">الشفرة</th>
                )}
                {(trackFilter === 'all' || trackFilter === 'public') && (
                  <th className="py-3.5 px-4 font-medium">اللغز البصري</th>
                )}
                <th className="py-3.5 px-4 font-medium">الخطاف (حركة + صوت)</th>
                <th className="py-3.5 px-4 font-medium whitespace-nowrap">الإضاءة</th>
              </tr>
            </thead>
            <tbody>
              {EPISODES.map((ep, idx) => (
                <tr
                  key={ep.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`border-b border-[#002263] last:border-b-0 transition-colors cursor-pointer align-top ${
                    idx === activeIndex
                      ? 'bg-[#002263]'
                      : 'bg-[#001a4e] hover:bg-[#001a4e]'
                  }`}
                >
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-[#e8e5c3]">
                      ح{ep.number} · {ep.materialName}
                    </div>
                    <div className="text-xs text-[#b5b6a5] mt-0.5">{ep.title}</div>
                    <div className="text-xs text-[#f8f2bf] mt-1 font-display">
                      {revealSecrets ? ep.secretWord : '••••'}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap tabular-nums">
                    <div className="text-xs text-[#e8e5c3]">{ep.dateLabel}</div>
                    <div className="text-xs text-[#9ea197] mt-1">{ep.daysLeft} · {ep.duration}</div>
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#e8e5c3] max-w-[230px]">
                    {ep.summary}
                  </td>
                  {(trackFilter === 'all' || trackFilter === 'scout') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#e8e5c3] max-w-[160px]">
                      <span className="font-medium text-[#e8e5c3] block mb-0.5">
                        {ep.scoutCipher.type}
                      </span>
                      {revealSecrets ? ep.scoutCipher.detail : 'مخفي أثناء العرض'}
                    </td>
                  )}
                  {(trackFilter === 'all' || trackFilter === 'public') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#e8e5c3] max-w-[180px]">
                      {ep.visualPuzzle.clue}
                    </td>
                  )}
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#f8f2bf] max-w-[190px]">
                    {ep.hookActionSound}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#e8e5c3] whitespace-nowrap">
                    <div className="flex items-center gap-1 mb-1.5" aria-hidden="true">
                      {ep.lightingMood.palette.map((c) => (
                        <span
                          key={c}
                          className="w-3 h-2 rounded-[1px] border border-white/10"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    {ep.lightingMood.name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
