import { type ReactNode, useEffect, useState } from 'react';
import { AppNav } from './AppNav';
import { Dashboard } from './Dashboard';
import { SearchPalette } from './SearchPalette';
import { SetMode } from './SetMode';
import { ArrowIcon, EditorialLabel, GuideHeroBanner, MosaicMark } from './MosaicMark';
import { VIEWS, ViewId, isGuideHash, viewForHash } from '../lib/nav';
import { ArrowUp, Check, Copy } from 'lucide-react';
import {
  ALL_HOOKS_AND_CTA,
  CAMPAIGN_META,
  CAMERA_ANGLES,
  CHARACTERS,
  EPISODE_1_SCRIPT,
  EPISODE_7_SCRIPT,
  EPISODES,
  ICONIC_POSTER_SPEC,
  PRODUCTION_RULES,
  SEVEN_LEADERS_FILM,
  TWENTY_LEADERS_FILM,
  VOICE_PROGRESSION,
} from '../data/campaignData';
import {
  HERO_BANNERS,
  ICONIC_FINAL_POSTER,
  LEADERS_POSTERS,
  STORY_VISUALS,
} from '../data/campaignMedia';
import {
  HeroFrameVisual,
  TwentyLeadersRingSvg,
  WorkshopFloorplanSvg,
} from './DiagramVisuals';
import { SetAndLightingSection } from './SetAndLightingSection';
import { EpisodeShowcase } from './EpisodeShowcase';
import { StoryboardSection } from './StoryboardSection';
import { ScriptTable } from './ScriptTable';
import { ExportModal } from './ExportModal';
import { ThreeDayCoverageSection } from './ThreeDayCoverageSection';
import { COVERAGE_MEDIA, COVERAGE_META } from '../data/coverageData';

function View({ id, view, children }: { id: ViewId; view: ViewId; children: ReactNode }) {
  return <div className={view === id ? 'block' : 'hidden print:block'}>{children}</div>;
}

const MATERIAL_ACCENTS = ['#d8ad59', '#b8c2bd', '#bd7654', '#9b7650', '#cfc5aa', '#89906a', '#a2a097'];

export function ProductionGuide() {
  const [revealSecrets, setRevealSecrets] = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const [activeLeaderTab, setActiveLeaderTab] = useState<'seven' | 'twenty'>('seven');
  const [activeScriptTab, setActiveScriptTab] = useState<'ep1' | 'ep7'>('ep1');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [view, setView] = useState<ViewId>(() => viewForHash(window.location.hash));
  const [searchOpen, setSearchOpen] = useState(false);
  const [setModeBoard, setSetModeBoard] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => {
      const anchor = window.location.hash.slice(1);
      if (!isGuideHash(anchor)) return;
      setView(viewForHash(anchor));
      window.setTimeout(() => {
        const primary = VIEWS.some((v) => v.anchor === anchor);
        const el = primary ? null : document.getElementById(anchor);
        if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      }, 0);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onPrint = () =>
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    window.addEventListener('beforeprint', onPrint);
    if (window.location.hash) onHash();
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('beforeprint', onPrint);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleCopy = async (text: string, key: string, successText: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(successText);
      window.setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1800);
    } catch {
      showToast('تعذر النسخ التلقائي.');
    }
  };

  const currentLeaderFilm =
    activeLeaderTab === 'seven' ? SEVEN_LEADERS_FILM : TWENTY_LEADERS_FILM;

  return (
    <div className="min-h-dvh paper-field text-[#1a2921] font-sans">
      <AppNav view={view} onSearch={() => setSearchOpen(true)} onExport={() => setExportOpen(true)} />

      <main className="w-full">
        {/* ======================== VIEW: HOME (#guide) ======================== */}
        <View id="home" view={view}>
          <GuideHeroBanner
            id="guide"
            chapterNumber="٠١"
            kicker="دليل الإنتاج الكامل — الملتقى الكشفي السادس"
            titleMain="كل تفصيلة للتصوير،"
            titleAccent="في مكان واحد."
            description={`${CAMPAIGN_META.seriesTitle} · «${CAMPAIGN_META.tagline}» · 7 حلقات وفيديوهان للقادة داخل القاعة الحقيقية وصولًا إلى ${CAMPAIGN_META.targetDate}`}
            imageSrc={HERO_BANNERS.desktop.src}
            mobileImageSrc={HERO_BANNERS.mobile.src}
            imageAlt={HERO_BANNERS.desktop.alt}
            tall
            priority
            actions={
              <>
                <a
                  href="#episodes-guide"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold bg-[#d5ad61] text-[#121b16] hover:bg-[#e5c47c] transition-colors whitespace-nowrap"
                >
                  <span>استعراض الحلقات السبع</span>
                  <ArrowIcon className="w-4! h-4!" />
                </a>
                <a
                  href="#storyboard"
                  className="min-h-[44px] inline-flex items-center border-b border-[#f5efdf]/45 text-sm text-[#f5efdf]/90 hover:text-[#d5ad61] hover:border-[#d5ad61] transition-colors whitespace-nowrap"
                >
                  الستوري بورد الكاملة
                </a>
              </>
            }
          />

          <Dashboard onStartShooting={setSetModeBoard} onSearch={() => setSearchOpen(true)} />

          {/* Story Synopsis + 7-Material Schematic (Paper Field) */}
          <section className="paper-field py-16 sm:py-20 border-b border-[#cfc5aa]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <EditorialLabel number="٠٢">روح الحملة</EditorialLabel>
                  <h2 className="text-3xl sm:text-4xl font-bold leading-[1.3] text-[#1a2921] editorial-balance">
                    سبع خامات بتتجمع <span className="text-[#b94f36]">عشان ترسم غيرك.</span>
                  </h2>
                  <p className="text-base leading-[1.95] text-[#465349] max-w-2xl">
                    {CAMPAIGN_META.logline}
                  </p>

                  <blockquote className="pt-2 pr-5 border-r-2 border-[#b94f36] space-y-2 max-w-xl">
                    <p className="text-lg sm:text-xl font-semibold leading-[1.7] text-[#1a2921]">
                      {CAMPAIGN_META.verse}
                    </p>
                    <footer className="flex flex-wrap items-center gap-2 text-xs text-[#667167]">
                      <span className="text-[#b94f36] font-bold">{CAMPAIGN_META.verseRef}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CAMPAIGN_META.biblicalRef}</span>
                    </footer>
                  </blockquote>
                </div>

                <div className="lg:col-span-5">
                  <HeroFrameVisual />
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#cfc5aa] tabular-nums">
                <div>
                  <div className="text-xs text-[#667167] mb-1">بناء الحلقات</div>
                  <div className="text-2xl font-bold text-[#1a2921]">7 حلقات</div>
                  <div className="text-xs text-[#465349] mt-1">خامة لكل حلقة (14 يناير – 4 فبراير)</div>
                </div>
                <div>
                  <div className="text-xs text-[#667167] mb-1">إجمالي المدة</div>
                  <div className="text-2xl font-bold text-[#b94f36]">38–45 ث / 100 ث</div>
                  <div className="text-xs text-[#465349] mt-1">حوار حي طبيعي + ظهور المعلّم</div>
                </div>
                <div>
                  <div className="text-xs text-[#667167] mb-1">مكان التصوير</div>
                  <div className="text-2xl font-bold text-[#1a2921]">القاعة الفعلية</div>
                  <div className="text-xs text-[#465349] mt-1">قماش + خشب + 4 زوايا كاميرا</div>
                </div>
                <div>
                  <div className="text-xs text-[#667167] mb-1">فيديوهات القادة</div>
                  <div className="text-2xl font-bold text-[#1a2921]">7 قادة + 20 ليدر</div>
                  <div className="text-xs text-[#465349] mt-1">65 ثانية لكل فيديو · مشهد واحد</div>
                </div>
              </div>
            </div>
          </section>
        </View>

        {/* ======================== VIEW: STORY (#story-guide) ======================== */}
        <View id="story" view={view}>
          <GuideHeroBanner
            id="story-guide"
            chapterNumber="٠١"
            kicker="القصة والهوية البصرية"
            titleMain="مش كل قطعة"
            titleAccent="بتكمل لوحدها."
            description={CAMPAIGN_META.premise}
            imageSrc="/assets/opt/story_eye.webp"
            imageAlt="عين ترى انعكاس شريك داخل الورشة"
            meta="بلا أسماء أشخاص · فيليبي ٢: ٤"
          />

          <section className="paper-field py-16 sm:py-20 border-b border-[#cfc5aa]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-14">
              <p className="text-xs sm:text-sm leading-[1.85] text-[#f5efdf]/90 forest-field border border-[#d5ad61]/30 p-5 sm:p-6">
                {CAMPAIGN_META.noNamesNote}
              </p>

              {/* Clipped Campaign Visuals Gallery */}
              <div className="space-y-6">
                <EditorialLabel number="٠١">معرض بوسترات الحملة</EditorialLabel>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {STORY_VISUALS.map((img, i) => (
                    <figure
                      key={img.src}
                      className="group bg-[#f5efdf] border border-[#cfc5aa] overflow-hidden"
                    >
                      <div className={`aspect-[4/5] w-full bg-[#121b16] overflow-hidden ${i % 2 === 0 ? 'mosaic-frame-sm' : ''}`}>
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <figcaption className="p-4 border-t border-[#cfc5aa] flex items-center justify-between gap-2 text-xs font-medium text-[#1a2921]">
                        <span>{img.caption}</span>
                        <span className="text-[#b94f36] font-bold tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {/* Core Identity Mapping */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#cfc5aa] pt-10">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#b94f36]">القاعدة الأساسية · فيليبي 2:4</h3>
                  <p className="text-sm leading-[1.85] text-[#465349]">{CAMPAIGN_META.coreRule}</p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#b94f36]">خامات خيمة الاجتماع السبعة</h3>
                  <p className="text-sm leading-[1.85] text-[#465349]">
                    خروج 31: 1–6 بيحط 7 خامات: ذهب، فضة، نحاس، خشب، كتان، زيت، حجر. في القصة كل خامة لوحدها «ناقصة» وبتفشل؛ قيمتها بتتولّد بس لما تشتغل مع غيرها.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#b94f36]">الرؤية والرسالة</h3>
                  <p className="text-sm leading-[1.85] text-[#465349]">{CAMPAIGN_META.visionLink}</p>
                  <p className="text-sm leading-[1.85] text-[#667167] pt-1">{CAMPAIGN_META.missionLink}</p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#b94f36]">السر المركزي</h3>
                  <p className="text-sm leading-[1.85] text-[#465349]">{CAMPAIGN_META.centralMystery}</p>
                </div>
              </div>
            </div>
          </section>

          {/* The 7-Word Secret Sentence (Forest Band matching LandingPage cipher board) */}
          <section className="forest-field py-16 sm:py-20 border-b border-[#d5ad61]/20">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-8 print-surface">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f5efdf]/18 pb-6">
                <div className="space-y-2">
                  <EditorialLabel number="٠٢" tone="forest">
                    الشفرة الكاملة
                  </EditorialLabel>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#f5efdf]">
                    الجملة السرية <span className="text-[#d5ad61]">(7 كلمات طبيعية)</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#f5efdf]/65">
                    مفيش أي كلمة مصنوعة أو غريبة، وكل كلمة بتفك معنى فيليبي 2:4 وبتتطابق مع التويست في ح7.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(CAMPAIGN_META.secretSentence, 'sentence', 'تم نسخ الجملة السرية')
                  }
                  className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#121b16] bg-[#d5ad61] hover:bg-[#e5c47c] transition-colors cursor-pointer no-print"
                >
                  {copiedKey === 'sentence' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>نسخ الجملة</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-y border-[#f5efdf]/20">
                {EPISODES.map((ep, idx) => (
                  <div
                    key={ep.number}
                    className="py-6 px-3 border-l border-[#f5efdf]/14 last:border-l-0 flex flex-col items-center gap-2 text-center hover:bg-[#f5efdf]/5 transition-colors"
                  >
                    <span
                      className="text-[11px] tabular-nums font-medium"
                      style={{ color: MATERIAL_ACCENTS[idx] }}
                    >
                      ح{ep.number} · {ep.materialName}
                    </span>
                    <span className="text-2xl font-bold text-[#d5ad61]">
                      {revealSecrets ? ep.secretWord : '؟'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4 Neutral Roles + Emotional Twist (Paper Band) */}
          <section className="paper-field py-16 sm:py-20">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-12">
              <div className="space-y-3">
                <EditorialLabel number="٠٣">الأدوار الأربعة</EditorialLabel>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1a2921]">
                  أقواس التحوّل <span className="text-[#b94f36]">(بلا أسماء أشخاص)</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CHARACTERS.map((char, idx) => (
                  <article
                    key={char.id}
                    className="bg-[#f5efdf] border border-[#cfc5aa] p-7 flex flex-col justify-between gap-6 print-surface"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="text-2xl font-bold text-[#1a2921]">{char.name}</h4>
                        <span className="text-xl font-bold text-[#b94f36] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="text-xs text-[#667167]">
                        {char.role} · {char.biblicalEcho}
                      </div>
                      <p className="text-sm leading-[1.9] text-[#465349] pt-2">
                        {char.description}
                      </p>
                    </div>

                    <div className="border-t border-[#cfc5aa] pt-4 space-y-2 text-xs leading-relaxed">
                      <div>
                        <span className="text-[#667167]">من: </span>
                        <span className="text-[#465349]">{char.arcFrom}</span>
                      </div>
                      <div>
                        <span className="text-[#b94f36] font-bold">إلى: </span>
                        <span className="text-[#1a2921] font-medium">{char.arcTo}</span>
                      </div>
                      <div className="pt-2 text-[#667167]">
                        علامة بصرية: <span className="text-[#1a2921]">{char.visualCue}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Emotional Twist Callout */}
              <div className="forest-field border border-[#d5ad61]/30 p-8 sm:p-12 text-center space-y-4">
                <p className="text-2xl sm:text-3xl font-bold leading-[1.5] text-[#d5ad61] editorial-balance">
                  «دي مش لوحتك... دي لوحة اللي هييجي بعدك.»
                </p>
                <p className="text-sm sm:text-base leading-[1.9] text-[#f5efdf]/80 max-w-3xl mx-auto">
                  {CAMPAIGN_META.twistSummary}
                </p>
              </div>
            </div>
          </section>
        </View>

        {/* ======================== VIEW: PREP (#set-design & #production) ======================== */}
        <View id="prep" view={view}>
          <GuideHeroBanner
            id="set-design"
            chapterNumber="٠٢"
            kicker="تجهيز الورشة والديكور"
            titleMain="المكان نفسه"
            titleAccent="جزء من الحكاية."
            description="خطة تنفيذية عملية بقماش وخشب فقط داخل القاعة الحقيقية — مع توزيع الأوكتا 120cm والأوكتا 90cm و4 أنابيب LED ومصباح الزيت النحاسي."
            imageSrc="/assets/opt/set_transformed_wide.webp"
            imageAlt="تصميم الديكور داخل الورشة"
            meta="قماش + خشب + 4 زوايا كاميرا"
          />

          <section className="paper-field py-16 sm:py-20 border-b border-[#cfc5aa] scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9">
              <SetAndLightingSection />
            </div>
          </section>

          {/* CHAPTER 09: Production Rules, Blueprint & Voice Progression */}
          <section
            id="production"
            className="forest-field py-16 sm:py-20 scroll-mt-16 print-break"
          >
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-12">
              <div className="space-y-3">
                <EditorialLabel number="٠٩" tone="forest">
                  القواعد والهندسة
                </EditorialLabel>
                <h2 className="text-3xl font-bold text-[#f5efdf]">
                  الورشة ذات <span className="text-[#d5ad61]">الزوايا الأربع</span>
                </h2>
              </div>

              <div className="space-y-6">
                <WorkshopFloorplanSvg />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {CAMERA_ANGLES.map((angle) => (
                    <div
                      key={angle.id}
                      className="bg-[#1a2921] border border-[#f5efdf]/15 p-6 space-y-2.5 print-surface"
                    >
                      <div className="text-sm font-bold text-[#d5ad61] tabular-nums">{angle.id}</div>
                      <h3 className="text-sm font-bold text-[#f5efdf]">{angle.label}</h3>
                      <p className="text-xs leading-relaxed text-[#f5efdf]/75">{angle.position}</p>
                      <p className="text-xs leading-relaxed text-[#f5efdf]/55">{angle.lensMood}</p>
                      <p className="text-xs leading-relaxed text-[#d5ad61]/90 pt-3 border-t border-[#f5efdf]/12">
                        {angle.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8 pt-6 border-t border-[#f5efdf]/15">
                <p className="text-xs sm:text-sm leading-[1.85] text-[#f5efdf] bg-[#121b16] border border-[#d5ad61]/35 p-5">
                  {PRODUCTION_RULES.relaxedNote}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-[#d5ad61]">
                      القواعد الملزمة والمعدّلة ({PRODUCTION_RULES.forbidden.length})
                    </h3>
                    <ul className="divide-y divide-[#f5efdf]/14 border-y border-[#f5efdf]/18">
                      {PRODUCTION_RULES.forbidden.map((rule, i) => (
                        <li key={rule} className="py-3.5 text-sm leading-[1.8] text-[#f5efdf]/85 flex gap-4">
                          <span className="text-xs font-bold text-[#d5ad61] tabular-nums shrink-0 mt-1">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-[#f5efdf]">
                      إرشادات مرنة — مسموح نخرج براها لو تخدم السيناريو ({PRODUCTION_RULES.mandatory.length})
                    </h3>
                    <ul className="divide-y divide-[#f5efdf]/14 border-y border-[#f5efdf]/18">
                      {PRODUCTION_RULES.mandatory.map((rule, i) => (
                        <li key={rule} className="py-3.5 text-sm leading-[1.8] text-[#f5efdf]/80 flex gap-4">
                          <span className="text-xs font-bold text-[#bd7654] tabular-nums shrink-0 mt-1">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#f5efdf]/15">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#f5efdf]">
                    تدرّج مصدر صوت المعلّم عبر الحلقات السبع
                  </h3>
                  <span className="text-[11px] text-[#f5efdf]/55 sm:hidden no-print">
                    اسحب الجدول أفقيًا لعرض باقي الأعمدة
                  </span>
                </div>
                <div className="overflow-x-auto scroll-subtle border border-[#f5efdf]/18">
                  <table className="w-full text-right text-sm border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-[#121b16] text-xs text-[#d5ad61] border-b border-[#f5efdf]/18">
                        <th className="py-3.5 px-5 font-semibold whitespace-nowrap">المرحلة</th>
                        <th className="py-3.5 px-5 font-semibold whitespace-nowrap">مصدر الصوت</th>
                        <th className="py-3.5 px-5 font-semibold">الإحساس الدرامي</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VOICE_PROGRESSION.map((v) => (
                        <tr
                          key={v.stage}
                          className="border-b border-[#f5efdf]/12 last:border-b-0 bg-[#1a2921]/80"
                        >
                          <td className="py-3.5 px-5 font-bold text-[#d5ad61] whitespace-nowrap">
                            {v.stage}
                          </td>
                          <td className="py-3.5 px-5 text-[#f5efdf] whitespace-nowrap">
                            {v.source}
                          </td>
                          <td className="py-3.5 px-5 text-[#f5efdf]/75 text-xs leading-relaxed">
                            {v.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </View>

        {/* ======================== VIEW: EPISODES (#episodes-guide) ======================== */}
        <View id="episodes" view={view}>
          <GuideHeroBanner
            id="episodes-guide"
            chapterNumber="٠٣"
            kicker="رحلة الخامات السبع"
            titleMain="كل خامة"
            titleAccent="بتسيب كلمة."
            description={`${CAMPAIGN_META.scheduleWindow}. حلقتان أسبوعيًا على مدار 3 أسابيع وصولًا لصبيحة 4 فبراير 2027. اضغط على أي بوستر لاستعراض الإضاءة والشفرة واللغز البصري.`}
            imageSrc="/assets/opt/story_brand.webp"
            imageAlt="بوستر الحلقات السبع MOSAIC"
            meta="7 حلقات · 7 خامات · شفرة واحدة"
          />

          <section className="forest-field py-16 sm:py-20 scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9">
              <EpisodeShowcase
                revealSecrets={revealSecrets}
                onToggleReveal={() => setRevealSecrets((prev) => !prev)}
              />
            </div>
          </section>
        </View>

        {/* ======================== VIEW: SHOOT (#storyboard) ======================== */}
        <View id="shoot" view={view}>
          <GuideHeroBanner
            id="storyboard"
            chapterNumber="٠٤"
            kicker="الستوري بورد وكادرات التصوير"
            titleMain="كل كادر"
            titleAccent="مكتوب ومرسوم."
            description="10 ألواح مصوّرة تغطي الـ7 حلقات وفيديوَي القادة بالكامل داخل ديكور القاعة الجديدة، مع 81 كادر تفصيلي بمخطط زاوية الكاميرا والديكور الظاهر."
            imageSrc="/assets/opt/set_lighting_rig_bts.webp"
            imageAlt="كواليس تجهيز الإضاءة للتصوير داخل الورشة"
            meta="10 ألواح · 81 كادر · حفظ تلقائي"
          />

          <section className="paper-field py-16 sm:py-20 scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9">
              <StoryboardSection />
            </div>
          </section>
        </View>

        {/* ======================== VIEW: SCRIPTS (#scripts & #leaders) ======================== */}
        <View id="scripts" view={view}>
          <GuideHeroBanner
            id="scripts"
            chapterNumber="٠٥"
            kicker="السيناريو وفيديوهات القادة"
            titleMain="حوار حي"
            titleAccent="من أول ثانية."
            description="النصوص الكاملة بالثانية للحلقة الأولى والحلقة السابعة، بالإضافة إلى فيلمَي الـ7 قادة والـ20 ليدر بكل تفاصيل الديزاين والتوزيع الزمني."
            imageSrc="/assets/opt/leaders_7.webp"
            imageAlt="بوستر فيديو السبعة قادة"
            meta="ح1 · ح7 · 7 قادة · 20 ليدر"
          />

          <section className="paper-field py-16 sm:py-20 border-b border-[#cfc5aa] scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-10">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#cfc5aa] pb-6">
                <div className="space-y-2">
                  <EditorialLabel number="٠٥–٠٦">السيناريوهات الكاملة</EditorialLabel>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2921]">
                    سيناريو الحلقة الأولى <span className="text-[#b94f36]">والأخيرة</span>
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-1 bg-[#e4dbc6] border border-[#cfc5aa] p-1 max-w-full no-print">
                  <button
                    type="button"
                    onClick={() => setActiveScriptTab('ep1')}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeScriptTab === 'ep1'
                        ? 'bg-[#1a2921] text-[#d5ad61] font-semibold'
                        : 'text-[#465349] hover:text-[#1a2921]'
                    }`}
                  >
                    الحلقة 1 · 40 ثانية
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveScriptTab('ep7')}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeScriptTab === 'ep7'
                        ? 'bg-[#1a2921] text-[#d5ad61] font-semibold'
                        : 'text-[#465349] hover:text-[#1a2921]'
                    }`}
                  >
                    الحلقة 7 · 100 ثانية
                  </button>
                </div>
              </div>

              <div className={`space-y-6 ${activeScriptTab !== 'ep1' ? 'hidden print:block' : ''}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#1a2921]">
                      05. الحلقة الأولى — السلك المايل (خامة الذهب)
                    </h3>
                    <p className="text-xs text-[#667167] mt-1 tabular-nums">
                      الخميس 14 يناير 2027 · 40 ثانية · حوار حي مباشر من الثانية 00:00 · كلمة الشفرة: «عينك»
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#b94f36]">الإضاءة: نهار بارد مائل</span>
                </div>
                <ScriptTable beats={EPISODE_1_SCRIPT} />
              </div>

              <div className={`space-y-6 ${activeScriptTab !== 'ep7' ? 'hidden print:block print:mt-10' : ''}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#1a2921]">
                      06. الحلقة السابعة (النهاية) — لوحة اللي هييجي بعدك (خامة الحجر)
                    </h3>
                    <p className="text-xs text-[#667167] mt-1 tabular-nums">
                      صباح الخميس 4 فبراير 2027 · 100 ثانية · 3 فصول عاطفية + ظهور المعلّم في الختام · كلمة الشفرة: «كلها»
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#b94f36]">الإضاءة: فجر أزرق ← ذهب شامل</span>
                </div>
                <ScriptTable beats={EPISODE_7_SCRIPT} />
              </div>
            </div>
          </section>

          {/* CHAPTER 07 & 08: Leaders Films */}
          <section id="leaders" className="forest-field py-16 sm:py-20 scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-10">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f5efdf]/18 pb-6">
                <div className="space-y-2">
                  <EditorialLabel number="٠٧–٠٨" tone="forest">
                    مسار القادة
                  </EditorialLabel>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#f5efdf]">
                    فيديو الـ7 قادة <span className="text-[#d5ad61]">وفيديو الـ20 ليدر</span>
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-1 bg-[#121b16] border border-[#f5efdf]/15 p-1 max-w-full no-print">
                  <button
                    type="button"
                    onClick={() => setActiveLeaderTab('seven')}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeLeaderTab === 'seven'
                        ? 'bg-[#d5ad61] text-[#121b16] font-semibold'
                        : 'text-[#f5efdf]/75 hover:text-[#f5efdf]'
                    }`}
                  >
                    7 قادة · التمريرة الصامتة
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLeaderTab('twenty')}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeLeaderTab === 'twenty'
                        ? 'bg-[#d5ad61] text-[#121b16] font-semibold'
                        : 'text-[#f5efdf]/75 hover:text-[#f5efdf]'
                    }`}
                  >
                    20 ليدر · كرسي مش ليك
                  </button>
                </div>
              </div>

              {/* 2 Leaders Posters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                {LEADERS_POSTERS.map((poster) => (
                  <figure
                    key={poster.src}
                    className="group bg-[#121b16] border border-[#f5efdf]/16 overflow-hidden"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={poster.src}
                        alt={poster.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="p-4 border-t border-[#f5efdf]/12 text-xs font-medium text-[#f5efdf]/80">
                      {poster.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {[SEVEN_LEADERS_FILM, TWENTY_LEADERS_FILM].map((film) => {
                const isHidden = film.id !== currentLeaderFilm.id;
                return (
                  <div
                    key={film.id}
                    className={`space-y-8 ${isHidden ? 'hidden print:block print:mt-14' : ''}`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className={`${film.id === 'twenty' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-6`}>
                        <div className="border-b border-[#f5efdf]/18 pb-4 space-y-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#f5efdf]/60 tabular-nums">
                            <span>{film.subtitle}</span>
                            <span aria-hidden="true">·</span>
                            <span>{film.dropDate}</span>
                            <span aria-hidden="true">·</span>
                            <span>{film.duration}</span>
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-bold text-[#f5efdf]">
                            {film.id === 'seven' ? '07.' : '08.'} «{film.title}»
                          </h3>
                          <div className="text-xs font-bold text-[#d5ad61]">{film.biblicalAnchor}</div>
                        </div>

                        <p className="text-base leading-[1.9] text-[#f5efdf]/85">{film.coreIdea}</p>
                        <p className="text-sm leading-[1.85] text-[#f5efdf]/65">
                          <span className="text-[#f5efdf] font-semibold">ليه الفكرة دي أعمق؟ </span>
                          {film.whyDifferent}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#f5efdf]/14">
                          <div>
                            <h4 className="text-xs font-bold text-[#d5ad61] mb-3">الديزاين والأجواء</h4>
                            <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#f5efdf]/80">
                              {film.visualDesign.map((item) => (
                                <li key={item} className="flex gap-2">
                                  <span className="text-[#d5ad61] shrink-0">·</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-[#d5ad61] mb-3">تجهيزات التصوير (مشهد واحد)</h4>
                            <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#f5efdf]/80">
                              {film.setupChecklist.map((item) => (
                                <li key={item} className="flex gap-2">
                                  <span className="text-[#d5ad61] shrink-0">·</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {film.id === 'twenty' && (
                        <div className="lg:col-span-5">
                          <TwentyLeadersRingSvg />
                        </div>
                      )}
                    </div>

                    <div className="paper-field p-4 sm:p-6">
                      <ScriptTable beats={film.timeline} caption={`التوزيع الزمني الكامل — ${film.duration}`} />
                    </div>

                    <p className="text-xl font-bold text-[#d5ad61] text-center">
                      «{film.closingLine}»
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </View>

        {/* ======================== VIEW: PUBLISH (#hooks & #poster) ======================== */}
        <View id="publish" view={view}>
          <GuideHeroBanner
            id="hooks"
            chapterNumber="١٠"
            kicker="النشر والبوستر الرسمي"
            titleMain="كل بوست"
            titleAccent="يشد للحلقة الجاية."
            description="جدول الخطافات والـCTA والهاشتاجات الجاهزة للنسخ الفوري، ومعاه مواصفات النسخة الرسمية المعتمدة للبوستر الختامي."
            imageSrc={ICONIC_FINAL_POSTER.src}
            imageAlt={ICONIC_FINAL_POSTER.alt}
            meta="جاهز للنسخ · 9 إصدارات · البوستر النهائي"
          />

          <section className="paper-field py-16 sm:py-20 border-b border-[#cfc5aa] scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <EditorialLabel number="١٠">جدول النشر</EditorialLabel>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2921]">
                    الخطافات والـCTA <span className="text-[#b94f36]">والهاشتاجات</span>
                  </h2>
                </div>
                <span className="text-[11px] text-[#667167] lg:hidden no-print">
                  اسحب الجدول أفقيًا لعرض زر النسخ وباقي الأعمدة
                </span>
              </div>

              <div className="overflow-x-auto scroll-subtle border border-[#cfc5aa]">
                <table className="w-full text-right text-sm border-collapse min-w-[820px]">
                  <thead>
                    <tr className="bg-[#1a2921] text-xs text-[#f5efdf] border-b border-[#1a2921]">
                      <th className="py-3.5 px-4 font-semibold whitespace-nowrap text-[#d5ad61]">الإصدار</th>
                      <th className="py-3.5 px-4 font-semibold">الخطاف (آخر 3 ثواني)</th>
                      <th className="py-3.5 px-4 font-semibold">CTA (وصف البوست)</th>
                      <th className="py-3.5 px-4 font-semibold">الهاشتاجات</th>
                      <th className="py-3.5 px-4 font-semibold w-[76px] text-center no-print">نسخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ALL_HOOKS_AND_CTA.map((row) => {
                      const copyText = `${row.cta}\n\n${row.hashtags.join(' ')}`;
                      const isCopied = copiedKey === row.label;
                      return (
                        <tr
                          key={row.label}
                          className="border-b border-[#cfc5aa] last:border-b-0 bg-[#f5efdf] align-top"
                        >
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="font-bold text-[#1a2921] text-xs">{row.label}</div>
                            <div className="text-[11px] text-[#667167] mt-0.5 tabular-nums">{row.date}</div>
                          </td>
                          <td className="py-4 px-4 text-xs leading-relaxed text-[#b94f36] font-bold max-w-[230px]">
                            {row.hook}
                          </td>
                          <td className="py-4 px-4 text-xs leading-relaxed text-[#465349] max-w-[230px]">
                            {row.cta}
                          </td>
                          <td className="py-4 px-4 text-[11px] leading-relaxed text-[#667167] max-w-[190px]">
                            {row.hashtags.join(' · ')}
                          </td>
                          <td className="py-4 px-4 text-center no-print">
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(copyText, row.label, `تم نسخ وصف ${row.label}`)
                              }
                              aria-label={`نسخ وصف وهاشتاجات ${row.label}`}
                              className="inline-flex items-center justify-center w-9 h-9 border border-[#cfc5aa] bg-[#e4dbc6] text-[#1a2921] hover:bg-[#1a2921] hover:border-[#1a2921] hover:text-[#d5ad61] cursor-pointer transition-colors"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* CHAPTER 11: Iconic Final Poster (Forest Band) */}
          <section id="poster" className="forest-field py-16 sm:py-20 scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5">
                  <figure className="bg-[#121b16] border border-[#d5ad61]/30 overflow-hidden">
                    <div className="mosaic-frame-sm">
                      <img
                        src={ICONIC_FINAL_POSTER.src}
                        alt={ICONIC_FINAL_POSTER.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block"
                      />
                    </div>
                    <figcaption className="p-4 border-t border-[#f5efdf]/12 text-xs text-[#f5efdf]/70">
                      {ICONIC_FINAL_POSTER.caption}
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <EditorialLabel number="١١" tone="forest">
                      البوستر الرسمي
                    </EditorialLabel>
                    <h2 className="text-2xl sm:text-4xl font-bold text-[#f5efdf]">
                      «<span className="text-[#d5ad61]">{ICONIC_POSTER_SPEC.title}</span>»
                    </h2>
                    <div className="text-xs text-[#f5efdf]/60">{ICONIC_POSTER_SPEC.framing}</div>
                  </div>

                  <dl className="divide-y divide-[#f5efdf]/14 border-y border-[#f5efdf]/18 text-sm">
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <dt className="text-[#d5ad61] font-bold sm:col-span-1">التكوين البصري</dt>
                      <dd className="text-[#f5efdf]/80 leading-[1.85] sm:col-span-3">
                        {ICONIC_POSTER_SPEC.composition}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <dt className="text-[#d5ad61] font-bold sm:col-span-1">العنصر البؤري</dt>
                      <dd className="text-[#f5efdf]/80 leading-[1.85] sm:col-span-3">
                        {ICONIC_POSTER_SPEC.focalElement}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <dt className="text-[#d5ad61] font-bold sm:col-span-1">الإضاءة واللون</dt>
                      <dd className="text-[#f5efdf]/80 leading-[1.85] sm:col-span-3">
                        {ICONIC_POSTER_SPEC.lightingContrast}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <dt className="text-[#d5ad61] font-bold sm:col-span-1">تايبوجرافي البوستر</dt>
                      <dd className="text-[#f5efdf]/80 leading-[1.85] sm:col-span-3">
                        {ICONIC_POSTER_SPEC.posterTypography}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <dt className="text-[#d5ad61] font-bold sm:col-span-1">ليه تصلح بوستر؟</dt>
                      <dd className="text-[#f5efdf]/80 leading-[1.85] sm:col-span-3">
                        {ICONIC_POSTER_SPEC.whyItWorks}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>
        </View>

        {/* ======================== VIEW: COVERAGE (#coverage) ======================== */}
        <View id="coverage" view={view}>
          <GuideHeroBanner
            id="coverage"
            chapterNumber="١٢"
            kicker="تغطية الملتقى الميدانية"
            titleMain="تغطية موزايك"
            titleAccent="الـ3 أيام."
            description={`${COVERAGE_META.dates} · ${COVERAGE_META.scale} — ${COVERAGE_META.approachNote}`}
            imageSrc={COVERAGE_MEDIA.teamOps.src}
            imageAlt={COVERAGE_MEDIA.teamOps.alt}
            meta="4–6 فبراير 2027 · بث يومي · فريق 10–15 فرد"
          />

          <section className="paper-field py-16 sm:py-20 scroll-mt-16 print-break">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-9">
              <ThreeDayCoverageSection onNotify={showToast} />
            </div>
          </section>
        </View>
      </main>

      {/* Unified Dark Ink Footer matching LandingPage */}
      <footer className="ink-field border-t border-[#f5efdf]/12 text-[#f5efdf] pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-9 py-10 flex flex-wrap items-center justify-between gap-6 text-xs text-[#f5efdf]/65">
          <a
            href="#guide"
            className="inline-flex items-center gap-3 font-bold tracking-[0.16em] text-[#f5efdf] hover:text-[#d5ad61] transition-colors"
            dir="ltr"
          >
            <MosaicMark className="w-8! h-8!" />
            <span>MOSAIC</span>
          </a>

          <p className="text-[#f5efdf]/60">
            {CAMPAIGN_META.tagline} · {CAMPAIGN_META.targetDate}
          </p>

          <div className="flex flex-wrap items-center gap-5 no-print">
            <a href="#top" className="text-[#f5efdf]/75 hover:text-[#d5ad61] transition-colors">
              واجهة الحملة المختصرة
            </a>
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="text-[#d5ad61] font-semibold hover:text-[#e5c47c] cursor-pointer transition-colors"
            >
              تصدير / طباعة الملف
            </button>
            <a
              href="#guide"
              className="inline-flex items-center gap-1.5 text-[#f5efdf]/75 hover:text-[#d5ad61] transition-colors"
            >
              <span>للأعلى</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
      {setModeBoard && <SetMode boardId={setModeBoard} onClose={() => setSetModeBoard(null)} />}

      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        onNotify={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-6 left-[max(1rem,env(safe-area-inset-left))] right-[max(1rem,env(safe-area-inset-right))] sm:right-auto z-50 px-5 py-3 text-xs font-semibold bg-[#121b16] text-[#d5ad61] border border-[#d5ad61]/45 shadow-xl text-center sm:text-right no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
