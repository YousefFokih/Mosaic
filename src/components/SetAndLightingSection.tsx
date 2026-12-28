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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cfcaaa] pb-5 no-print">
        <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfcaaa] p-1 rounded-sm max-w-full">
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`min-h-[38px] sm:min-h-0 px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'compare'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#002263] hover:text-[#00113a]'
            }`}
          >
            قبل / بعد التحويل
          </button>
          <button
            type="button"
            onClick={() => setViewMode('transformed')}
            className={`min-h-[38px] sm:min-h-0 px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'transformed'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#002263] hover:text-[#00113a]'
            }`}
          >
            الديكور الكامل الجاهز
          </button>
          <button
            type="button"
            onClick={() => setViewMode('lighting')}
            className={`min-h-[38px] sm:min-h-0 px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'lighting'
                ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                : 'text-[#002263] hover:text-[#00113a]'
            }`}
          >
            توزيع الأوكتا والـTubes
          </button>
        </div>

        <span className="text-xs text-[#435375]">
          اضغط على أي صورة للتكبير أثناء مراجعة التنفيذ
        </span>
      </div>

      {/* Main Visual Stage */}
      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <figure className="space-y-3">
            <div
              className="relative group rounded-sm overflow-hidden border border-[#cfcaaa] bg-[#faf8eb] cursor-pointer"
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
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-4">
                <span className="text-xs font-medium text-[#f8f2bf]">قبل · المكان الحقيقي الحالي</span>
                <Maximize2 className="w-4 h-4 text-[#f8f2bf] opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <figcaption className="text-xs text-[#38496c] leading-relaxed">
              نفس القاعة الفعلية بالأرضية الملوّنة المقسّمة، الأعمدة الأربعة، والسقف الأبيض المنخفض.
            </figcaption>
          </figure>

          <figure className="space-y-3">
            <div
              className="relative group rounded-sm overflow-hidden border border-[#890304] bg-[#faf8eb] cursor-pointer"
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
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-4">
                <span className="text-xs font-semibold text-[#f8f2bf]">بعد · الديكور المبني داخل نفس المكان</span>
                <Maximize2 className="w-4 h-4 text-[#f8f2bf] opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <figcaption className="text-xs text-[#002263] leading-relaxed">
              تغطية السقف بقماش أسود مطفي + لف الأعمدة خيش وحبل + حيط خشب من مخزن المكان + حاجز مصنفر لقسم المقابل.
            </figcaption>
          </figure>
        </div>
      )}

      {viewMode === 'transformed' && (
        <figure className="space-y-3">
          <div
            className="relative group rounded-sm overflow-hidden border border-[#890304] bg-[#faf8eb] cursor-pointer"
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
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover block"
            />
            <div className="absolute bottom-4 left-4 bg-[#00113a]/80 p-2 rounded-sm text-[#f8f2bf]">
              <Maximize2 className="w-4 h-4" />
            </div>
          </div>
          <figcaption className="text-xs text-[#002263]">
            ملاحظة تنفيذية: تأكّد من نقل البنر المطبوع القديم والملصقات من ورا الحاجز المصنفر قبل التصوير عشان ما يظهرش أي خيال في الكادر.
          </figcaption>
        </figure>
      )}

      {viewMode === 'lighting' && (
        <figure className="space-y-3">
          <div
            className="relative group rounded-sm overflow-hidden border border-[#890304] bg-[#faf8eb] cursor-pointer"
            onClick={() =>
              setLightboxImage({
                src: GENERATED_ASSETS.setLightingRigBts,
                caption: 'توزيع الإضاءة العملي (كواليس التصوير): أوكتا 120cm بـGrid + أوكتا 90cm + 4 Tubes موزعة + مصباح عملي',
              })
            }
          >
            <img
              src={GENERATED_ASSETS.setLightingRigBts}
              alt="توزيع الأوكتا والأربع أنابيب LED داخل القاعة الحقيقية"
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover block"
            />
            <div className="absolute bottom-4 left-4 bg-[#00113a]/80 p-2 rounded-sm text-[#f8f2bf]">
              <Maximize2 className="w-4 h-4" />
            </div>
          </div>
          <figcaption className="text-xs text-[#002263]">
            الـSetup العملي داخل نفس القاعة: أوكتا 120cm مع Grid جنب الستارة الفضية، أوكتا 90cm ورا الترابيزة موجه للحيط، و4 LED Tubes (بارد خلف الفاصل، دافي تحت الترابيزة، Rim يمين، Kicker أرضي).
          </figcaption>
        </figure>
      )}

      {/* Always-visible BTS Lighting Strip when in Compare mode so crew sees both */}
      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-t border-[#cfcaaa] pt-8">
          <div className="lg:col-span-7">
            <div
              className="relative group rounded-sm overflow-hidden border border-[#cfcaaa] bg-[#faf8eb] cursor-pointer"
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
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-4">
                <span className="text-xs font-medium text-[#f8f2bf]">كواليس · توزيع الأوكتا والـ4 Tubes</span>
                <Maximize2 className="w-4 h-4 text-[#f8f2bf] opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-2xl text-[#00113a]">
              مخطط الإضاءة القابل للتنفيذ الفوري
            </h3>
            <p className="text-sm leading-[1.85] text-[#002263]">
              صمّمنا توزيع الإضاءة مخصوص على أبعاد القاعة المنخفضة والسقف المكسو بأسود عشان ما يحصلش أي تسريب ضوء على الأرضية الملوّنة. نفس الـSetup بيشتغل للـ7 حلقات وفيديوهات القادة — بتغيّر بس الكلفن ومستوى الإضاءة!
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#cfcaaa] text-xs">
              <div>
                <div className="text-[#435375]">أوكتا رئيسي</div>
                <div className="text-[#00113a] font-medium mt-0.5">120cm + Grid</div>
              </div>
              <div>
                <div className="text-[#435375]">أوكتا ثانوي</div>
                <div className="text-[#00113a] font-medium mt-0.5">90cm (للظل والملء)</div>
              </div>
              <div>
                <div className="text-[#435375]">أنابيب إضاءة</div>
                <div className="text-[#00113a] font-medium mt-0.5">4× LED Tubes (4ft)</div>
              </div>
              <div>
                <div className="text-[#435375]">إضاءة عملية</div>
                <div className="text-[#00113a] font-medium mt-0.5">مصباح زيت نحاسي</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Room Photos Strip (What we kept/reused) */}
      <div className="space-y-4 border-t border-[#cfcaaa] pt-8">
        <h3 className="text-sm font-semibold text-[#00113a]">
          صور خامات المكان الحقيقي اللي استغلّيناها في البناء
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {REAL_LOCATION_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="space-y-2 cursor-pointer group"
              onClick={() => setLightboxImage({ src: photo.src, caption: `${photo.label} — ${photo.note}` })}
            >
              <div className="overflow-hidden rounded-sm border border-[#cfcaaa] bg-[#faf8eb]">
                <img
                  src={photo.src}
                  alt={photo.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-32 object-cover group-hover:scale-[1.03] transition-transform duration-200 block"
                />
              </div>
              <figcaption className="text-xs leading-snug">
                <div className="text-[#00113a] font-medium">{photo.label}</div>
                <div className="text-[#435375] text-[11px] mt-0.5">{photo.note}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Step-by-step Build Guide + Free Existing Props */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#cfcaaa] pt-8">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-semibold text-[#00113a]">
            خطوات بناء الديكور عمليًا (قماش + خشب فقط)
          </h3>
          <div className="divide-y divide-[#d8d3b6] border-t border-b border-[#d8d3b6]">
            {ROOM_BUILD_STEPS.map((item) => (
              <div key={item.step} className="py-4 flex gap-4">
                <span className="font-mono text-xs text-[#890304] tabular-nums shrink-0 mt-1">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-[#00113a]">{item.title}</h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#002263]">{item.action}</p>
                  <p className="text-xs leading-relaxed text-[#435375]">{item.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm p-6 space-y-4 h-fit print-surface">
          <h3 className="text-sm font-semibold text-[#00113a]">
            خامات موجودة فعلًا في صور المكان (توفير ميزانية)
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#002263]">
            {FREE_EXISTING_PROPS.map((prop) => (
              <li key={prop} className="flex gap-2.5">
                <span className="text-[#890304] shrink-0">·</span>
                <span>{prop}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Lighting Fixtures Table */}
      <div className="space-y-4 border-t border-[#cfcaaa] pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-[#00113a]">
            جدول توزيع الإضاءة الكامل (الأوكتا + الـ4 Tubes + العملي)
          </h3>
          <span className="text-[11px] text-[#435375] lg:hidden no-print">
            اسحب الجدول أفقيًا لعرض باقي الأعمدة
          </span>
        </div>
        <div className="overflow-x-auto scroll-subtle border border-[#cfcaaa] rounded-sm">
          <table className="w-full text-right text-sm border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#e8e5c3] text-xs text-[#002263] border-b border-[#cfcaaa]">
                <th className="py-3 px-4 font-medium whitespace-nowrap">الوحدة</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">المكان داخل القاعة</th>
                <th className="py-3 px-4 font-medium whitespace-nowrap">الكلفن / الحرارة</th>
                <th className="py-3 px-4 font-medium">الدور البصري</th>
                <th className="py-3 px-4 font-medium">تغييرها عبر الحلقات</th>
              </tr>
            </thead>
            <tbody>
              {LIGHTING_RIG_SPECS.map((fx) => (
                <tr key={fx.id} className="border-b border-[#d8d3b6] last:border-b-0 bg-[#faf8eb] align-top">
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 font-medium text-[#00113a] text-xs">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/30"
                        style={{ backgroundColor: fx.colorDot }}
                        aria-hidden="true"
                      />
                      <span>{fx.name}</span>
                    </div>
                    <div className="font-mono text-[10.5px] text-[#435375] mt-1">{fx.id} · {fx.type}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed text-[#002263] max-w-[200px]">
                    {fx.position}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#00113a] max-w-[150px] tabular-nums">
                    {fx.kelvin}
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed text-[#002263] max-w-[200px]">
                    {fx.role}
                  </td>
                  <td className="py-3.5 px-4 text-xs leading-relaxed text-[#38496c] max-w-[200px]">
                    {fx.episodeChanges}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lightbox Modal for full-size crew inspection (safe-area aware) */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 h-[100dvh] overflow-y-auto flex items-center justify-center bg-black/92 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="max-w-5xl w-full flex flex-col gap-3 my-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#f8f2bf] truncate">{lightboxImage.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="إغلاق الصورة"
                className="min-h-[38px] px-3 bg-white/10 hover:bg-[#890304] text-[#f8f2bf] rounded-sm inline-flex items-center gap-1.5 text-xs shrink-0 transition-colors cursor-pointer"
              >
                <span>إغلاق</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[72dvh] object-contain rounded-sm border border-[#b6b08d] bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};
