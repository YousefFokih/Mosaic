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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cfcaaa] pb-5 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfcaaa] p-1 rounded-sm max-w-full">
          <button
            type="button"
            onClick={() => setTrackFilter('all')}
            className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'all'
                ? 'bg-[#890304] text-[#f8f2bf]'
                : 'text-[#002263] hover:text-[#890304]'
            }`}
          >
            المسارين معًا
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('scout')}
            className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'scout'
                ? 'bg-[#890304] text-[#f8f2bf]'
                : 'text-[#002263] hover:text-[#890304]'
            }`}
          >
            التيمات الكشفية
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter('public')}
            className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === 'public'
                ? 'bg-[#890304] text-[#f8f2bf]'
                : 'text-[#002263] hover:text-[#890304]'
            }`}
          >
            الجمهور العام
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#00113a] bg-[#faf8eb] border border-[#b6b08d] rounded-sm hover:border-[#890304] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {revealSecrets ? <EyeOff className="w-3.5 h-3.5 text-[#890304]" /> : <Eye className="w-3.5 h-3.5 text-[#890304]" />}
          <span>{revealSecrets ? 'إخفاء الجملة السرية أثناء العرض' : 'كشف الجملة السرية'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 no-print">
        {EPISODES.map((ep, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={ep.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`min-w-0 min-h-[68px] text-right p-3 sm:p-3.5 rounded-sm border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#890304] ${
                isActive
                  ? 'bg-[#f8f2bf] border-[#890304]'
                  : 'bg-[#faf8eb] border-[#cfcaaa] hover:border-[#002263]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] text-[#435375] tabular-nums">
                  {String(ep.number).padStart(2, '0')}
                </span>
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/20"
                  style={{ backgroundColor: ep.materialHex }}
                  aria-hidden="true"
                />
              </div>
              <div className="text-sm font-semibold text-[#00113a] truncate">
                {ep.materialName}
              </div>
              <div className="text-[11px] text-[#435375] mt-0.5 tabular-nums truncate">
                {ep.daysLeft}
              </div>
            </button>
          );
        })}
      </div>

      <article className="bg-[#faf8eb] border border-[#cfcaaa] rounded-sm p-4 sm:p-6 lg:p-8 print-surface no-print">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#cfcaaa] pb-5 mb-6">
          <div>
            <div className="text-xs text-[#435375] flex flex-wrap items-center gap-2 mb-2 tabular-nums">
              <span>الحلقة {activeEpisode.number} من 7</span>
              <span aria-hidden="true">·</span>
              <span>خامة {activeEpisode.materialName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEpisode.duration}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-[#00113a] editorial-balance">
              {activeEpisode.title}
            </h3>
          </div>

          <div className="text-right sm:text-left">
            <div className="text-[11px] text-[#435375] mb-1">كلمة الشفرة</div>
            <div className="font-display text-2xl sm:text-3xl text-[#890304] min-w-[84px]">
              {revealSecrets ? activeEpisode.secretWord : '••••'}
            </div>
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.85] text-[#002263] max-w-3xl mb-7">
          {activeEpisode.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#cfcaaa] pt-6 mb-6">
          <div>
            <div className="text-xs text-[#435375] mb-2">مزاج الإضاءة</div>
            <div className="flex items-center gap-1.5 mb-2" aria-hidden="true">
              {activeEpisode.lightingMood.palette.map((hex) => (
                <span
                  key={hex}
                  className="h-2.5 flex-1 rounded-sm border border-[#00113a]/15"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <div className="text-sm font-medium text-[#00113a]">
              {activeEpisode.lightingMood.name}
            </div>
            <p className="text-xs leading-relaxed text-[#435375] mt-1">
              {activeEpisode.lightingMood.description}
            </p>
          </div>

          <div>
            <div className="text-xs text-[#435375] mb-2">مصدر صوت المعلّم</div>
            <div className="text-sm font-medium text-[#00113a] leading-relaxed">
              {activeEpisode.voiceSource}
            </div>
          </div>

          <div>
            <div className="text-xs text-[#435375] mb-2">زاوية التصوير الرئيسية</div>
            <div className="text-sm font-medium text-[#00113a] leading-relaxed">
              {activeEpisode.primaryAngle}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#cfcaaa] pt-6">
          {(trackFilter === 'all' || trackFilter === 'scout') && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#890304]">مسار التيمات الكشفية · {activeEpisode.scoutCipher.type}</div>
              <p className="text-sm leading-[1.8] text-[#002263]">
                {revealSecrets
                  ? activeEpisode.scoutCipher.detail
                  : 'تم إخفاء تفاصيل فك الشفرة مؤقتًا لتشجيع النقاش أثناء العرض — اضغط «كشف الجملة السرية» لعرض الحل.'}
              </p>
            </div>
          )}

          {(trackFilter === 'all' || trackFilter === 'public') && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#890304]">مسار الجمهور العام · اللغز البصري</div>
              <p className="text-sm font-medium text-[#00113a]">{activeEpisode.visualPuzzle.clue}</p>
              <p className="text-sm leading-[1.8] text-[#435375]">
                {revealSecrets
                  ? activeEpisode.visualPuzzle.hiddenMark
                  : 'العلامة الخفية تظهر بوضوح أكبر عند تجميع الحلقات السبع معًا في النهاية.'}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#cfcaaa] pt-6 mt-6">
          <div>
            <div className="text-xs text-[#435375] mb-1.5">لحظة الأومج البصرية</div>
            <p className="text-sm leading-[1.8] text-[#00113a]">{activeEpisode.omgMoment}</p>
          </div>
          <div>
            <div className="text-xs text-[#435375] mb-1.5">الخطاف (آخر 3 ثواني — حركة + صوت)</div>
            <p className="text-sm leading-[1.8] font-medium text-[#890304]">{activeEpisode.hookActionSound}</p>
          </div>
        </div>
      </article>

      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#00113a] tracking-wide">
            جدول المقارنة الكامل للحلقات السبع
          </h3>
          <span className="text-[11px] text-[#435375] lg:hidden no-print">
            اسحب الجدول أفقيًا لعرض باقي الأعمدة
          </span>
        </div>
        <div className="overflow-x-auto scroll-subtle border border-[#cfcaaa] rounded-sm">
          <table className="w-full text-right text-sm border-collapse min-w-[920px]">
            <thead>
              <tr className="bg-[#e8e5c3] text-xs text-[#00113a] border-b border-[#cfcaaa]">
                <th className="py-3.5 px-4 font-semibold whitespace-nowrap">الحلقة / الخامة</th>
                <th className="py-3.5 px-4 font-semibold whitespace-nowrap">التاريخ / العدّاد</th>
                <th className="py-3.5 px-4 font-semibold">ما يحدث</th>
                {(trackFilter === 'all' || trackFilter === 'scout') && (
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">الشفرة</th>
                )}
                {(trackFilter === 'all' || trackFilter === 'public') && (
                  <th className="py-3.5 px-4 font-semibold">اللغز البصري</th>
                )}
                <th className="py-3.5 px-4 font-semibold">الخطاف (حركة + صوت)</th>
                <th className="py-3.5 px-4 font-semibold whitespace-nowrap">الإضاءة</th>
              </tr>
            </thead>
            <tbody>
              {EPISODES.map((ep, idx) => (
                <tr
                  key={ep.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`border-b border-[#d8d3b6] last:border-b-0 transition-colors cursor-pointer align-top ${
                    idx === activeIndex
                      ? 'bg-[#f8f2bf]'
                      : 'bg-[#faf8eb] hover:bg-[#f0edd6]'
                  }`}
                >
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-[#00113a]">
                      ح{ep.number} · {ep.materialName}
                    </div>
                    <div className="text-xs text-[#435375] mt-0.5">{ep.title}</div>
                    <div className="text-xs text-[#890304] font-semibold mt-1 font-display">
                      {revealSecrets ? ep.secretWord : '••••'}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap tabular-nums">
                    <div className="text-xs text-[#002263]">{ep.dateLabel}</div>
                    <div className="text-xs text-[#435375] mt-1">{ep.daysLeft} · {ep.duration}</div>
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#002263] max-w-[230px]">
                    {ep.summary}
                  </td>
                  {(trackFilter === 'all' || trackFilter === 'scout') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#002263] max-w-[160px]">
                      <span className="font-semibold text-[#00113a] block mb-0.5">
                        {ep.scoutCipher.type}
                      </span>
                      {revealSecrets ? ep.scoutCipher.detail : 'مخفي أثناء العرض'}
                    </td>
                  )}
                  {(trackFilter === 'all' || trackFilter === 'public') && (
                    <td className="py-4 px-4 text-xs leading-relaxed text-[#002263] max-w-[180px]">
                      {ep.visualPuzzle.clue}
                    </td>
                  )}
                  <td className="py-4 px-4 text-xs leading-relaxed font-medium text-[#890304] max-w-[190px]">
                    {ep.hookActionSound}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#002263] whitespace-nowrap">
                    <div className="flex items-center gap-1 mb-1.5" aria-hidden="true">
                      {ep.lightingMood.palette.map((c) => (
                        <span
                          key={c}
                          className="w-3 h-2 rounded-[1px] border border-[#00113a]/20"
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
