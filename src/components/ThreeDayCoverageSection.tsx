import React, { useEffect, useState } from 'react';
import { Check, Copy, Maximize2 } from 'lucide-react';
import {
  BROADCAST_TECH_SPECS,
  COVERAGE_DAYS,
  COVERAGE_MEDIA,
  COVERAGE_META,
  MEDIA_TEAM_ROLES,
  PENDING_DECISIONS,
  POST_EVENT_DELIVERABLES,
} from '../data/coverageData';
import {
  ActiveLightboxState,
  InteractiveStoryboardSheet,
  StoryboardLightbox,
} from './StoryboardFrameViewer';

const DECISIONS_STORAGE_KEY = 'mosaic_3day_decisions_v1';

interface ThreeDayCoverageSectionProps {
  onNotify: (message: string) => void;
}

export const ThreeDayCoverageSection: React.FC<ThreeDayCoverageSectionProps> = ({
  onNotify,
}) => {
  const [activeDayId, setActiveDayId] = useState<'day1' | 'day2' | 'day3'>('day1');
  const [lightbox, setLightbox] = useState<ActiveLightboxState | null>(null);
  const [copiedNaming, setCopiedNaming] = useState(false);
  const [checkedDecisions, setCheckedDecisions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(DECISIONS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(DECISIONS_STORAGE_KEY, JSON.stringify(checkedDecisions));
      window.dispatchEvent(new Event('mosaic:shots-updated'));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedDecisions]);

  const activeDay = COVERAGE_DAYS.find((d) => d.id === activeDayId) ?? COVERAGE_DAYS[0];
  const resolvedDecisionsCount = PENDING_DECISIONS.filter(
    (item) => checkedDecisions[item.id]
  ).length;

  const toggleDecision = (id: string) => {
    setCheckedDecisions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyNaming = async () => {
    try {
      await navigator.clipboard.writeText(COVERAGE_META.fileNamingExample);
      setCopiedNaming(true);
      onNotify('تم نسخ صيغة تسمية الملفات');
      window.setTimeout(() => setCopiedNaming(false), 1800);
    } catch {
      onNotify('تعذر النسخ التلقائي.');
    }
  };

  return (
    <div className="space-y-12">
      {/* Intro Context + Rule & Optional Idea */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <figure className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm overflow-hidden">
            <div
              className="cursor-pointer bg-[#0f172a]"
              onClick={() =>
                setLightbox({
                  title: 'فريق الميديا الميداني (10–15 فرد)',
                  src: COVERAGE_MEDIA.teamOps.src,
                  panelIndex: null,
                })
              }
            >
              <img
                src={COVERAGE_MEDIA.teamOps.src}
                alt={COVERAGE_MEDIA.teamOps.alt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-video object-cover block"
              />
            </div>
            <figcaption className="p-4 border-t border-[#cfc9ac] flex items-start justify-between gap-4">
              <span className="text-xs leading-relaxed text-[#334155]">
                {COVERAGE_MEDIA.teamOps.caption}
              </span>
              <Maximize2 className="w-3.5 h-3.5 text-[#890304] shrink-0 mt-0.5" />
            </figcaption>
          </figure>

          <figure className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm overflow-hidden">
            <div
              className="cursor-pointer bg-[#0f172a]"
              onClick={() =>
                setLightbox({
                  title: 'وحدة التحكم في البث المباشر',
                  src: COVERAGE_MEDIA.liveDesk.src,
                  panelIndex: null,
                })
              }
            >
              <img
                src={COVERAGE_MEDIA.liveDesk.src}
                alt={COVERAGE_MEDIA.liveDesk.alt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-video object-cover block"
              />
            </div>
            <figcaption className="p-4 border-t border-[#cfc9ac] flex items-start justify-between gap-4">
              <span className="text-xs leading-relaxed text-[#334155]">
                {COVERAGE_MEDIA.liveDesk.caption}
              </span>
              <Maximize2 className="w-3.5 h-3.5 text-[#890304] shrink-0 mt-0.5" />
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#e8e5c3] border border-[#b4ad8b] rounded-sm p-6 space-y-2">
            <h3 className="text-sm font-bold text-[#890304]">قاعدة النشر والخصوصية</h3>
            <p className="text-xs sm:text-sm leading-[1.8] text-[#0f172a]">
              {COVERAGE_META.privacyRule}
            </p>
          </div>
          <div className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 space-y-2">
            <h3 className="text-sm font-bold text-[#0f172a]">اقتراح اختياري (قابل للإلغاء)</h3>
            <p className="text-xs sm:text-sm leading-[1.8] text-[#334155]">
              {COVERAGE_META.optionalDigitalMosaic}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Content Themes (Overview Cards) */}
      <div className="space-y-6 border-t border-[#cfc9ac] pt-8">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-[#0f172a]">ثيمات المحتوى للأيام الثلاثة</h3>
          <p className="text-xs sm:text-sm text-[#4b5563]">
            كل يوم يحكي فصل واحد من شعار «قطع مختلفة · لوحة واحدة» — اضغط على أي يوم لاستعراض الستوري بورد والجدول الكامل.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COVERAGE_DAYS.map((day) => {
            const isActive = day.id === activeDayId;
            return (
              <article
                key={day.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveDayId(day.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDayId(day.id);
                  }
                }}
                className={`rounded-sm border flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#890304] ${
                  isActive
                    ? 'bg-[#e8e5c3] border-[#890304]'
                    : 'bg-[#faf8eb] border-[#cfc9ac] hover:border-[#890304]'
                }`}
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-4">
                    <div className="space-y-1">
                      <div className="text-xs text-[#4b5563] tabular-nums">{day.dateLabel}</div>
                      <h4 className="text-2xl font-bold text-[#0f172a]">{day.themeTitle}</h4>
                    </div>
                    <span
                      className={`text-2xl font-bold tabular-nums leading-none ${
                        isActive ? 'text-[#890304]' : 'text-[#0f172a]'
                      }`}
                    >
                      {day.dayNumber}
                    </span>
                  </div>

                  <p className="text-sm leading-[1.8] text-[#334155]">{day.themeSummary}</p>
                  <p className="text-xs leading-[1.75] text-[#4b5563]">
                    <span className="font-semibold text-[#0f172a]">اللي بنصوره: </span>
                    {day.whatWeShoot}
                  </p>
                </div>

                <div
                  className={`px-6 py-4 border-t border-[#cfc9ac] space-y-1 ${
                    isActive ? 'bg-[#faf8eb]' : 'bg-[#e8e5c3]'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-[#890304]">
                    البث المباشر · {day.liveDuration}
                  </div>
                  <div className="text-xs text-[#0f172a] font-medium">{day.primaryDeliverable}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Day Storyboard + Shot List + Hour-by-Hour Schedule */}
      <div className="space-y-6 border-t border-[#cfc9ac] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#0f172a]">
              ستوري بورد وجدول تشغيل: {activeDay.dateLabel} ({activeDay.themeTitle})
            </h3>
            <p className="text-xs sm:text-sm text-[#4b5563]">
              اضغط على أي كادر جوه اللوحة المصوّرة عشان تفتحه لوحده بحجم كبير وتراجع تفاصيل التغطية.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfc9ac] p-1 rounded-sm no-print">
            {COVERAGE_DAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => setActiveDayId(day.id)}
                className={`min-h-[38px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  day.id === activeDayId
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                يوم {day.dayNumber} · {day.themeTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Clickable 6-Frame Contact Sheet */}
        <div className="bg-[#faf8eb] border border-[#890304] rounded-sm p-4 sm:p-6 space-y-4">
          <InteractiveStoryboardSheet
            src={activeDay.storyboardSrc}
            alt={activeDay.storyboardCaption}
            onOpenFull={() =>
              setLightbox({
                title: `${activeDay.dateLabel} — ${activeDay.themeTitle}`,
                src: activeDay.storyboardSrc,
                panelIndex: null,
              })
            }
            onOpenPanel={(panelIndex) =>
              setLightbox({
                title: `${activeDay.dateLabel} — ${activeDay.themeTitle}`,
                src: activeDay.storyboardSrc,
                panelIndex,
              })
            }
          />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#cfc9ac] pt-4 text-xs">
            <span className="text-[#334155]">{activeDay.storyboardCaption}</span>
            <span className="text-[#890304] font-semibold">«{activeDay.copyHook}»</span>
          </div>
        </div>

        {/* 6 Detailed Shots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeDay.shots.map((shot) => (
            <article
              key={shot.number}
              onClick={() =>
                setLightbox({
                  title: `${activeDay.dateLabel} — ${activeDay.themeTitle}`,
                  src: activeDay.storyboardSrc,
                  panelIndex: shot.number - 1,
                })
              }
              className="bg-[#faf8eb] border border-[#cfc9ac] hover:border-[#890304] rounded-sm flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-3">
                  <div>
                    <div className="text-[11px] text-[#4b5563]">{shot.time}</div>
                    <h4 className="text-sm font-bold text-[#0f172a] mt-0.5">{shot.framing}</h4>
                  </div>
                  <span className="text-lg font-bold text-[#890304] tabular-nums">
                    {String(shot.number).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-[1.8] text-[#334155]">
                  {shot.action}
                </p>
              </div>
              <div className="px-6 py-3 bg-[#e8e5c3] border-t border-[#cfc9ac] text-[11px] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4b5563]">المسؤول</span>
                  <span className="font-semibold text-[#0f172a]">{shot.owner}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4b5563]">المُخرَج</span>
                  <span className="font-semibold text-[#890304]">{shot.output}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4b5563]">الصوت</span>
                  <span className="text-[#334155] text-left truncate">{shot.audio}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Daily Operational Schedule */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-base font-bold text-[#0f172a]">
              جدول اليوم التشغيلي (تقريبي لحين وصول البرنامج الفعلي)
            </h4>
            <span className="text-xs text-[#4b5563]">
              اعتماد القائد: ستوري وصور فورية 5 د · ريلز 20 د
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeDay.schedule.map((block, i) => (
              <div
                key={block.timeWindow}
                className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#cfc9ac] pb-2">
                  <span className="text-xs font-bold text-[#0f172a]">{block.timeWindow}</span>
                  <span className="text-[11px] font-bold text-[#890304] tabular-nums shrink-0">
                    {block.sla}
                  </span>
                </div>
                <div className="text-xs leading-relaxed text-[#334155]">
                  <span className="font-semibold text-[#0f172a]">تصوير: </span>
                  {block.shoot}
                </div>
                <div className="text-xs leading-relaxed text-[#334155]">
                  <span className="font-semibold text-[#890304]">نشر: </span>
                  {block.publish}
                </div>
                <div className="text-[11px] text-[#4b5563] tabular-nums">
                  مرحلة {String(i + 1).padStart(2, '0')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Media Team Org (10–15 People) */}
      <div className="space-y-6 border-t border-[#cfc9ac] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#0f172a]">فريق الميديا (10–15 فرد)</h3>
            <p className="text-xs sm:text-sm text-[#4b5563]">
              توزيع الأدوار مع المعدات الأساسية وخطة البديل (Backup) وسرعة التسليم لكل دور.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyNaming}
            className="min-h-[38px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#e8e5c3] border border-[#b4ad8b] text-[#0f172a] hover:border-[#890304] rounded-sm cursor-pointer no-print"
          >
            {copiedNaming ? (
              <Check className="w-3.5 h-3.5 text-[#890304]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#890304]" />
            )}
            <span dir="ltr">{COVERAGE_META.fileNamingExample}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEDIA_TEAM_ROLES.map((item) => (
            <article
              key={item.id}
              className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-3">
                  <h4 className="text-base font-bold text-[#0f172a]">{item.role}</h4>
                  <span className="text-base font-bold text-[#890304] tabular-nums shrink-0 leading-none">
                    {item.headcount}
                  </span>
                </div>
                <p className="text-sm leading-[1.75] text-[#334155]">{item.mission}</p>
                <div className="text-xs leading-relaxed text-[#4b5563]">
                  <span className="font-semibold text-[#0f172a]">المعدات: </span>
                  {item.gear}
                </div>
              </div>
              <div className="px-6 py-3 bg-[#e8e5c3] border-t border-[#cfc9ac] space-y-1 text-xs">
                <div className="text-[#890304] font-semibold">{item.sla}</div>
                <div className="text-[#334155] leading-relaxed">
                  <span className="font-semibold text-[#0f172a]">البديل: </span>
                  {item.backupRule}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Live Broadcast Technical Plan */}
      <div className="space-y-6 border-t border-[#cfc9ac] pt-8">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-[#0f172a]">
            خطة البث المباشر (يوميًا على مدار الـ3 أيام)
          </h3>
          <p className="text-xs sm:text-sm text-[#4b5563]">
            بث يومي مركز ومستقر بمدة محسوبة مع خطة طوارئ واضحة لو ضعف الإنترنت.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COVERAGE_DAYS.map((day) => (
            <div
              key={`live-${day.id}`}
              className="bg-[#faf8eb] border border-[#890304] rounded-sm p-6 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                <span className="text-[#4b5563]">{day.dateLabel}</span>
                <span className="text-[#890304] font-bold">
                  {day.liveDuration}
                </span>
              </div>
              <h4 className="text-base font-bold text-[#0f172a] pt-1">{day.liveTitle}</h4>
              <p className="text-xs sm:text-[13px] leading-[1.8] text-[#334155]">{day.liveFocus}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#e8e5c3] border border-[#cfc9ac] rounded-sm p-6">
          {BROADCAST_TECH_SPECS.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <div className="text-xs font-bold text-[#890304]">{spec.label}</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#0f172a]">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Post-Event Deliverables & Pre-Event Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#cfc9ac] pt-8">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-[#0f172a]">حزمة ما بعد الملتقى (D+1 إلى D+7)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POST_EVENT_DELIVERABLES.map((item) => (
              <article
                key={item.title}
                className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-5 space-y-2"
              >
                <div className="text-[11px] font-semibold text-[#890304] tabular-nums">
                  {item.timing}
                </div>
                <h4 className="text-sm font-bold text-[#0f172a]">{item.title}</h4>
                <div className="text-[11px] text-[#4b5563]">{item.format}</div>
                <p className="text-xs leading-[1.75] text-[#334155]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#e8e5c3] border border-[#cfc9ac] rounded-sm p-6 space-y-4 h-fit">
          <div className="flex items-center justify-between gap-2 border-b border-[#cfc9ac] pb-3">
            <h3 className="text-sm font-bold text-[#0f172a]">محتاجين نحددهم قبل 3 فبراير</h3>
            <span className="text-xs font-bold text-[#890304] tabular-nums">
              {resolvedDecisionsCount} / {PENDING_DECISIONS.length}
            </span>
          </div>
          <ul className="space-y-3">
            {PENDING_DECISIONS.map((item) => {
              const checked = !!checkedDecisions[item.id];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleDecision(item.id)}
                    className={`w-full text-right flex items-start gap-3 p-3 rounded-sm border cursor-pointer ${
                      checked
                        ? 'bg-[#faf8eb] border-[#890304]'
                        : 'bg-[#faf8eb] border-[#cfc9ac] hover:border-[#890304]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-[#890304] border-[#890304] text-[#f8f2bf]'
                          : 'border-[#b4ad8b] bg-[#f3f0dc]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="space-y-0.5 min-w-0">
                      <span
                        className={`block text-xs font-bold ${
                          checked ? 'text-[#4b5563] line-through' : 'text-[#0f172a]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block text-[11px] text-[#4b5563] leading-relaxed">
                        {item.why} · <span className="text-[#0f172a]">{item.owner}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Fullscreen Single-Frame Storyboard Lightbox */}
      <StoryboardLightbox
        state={lightbox}
        onChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};
