import { type ReactNode, useEffect, useState } from 'react';
import { AppNav } from './components/AppNav';
import { Dashboard } from './components/Dashboard';
import { SearchPalette } from './components/SearchPalette';
import { SetMode } from './components/SetMode';
import { VIEWS, ViewId, viewForHash } from './lib/nav';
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
} from './data/campaignData';
import {
  HERO_BANNERS,
  ICONIC_FINAL_POSTER,
  LEADERS_POSTERS,
  STORY_VISUALS,
} from './data/campaignMedia';
import {
  HeroFrameVisual,
  TwentyLeadersRingSvg,
  WorkshopFloorplanSvg,
} from './components/DiagramVisuals';
import { SetAndLightingSection } from './components/SetAndLightingSection';
import { EpisodeShowcase } from './components/EpisodeShowcase';
import { StoryboardSection } from './components/StoryboardSection';
import { ScriptTable } from './components/ScriptTable';
import { ExportModal } from './components/ExportModal';
import { ThreeDayCoverageSection } from './components/ThreeDayCoverageSection';
import { COVERAGE_META } from './data/coverageData';

function View({ id, view, children }: { id: ViewId; view: ViewId; children: ReactNode }) {
  return <div className={view === id ? 'block' : 'hidden print:block'}>{children}</div>;
}

export default function App() {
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
    <div className="min-h-dvh bg-[#f3f0dc] text-[#0f172a] font-sans">
      <AppNav view={view} onSearch={() => setSearchOpen(true)} onExport={() => setExportOpen(true)} />

      <View id="home" view={view}>
        {/* Hero Banner — THE single animated moment on the page (separate mobile 1:1 and desktop 16:9 artwork) */}
        <section
          id="top"
          aria-label="بانر حملة MOSAIC الرئيسي"
          className="w-full bg-[#0f172a] border-b border-[#cfc9ac] scroll-mt-16 overflow-hidden"
        >
          <div className="hero-moment w-full flex items-center justify-center">
            <picture className="w-full block">
              <source media="(max-width: 639px)" srcSet={HERO_BANNERS.mobile.src} />
              <img
                src={HERO_BANNERS.desktop.src}
                alt={HERO_BANNERS.desktop.alt}
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-square sm:aspect-[16/9] sm:max-h-[68dvh] object-cover sm:object-contain mx-auto bg-[#0f172a] block"
              />
            </picture>
          </div>
        </section>
      </View>

      <main className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))]">
        <View id="home" view={view}>
          <Dashboard onStartShooting={setSetModeBoard} onSearch={() => setSearchOpen(true)} />
          {/* HERO — Clear headline saying what the site does and for whom */}
          <section className="py-16 border-b border-[#cfc9ac] space-y-8">
          <div className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 sm:p-8 text-center space-y-6">
            <h1 className="flex flex-col items-center gap-4">
              <span
                dir="ltr"
                className="font-bold tracking-[0.22em] sm:tracking-[0.3em] text-[clamp(2.5rem,8vw,5.25rem)] leading-none text-[#0f172a] pl-[0.22em] sm:pl-[0.3em]"
              >
                MOSAIC
              </span>
              <span className="h-[2px] w-24 bg-[#890304] block" aria-hidden="true" />
              <span className="text-[clamp(1.35rem,3vw,2.1rem)] font-bold leading-[1.35] text-[#0f172a] max-w-3xl editorial-balance">
                دليل تصوير وإنتاج حملة الملتقى الكشفي السادس — لفريق التصوير والقادة
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#334155] max-w-2xl mx-auto leading-[1.8]">
              {CAMPAIGN_META.seriesTitle} · «{CAMPAIGN_META.tagline}» · 7 حلقات وفيديوهان للقادة داخل القاعة الحقيقية وصولًا إلى {CAMPAIGN_META.targetDate}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 no-print">
              <a
                href="#episodes"
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold bg-[#890304] text-[#f8f2bf] rounded-sm hover:bg-[#6d0203] whitespace-nowrap"
              >
                استعراض الحلقات السبع
              </a>
              <a
                href="#storyboard"
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium bg-[#e8e5c3] text-[#0f172a] border border-[#b4ad8b] rounded-sm hover:border-[#890304] whitespace-nowrap"
              >
                الستوري بورد الكاملة
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6">
              <p className="text-[15.5px] leading-[1.85] text-[#334155] max-w-2xl">
                {CAMPAIGN_META.logline}
              </p>

              <div className="pt-6 border-t border-[#cfc9ac] space-y-2">
                <blockquote className="text-lg sm:text-xl font-bold leading-[1.65] text-[#0f172a]">
                  {CAMPAIGN_META.verse}
                </blockquote>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4b5563]">
                  <span className="text-[#890304] font-semibold">{CAMPAIGN_META.verseRef}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CAMPAIGN_META.biblicalRef}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-stretch">
              <HeroFrameVisual />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-[#cfc9ac] tabular-nums">
            <div>
              <div className="text-xs text-[#4b5563] mb-1">بناء الحلقات</div>
              <div className="text-lg font-bold text-[#0f172a]">7 حلقات</div>
              <div className="text-xs text-[#334155] mt-1">خامة لكل حلقة (14 يناير – 4 فبراير)</div>
            </div>
            <div>
              <div className="text-xs text-[#4b5563] mb-1">إجمالي المدة</div>
              <div className="text-lg font-bold text-[#0f172a]">38–45 ث / 100 ث</div>
              <div className="text-xs text-[#334155] mt-1">حوار حي طبيعي + نهاية بظهور المعلّم</div>
            </div>
            <div>
              <div className="text-xs text-[#4b5563] mb-1">مكان التصوير</div>
              <div className="text-lg font-bold text-[#0f172a]">القاعة الفعلية</div>
              <div className="text-xs text-[#334155] mt-1">قماش + خشب + 4 زوايا كاميرا</div>
            </div>
            <div>
              <div className="text-xs text-[#4b5563] mb-1">فيديوهات القادة</div>
              <div className="text-lg font-bold text-[#0f172a]">7 قادة + 20 ليدر</div>
              <div className="text-xs text-[#334155] mt-1">65 ثانية لكل فيديو · مشهد واحد</div>
            </div>
          </div>
        </section>

        </View>

        <View id="story" view={view}>
        {/* CHAPTER 01: Story, Visual Campaign Gallery & Neutral Roles */}
        <section id="story" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              01. القصة الجديدة وربطها المباشر بالهوية
            </h2>
            <p className="text-[15.5px] leading-[1.85] text-[#334155]">
              {CAMPAIGN_META.premise}
            </p>
            <p className="text-xs sm:text-[13px] leading-[1.8] text-[#334155] bg-[#e8e5c3] border border-[#cfc9ac] rounded-sm p-4">
              {CAMPAIGN_META.noNamesNote}
            </p>
          </div>

          {/* Real Uploaded Campaign Visuals Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STORY_VISUALS.map((img) => (
              <figure
                key={img.src}
                className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/5] w-full bg-[#0f172a] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <figcaption className="p-4 border-t border-[#cfc9ac] text-xs font-medium text-[#334155]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Core Identity Mapping */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#cfc9ac] pt-8">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#890304]">القاعدة الأساسية · فيليبي 2:4</h3>
              <p className="text-sm leading-[1.8] text-[#334155]">{CAMPAIGN_META.coreRule}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#890304]">خامات خيمة الاجتماع السبعة</h3>
              <p className="text-sm leading-[1.8] text-[#334155]">
                خروج 31: 1–6 بيحط 7 خامات: ذهب، فضة، نحاس، خشب، كتان، زيت، حجر. في القصة كل خامة لوحدها «ناقصة» وبتفشل؛ قيمتها بتتولّد بس لما تشتغل مع غيرها.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#890304]">الرؤية والرسالة</h3>
              <p className="text-sm leading-[1.8] text-[#334155]">{CAMPAIGN_META.visionLink}</p>
              <p className="text-sm leading-[1.8] text-[#4b5563] pt-1">{CAMPAIGN_META.missionLink}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#890304]">السر المركزي</h3>
              <p className="text-sm leading-[1.8] text-[#334155]">{CAMPAIGN_META.centralMystery}</p>
            </div>
          </div>

          {/* The 7-Word Secret Sentence */}
          <div className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 space-y-6 print-surface">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfc9ac] pb-4">
              <div>
                <h3 className="text-sm font-bold text-[#0f172a]">
                  الجملة السرية (7 كلمات طبيعية — كلمة واحدة في كل حلقة)
                </h3>
                <p className="text-xs text-[#4b5563] mt-1">
                  مفيش أي كلمة مصنوعة أو غريبة، وكل كلمة بتفك معنى فيليبي 2:4 وبتتطابق مع التويست في ح7.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(CAMPAIGN_META.secretSentence, 'sentence', 'تم نسخ الجملة السرية')
                }
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0f172a] bg-[#e8e5c3] border border-[#b4ad8b] rounded-sm hover:border-[#890304] cursor-pointer no-print"
              >
                {copiedKey === 'sentence' ? (
                  <Check className="w-3.5 h-3.5 text-[#890304]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#890304]" />
                )}
                <span>نسخ الجملة</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
              {EPISODES.map((ep) => (
                <div
                  key={ep.number}
                  className="py-4 px-2 border-t border-b border-[#cfc9ac] bg-[#e8e5c3] flex flex-col items-center gap-1"
                >
                  <span className="text-[11px] text-[#4b5563] tabular-nums">
                    ح{ep.number} · {ep.materialName}
                  </span>
                  <span className="text-xl font-bold text-[#890304]">
                    {revealSecrets ? ep.secretWord : '؟'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Neutral Roles (including Master appearing in Episode 7 finale) */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#0f172a]">
              الأدوار الأربعة وأقواس التحوّل (بلا أسماء أشخاص)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CHARACTERS.map((char) => (
                <article
                  key={char.id}
                  className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 flex flex-col justify-between gap-6 print-surface"
                >
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-[#0f172a]">{char.name}</h4>
                    <div className="text-xs text-[#4b5563]">
                      {char.role} · {char.biblicalEcho}
                    </div>
                    <p className="text-sm leading-[1.85] text-[#334155] pt-2">
                      {char.description}
                    </p>
                  </div>

                  <div className="border-t border-[#cfc9ac] pt-4 space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="text-[#4b5563]">من: </span>
                      <span className="text-[#334155]">{char.arcFrom}</span>
                    </div>
                    <div>
                      <span className="text-[#890304] font-semibold">إلى: </span>
                      <span className="text-[#0f172a]">{char.arcTo}</span>
                    </div>
                    <div className="pt-2 text-[#4b5563]">
                      علامة بصرية: <span className="text-[#334155]">{char.visualCue}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Emotional Twist Summary */}
          <div className="border-t border-b border-[#b4ad8b] bg-[#e8e5c3] p-6 rounded-sm max-w-4xl mx-auto text-center space-y-4">
            <p className="text-xl sm:text-2xl font-bold leading-[1.6] text-[#0f172a] editorial-balance">
              «دي مش لوحتك... دي لوحة اللي هييجي بعدك.»
            </p>
            <p className="text-sm leading-[1.85] text-[#334155] max-w-3xl mx-auto">
              {CAMPAIGN_META.twistSummary}
            </p>
          </div>
        </section>

        </View>

        <View id="prep" view={view}>
        {/* CHAPTER 02: Set Design & Lighting Plan (Real Room Build) */}
        <section id="set-design" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              02. تصميم الديكور وتوزيع الإضاءة داخل المكان
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#334155]">
              خطة تنفيذية عملية بقماش وخشب فقط داخل القاعة اللي بعتّ صورها — مع توزيع الأوكتا 120cm والأوكتا 90cm و4 أنابيب LED ومصباح الزيت النحاسي بحيث تبدأ البناء والتصوير فورًا.
            </p>
          </div>

          <SetAndLightingSection />
        </section>

        </View>

        <View id="episodes" view={view}>
        {/* CHAPTER 03: Interactive 7-Episode Map + All 7 Real Episode Posters */}
        <section id="episodes" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              03. خريطة وجدول الحلقات السبع
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#334155]">
              {CAMPAIGN_META.scheduleWindow}. حلقتان أسبوعيًا على مدار 3 أسابيع وصولًا لصبيحة 4 فبراير 2027. اضغط على أي بوستر لاستعراض الإضاءة والشفرة واللغز البصري.
            </p>
          </div>

          <EpisodeShowcase
            revealSecrets={revealSecrets}
            onToggleReveal={() => setRevealSecrets((prev) => !prev)}
          />
        </section>

        </View>

        <View id="shoot" view={view}>
        {/* CHAPTER 04: Visual Storyboards & Interactive Shot Checklists */}
        <section id="storyboard" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              04. الستوري بورد وكادرات التصوير
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#334155]">
              10 ألواح مصوّرة تغطي الـ7 حلقات وفيديوَي القادة بالكامل داخل ديكور القاعة الجديدة (السقف الأسود · الأعمدة الخيش · حيط الخشب · الحاجز المصنفر · الأرضية الملوّنة)، مع 81 كادر تفصيلي بمخطط زاوية الكاميرا والديكور الظاهر في كل لقطة.
            </p>
          </div>

          <StoryboardSection />
        </section>

        </View>

        <View id="scripts" view={view}>
        {/* CHAPTER 05 & 06: Full Shot-by-Shot Scripts (Ep 1 & Ep 7) */}
        <section id="scripts" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              05–06. سيناريو الحلقة الأولى والأخيرة
            </h2>

            <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfc9ac] p-1 rounded-sm max-w-full no-print">
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep1')}
                className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep1'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                الحلقة 1 · 40 ثانية
              </button>
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep7')}
                className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep7'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                الحلقة 7 · 100 ثانية
              </button>
            </div>
          </div>

          <div className={`space-y-6 ${activeScriptTab !== 'ep1' ? 'hidden print:block' : ''}`}>
            <div className="border-b border-[#cfc9ac] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#0f172a]">
                  05. الحلقة الأولى — السلك المايل (خامة الذهب)
                </h3>
                <p className="text-xs text-[#4b5563] mt-1 tabular-nums">
                  الخميس 14 يناير 2027 · 40 ثانية · حوار حي مباشر من الثانية 00:00 · كلمة الشفرة: «عينك»
                </p>
              </div>
              <span className="text-xs font-semibold text-[#890304]">الإضاءة: نهار بارد مائل</span>
            </div>
            <ScriptTable beats={EPISODE_1_SCRIPT} />
          </div>

          <div className={`space-y-6 ${activeScriptTab !== 'ep7' ? 'hidden print:block print:mt-10' : ''}`}>
            <div className="border-b border-[#cfc9ac] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#0f172a]">
                  06. الحلقة السابعة (النهاية) — لوحة اللي هييجي بعدك (خامة الحجر)
                </h3>
                <p className="text-xs text-[#4b5563] mt-1 tabular-nums">
                  صباح الخميس 4 فبراير 2027 · 100 ثانية · 3 فصول عاطفية + ظهور المعلّم في الختام · كلمة الشفرة: «كلها»
                </p>
              </div>
              <span className="text-xs font-semibold text-[#890304]">الإضاءة: فجر أزرق ← ذهب شامل</span>
            </div>
            <ScriptTable beats={EPISODE_7_SCRIPT} />
          </div>
        </section>

        {/* CHAPTER 07 & 08: 7 Leaders & 20 Leaders Films + Real Editorial Posters */}
        <section id="leaders" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              07–08. فيديو الـ7 قادة وفيديو الـ20 ليدر
            </h2>

            <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfc9ac] p-1 rounded-sm max-w-full no-print">
              <button
                type="button"
                onClick={() => setActiveLeaderTab('seven')}
                className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'seven'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                7 قادة · التمريرة الصامتة
              </button>
              <button
                type="button"
                onClick={() => setActiveLeaderTab('twenty')}
                className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'twenty'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#334155] hover:text-[#0f172a]'
                }`}
              >
                20 ليدر · كرسي مش ليك
              </button>
            </div>
          </div>

          {/* 2 Real Editorial Posters for the Leaders Track */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {LEADERS_POSTERS.map((poster) => (
              <figure
                key={poster.src}
                className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/5] w-full bg-[#0f172a] overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <figcaption className="p-4 border-t border-[#cfc9ac] text-xs font-medium text-[#334155]">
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
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className={`${film.id === 'twenty' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-6`}>
                    <div className="border-b border-[#cfc9ac] pb-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4b5563] tabular-nums">
                        <span>{film.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.dropDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.duration}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#0f172a]">
                        {film.id === 'seven' ? '07.' : '08.'} «{film.title}»
                      </h3>
                      <div className="text-xs font-semibold text-[#890304]">{film.biblicalAnchor}</div>
                    </div>

                    <p className="text-[15.5px] leading-[1.85] text-[#334155]">
                      {film.coreIdea}
                    </p>
                    <p className="text-sm leading-[1.8] text-[#4b5563]">
                      <span className="text-[#0f172a] font-semibold">ليه الفكرة دي أعمق؟ </span>
                      {film.whyDifferent}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#cfc9ac]">
                      <div>
                        <h4 className="text-xs font-bold text-[#890304] mb-2">الديزاين والأجواء</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
                          {film.visualDesign.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#890304] shrink-0">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#890304] mb-2">تجهيزات التصوير (مشهد واحد)</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
                          {film.setupChecklist.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#890304] shrink-0">·</span>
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

                <ScriptTable beats={film.timeline} caption={`التوزيع الزمني الكامل — ${film.duration}`} />

                <p className="text-lg font-bold text-[#890304] text-center">
                  «{film.closingLine}»
                </p>
              </div>
            );
          })}
        </section>

        </View>

        <View id="prep" view={view}>
        {/* CHAPTER 09: Production Rules, Blueprint & Voice Progression */}
        <section id="production" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
            09. القواعد الإنتاجية والورشة ذات الزوايا الأربع
          </h2>

          <div className="space-y-6">
            <WorkshopFloorplanSvg />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAMERA_ANGLES.map((angle) => (
                <div
                  key={angle.id}
                  className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm p-6 space-y-2 print-surface"
                >
                  <div className="text-xs font-bold text-[#890304]">{angle.id}</div>
                  <h3 className="text-sm font-bold text-[#0f172a]">{angle.label}</h3>
                  <p className="text-xs leading-relaxed text-[#334155]">{angle.position}</p>
                  <p className="text-xs leading-relaxed text-[#4b5563]">{angle.lensMood}</p>
                  <p className="text-xs leading-relaxed text-[#0f172a] pt-2 border-t border-[#cfc9ac]">
                    {angle.usage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-[#cfc9ac]">
            <p className="text-xs sm:text-sm leading-[1.8] text-[#0f172a] bg-[#e8e5c3] border border-[#b4ad8b] rounded-sm p-4">
              {PRODUCTION_RULES.relaxedNote}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#890304]">
                  القواعد الملزمة والمعدّلة ({PRODUCTION_RULES.forbidden.length})
                </h3>
                <ul className="divide-y divide-[#cfc9ac] border-t border-b border-[#cfc9ac]">
                  {PRODUCTION_RULES.forbidden.map((rule, i) => (
                    <li key={rule} className="py-3 text-sm leading-[1.75] text-[#334155] flex gap-4">
                      <span className="text-xs font-bold text-[#890304] tabular-nums shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#0f172a]">
                  إرشادات مرنة — مسموح نخرج براها لو تخدم السيناريو ({PRODUCTION_RULES.mandatory.length})
                </h3>
                <ul className="divide-y divide-[#cfc9ac] border-t border-b border-[#cfc9ac]">
                  {PRODUCTION_RULES.mandatory.map((rule, i) => (
                    <li key={rule} className="py-3 text-sm leading-[1.75] text-[#334155] flex gap-4">
                      <span className="text-xs font-bold text-[#0f172a] tabular-nums shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#cfc9ac]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-[#0f172a]">
                تدرّج مصدر صوت المعلّم عبر الحلقات السبع
              </h3>
              <span className="text-[11px] text-[#4b5563] sm:hidden no-print">
                اسحب الجدول أفقيًا لعرض باقي الأعمدة
              </span>
            </div>
            <div className="overflow-x-auto scroll-subtle border border-[#cfc9ac] rounded-sm">
              <table className="w-full text-right text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#e8e5c3] text-xs text-[#0f172a] border-b border-[#cfc9ac]">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">المرحلة</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">مصدر الصوت</th>
                    <th className="py-3 px-4 font-semibold">الإحساس الدرامي</th>
                  </tr>
                </thead>
                <tbody>
                  {VOICE_PROGRESSION.map((v) => (
                    <tr key={v.stage} className="border-b border-[#cfc9ac] last:border-b-0 bg-[#faf8eb]">
                      <td className="py-3 px-4 font-semibold text-[#890304] whitespace-nowrap">{v.stage}</td>
                      <td className="py-3 px-4 text-[#0f172a] whitespace-nowrap">{v.source}</td>
                      <td className="py-3 px-4 text-[#334155] text-xs leading-relaxed">{v.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        </View>

        <View id="publish" view={view}>
        {/* CHAPTER 10: Hooks, CTA & Hashtags */}
        <section id="hooks" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              10. جدول الخطافات والـCTA والهاشتاجات
            </h2>
            <span className="text-[11px] text-[#4b5563] lg:hidden no-print">
              اسحب الجدول أفقيًا لعرض زر النسخ وباقي الأعمدة
            </span>
          </div>

          <div className="overflow-x-auto scroll-subtle border border-[#cfc9ac] rounded-sm">
            <table className="w-full text-right text-sm border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#e8e5c3] text-xs text-[#0f172a] border-b border-[#cfc9ac]">
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">الإصدار</th>
                  <th className="py-3 px-4 font-semibold">الخطاف (آخر 3 ثواني)</th>
                  <th className="py-3 px-4 font-semibold">CTA (وصف البوست)</th>
                  <th className="py-3 px-4 font-semibold">الهاشتاجات</th>
                  <th className="py-3 px-4 font-semibold w-[76px] text-center no-print">نسخ</th>
                </tr>
              </thead>
              <tbody>
                {ALL_HOOKS_AND_CTA.map((row) => {
                  const copyText = `${row.cta}\n\n${row.hashtags.join(' ')}`;
                  const isCopied = copiedKey === row.label;
                  return (
                    <tr
                      key={row.label}
                      className="border-b border-[#cfc9ac] last:border-b-0 bg-[#faf8eb] align-top"
                    >
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-semibold text-[#0f172a] text-xs">{row.label}</div>
                        <div className="text-[11px] text-[#4b5563] mt-0.5 tabular-nums">{row.date}</div>
                      </td>
                      <td className="py-4 px-4 text-xs leading-relaxed text-[#890304] font-semibold max-w-[230px]">
                        {row.hook}
                      </td>
                      <td className="py-4 px-4 text-xs leading-relaxed text-[#334155] max-w-[230px]">
                        {row.cta}
                      </td>
                      <td className="py-4 px-4 text-[11px] leading-relaxed text-[#4b5563] max-w-[190px]">
                        {row.hashtags.join(' · ')}
                      </td>
                      <td className="py-4 px-4 text-center no-print">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(copyText, row.label, `تم نسخ وصف ${row.label}`)
                          }
                          aria-label={`نسخ وصف وهاشتاجات ${row.label}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#b4ad8b] bg-[#e8e5c3] text-[#0f172a] hover:text-[#890304] hover:border-[#890304] cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-[#890304]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* CHAPTER 11: Real Iconic Final Poster Photo */}
        <section id="poster" className="py-16 border-b border-[#cfc9ac] space-y-8 scroll-mt-16 print-break">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <figure className="bg-[#faf8eb] border border-[#cfc9ac] rounded-sm overflow-hidden">
                <img
                  src={ICONIC_FINAL_POSTER.src}
                  alt={ICONIC_FINAL_POSTER.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                <figcaption className="p-4 border-t border-[#cfc9ac] text-xs text-[#4b5563]">
                  {ICONIC_FINAL_POSTER.caption}
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
                  11. «{ICONIC_POSTER_SPEC.title}»
                </h2>
                <div className="text-xs text-[#4b5563]">{ICONIC_POSTER_SPEC.framing}</div>
              </div>

              <dl className="divide-y divide-[#cfc9ac] border-t border-b border-[#cfc9ac] text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">التكوين البصري</dt>
                  <dd className="text-[#334155] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.composition}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">العنصر البؤري</dt>
                  <dd className="text-[#334155] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.focalElement}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">الإضاءة واللون</dt>
                  <dd className="text-[#334155] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.lightingContrast}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">تايبوجرافي البوستر</dt>
                  <dd className="text-[#334155] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.posterTypography}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">ليه تصلح بوستر؟</dt>
                  <dd className="text-[#334155] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.whyItWorks}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        </View>

        <View id="coverage" view={view}>
        {/* CHAPTER 12: 3-Day Conference Media Coverage Plan */}
        <section id="coverage" className="py-16 space-y-8 scroll-mt-16 print-break">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              12. تغطية موزايك الـ3 أيام (MOSAIC)
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#334155]">
              {COVERAGE_META.dates} · {COVERAGE_META.scale}
            </p>
            <p className="text-xs sm:text-[13px] leading-[1.8] text-[#4b5563]">
              {COVERAGE_META.approachNote}
            </p>
          </div>

          <ThreeDayCoverageSection onNotify={showToast} />
        </section>
        </View>
      </main>

      <footer className="border-t border-[#cfc9ac] bg-[#e8e5c3] pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] py-8 flex flex-wrap items-center justify-between gap-6 text-xs text-[#4b5563]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tracking-[0.15em] font-bold text-[#0f172a]" dir="ltr">
              MOSAIC
            </span>
            <span aria-hidden="true">·</span>
            <span>{CAMPAIGN_META.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>{CAMPAIGN_META.targetDate}</span>
          </div>

          <div className="flex items-center gap-4 no-print">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="text-[#890304] font-semibold hover:text-[#6d0203] cursor-pointer"
            >
              تصدير / طباعة الملف
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#0f172a] hover:text-[#890304]"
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
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-5 left-[max(1rem,env(safe-area-inset-left))] right-[max(1rem,env(safe-area-inset-right))] sm:right-auto z-50 px-4 py-3 text-xs font-semibold bg-[#0f172a] text-[#f8f2bf] rounded-sm text-center sm:text-right no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
