import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  FREE_EXISTING_PROPS,
  GENERATED_ASSETS,
  LIGHTING_RIG_SPECS,
  REAL_LOCATION_PHOTOS,
  ROOM_BUILD_STEPS,
} from '../data/campaignData';

type SetViewMode = 'compare' | 'transformed' | 'lighting';

export const SetAndLightingSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<SetViewMode>('compare');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc9ac] pb-6 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfc9ac] p-1 rounded-sm max-w-full">
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'compare'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#0f172a]'
            }`}
          >
            قبل / بعد التحويل
          </button>
          <button
            type="button"
            onClick={() => setViewMode('transformed')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'transformed'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#0f172a]'
            }`}
          >
            الديكور الكامل الجاهز
          </button>
          <button
            type="button"
            onClick={() => setViewMode('lighting')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'lighting'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#334155] hover:text-[#0f172a]'
            }`}
          >
            توزيع الأوكتا والـTubes
          </button>
        </div>

        <span className="text-xs text-[#4b5563]">
          اضغط على أي صورة للتكبير أثناء مراجعة التنفيذ
        </span>
      </div>

      {/* Main Visual Stage — flat caption bars below photos, no gradients */}
      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <figure className="border border-[#cfc9ac] rounded-sm bg-[#faf8eb] overflow-hidden">
            <div
              className="cursor-pointer bg-[#0f172a]"
              onClick={() =>
                setLightboxImage({
                  src: REAL_LOCATION_PHOTOS[0].src,
                  caption: 'المكان الحقيقي قبل البناء — احتفظنا بالأرضية الملوّنة والأخشاب والسلّم والستارة الفضية',
                })
              }
            >
              <img
                src={REAL_LOCATION_PHOTOS[0].src}
                alt="صورة القاعة الحقيقية قبل بناء الديكور"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
            </div>
            <figcaption className="p-4 space-y-1 border-t border-[#cfc9ac]">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0f172a]">
                <span>قبل · المكان الحقيقي الحالي</span>
                <Maximize2 className="w-3.5 h-3.5 text-[#890304]" />
              </div>
              <p className="text-xs text-[#4b5563] leading-relaxed">
                نفس القاعة الفعلية بالأرضية الملوّنة المقسّمة، الأعمدة الأربعة، والسقف الأبيض المنخفض.
              </p>
            </figcaption>
          </figure>

          <figure className="border border-[#890304] rounded-sm bg-[#faf8eb] overflow-hidden">
            <div
              className="cursor-pointer bg-[#0f172a]"
              onClick={() =>
                setLightboxImage({
                  src: GENERATED_ASSETS.setTransformedWide,
                  caption: 'بعد البناء — نفس القاعة بعد تغطية السقف بالأسود ولف الأعمدة بالخيش وبناء حيط الخشب والحاجز المصنفر',
                })
              }
            >
              <img
                src={GENERATED_ASSETS.setTransformedWide}
                alt="تصميم الديكور الكامل المبني داخل القاعة الحقيقية"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
            </div>
            <figcaption className="p-4 space-y-1 border-t border-[#cfc9ac]">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#890304]">
                <span>بعد · الديكور المبني داخل نفس المكان</span>
                <Maximize2 className="w-3.5 h-3.5 text-[#890304]" />
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                تغطية السقف بقماش أسود مطفي + لف الأعمدة خيش وحبل + حيط خشب من مخزن المكان + حاجز مصنفر لقسم المقابل.
              </p>
            </figcaption>
          </figure>
        </div>
      )}

      {viewMode === 'transformed' && (
        <figure className="border border-[#890304] rounded-sm bg-[#faf8eb] overflow-hidden">
          <div
            className="cursor-pointer bg-[#0f172a]"
            onClick={() =>
              setLightboxImage({
                src: GENERATED_ASSETS.setTransformedWide,
                caption: 'الديكور النهائي الجاهز للتصوير داخل القاعة الحقيقية',
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setTransformedWide}
              alt="منظر كامل للديكور النهائي داخل القاعة"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover block"
            />
          </div>
          <figcaption className="p-4 flex items-center justify-between gap-4 border-t border-[#cfc9ac] text-xs text-[#334155]">
            <span>
              ملاحظة تنفيذية: تأكّد من نقل البنر المطبوع القديم والملصقات من ورا الحاجز المصنفر قبل التصوير عشان ما يظهرش أي خيال في الكادر.
            </span>
            <Maximize2 className="w-4 h-4 text-[#890304] shrink-0" />
          </figcaption>
        </figure>
      )}

      {viewMode === 'lighting' && (
        <figure className="border border-[#890304] rounded-sm bg-[#faf8eb] overflow-hidden">
          <div
            className="cursor-pointer bg-[#0f172a]"
            onClick={() =>
              setLightboxImage({
                src: GENERATED_ASSETS.setLightingRigBts,
                caption: 'توزيع الإضاءة العملي: أوكتا 120cm بـGrid + أوكتا 90cm + 4 Tubes موزعة + مصباح عملي',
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
          <figcaption className="p-4 flex items-center justify-between gap-4 border-t border-[#cfc9ac] text-xs text-[#334155]">
            <span>
              الـSetup العملي داخل نفس القاعة: أوكتا 120cm مع Grid جنب الستارة الفضية، أوكتا 90cm ورا الترابيزة موجه للحيط، و4 LED Tubes.
            </span>
            <Maximize2 className="w-4 h-4 text-[#890304] shrink-0" />
          </figcaption>
        </figure>
      )}

      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-t border-[#cfc9ac] pt-8">
          <div className="lg:col-span-7">
            <figure className="border border-[#cfc9ac] rounded-sm bg-[#faf8eb] overflow-hidden">
              <div
                className="cursor-pointer bg-[#0f172a]"
                onClick={() =>
                  setLightboxImage({
                    src: GENERATED_ASSETS.setLightingRigBts,
                    caption: 'توزيع الأوكتا والـ4 Tubes العملي داخل القاعة',
                  })
                }
              >
                <img
                  src={GENERATED_ASSETS.setLightingRigBts}
                  alt="لقطة كواليس توزيع الأوكتا والـ4 Tubes داخل الورشة"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover block"
                />
              </div>
              <figcaption className="p-4 flex items-center justify-between gap-2 border-t border-[#cfc9ac] text-xs font-medium text-[#0f172a]">
                <span>كواليس · توزيع الأوكتا والـ4 Tubes</span>
                <Maximize2 className="w-3.5 h-3.5 text-[#890304]" />
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-[#0f172a]">
              مخطط الإضاءة القابل للتنفيذ الفوري
            </h3>
            <p className="text-sm leading-[1.85] text-[#334155]">
              صمّمنا توزيع الإضاءة مخصوص على أبعاد القاعة المنخفضة والسقف المكسو بأسود عشان ما يحصلش أي تسريب ضوء على الأرضية الملوّنة. نفس الـSetup بيشتغل للـ7 حلقات وفيديوهات القادة — بتغيّر بس الكلفن ومستوى الإضاءة.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#cfc9ac] text-xs">
              <div>
                <div className="text-[#4b5563]">أوكتا رئيسي</div>
                <div className="text-[#0f172a] font-semibold mt-1">120cm + Grid</div>
              </div>
              <div>
                <div className="text-[#4b5563]">أوكتا ثانوي</div>
                <div className="text-[#0f172a] font-semibold mt-1">90cm (للظل والملء)</div>
              </div>
              <div>
                <div className="text-[#4b5563]">أنابيب إضاءة</div>
                <div className="text-[#0f172a] font-semibold mt-1">4× LED Tubes (4ft)</div>
              </div>
              <div>
                <div className="text-[#4b5563]">إضاءة عملية</div>
                <div className="text-[#0f172a] font-semibold mt-1">مصباح زيت نحاسي</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Room Photos Strip */}
      <div className="space-y-4 border-t border-[#cfc9ac] pt-8">
        <h3 className="text-base font-bold text-[#0f172a]">
          صور خامات المكان الحقيقي اللي استغلّيناها في البناء
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {REAL_LOCATION_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="space-y-2 cursor-pointer"
              onClick={() => setLightboxImage({ src: photo.src, caption: `${photo.label} — ${photo.note}` })}
            >
              <div className="overflow-hidden rounded-sm border border-[#cfc9ac] bg-[#faf8eb]">
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover block"
                />
              </div>
              <figcaption className="text-xs leading-snug">
                <div className="text-[#0f172a] font-semibold">{photo.label}</div>
                <div className="text-[#4b5563] text-[11px] mt-0.5">{photo.note}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Modern Architectural Build Sheet Grid + Free Existing Props */}
      <div className="space-y-8 border-t border-[#cfc9ac] pt-8">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#0f172a]">
            خطوات بناء الديكور عمليًا (قماش + خشب فقط)
          </h3>
          <p className="text-xs sm:text-sm text-[#4b5563]">
            6 مراحل مرتّبة لتحويل القاعة الفعلية إلى ورشة سينمائية بأقل تكلفة وبمواد متاحة في المكان.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOM_BUILD_STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-4">
                  <h4 className="text-base font-bold text-[#0f172a] leading-snug">
                    {item.title}
                  </h4>
                  <span className="text-2xl font-bold text-[#890304] leading-none tabular-nums shrink-0">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#4b5563]">التنفيذ العملي</div>
                  <p className="text-sm leading-[1.8] text-[#334155]">{item.action}</p>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#e8e5c3] border-t border-[#cfc9ac] space-y-1">
                <div className="text-[11px] font-semibold text-[#890304]">ليه ده بيفرق؟</div>
                <p className="text-xs leading-[1.75] text-[#334155]">{item.why}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-[#e8e5c3] border border-[#cfc9ac] rounded-sm p-6 space-y-4 print-surface">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#cfc9ac] pb-3">
            <h4 className="text-sm font-bold text-[#0f172a]">
              خامات موجودة فعلًا في صور المكان (توفير ميزانية)
            </h4>
            <span className="text-xs text-[#4b5563] tabular-nums">
              {FREE_EXISTING_PROPS.length} عناصر جاهزة
            </span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
            {FREE_EXISTING_PROPS.map((prop, i) => (
              <li
                key={prop}
                className={`flex gap-3 items-start ${
                  i === FREE_EXISTING_PROPS.length - 1
                    ? 'md:col-span-2 bg-[#faf8eb] border border-[#b4ad8b] rounded-sm p-4 text-[#0f172a]'
                    : ''
                }`}
              >
                <span className="text-xs font-bold text-[#890304] tabular-nums shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{prop}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modern Lighting Plot Spec Grid (replaces plain Word-style table) */}
      <div className="space-y-6 border-t border-[#cfc9ac] pt-8">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#0f172a]">
            توزيع الإضاءة الكامل (الأوكتا + الـ4 Tubes + العملي)
          </h3>
          <p className="text-xs sm:text-sm text-[#4b5563]">
            كل وحدة إضاءة موضّح مكانها وحرارة لونها ودورها وتدرّج تغييرها عبر الحلقات السبع.
          </p>
        </div>

        {/* Row 1: Primary Octa Key & Fill Units */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIGHTING_RIG_SPECS.slice(0, 2).map((fx) => (
            <article
              key={fx.id}
              className="bg-[#faf8eb] border border-[#890304] rounded-sm flex flex-col justify-between overflow-hidden print-surface"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-4">
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-[#0f172a]">{fx.name}</h4>
                    <div className="text-xs text-[#4b5563]">{fx.type}</div>
                  </div>
                  <span className="bg-[#890304] text-[#f8f2bf] px-3 py-1 text-xs font-bold rounded-sm tabular-nums shrink-0">
                    {fx.id}
                  </span>
                </div>

                <dl className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">المكان داخل القاعة</dt>
                    <dd className="text-[#0f172a] mt-0.5">{fx.position}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">الكلفن / الحرارة</dt>
                    <dd className="font-semibold text-[#890304] tabular-nums mt-0.5">{fx.kelvin}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">الدور البصري</dt>
                    <dd className="text-[#334155] mt-0.5">{fx.role}</dd>
                  </div>
                </dl>
              </div>

              <div className="px-6 py-4 bg-[#e8e5c3] border-t border-[#cfc9ac] space-y-1">
                <div className="text-[11px] font-semibold text-[#0f172a]">تغييرها عبر الحلقات</div>
                <p className="text-xs leading-[1.7] text-[#334155]">{fx.episodeChanges}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: 4 LED Tubes + Practical Lamp */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIGHTING_RIG_SPECS.slice(2).map((fx, i) => (
            <article
              key={fx.id}
              className={`bg-[#faf8eb] border border-[#cfc9ac] rounded-sm flex flex-col justify-between overflow-hidden print-surface ${
                i === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#cfc9ac] pb-4">
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#0f172a] leading-snug">{fx.name}</h4>
                    <div className="text-[11px] text-[#4b5563]">{fx.type}</div>
                  </div>
                  <span className="bg-[#0f172a] text-[#f8f2bf] px-2.5 py-1 text-[11px] font-bold rounded-sm tabular-nums shrink-0">
                    {fx.id}
                  </span>
                </div>

                <dl className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">المكان</dt>
                    <dd className="text-[#0f172a] mt-0.5">{fx.position}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">الكلفن</dt>
                    <dd className="font-semibold text-[#890304] tabular-nums mt-0.5">{fx.kelvin}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold text-[#4b5563]">الدور البصري</dt>
                    <dd className="text-[#334155] mt-0.5">{fx.role}</dd>
                  </div>
                </dl>
              </div>

              <div className="px-6 py-4 bg-[#e8e5c3] border-t border-[#cfc9ac] space-y-1">
                <div className="text-[11px] font-semibold text-[#0f172a]">تغييرها عبر الحلقات</div>
                <p className="text-xs leading-[1.7] text-[#334155]">{fx.episodeChanges}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Flat Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 h-[100dvh] overflow-y-auto flex items-center justify-center bg-[#0f172a]/95 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="max-w-5xl w-full flex flex-col gap-4 my-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#f8f2bf] truncate">{lightboxImage.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="إغلاق الصورة"
                className="min-h-[38px] px-4 bg-[#890304] hover:bg-[#6d0203] text-[#f8f2bf] rounded-sm inline-flex items-center gap-2 text-xs font-semibold shrink-0 cursor-pointer"
              >
                <span>إغلاق</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[72dvh] object-contain rounded-sm border border-[#cfc9ac] bg-[#0f172a]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
