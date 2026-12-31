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

const DAY_ACCENTS: Record<string, string> = {
  day1: '#d8ad59', // Gold
  day2: '#bd7654', // Copper
  day3: '#89906a', // Oil/Sage
};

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
    <div className="space-y-14">
      {/* Intro Context Photos + Privacy Rule */}
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <figure className="group bg-[#f5efdf] border border-[#cfc5aa] overflow-hidden">
            <div
              className="cursor-pointer bg-[#121b16] overflow-hidden"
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
                className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-4 border-t border-[#cfc5aa] flex items-start justify-between gap-4">
              <span className="text-xs leading-relaxed text-[#465349]">
                {COVERAGE_MEDIA.teamOps.caption}
              </span>
              <Maximize2 className="w-3.5 h-3.5 text-[#b94f36] shrink-0 mt-0.5" />
            </figcaption>
          </figure>

          <figure className="group bg-[#f5efdf] border border-[#cfc5aa] overflow-hidden">
            <div
              className="cursor-pointer bg-[#121b16] overflow-hidden"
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
                className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-4 border-t border-[#cfc5aa] flex items-start justify-between gap-4">
              <span className="text-xs leading-relaxed text-[#465349]">
                {COVERAGE_MEDIA.liveDesk.caption}
              </span>
              <Maximize2 className="w-3.5 h-3.5 text-[#b94f36] shrink-0 mt-0.5" />
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="forest-field border border-[#d5ad61]/30 p-6 space-y-2">
            <h3 className="text-sm font-bold text-[#d5ad61]">قاعدة النشر والخصوصية</h3>
            <p className="text-xs sm:text-sm leading-[1.85] text-[#f5efdf]/85">
              {COVERAGE_META.privacyRule}
            </p>
          </div>
          <div className="bg-[#f5efdf] border border-[#cfc5aa] p-6 space-y-2">
            <h3 className="text-sm font-bold text-[#b94f36]">اقتراح اختياري (قابل للإلغاء)</h3>
            <p className="text-xs sm:text-sm leading-[1.85] text-[#465349]">
              {COVERAGE_META.optionalDigitalMosaic}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Content Themes */}
      <div className="space-y-6 border-t border-[#cfc5aa] pt-10">
        <div className="space-y-1.5">
          <h3 className="text-2xl font-bold text-[#1a2921]">
            ثيمات المحتوى <span className="text-[#b94f36]">للأيام الثلاثة</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#667167]">
            كل يوم يحكي فصل واحد من شعار «قطع مختلفة · لوحة واحدة» — اضغط على أي يوم لاستعراض الستوري بورد والجدول الكامل.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COVERAGE_DAYS.map((day) => {
            const isActive = day.id === activeDayId;
            const accent = DAY_ACCENTS[day.id] ?? '#d5ad61';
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
                className={`border flex flex-col justify-between overflow-hidden cursor-pointer transition-colors focus-visible:outline-none ${
                  isActive
                    ? 'forest-field border-[#d5ad61]'
                    : 'bg-[#f5efdf] border-[#cfc5aa] hover:border-[#b94f36]'
                }`}
              >
                <div className="p-6 space-y-4">
                  <div
                    className={`flex items-start justify-between gap-4 border-b pb-4 ${
                      isActive ? 'border-[#f5efdf]/18' : 'border-[#cfc5aa]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div
                        className={`text-xs tabular-nums ${
                          isActive ? 'text-[#f5efdf]/65' : 'text-[#667167]'
                        }`}
                      >
                        {day.dateLabel}
                      </div>
                      <h4
                        className={`text-2xl font-bold ${
                          isActive ? 'text-[#f5efdf]' : 'text-[#1a2921]'
                        }`}
                      >
                        {day.themeTitle}
                      </h4>
                    </div>
                    <span
                      className="text-3xl font-bold tabular-nums leading-none"
                      style={{ color: isActive ? accent : '#b94f36' }}
                    >
                      {day.dayNumber}
                    </span>
                  </div>

                  <p
                    className={`text-sm leading-[1.85] ${
                      isActive ? 'text-[#f5efdf]/85' : 'text-[#465349]'
                    }`}
                  >
                    {day.themeSummary}
                  </p>
                  <p
                    className={`text-xs leading-[1.8] ${
                      isActive ? 'text-[#f5efdf]/65' : 'text-[#667167]'
                    }`}
                  >
                    <span className={`font-bold ${isActive ? 'text-[#d5ad61]' : 'text-[#1a2921]'}`}>
                      اللي بنصوره:{' '}
                    </span>
                    {day.whatWeShoot}
                  </p>
                </div>

                <div
                  className={`px-6 py-4 border-t space-y-1 ${
                    isActive
                      ? 'bg-[#121b16]/65 border-[#f5efdf]/15'
                      : 'bg-[#e4dbc6]/75 border-[#cfc5aa]'
                  }`}
                >
                  <div
                    className="text-[11px] font-bold"
                    style={{ color: isActive ? '#d5ad61' : '#b94f36' }}
                  >
                    البث المباشر · {day.liveDuration}
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      isActive ? 'text-[#f5efdf]' : 'text-[#1a2921]'
                    }`}
                  >
                    {day.primaryDeliverable}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Day Storyboard + Shot List + Schedule */}
      <div className="space-y-6 border-t border-[#cfc5aa] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#1a2921]">
              ستوري بورد وجدول تشغيل: <span className="text-[#b94f36]">{activeDay.dateLabel}</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#667167]">
              اضغط على أي كادر جوه اللوحة المصوّرة عشان تفتحه لوحده بحجم كبير وتراجع تفاصيل التغطية.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#e4dbc6] border border-[#cfc5aa] p-1 no-print">
            {COVERAGE_DAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => setActiveDayId(day.id)}
                className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  day.id === activeDayId
                    ? 'bg-[#1a2921] text-[#d5ad61] font-semibold'
                    : 'text-[#465349] hover:text-[#1a2921]'
                }`}
              >
                يوم {day.dayNumber} · {day.themeTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Clickable 6-Frame Contact Sheet */}
        <div className="bg-[#f5efdf] border border-[#b94f36]/55 p-4 sm:p-6 space-y-4">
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#cfc5aa] pt-4 text-xs">
            <span className="text-[#465349]">{activeDay.storyboardCaption}</span>
            <span className="text-[#b94f36] font-bold">«{activeDay.copyHook}»</span>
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
              className="bg-[#f5efdf] border border-[#cfc5aa] hover:border-[#b94f36] flex flex-col justify-between overflow-hidden cursor-pointer transition-colors"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc5aa] pb-3">
                  <div>
                    <div className="text-[11px] text-[#667167]">{shot.time}</div>
                    <h4 className="text-sm font-bold text-[#1a2921] mt-0.5">{shot.framing}</h4>
                  </div>
                  <span className="text-xl font-bold text-[#b94f36] tabular-nums">
                    {String(shot.number).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-[1.8] text-[#465349]">
                  {shot.action}
                </p>
              </div>
              <div className="px-6 py-3 bg-[#e4dbc6]/75 border-t border-[#cfc5aa] text-[11px] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#667167]">المسؤول</span>
                  <span className="font-semibold text-[#1a2921]">{shot.owner}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#667167]">المُخرَج</span>
                  <span className="font-bold text-[#b94f36]">{shot.output}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#667167]">الصوت</span>
                  <span className="text-[#465349] text-left truncate">{shot.audio}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Daily Operational Schedule */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-base font-bold text-[#1a2921]">
              جدول اليوم التشغيلي (تقريبي لحين وصول البرنامج الفعلي)
            </h4>
            <span className="text-xs text-[#667167]">
              اعتماد القائد: ستوري وصور فورية 5 د · ريلز 20 د
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeDay.schedule.map((block, i) => (
              <div
                key={block.timeWindow}
                className="bg-[#f5efdf] border border-[#cfc5aa] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#cfc5aa] pb-2">
                  <span className="text-xs font-bold text-[#1a2921]">{block.timeWindow}</span>
                  <span className="text-[11px] font-bold text-[#b94f36] tabular-nums shrink-0">
                    {block.sla}
                  </span>
                </div>
                <div className="text-xs leading-relaxed text-[#465349]">
                  <span className="font-bold text-[#1a2921]">تصوير: </span>
                  {block.shoot}
                </div>
                <div className="text-xs leading-relaxed text-[#465349]">
                  <span className="font-bold text-[#b94f36]">نشر: </span>
                  {block.publish}
                </div>
                <div className="text-[11px] text-[#667167] tabular-nums">
                  مرحلة {String(i + 1).padStart(2, '0')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Media Team Org */}
      <div className="space-y-6 border-t border-[#cfc5aa] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-[#1a2921]">
              فريق الميديا <span className="text-[#b94f36]">(10–15 فرد)</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#667167]">
              توزيع الأدوار مع المعدات الأساسية وخطة البديل (Backup) وسرعة التسليم لكل دور.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyNaming}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#1a2921] border border-[#1a2921] text-[#d5ad61] hover:bg-[#24382d] cursor-pointer no-print transition-colors"
          >
            {copiedNaming ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span dir="ltr">{COVERAGE_META.fileNamingExample}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEDIA_TEAM_ROLES.map((item) => (
            <article
              key={item.id}
              className="bg-[#f5efdf] border border-[#cfc5aa] flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc5aa] pb-3">
                  <h4 className="text-base font-bold text-[#1a2921]">{item.role}</h4>
                  <span className="text-base font-bold text-[#b94f36] tabular-nums shrink-0 leading-none">
                    {item.headcount}
                  </span>
                </div>
                <p className="text-sm leading-[1.8] text-[#465349]">{item.mission}</p>
                <div className="text-xs leading-relaxed text-[#667167]">
                  <span className="font-bold text-[#1a2921]">المعدات: </span>
                  {item.gear}
                </div>
              </div>
              <div className="px-6 py-3.5 bg-[#e4dbc6]/75 border-t border-[#cfc5aa] space-y-1 text-xs">
                <div className="text-[#b94f36] font-bold">{item.sla}</div>
                <div className="text-[#465349] leading-relaxed">
                  <span className="font-bold text-[#1a2921]">البديل: </span>
                  {item.backupRule}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Live Broadcast Technical Plan (Forest Block) */}
      <div className="forest-field border border-[#d5ad61]/30 p-6 sm:p-8 space-y-8">
        <div className="space-y-1.5 border-b border-[#f5efdf]/15 pb-4">
          <h3 className="text-2xl font-bold text-[#f5efdf]">
            خطة البث المباشر <span className="text-[#d5ad61]">(يوميًا على مدار الـ3 أيام)</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#f5efdf]/70">
            بث يومي مركز ومستقر بمدة محسوبة مع خطة طوارئ واضحة لو ضعف الإنترنت.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COVERAGE_DAYS.map((day) => (
            <div
              key={`live-${day.id}`}
              className="bg-[#1a2921] border border-[#d5ad61]/40 p-6 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                <span className="text-[#f5efdf]/60">{day.dateLabel}</span>
                <span className="text-[#d5ad61] font-bold">{day.liveDuration}</span>
              </div>
              <h4 className="text-base font-bold text-[#f5efdf] pt-1">{day.liveTitle}</h4>
              <p className="text-xs sm:text-[13px] leading-[1.8] text-[#f5efdf]/75">{day.liveFocus}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 border-t border-[#f5efdf]/15 pt-6">
          {BROADCAST_TECH_SPECS.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <div className="text-xs font-bold text-[#d5ad61]">{spec.label}</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#f5efdf]/85">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Post-Event Deliverables & Pre-Event Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#cfc5aa] pt-10">
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-xl font-bold text-[#1a2921]">
            حزمة ما بعد الملتقى <span className="text-[#b94f36]">(D+1 إلى D+7)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POST_EVENT_DELIVERABLES.map((item) => (
              <article
                key={item.title}
                className="bg-[#f5efdf] border border-[#cfc5aa] p-5 space-y-2"
              >
                <div className="text-[11px] font-bold text-[#b94f36] tabular-nums">
                  {item.timing}
                </div>
                <h4 className="text-sm font-bold text-[#1a2921]">{item.title}</h4>
                <div className="text-[11px] text-[#667167]">{item.format}</div>
                <p className="text-xs leading-[1.8] text-[#465349]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 forest-field border border-[#d5ad61]/30 p-6 space-y-5 h-fit">
          <div className="flex items-center justify-between gap-2 border-b border-[#f5efdf]/18 pb-3">
            <h3 className="text-sm font-bold text-[#f5efdf]">محتاجين نحددهم قبل 3 فبراير</h3>
            <span className="text-xs font-bold text-[#d5ad61] tabular-nums">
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
                    className={`w-full text-right flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#1a2921] border-[#d5ad61]'
                        : 'bg-[#121b16]/70 border-[#f5efdf]/16 hover:border-[#d5ad61]/60'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#d5ad61] border-[#d5ad61] text-[#121b16]'
                          : 'border-[#f5efdf]/40 bg-transparent'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                    </span>
                    <span className="space-y-0.5 min-w-0">
                      <span
                        className={`block text-xs font-bold ${
                          checked ? 'text-[#f5efdf]/55 line-through' : 'text-[#f5efdf]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block text-[11px] text-[#f5efdf]/60 leading-relaxed">
                        {item.why} · <span className="text-[#d5ad61]">{item.owner}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <StoryboardLightbox
        state={lightbox}
        onChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};
