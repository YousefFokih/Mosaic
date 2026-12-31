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
    <div className="space-y-12">
      {/* View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc5aa] pb-6 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e4dbc6] border border-[#cfc5aa] p-1 max-w-full">
          {(
            [
              { id: 'compare', label: 'قبل / بعد التحويل' },
              { id: 'transformed', label: 'الديكور الكامل الجاهز' },
              { id: 'lighting', label: 'توزيع الأوكتا والـTubes' },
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
          اضغط على أي صورة للتكبير أثناء مراجعة التنفيذ
        </span>
      </div>

      {/* Main Visual Stage */}
      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <figure className="group border border-[#cfc5aa] bg-[#f5efdf] overflow-hidden">
            <div
              className="cursor-pointer bg-[#121b16] overflow-hidden"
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
                className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-5 space-y-1.5 border-t border-[#cfc5aa]">
              <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#1a2921]">
                <span>قبل · المكان الحقيقي الحالي</span>
                <Maximize2 className="w-4 h-4 text-[#667167]" />
              </div>
              <p className="text-xs text-[#465349] leading-relaxed">
                نفس القاعة الفعلية بالأرضية الملوّنة المقسّمة، الأعمدة الأربعة، والسقف الأبيض المنخفض.
              </p>
            </figcaption>
          </figure>

          <figure className="group border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
            <div
              className="cursor-pointer bg-[#121b16] overflow-hidden"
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
                className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-5 space-y-1.5 border-t border-[#f5efdf]/12">
              <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#d5ad61]">
                <span>بعد · الديكور المبني داخل نفس المكان</span>
                <Maximize2 className="w-4 h-4 text-[#d5ad61]" />
              </div>
              <p className="text-xs text-[#f5efdf]/75 leading-relaxed">
                تغطية السقف بقماش أسود مطفي + لف الأعمدة خيش وحبل + حيط خشب من مخزن المكان + حاجز مصنفر لقسم المقابل.
              </p>
            </figcaption>
          </figure>
        </div>
      )}

      {viewMode === 'transformed' && (
        <figure className="border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
          <div
            className="cursor-pointer bg-[#121b16]"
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
          <figcaption className="p-5 flex items-center justify-between gap-4 border-t border-[#f5efdf]/12 text-xs text-[#f5efdf]/80">
            <span>
              ملاحظة تنفيذية: تأكّد من نقل البنر المطبوع القديم والملصقات من ورا الحاجز المصنفر قبل التصوير عشان ما يظهرش أي خيال في الكادر.
            </span>
            <Maximize2 className="w-4 h-4 text-[#d5ad61] shrink-0" />
          </figcaption>
        </figure>
      )}

      {viewMode === 'lighting' && (
        <figure className="border border-[#b94f36] bg-[#1a2921] text-[#f5efdf] overflow-hidden">
          <div
            className="cursor-pointer bg-[#121b16]"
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
          <figcaption className="p-5 flex items-center justify-between gap-4 border-t border-[#f5efdf]/12 text-xs text-[#f5efdf]/80">
            <span>
              الـSetup العملي داخل نفس القاعة: أوكتا 120cm مع Grid جنب الستارة الفضية، أوكتا 90cm ورا الترابيزة موجه للحيط، و4 LED Tubes.
            </span>
            <Maximize2 className="w-4 h-4 text-[#d5ad61] shrink-0" />
          </figcaption>
        </figure>
      )}

      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-[#cfc5aa] pt-10">
          <div className="lg:col-span-7">
            <figure className="group border border-[#cfc5aa] bg-[#f5efdf] overflow-hidden">
              <div
                className="cursor-pointer bg-[#121b16] overflow-hidden"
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
                  className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-4 flex items-center justify-between gap-2 border-t border-[#cfc5aa] text-xs font-semibold text-[#1a2921]">
                <span>كواليس · توزيع الأوكتا والـ4 Tubes</span>
                <Maximize2 className="w-3.5 h-3.5 text-[#b94f36]" />
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-2xl font-bold text-[#1a2921]">
              مخطط الإضاءة <span className="text-[#b94f36]">القابل للتنفيذ</span>
            </h3>
            <p className="text-sm leading-[1.9] text-[#465349]">
              صمّمنا توزيع الإضاءة مخصوص على أبعاد القاعة المنخفضة والسقف المكسو بأسود عشان ما يحصلش أي تسريب ضوء على الأرضية الملوّنة. نفس الـSetup بيشتغل للـ7 حلقات وفيديوهات القادة — بتغيّر بس الكلفن ومستوى الإضاءة.
            </p>
            <div className="grid grid-cols-2 gap-5 pt-5 border-t border-[#cfc5aa] text-xs">
              <div>
                <div className="text-[#667167]">أوكتا رئيسي</div>
                <div className="text-[#1a2921] font-bold mt-1">120cm + Grid</div>
              </div>
              <div>
                <div className="text-[#667167]">أوكتا ثانوي</div>
                <div className="text-[#1a2921] font-bold mt-1">90cm (للظل والملء)</div>
              </div>
              <div>
                <div className="text-[#667167]">أنابيب إضاءة</div>
                <div className="text-[#1a2921] font-bold mt-1">4× LED Tubes (4ft)</div>
              </div>
              <div>
                <div className="text-[#667167]">إضاءة عملية</div>
                <div className="text-[#1a2921] font-bold mt-1">مصباح زيت نحاسي</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Room Photos Strip */}
      <div className="space-y-5 border-t border-[#cfc5aa] pt-10">
        <h3 className="text-lg font-bold text-[#1a2921]">
          صور خامات المكان الحقيقي اللي استغلّيناها في البناء
        </h3>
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
                  className="w-full h-40 object-cover block transition-transform duration-500 group-hover:scale-105"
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

      {/* Build Steps Sheet Grid + Free Existing Props */}
      <div className="space-y-8 border-t border-[#cfc5aa] pt-10">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#1a2921]">
            خطوات بناء الديكور <span className="text-[#b94f36]">عمليًا</span>
          </h3>
          <p className="text-sm text-[#667167]">
            6 مراحل مرتّبة (قماش + خشب فقط) لتحويل القاعة الفعلية إلى ورشة سينمائية بأقل تكلفة.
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
            توزيع الإضاءة الكامل <span className="text-[#b94f36]">(الأوكتا + الـ4 Tubes)</span>
          </h3>
          <p className="text-sm text-[#667167]">
            كل وحدة إضاءة موضّح مكانها وحرارة لونها ودورها وتدرّج تغييرها عبر الحلقات السبع.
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

        {/* Row 2: 4 LED Tubes + Practical Lamp */}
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
