import React, { useState } from 'react';
import { Maximize2, Sparkles, X } from 'lucide-react';
import {
  CREATIVE_DECOR_EXTRAS,
  FREE_EXISTING_PROPS,
  GENERATED_ASSETS,
  LIGHTING_RIG_SPECS,
  REAL_LOCATION_PHOTOS,
  ROOM_BUILD_STEPS,
  TABLE_PROP_CHECKLIST,
} from '../data/campaignData';
import { DECOR_ANGLES_GALLERY } from '../data/campaignMedia';

type SetViewMode = 'compare' | 'angles' | 'lighting';

export const SetAndLightingSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<SetViewMode>('compare');
  const [activeAngleIdx, setActiveAngleIdx] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  const selectedAngle = DECOR_ANGLES_GALLERY[activeAngleIdx] ?? DECOR_ANGLES_GALLERY[0];

  return (
    <div className="space-y-12">
      {/* View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc5aa] pb-6 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e4dbc6] border border-[#cfc5aa] p-1 max-w-full">
          {(
            [
              { id: 'compare', label: 'قبل / بعد التحويل' },
              { id: 'angles', label: 'زوايا الديكور الـ5' },
              { id: 'lighting', label: 'توزيع الإضاءة والأوكتا' },
            ] as { id: SetViewMode; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                viewMode === tab.id
                  ? 'bg-[#1a2921] text-[#d5ad61] font-semibold'
                  : 'text-[#465349] hover:text-[#1a2921]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-[#667167]">
          اضغط على أي صورة للتكبير أثناء مراجعة التنفيذ داخل القاعة
        </span>
      </div>

      {/* Main Visual Stage */}
      {viewMode === 'compare' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <figure className="group border border-[#cfc5aa] bg-[#f5efdf] overflow-hidden">
              <div
                className="cursor-pointer bg-[#121b16] overflow-hidden"
                onClick={() =>
                  setLightboxImage({
                    src: REAL_LOCATION_PHOTOS[0].src,
                    caption: 'المكان الحقيقي قبل البناء — احتفظنا بالأرضية الملوّنة والأعمدة الأربعة والدولاب والأخشاب',
                  })
                }
              >
                <img
                  src={REAL_LOCATION_PHOTOS[0].src}
                  alt="صورة القاعة الحقيقية قبل بناء الديكور"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-5 space-y-1.5 border-t border-[#cfc5aa]">
                <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#1a2921]">
                  <span>قبل · المكان الحقيقي الحالي</span>
                  <Maximize2 className="w-4 h-4 text-[#667167]" />
                </div>
                <p className="text-xs text-[#465349] leading-relaxed">
                  الأرضية الملوّنة المقسّمة، الأعمدة الأربعة بألوانها الفاقعة، والسقف الأبيض المنخفض.
                </p>
              </figcaption>
            </figure>

            <figure className="group border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
              <div
                className="cursor-pointer bg-[#121b16] overflow-hidden"
                onClick={() =>
                  setLightboxImage({
                    src: GENERATED_ASSETS.setTransformedWide,
                    caption: 'بعد البناء — الديكور الجديد لورشة «مين الخامس؟»: سقف أسود مكشكش، أعمدة خيش وحبل، شق نهار بارد، وفانوس نحاسي',
                  })
                }
              >
                <img
                  src={GENERATED_ASSETS.setTransformedWide}
                  alt="الديكور الجديد الكامل داخل نفس القاعة"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-5 space-y-1.5 border-t border-[#f5efdf]/12">
                <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#d5ad61]">
                  <span>بعد · ورشة «مين الخامس؟» الجديدة</span>
                  <Maximize2 className="w-4 h-4 text-[#d5ad61]" />
                </div>
                <p className="text-xs text-[#f5efdf]/75 leading-relaxed">
                  سقف قماش أسود مكشكش + أعمدة خيش وحبل + حيط ألواح خشب بشق نهار بارد + ترابيزة الخيش بالفانوس والدفتر والصورة.
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Mini 5-angle strip directly visible in compare view */}
          <div className="space-y-4 border-t border-[#cfc5aa] pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-[#1a2921]">
                كل زوايا الديكور الجديد <span className="text-[#b94f36]">(5 لقطات مرجعية)</span>
              </h3>
              <button
                type="button"
                onClick={() => setViewMode('angles')}
                className="text-xs font-bold text-[#b94f36] hover:text-[#973d28] cursor-pointer no-print"
              >
                استعراض الزوايا بالحجم الكبير ←
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {DECOR_ANGLES_GALLERY.map((angle, idx) => (
                <figure
                  key={angle.id}
                  className="group bg-[#f5efdf] border border-[#cfc5aa] hover:border-[#b94f36] overflow-hidden cursor-pointer transition-colors"
                  onClick={() => setLightboxImage({ src: angle.src, caption: `${angle.label} (${angle.cameraStation}) — ${angle.caption}` })}
                >
                  <div className="aspect-video bg-[#121b16] overflow-hidden">
                    <img
                      src={angle.src}
                      alt={angle.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-2.5 space-y-0.5">
                    <div className="text-[11px] font-bold text-[#1a2921] truncate group-hover:text-[#b94f36]">
                      {idx + 1}. {angle.label}
                    </div>
                    <div className="text-[10px] text-[#667167] tabular-nums">{angle.cameraStation}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}

      {viewMode === 'angles' && (
        <div className="space-y-6">
          {/* Interactive Hero Angle Switcher */}
          <div className="flex flex-wrap gap-2 no-print">
            {DECOR_ANGLES_GALLERY.map((angle, idx) => (
              <button
                key={angle.id}
                type="button"
                onClick={() => setActiveAngleIdx(idx)}
                className={`min-h-[38px] px-3.5 py-2 text-xs border whitespace-nowrap cursor-pointer transition-colors ${
                  idx === activeAngleIdx
                    ? 'bg-[#1a2921] text-[#d5ad61] border-[#1a2921] font-semibold'
                    : 'bg-[#f5efdf] text-[#465349] border-[#cfc5aa] hover:border-[#b94f36]'
                }`}
              >
                {idx + 1}. {angle.label}
              </button>
            ))}
          </div>

          <figure className="border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
            <div
              className="cursor-pointer bg-[#121b16]"
              onClick={() =>
                setLightboxImage({
                  src: selectedAngle.src,
                  caption: `${selectedAngle.label} (${selectedAngle.cameraStation}) — ${selectedAngle.caption}`,
                })
              }
            >
              <img
                src={selectedAngle.src}
                alt={selectedAngle.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
            </div>
            <figcaption className="p-5 sm:p-6 space-y-2 border-t border-[#f5efdf]/12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-bold text-[#d5ad61]">{selectedAngle.label}</span>
                <span className="text-xs font-semibold bg-[#121b16] border border-[#d5ad61]/40 text-[#d5ad61] px-2.5 py-1 tabular-nums">
                  {selectedAngle.cameraStation}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#f5efdf]/85 leading-relaxed">
                {selectedAngle.caption}
              </p>
              <p className="text-xs text-[#f5efdf]/65 leading-relaxed">
                <strong className="text-[#d5ad61]">وظيفتها الدرامية: </strong>
                {selectedAngle.detail}
              </p>
            </figcaption>
          </figure>
        </div>
      )}

      {viewMode === 'lighting' && (
        <figure className="border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
          <div
            className="cursor-pointer bg-[#121b16]"
            onClick={() =>
              setLightboxImage({
                src: GENERATED_ASSETS.setLightingRigBts,
                caption: 'مرجع توزيع الأوكتا 120cm والـ90cm والـ4 Tubes داخل القاعة الفعلية',
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setLightingRigBts}
              alt="توزيع الأوكتا والأربع أنابيب LED داخل القاعة الحقيقية"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover block"
            />
          </div>
          <figcaption className="p-5 flex items-center justify-between gap-4 border-t border-[#f5efdf]/12 text-xs text-[#f5efdf]/80">
            <span>
              التوازن المثبت: White Balance ثابت على <strong>3800K</strong> · شق النهار العلوي <strong>5600K</strong> (أزرق هادي) · الفانوس النحاسي <strong>2200K</strong> (كهرمان دافي).
            </span>
            <Maximize2 className="w-4 h-4 text-[#d5ad61] shrink-0" />
          </figcaption>
        </figure>
      )}

      {/* Table Props Checklist (New Hero Feature) */}
      <div className="space-y-6 border-t border-[#cfc5aa] pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-[#1a2921]">
              إكسسوارات الترابيزة الرئيسية <span className="text-[#b94f36]">«مين الخامس؟»</span>
            </h3>
            <p className="text-sm text-[#667167]">
              الست قطع الثابتة اللي بتتحرك حواليهم كل الحلقات السبع — مع ملاحظات استمرارية مهمة قبل التصوير.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TABLE_PROP_CHECKLIST.map((prop, idx) => (
            <article key={prop.item} className="bg-[#f5efdf] border border-[#cfc5aa] p-5 space-y-2.5 print-surface">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-bold text-[#1a2921]">{prop.item}</h4>
                <span className="text-xs font-bold text-[#b94f36] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-xs leading-[1.8] text-[#465349]">{prop.note}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Creative Extras for Decor & Shooting */}
      <div className="forest-field border border-[#d5ad61]/30 p-6 sm:p-8 space-y-6 print-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5efdf]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#d5ad61]" />
            <h3 className="text-xl font-bold text-[#f5efdf]">
              إضافات وحِيل إبداعية للديكور والتصوير
            </h3>
          </div>
          <span className="text-xs text-[#d5ad61] font-semibold">
            بتكلفة صفر أو شبه صفر
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CREATIVE_DECOR_EXTRAS.map((tip) => (
            <article key={tip.title} className="bg-[#1a2921] border border-[#f5efdf]/14 p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#f5efdf]">{tip.title}</h4>
                <span className="text-[10px] font-bold bg-[#d5ad61]/15 border border-[#d5ad61]/40 text-[#d5ad61] px-2 py-0.5 shrink-0">
                  {tip.tag}
                </span>
              </div>
              <p className="text-xs leading-[1.85] text-[#f5efdf]/75">{tip.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Build Steps Sheet Grid + Free Existing Props */}
      <div className="space-y-8 border-t border-[#cfc5aa] pt-10">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#1a2921]">
            خطوات بناء الديكور الجديد <span className="text-[#b94f36]">عمليًا</span>
          </h3>
          <p className="text-sm text-[#667167]">
            6 مراحل مرتّبة لتحويل القاعة الفعلية إلى ورشة «مين الخامس؟» بأقل تكلفة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOM_BUILD_STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-[#f5efdf] border border-[#cfc5aa] flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc5aa] pb-4">
                  <h4 className="text-base font-bold text-[#1a2921] leading-snug">
                    {item.title}
                  </h4>
                  <span className="text-2xl font-bold text-[#b94f36] leading-none tabular-nums shrink-0">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#667167]">التنفيذ العملي</div>
                  <p className="text-sm leading-[1.85] text-[#465349]">{item.action}</p>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#e4dbc6]/75 border-t border-[#cfc5aa] space-y-1">
                <div className="text-[11px] font-bold text-[#b94f36]">ليه ده بيفرق؟</div>
                <p className="text-xs leading-[1.75] text-[#1a2921]">{item.why}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Existing Room Photos Strip */}
        <div className="space-y-4 pt-2">
          <h4 className="text-base font-bold text-[#1a2921]">
            صور خامات المكان الحقيقي اللي استغلّيناها في البناء
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {REAL_LOCATION_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="group space-y-2.5 cursor-pointer"
                onClick={() => setLightboxImage({ src: photo.src, caption: `${photo.label} — ${photo.note}` })}
              >
                <div className="overflow-hidden border border-[#cfc5aa] bg-[#121b16]">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-36 object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="text-xs leading-snug">
                  <div className="text-[#1a2921] font-bold group-hover:text-[#b94f36] transition-colors">
                    {photo.label}
                  </div>
                  <div className="text-[#667167] text-[11px] mt-0.5">{photo.note}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="forest-field p-6 sm:p-8 space-y-5 print-surface">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f5efdf]/18 pb-4">
            <h4 className="text-base font-bold text-[#f5efdf]">
              خامات موجودة فعلًا في صور المكان (توفير ميزانية)
            </h4>
            <span className="text-xs text-[#d5ad61] font-semibold tabular-nums">
              {FREE_EXISTING_PROPS.length} عناصر جاهزة
            </span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px] leading-relaxed text-[#f5efdf]/80">
            {FREE_EXISTING_PROPS.map((prop, i) => (
              <li
                key={prop}
                className={`flex gap-3 items-start ${
                  i === FREE_EXISTING_PROPS.length - 1
                    ? 'md:col-span-2 bg-[#1a2921] border border-[#d5ad61]/35 p-4 text-[#f5efdf]'
                    : ''
                }`}
              >
                <span className="text-xs font-bold text-[#d5ad61] tabular-nums shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{prop}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lighting Plot Spec Grid */}
      <div className="space-y-6 border-t border-[#cfc5aa] pt-10">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#1a2921]">
            توزيع الإضاءة الكامل <span className="text-[#b94f36]">(شق النهار + الباب + الفانوس + الـ4 Tubes)</span>
          </h3>
          <p className="text-sm text-[#667167]">
            نفس التوزيع بيشتغل للـ7 حلقات — بتغيّر بس قوة الفانوس وأوكتا الباب في ح6 وح7.
          </p>
        </div>

        {/* Row 1: Primary Octa Units */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIGHTING_RIG_SPECS.slice(0, 2).map((fx) => (
            <article
              key={fx.id}
              className="forest-field border border-[#d5ad61]/35 flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-[#f5efdf]/15 pb-4">
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-[#f5efdf]">{fx.name}</h4>
                    <div className="text-xs text-[#f5efdf]/60">{fx.type}</div>
                  </div>
                  <span className="bg-[#d5ad61] text-[#121b16] px-3 py-1 text-xs font-bold tabular-nums shrink-0">
                    {fx.id}
                  </span>
                </div>

                <dl className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-medium text-[#f5efdf]/55">المكان داخل القاعة</dt>
                    <dd className="text-[#f5efdf] mt-0.5">{fx.position}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#f5efdf]/55">الكلفن / الحرارة</dt>
                    <dd className="font-bold text-[#d5ad61] tabular-nums mt-0.5">{fx.kelvin}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#f5efdf]/55">الدور البصري</dt>
                    <dd className="text-[#f5efdf]/80 mt-0.5">{fx.role}</dd>
                  </div>
                </dl>
              </div>

              <div className="px-6 py-4 bg-[#121b16]/65 border-t border-[#f5efdf]/14 space-y-1">
                <div className="text-[11px] font-semibold text-[#d5ad61]">تغييرها عبر الحلقات</div>
                <p className="text-xs leading-[1.7] text-[#f5efdf]/75">{fx.episodeChanges}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: 4 LED Tubes + Practical Hurricane Lantern */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIGHTING_RIG_SPECS.slice(2).map((fx, i) => (
            <article
              key={fx.id}
              className={`bg-[#f5efdf] border border-[#cfc5aa] flex flex-col justify-between overflow-hidden print-surface ${
                i === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc5aa] pb-4">
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#1a2921] leading-snug">{fx.name}</h4>
                    <div className="text-[11px] text-[#667167]">{fx.type}</div>
                  </div>
                  <span className="bg-[#1a2921] text-[#d5ad61] px-2.5 py-1 text-[11px] font-bold tabular-nums shrink-0">
                    {fx.id}
                  </span>
                </div>

                <dl className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-medium text-[#667167]">المكان</dt>
                    <dd className="text-[#1a2921] mt-0.5">{fx.position}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#667167]">الكلفن</dt>
                    <dd className="font-bold text-[#b94f36] tabular-nums mt-0.5">{fx.kelvin}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#667167]">الدور البصري</dt>
                    <dd className="text-[#465349] mt-0.5">{fx.role}</dd>
                  </div>
                </dl>
              </div>

              <div className="px-6 py-4 bg-[#e4dbc6]/70 border-t border-[#cfc5aa] space-y-1">
                <div className="text-[11px] font-semibold text-[#1a2921]">تغييرها عبر الحلقات</div>
                <p className="text-xs leading-[1.7] text-[#465349]">{fx.episodeChanges}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 h-[100dvh] overflow-y-auto flex items-center justify-center bg-[#121b16]/95 backdrop-blur-sm p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="max-w-5xl w-full flex flex-col gap-4 my-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#f5efdf] truncate">{lightboxImage.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="إغلاق الصورة"
                className="min-h-[38px] px-4 bg-[#d5ad61] hover:bg-[#e5c47c] text-[#121b16] inline-flex items-center gap-2 text-xs font-semibold shrink-0 cursor-pointer"
              >
                <span>إغلاق</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[72dvh] object-contain border border-[#f5efdf]/25 bg-[#121b16]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
