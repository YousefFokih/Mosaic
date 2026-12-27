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
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2E2A25] pb-5 no-print">
        <div className="flex items-center gap-1 bg-[#1A1816] border border-[#2E2A25] p-1 rounded-sm">
          <button
            type="button"
            onClick={() => setTrackFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'all'
                ? 'bg-[#2B2620] text-[#F2ECE1]'
                : 'text-[#B0A79A] hover:text-[#F2ECE1]'
            }`}
          >
            المسارين معًا
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('scout')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'scout'
                ? 'bg-[#2B2620] text-[#F2ECE1]'
                : 'text-[#B0A79A] hover:text-[#F2ECE1]'
            }`}
          >
            التيمات الكشفية
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('public')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'public'
                ? 'bg-[#2B2620] text-[#F2ECE1]'
                : 'text-[#B0A79A] hover:text-[#F2ECE1]'
            }`}
          >
            الجمهور العام
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F2ECE1] bg-[#1A1816] border border-[#3D362E] rounded-sm hover:border-[#C89B4B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {revealSecrets ? <EyeOff className="w-3.5 h-3.5 text-[#C89B4B]" /> : <Eye className="w-3.5 h-3.5 text-[#C89B4B]" />}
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
              className={`text-right p-3.5 rounded-sm border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C89B4B] ${
                isActive
                  ? 'bg-[#211E1B] border-[#C89B4B]'
                  : 'bg-[#171513] border-[#2E2A25] hover:border-[#4A4238]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] text-[#B0A79A] tabular-nums">
                  {String(ep.number).padStart(2, '0')}
                </span>
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/30"
                  style={{ backgroundColor: ep.materialHex }}
                  aria-hidden="true"
                />
              </div>
              <div className="text-sm font-semibold text-[#F2ECE1] truncate">
                {ep.materialName}
              </div>
              <div className="text-[11px] text-[#9B9285] mt-0.5 tabular-nums truncate">
                {ep.daysLeft}
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Screening Detail View */}
      <article className="bg-[#1A1816] border border-[#2E2A25] rounded-sm p-6 sm:p-8 print-surface no-print">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2E2A25] pb-5 mb-6">
          <div>
            <div className="text-xs text-[#B0A79A] flex flex-wrap items-center gap-2 mb-2 tabular-nums">
              <span>الحلقة {activeEpisode.number} من 7</span>
              <span aria-hidden="true">·</span>
              <span>خامة {activeEpisode.materialName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.duration}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-[#F2ECE1] editorial-balance">
              {activeEpisode.title}
            </h3>
          </div>

          <div className="text-right sm:text-left">
            <div className="text-[11px] text-[#9B9285] mb-1">كلمة الشفرة</div>
            <div className="font-display text-2xl sm:text-3xl text-[#DFBD7D] min-w-[84px]">
              {revealSecrets ? activeEpisode.secretWord : '••••'}
            </div>
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.85] text-[#DDD5C8] max-w-3xl mb-7">
          {activeEpisode.summary}
        </p>

        {/* Lighting Mood Swatch Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#2E2A25] pt-6 mb-6">
          <div>
            <div className="text-xs text-[#A8A095] mb-2">مزاج الإضاءة</div>
            <div className="flex items-center gap-1.5 mb-2" aria-hidden="true">
              {activeEpisode.lightingMood.palette.map((hex) => (
                <span
                  key={hex}
                  className="h-2.5 flex-1 rounded-sm border border-white/10"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <div className="text-sm font-medium text-[#F2ECE1]">
              {activeEpisode.lightingMood.name}
            </div>
            <p className="text-xs leading-relaxed text-[#B0A79A] mt-1">
              {activeEpisode.lightingMood.description}
            </p>
          </div>

          <div>
            <div className="text-xs text-[#A8A095] mb-2">مصدر صوت المعلم</div>
            <div className="text-sm font-medium text-[#F2ECE1] leading-relaxed">
              {activeEpisode.voiceSource}
            </div>
          </div>

          <div>
            <div className="text-xs text-[#A8A095] mb-2">زاوية التصوير الرئيسية</div>
            <div className="text-sm font-medium text-[#F2ECE1] leading-relaxed">
              {activeEpisode.primaryAngle}
            </div>
          </div>
        </div>

        {/* Dual Track Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#2E2A25] pt-6">
          {(trackFilter === 'all' || trackFilter === 'scout') && (
            <div className="space-y-2">
              <div className="text-xs text-[#C89B4B]">مسار التيمات الكشفية · {activeEpisode.scoutCipher.type}</div>
              <p className="text-sm leading-[1.8] text-[#DDD5C8]">
                {revealSecrets
                  ? activeEpisode.scoutCipher.detail
                  : 'تم إخفاء تفاصيل فك الشفرة مؤقتًا لتشجيع النقاش أثناء العرض — اضغط «كشف الجملة السرية» لعرض الحل.'}
              </p>
            </div>
          )}

          {(trackFilter === 'all' || trackFilter === 'public') && (
            <div className="space-y-2">
              <div className="text-xs text-[#C89B4B]">مسار الجمهور العام · اللغز البصري</div>
              <p className="text-sm font-medium text-[#F2ECE1]">{activeEpisode.visualPuzzle.clue}</p>
              <p className="text-sm leading-[1.8] text-[#B0A79A]">
                {revealSecrets
                  ? activeEpisode.visualPuzzle.hiddenMark
                  : 'العلامة الخفية تظهر بوضوح أكبر عند تجميع الحلقات السبع معًا في النهاية.'}
              </p>
            </div>
          )}
        </div>

        {/* OMG moment + Closing hook */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#2E2A25] pt-6 mt-6">
          <div>
            <div className="text-xs text-[#A8A095] mb-1.5">لحظة الأومج البصرية</div>
            <p className="text-sm leading-[1.8] text-[#F2ECE1]">{activeEpisode.omgMoment}</p>
          </div>
          <div>
            <div className="text-xs text-[#A8A095] mb-1.5">الخطاف (آخر 3 ثواني — حركة + صوت)</div>
            <p className="text-sm leading-[1.8] text-[#DFBD7D]">{activeEpisode.hookActionSound}</p>
          </div>
        </div>
      </article>

      {/* Complete 7-Episode Summary Table (always visible & printed) */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-[#F2ECE1] tracking-wide">
          جدول المقارنة الكامل للحلقات السبع
        </h3>
        <div className="overflow-x-auto scroll-subtle border border-[#2E2A25] rounded-sm">
          <table className="w-full text-right text-sm border-collapse min-w-[920px]">
            <thead>
              <tr className="bg-[#1A1816] text-xs text-[#B0A79A] border-b border-[#2E2A25]">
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
                  className={`border-b border-[#24201C] last:border-b-0 transition-colors cursor-pointer align-top ${
                    idx === activeIndex
                      ? 'bg-[#211E1B]'
                      : 'bg-[#141210] hover:bg-[#191715]'
                  }`}
                >
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-[#F2ECE1]">
                      ح{ep.number} · {ep.materialName}
                    </div>
                    <div className="text-xs text-[#A8A095] mt-0.5">{ep.title}</div>
                    <div className="text-xs text-[#DFBD7D] mt-1 font-display">
                      {revealSecrets ? ep.secretWord : '••••'}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap tabular-nums">
                    <div className="text-xs text-[#DDD5C8]">{ep.dateLabel}</div>
                    <div className="text-xs text-[#9B9285] mt-1">{ep.daysLeft} · {ep.duration}</div>
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#CFC6B8] max-w-[230px]">
                    {ep.summary}
                  </td>
                  {(trackFilter === 'all' || trackFilter === 'scout') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#CFC6B8] max-w-[160px]">
                      <span className="font-medium text-[#F2ECE1] block mb-0.5">
                        {ep.scoutCipher.type}
                      </span>
                      {revealSecrets ? ep.scoutCipher.detail : 'مخفي أثناء العرض'}
                    </td>
                  )}
                  {(trackFilter === 'all' || trackFilter === 'public') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#CFC6B8] max-w-[180px]">
                      {ep.visualPuzzle.clue}
                    </td>
                  )}
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#DFBD7D] max-w-[190px]">
                    {ep.hookActionSound}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#CFC6B8] whitespace-nowrap">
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
