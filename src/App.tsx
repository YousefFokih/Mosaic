import React, { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, FileDown } from 'lucide-react';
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
  HeroFrameVisual,
  IconicPosterSvg,
  TwentyLeadersRingSvg,
  WorkshopFloorplanSvg,
} from './components/DiagramVisuals';
import { SetAndLightingSection } from './components/SetAndLightingSection';
import { EpisodeShowcase } from './components/EpisodeShowcase';
import { StoryboardSection } from './components/StoryboardSection';
import { ScriptTable } from './components/ScriptTable';
import { ExportModal } from './components/ExportModal';

const NAV_LINKS = [
  { href: '#story', label: 'القصة' },
  { href: '#episodes', label: 'الحلقات' },
  { href: '#set-design', label: 'الديكور' },
  { href: '#storyboard', label: 'الستوري بورد' },
  { href: '#leaders', label: 'القادة' },
];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [revealSecrets, setRevealSecrets] = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const [activeLeaderTab, setActiveLeaderTab] = useState<'seven' | 'twenty'>('seven');
  const [activeScriptTab, setActiveScriptTab] = useState<'ep1' | 'ep7'>('ep1');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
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
    <div className="min-h-dvh bg-[#f3f0dc] text-[#00113a] font-sans">
      {/* Minimal 3-Zone Top Bar Contract (safe-area aware for notched iPhones) */}
      <header className="sticky top-0 z-40 pt-[env(safe-area-inset-top)] bg-[#f3f0dc]/95 backdrop-blur-sm border-b border-[#cfcaaa] no-print">
        <div className="max-w-[1200px] mx-auto h-14 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-mono text-base font-semibold tracking-[0.18em] text-[#00113a] whitespace-nowrap shrink-0 hover:text-[#890304] transition-colors"
            dir="ltr"
          >
            MOSAIC
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#002263]"
            aria-label="أقسام الملف"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#890304] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="min-h-[38px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold bg-[#890304] text-[#f8f2bf] rounded-sm hover:bg-[#6d0203] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span>تصدير الملف</span>
            </button>
          </div>
        </div>

        {/* Thin compositor-only reading progress line */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#890304] origin-right transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <main id="top" className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))]">
        {/* Non-sticky mobile-only quick section nav so iPhone/Android users can jump cleanly */}
        <nav
          aria-label="تنقل سريع بين الأقسام"
          className="md:hidden flex items-center gap-1.5 overflow-x-auto scroll-subtle py-3 border-b border-[#cfcaaa] no-print"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={`m-${link.href}`}
              href={link.href}
              className="min-h-[36px] inline-flex items-center px-3 text-xs font-medium text-[#002263] bg-[#faf8eb] border border-[#cfcaaa] rounded-sm whitespace-nowrap shrink-0 active:border-[#890304] active:text-[#890304]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* HERO — Calm Light-First Monograph Opener */}
        <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#cfcaaa]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#435375] tabular-nums">
                  <span>ملف الحملة الدعائية الجديدة</span>
                  <span aria-hidden="true">·</span>
                  <span>7 حلقات + فيديوهان خاصان</span>
                  <span aria-hidden="true">·</span>
                  <span>{CAMPAIGN_META.targetDate}</span>
                </div>

                <h1 className="font-display text-[clamp(1.95rem,5.2vw,3.5rem)] leading-[1.22] text-[#00113a] editorial-balance">
                  {CAMPAIGN_META.seriesTitle}
                </h1>

                <p className="font-display text-xl sm:text-2xl text-[#890304] leading-snug">
                  «{CAMPAIGN_META.tagline}»
                </p>

                <p className="text-[16px] leading-[1.85] text-[#002263] max-w-2xl">
                  {CAMPAIGN_META.logline}
                </p>
              </div>

              <div className="pt-6 border-t border-[#cfcaaa] space-y-3">
                <blockquote className="font-display text-xl sm:text-[23px] leading-[1.65] text-[#00113a]">
                  {CAMPAIGN_META.verse}
                </blockquote>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#435375]">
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

          {/* Full-width Campaign Key Strip below Hero Split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-12 border-t border-[#cfcaaa] tabular-nums">
            <div>
              <div className="text-xs text-[#435375] mb-1">بناء الحلقات</div>
              <div className="text-xl font-semibold text-[#00113a]">7 حلقات</div>
              <div className="text-xs text-[#002263] mt-0.5">خامة لكل حلقة (14 يناير – 4 فبراير)</div>
            </div>
            <div>
              <div className="text-xs text-[#435375] mb-1">إجمالي المدة</div>
              <div className="text-xl font-semibold text-[#00113a]">25–35 ث / 85 ث</div>
              <div className="text-xs text-[#002263] mt-0.5">حلقات قصيرة سريعة + نهاية عاطفية</div>
            </div>
            <div>
              <div className="text-xs text-[#435375] mb-1">مكان التصوير</div>
              <div className="text-xl font-semibold text-[#00113a]">القاعة الفعلية</div>
              <div className="text-xs text-[#002263] mt-0.5">قماش + خشب + 4 زوايا كاميرا</div>
            </div>
            <div>
              <div className="text-xs text-[#435375] mb-1">فيديوهات القادة</div>
              <div className="text-xl font-semibold text-[#00113a]">7 قادة + 20 ليدر</div>
              <div className="text-xs text-[#002263] mt-0.5">65 ثانية لكل فيديو · مشهد واحد</div>
            </div>
          </div>
        </section>

        {/* CHAPTER 01: Story, Identity & Neutral Roles */}
        <section id="story" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-12 sm:space-y-14 scroll-mt-16">
          <div className="space-y-4 max-w-3xl">
            <div className="text-xs text-[#890304] font-semibold">الفصل الأول · إعادة بناء كاملة من الصفر</div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
              01. القصة الجديدة وربطها المباشر بالهوية
            </h2>
            <p className="text-[15.5px] leading-[1.85] text-[#002263]">
              {CAMPAIGN_META.premise}
            </p>
            <p className="text-xs sm:text-[13px] leading-[1.8] text-[#002263] bg-[#e8e5c3] border border-[#cfcaaa] rounded-sm px-4 py-3">
              {CAMPAIGN_META.noNamesNote}
            </p>
          </div>

          {/* Core Identity Mapping */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#cfcaaa] pt-10">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#890304]">القاعدة الأساسية · فيليبي 2:4</h3>
              <p className="text-sm leading-[1.8] text-[#002263]">{CAMPAIGN_META.coreRule}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#890304]">خامات خيمة الاجتماع السبعة</h3>
              <p className="text-sm leading-[1.8] text-[#002263]">
                خروج 31: 1–6 بيحط 7 خامات: ذهب، فضة، نحاس، خشب، كتان، زيت، حجر. في القصة كل خامة لوحدها «ناقصة» وبتفشل؛ قيمتها بتتولّد بس لما تشتغل مع غيرها.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#890304]">الرؤية والرسالة</h3>
              <p className="text-sm leading-[1.8] text-[#002263]">{CAMPAIGN_META.visionLink}</p>
              <p className="text-sm leading-[1.8] text-[#435375] pt-1">{CAMPAIGN_META.missionLink}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#890304]">السر المركزي</h3>
              <p className="text-sm leading-[1.8] text-[#002263]">{CAMPAIGN_META.centralMystery}</p>
            </div>
          </div>

          {/* The 7-Word Secret Sentence */}
          <div className="bg-[#faf8eb] border border-[#cfcaaa] rounded-sm p-6 sm:p-8 print-surface">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfcaaa] pb-5 mb-6">
              <div>
                <h3 className="text-sm font-semibold text-[#00113a]">
                  الجملة السرية (7 كلمات طبيعية — كلمة واحدة في كل حلقة)
                </h3>
                <p className="text-xs text-[#435375] mt-1">
                  مفيش أي كلمة مصنوعة أو غريبة، وكل كلمة بتفك معنى فيليبي 2:4 وبتتطابق مع التويست في ح7.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    CAMPAIGN_META.secretSentence,
                    'sentence',
                    'تم نسخ الجملة السرية'
                  )
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#00113a] bg-[#e8e5c3] border border-[#b6b08d] rounded-sm hover:border-[#890304] transition-colors cursor-pointer no-print"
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
                  className="py-4 px-2 border-t border-b border-[#cfcaaa] bg-[#f8f2bf]/50 flex flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[11px] text-[#435375] tabular-nums">
                    ح{ep.number} · {ep.materialName}
                  </span>
                  <span className="font-display text-2xl sm:text-[26px] text-[#890304]">
                    {revealSecrets ? ep.secretWord : '؟'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Neutral Roles */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#00113a]">
              الأدوار الثلاثة وأقواس التحوّل (بلا أسماء أشخاص)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CHARACTERS.map((char) => (
                <article
                  key={char.id}
                  className="bg-[#faf8eb] border border-[#cfcaaa] rounded-sm p-6 flex flex-col justify-between gap-5 print-surface"
                >
                  <div className="space-y-3">
                    <div className="text-xs text-[#890304] font-medium">{char.role}</div>
                    <h4 className="font-display text-3xl text-[#00113a]">{char.name}</h4>
                    <div className="text-xs text-[#435375]">{char.biblicalEcho}</div>
                    <p className="text-sm leading-[1.85] text-[#002263] pt-1">
                      {char.description}
                    </p>
                  </div>

                  <div className="border-t border-[#d8d3b6] pt-4 space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="text-[#435375]">من: </span>
                      <span className="text-[#002263]">{char.arcFrom}</span>
                    </div>
                    <div>
                      <span className="text-[#890304] font-medium">إلى: </span>
                      <span className="text-[#00113a]">{char.arcTo}</span>
                    </div>
                    <div className="pt-2 text-[#435375]">
                      علامة بصرية: <span className="text-[#002263]">{char.visualCue}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Emotional Twist Summary */}
          <div className="border-t border-b border-[#b6b08d] bg-[#e8e5c3]/60 px-6 py-8 rounded-sm max-w-4xl mx-auto text-center space-y-3">
            <div className="text-xs text-[#890304] font-semibold">النهاية العاطفية · اللي بيكتشفوه في الحلقة 7</div>
            <p className="font-display text-2xl sm:text-[26px] leading-[1.7] text-[#00113a] editorial-balance">
              «دي مش لوحتك... دي لوحة اللي هييجي بعدك.»
            </p>
            <p className="text-sm leading-[1.85] text-[#002263] max-w-3xl mx-auto">
              {CAMPAIGN_META.twistSummary}
            </p>
          </div>
        </section>

        {/* CHAPTER 02: Set Design & Lighting Plan (Real Room Build) */}
        <section id="set-design" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#890304] font-semibold">
              الفصل الثاني · مبني بالكامل على صور قاعتك الحقيقية
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
              02. تصميم الديكور وتوزيع الإضاءة داخل المكان
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#002263]">
              خطة تنفيذية عملية بقماش وخشب فقط داخل القاعة اللي بعتّ صورها — مع توزيع الأوكتا 120cm والأوكتا 90cm و4 أنابيب LED ومصباح الزيت النحاسي بحيث تبدأ البناء والتصوير فورًا.
            </p>
          </div>

          <SetAndLightingSection />
        </section>

        {/* CHAPTER 03: Interactive 7-Episode Map */}
        <section id="episodes" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#890304] font-semibold">
              الفصل الثالث · {CAMPAIGN_META.scheduleWindow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
              03. خريطة وجدول الحلقات السبع
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#002263]">
              حلقتان أسبوعيًا على مدار 3 أسابيع وصولًا لصبيحة 4 فبراير 2027. اضغط على أي خامة لاستعراض الإضاءة والشفرة واللغز البصري، أو استخدم مفتاح إخفاء الجملة أثناء العرض على الفريق.
            </p>
          </div>

          <EpisodeShowcase
            revealSecrets={revealSecrets}
            onToggleReveal={() => setRevealSecrets((prev) => !prev)}
          />
        </section>

        {/* CHAPTER 04: Visual Storyboards & Interactive Shot Checklists */}
        <section id="storyboard" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-8 scroll-mt-16 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#890304] font-semibold">
              الفصل الرابع · مبنية بالكامل على سيناريوهات القصة الجديدة
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
              04. الستوري بورد وكادرات التصوير
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#002263]">
              10 ألواح مصوّرة تغطي الـ7 حلقات وفيديوَي القادة بالكامل داخل ديكور القاعة الجديدة (السقف الأسود · الأعمدة الخيش · حيط الخشب · الحاجز المصنفر · الأرضية الملوّنة)، مع 81 كادر تفصيلي بمخطط زاوية الكاميرا والديكور الظاهر في كل لقطة.
            </p>
          </div>

          <StoryboardSection />
        </section>

        {/* CHAPTER 05 & 06: Full Shot-by-Shot Scripts (Ep 1 & Ep 7) */}
        <section id="scripts" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-10 sm:space-y-12 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs text-[#890304] font-semibold">
                الفصل الخامس والسادس · تفصيل بالثانية والصورة والصوت
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
                05–06. سيناريو الحلقة الأولى والأخيرة
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfcaaa] p-1 rounded-sm max-w-full no-print">
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep1')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep1'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#002263] hover:text-[#00113a]'
                }`}
              >
                الحلقة 1 · 30 ثانية
              </button>
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep7')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep7'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#002263] hover:text-[#00113a]'
                }`}
              >
                الحلقة 7 · 85 ثانية
              </button>
            </div>
          </div>

          {/* Ep 1 Script (shown when selected on screen, always included in print) */}
          <div className={`space-y-5 ${activeScriptTab !== 'ep1' ? 'hidden print:block' : ''}`}>
            <div className="border-b border-[#cfcaaa] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#00113a]">
                  05. الحلقة الأولى — السلك المايل (خامة الذهب)
                </h3>
                <p className="text-xs text-[#435375] mt-1 tabular-nums">
                  الخميس 14 يناير 2027 · 30 ثانية · أول 8 ثواني بصرية صامتة بالكامل · كلمة الشفرة: «عينك»
                </p>
              </div>
              <span className="text-xs font-medium text-[#890304]">الإضاءة: نهار بارد مائل</span>
            </div>
            <ScriptTable beats={EPISODE_1_SCRIPT} />
          </div>

          {/* Ep 7 Script */}
          <div className={`space-y-5 ${activeScriptTab !== 'ep7' ? 'hidden print:block print:mt-10' : ''}`}>
            <div className="border-b border-[#cfcaaa] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#00113a]">
                  06. الحلقة السابعة (النهاية) — لوحة اللي هييجي بعدك (خامة الحجر)
                </h3>
                <p className="text-xs text-[#435375] mt-1 tabular-nums">
                  صباح الخميس 4 فبراير 2027 · 85 ثانية · 3 فصول عاطفية · كلمة الشفرة: «كلها»
                </p>
              </div>
              <span className="text-xs font-medium text-[#890304]">الإضاءة: فجر أزرق ← ذهب شامل</span>
            </div>
            <ScriptTable beats={EPISODE_7_SCRIPT} />
          </div>
        </section>

        {/* CHAPTER 07 & 08: 7 Leaders & 20 Leaders Films */}
        <section id="leaders" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-10 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs text-[#890304] font-semibold">
                الفصل السابع والثامن · أفكار جديدة خارج أي قالب تقليدي
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
                07–08. فيديو الـ7 قادة وفيديو الـ20 ليدر
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-[#e8e5c3] border border-[#cfcaaa] p-1 rounded-sm max-w-full no-print">
              <button
                type="button"
                onClick={() => setActiveLeaderTab('seven')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'seven'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#002263] hover:text-[#00113a]'
                }`}
              >
                7 قادة · التمريرة الصامتة
              </button>
              <button
                type="button"
                onClick={() => setActiveLeaderTab('twenty')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'twenty'
                    ? 'bg-[#890304] text-[#f8f2bf] font-semibold'
                    : 'text-[#002263] hover:text-[#00113a]'
                }`}
              >
                20 ليدر · كرسي مش ليك
              </button>
            </div>
          </div>

          {/* Interactive on-screen switcher, renders both when printing */}
          {[SEVEN_LEADERS_FILM, TWENTY_LEADERS_FILM].map((film) => {
            const isHidden = film.id !== currentLeaderFilm.id;
            return (
              <div
                key={film.id}
                className={`space-y-8 ${isHidden ? 'hidden print:block print:mt-14' : ''}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className={`${film.id === 'twenty' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
                    <div className="border-b border-[#cfcaaa] pb-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#435375] mb-2 tabular-nums">
                        <span>{film.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.dropDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.duration}</span>
                      </div>
                      <h3 className="font-display text-3xl text-[#00113a]">
                        {film.id === 'seven' ? '07.' : '08.'} «{film.title}»
                      </h3>
                      <div className="text-xs font-medium text-[#890304] mt-2">{film.biblicalAnchor}</div>
                    </div>

                    <p className="text-[15.5px] leading-[1.85] text-[#002263]">
                      {film.coreIdea}
                    </p>
                    <p className="text-sm leading-[1.8] text-[#435375]">
                      <span className="text-[#00113a] font-semibold">ليه الفكرة دي أعمق؟ </span>
                      {film.whyDifferent}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#cfcaaa]">
                      <div>
                        <h4 className="text-xs font-semibold text-[#890304] mb-2.5">الديزاين والأجواء</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#002263]">
                          {film.visualDesign.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#890304] shrink-0">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#890304] mb-2.5">تجهيزات التصوير (مشهد واحد)</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#002263]">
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

                <p className="font-display text-xl text-[#890304] text-center pt-2">
                  «{film.closingLine}»
                </p>
              </div>
            );
          })}
        </section>

        {/* CHAPTER 09: Production Rules, Blueprint & Voice Progression */}
        <section id="production" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-12 sm:space-y-14 scroll-mt-16 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#890304] font-semibold">
              الفصل التاسع · دليل التنفيذ والتصوير
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
              09. القواعد الإنتاجية والورشة ذات الزوايا الأربع
            </h2>
          </div>

          {/* Architectural Workshop Blueprint + 4 Angles */}
          <div className="space-y-6">
            <WorkshopFloorplanSvg />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CAMERA_ANGLES.map((angle) => (
                <div
                  key={angle.id}
                  className="bg-[#faf8eb] border border-[#cfcaaa] rounded-sm p-5 space-y-2 print-surface"
                >
                  <div className="font-mono text-xs font-semibold text-[#890304]">{angle.id}</div>
                  <h3 className="text-sm font-semibold text-[#00113a]">{angle.label}</h3>
                  <p className="text-xs leading-relaxed text-[#002263]">{angle.position}</p>
                  <p className="text-xs leading-relaxed text-[#435375]">{angle.lensMood}</p>
                  <p className="text-xs leading-relaxed text-[#00113a] pt-2 border-t border-[#d8d3b6]">
                    {angle.usage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strict Forbidden vs Mandatory Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#cfcaaa]">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-[#890304]">
                قواعد «ممنوع» الصارمة ({PRODUCTION_RULES.forbidden.length})
              </h3>
              <ul className="divide-y divide-[#d8d3b6] border-t border-b border-[#cfcaaa]">
                {PRODUCTION_RULES.forbidden.map((rule, i) => (
                  <li key={rule} className="py-3 text-sm leading-[1.75] text-[#002263] flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#890304] tabular-nums shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-semibold text-[#00113a]">
                قواعد «إلزامي» في كل حلقة ({PRODUCTION_RULES.mandatory.length})
              </h3>
              <ul className="divide-y divide-[#d8d3b6] border-t border-b border-[#cfcaaa]">
                {PRODUCTION_RULES.mandatory.map((rule, i) => (
                  <li key={rule} className="py-3 text-sm leading-[1.75] text-[#002263] flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#00113a] tabular-nums shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Master's Voice Progression Table */}
          <div className="space-y-4 pt-6 border-t border-[#cfcaaa]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-[#00113a]">
                تدرّج مصدر صوت المعلّم عبر الحلقات السبع
              </h3>
              <span className="text-[11px] text-[#435375] sm:hidden no-print">
                اسحب الجدول أفقيًا لعرض باقي الأعمدة
              </span>
            </div>
            <div className="overflow-x-auto scroll-subtle border border-[#cfcaaa] rounded-sm">
              <table className="w-full text-right text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#e8e5c3] text-xs text-[#002263] border-b border-[#cfcaaa]">
                    <th className="py-3 px-4 font-medium whitespace-nowrap">المرحلة</th>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">مصدر الصوت</th>
                    <th className="py-3 px-4 font-medium">الإحساس الدرامي</th>
                  </tr>
                </thead>
                <tbody>
                  {VOICE_PROGRESSION.map((v) => (
                    <tr key={v.stage} className="border-b border-[#d8d3b6] last:border-b-0 bg-[#faf8eb]">
                      <td className="py-3 px-4 font-medium text-[#890304] whitespace-nowrap">{v.stage}</td>
                      <td className="py-3 px-4 text-[#00113a] whitespace-nowrap">{v.source}</td>
                      <td className="py-3 px-4 text-[#002263] text-xs leading-relaxed">{v.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CHAPTER 10: Hooks, CTA & Hashtags */}
        <section id="hooks" className="py-14 sm:py-20 lg:py-24 border-b border-[#cfcaaa] space-y-8 scroll-mt-16 print-break">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-3 max-w-3xl">
              <div className="text-xs text-[#890304] font-semibold">
                الفصل العاشر · جاهز للنشر المباشر
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
                10. جدول الخطافات والـCTA والهاشتاجات
              </h2>
            </div>
            <span className="text-[11px] text-[#435375] lg:hidden no-print">
              اسحب الجدول أفقيًا لعرض زر النسخ وباقي الأعمدة
            </span>
          </div>

          <div className="overflow-x-auto scroll-subtle border border-[#cfcaaa] rounded-sm">
            <table className="w-full text-right text-sm border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#e8e5c3] text-xs text-[#002263] border-b border-[#cfcaaa]">
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">الإصدار</th>
                  <th className="py-3.5 px-4 font-medium">الخطاف (آخر 3 ثواني)</th>
                  <th className="py-3.5 px-4 font-medium">CTA (وصف البوست)</th>
                  <th className="py-3.5 px-4 font-medium">الهاشتاجات</th>
                  <th className="py-3.5 px-4 font-medium w-[76px] text-center no-print">نسخ</th>
                </tr>
              </thead>
              <tbody>
                {ALL_HOOKS_AND_CTA.map((row) => {
                  const copyText = `${row.cta}\n\n${row.hashtags.join(' ')}`;
                  const isCopied = copiedKey === row.label;
                  return (
                    <tr
                      key={row.label}
                      className="border-b border-[#d8d3b6] last:border-b-0 bg-[#faf8eb] align-top"
                    >
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-semibold text-[#00113a] text-xs">{row.label}</div>
                        <div className="text-[11px] text-[#435375] mt-0.5 tabular-nums">{row.date}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed text-[#890304] font-medium max-w-[230px]">
                        {row.hook}
                      </td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed text-[#002263] max-w-[230px]">
                        {row.cta}
                      </td>
                      <td className="py-3.5 px-4 text-[11px] leading-relaxed text-[#435375] max-w-[190px]">
                        {row.hashtags.join(' · ')}
                      </td>
                      <td className="py-3.5 px-4 text-center no-print">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(copyText, row.label, `تم نسخ وصف ${row.label}`)
                          }
                          aria-label={`نسخ وصف وهاشتاجات ${row.label}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#b6b08d] bg-[#e8e5c3] text-[#002263] hover:text-[#890304] hover:border-[#890304] transition-colors cursor-pointer"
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

        {/* CHAPTER 11: Iconic Poster Shot */}
        <section id="poster" className="py-14 sm:py-20 lg:py-24 space-y-10 scroll-mt-16 print-break">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <IconicPosterSvg />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="text-xs text-[#890304] font-semibold">
                  الفصل الحادي عشر · اللقطة الأيقونية (البوستر الرسمي)
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#00113a]">
                  11. «{ICONIC_POSTER_SPEC.title}»
                </h2>
                <div className="text-xs text-[#435375]">{ICONIC_POSTER_SPEC.framing}</div>
              </div>

              <dl className="divide-y divide-[#d8d3b6] border-t border-b border-[#cfcaaa] text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">التكوين البصري</dt>
                  <dd className="text-[#002263] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.composition}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">العنصر البؤري</dt>
                  <dd className="text-[#002263] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.focalElement}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">الإضاءة واللون</dt>
                  <dd className="text-[#002263] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.lightingContrast}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">تايبوجرافي البوستر</dt>
                  <dd className="text-[#002263] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.posterTypography}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#890304] font-semibold sm:col-span-1">ليه تصلح بوستر؟</dt>
                  <dd className="text-[#002263] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.whyItWorks}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Light-Cream Editorial Footer */}
      <footer className="border-t border-[#cfcaaa] bg-[#e8e5c3] pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] py-8 sm:py-10 flex flex-wrap items-center justify-between gap-6 text-xs text-[#435375]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono tracking-[0.15em] font-semibold text-[#00113a]" dir="ltr">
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
              className="text-[#890304] font-medium hover:text-[#6d0203] transition-colors cursor-pointer"
            >
              تصدير / طباعة الملف
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#002263] hover:text-[#00113a] transition-colors"
            >
              <span>للأعلى</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Export Modal */}
      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        onNotify={showToast}
      />

      {/* Transient copy/export confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] right-[max(1rem,env(safe-area-inset-right))] sm:right-auto z-50 px-4 py-2.5 text-xs font-medium bg-[#002263] text-[#f8f2bf] border border-[#00113a] rounded-sm shadow-xl text-center sm:text-right no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
