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
import { EpisodeShowcase } from './components/EpisodeShowcase';
import { ScriptTable } from './components/ScriptTable';
import { ExportModal } from './components/ExportModal';

const NAV_LINKS = [
  { href: '#story', label: 'القصة' },
  { href: '#episodes', label: 'الحلقات' },
  { href: '#scripts', label: 'السيناريوهات' },
  { href: '#leaders', label: 'القادة' },
  { href: '#production', label: 'الإنتاج' },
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
    <div className="min-h-screen bg-[#121110] text-[#F2ECE1] font-sans">
      {/* Minimal 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-14 bg-[#121110]/95 backdrop-blur-sm border-b border-[#2E2A25] no-print">
        <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-mono text-base font-semibold tracking-[0.18em] text-[#F2ECE1] whitespace-nowrap shrink-0 hover:text-[#DFBD7D] transition-colors"
            dir="ltr"
          >
            MOZAIK
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#B0A79A]"
            aria-label="أقسام الملف"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 py-1"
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
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C89B4B] text-[#121110] rounded-sm hover:bg-[#DFBD7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span>تصدير الملف</span>
            </button>
          </div>
        </div>

        {/* Thin compositor-only reading progress line */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#C89B4B] origin-right transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <main id="top" className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* HERO — Cinematic Monograph Opener */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[#2E2A25]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B0A79A] tabular-nums">
                  <span>ملف الحملة الدعائية الجديدة</span>
                  <span aria-hidden="true">·</span>
                  <span>7 حلقات + فيديوهان خاصان</span>
                  <span aria-hidden="true">·</span>
                  <span>{CAMPAIGN_META.targetDate}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.2] text-[#F2ECE1] editorial-balance">
                  {CAMPAIGN_META.seriesTitle}
                </h1>

                <p className="font-display text-xl sm:text-2xl text-[#DFBD7D] leading-snug">
                  «{CAMPAIGN_META.tagline}»
                </p>

                <p className="text-[16px] leading-[1.85] text-[#CFC6B8] max-w-2xl">
                  {CAMPAIGN_META.logline}
                </p>
              </div>

              <div className="pt-6 border-t border-[#2E2A25] space-y-3">
                <blockquote className="font-display text-xl sm:text-[23px] leading-[1.65] text-[#F2ECE1]">
                  {CAMPAIGN_META.verse}
                </blockquote>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B0A79A]">
                  <span className="text-[#C89B4B] font-medium">{CAMPAIGN_META.verseRef}</span>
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-12 border-t border-[#2E2A25] tabular-nums">
            <div>
              <div className="text-xs text-[#9B9285] mb-1">بناء الحلقات</div>
              <div className="text-xl font-semibold text-[#F2ECE1]">7 حلقات</div>
              <div className="text-xs text-[#B0A79A] mt-0.5">خامة لكل حلقة (14 يناير – 4 فبراير)</div>
            </div>
            <div>
              <div className="text-xs text-[#9B9285] mb-1">إجمالي المدة</div>
              <div className="text-xl font-semibold text-[#F2ECE1]">25–35 ث / 85 ث</div>
              <div className="text-xs text-[#B0A79A] mt-0.5">حلقات قصيرة سريعة + نهاية عاطفية</div>
            </div>
            <div>
              <div className="text-xs text-[#9B9285] mb-1">مكان التصوير</div>
              <div className="text-xl font-semibold text-[#F2ECE1]">ورشة واحدة</div>
              <div className="text-xs text-[#B0A79A] mt-0.5">مقسومة بزجاج + 4 زوايا كاميرا</div>
            </div>
            <div>
              <div className="text-xs text-[#9B9285] mb-1">فيديوهات القادة</div>
              <div className="text-xl font-semibold text-[#F2ECE1]">7 قادة + 20 ليدر</div>
              <div className="text-xs text-[#B0A79A] mt-0.5">65 ثانية لكل فيديو · مشهد واحد</div>
            </div>
          </div>
        </section>

        {/* CHAPTER 01: Story, Identity & Characters */}
        <section id="story" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-14">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#C89B4B] font-medium">الفصل الأول · إعادة بناء كاملة من الصفر</div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              01. القصة الجديدة وربطها المباشر بالهوية
            </h2>
            <p className="text-[15.5px] leading-[1.85] text-[#CFC6B8]">
              {CAMPAIGN_META.premise}
            </p>
          </div>

          {/* Core Identity Mapping */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#2E2A25] pt-10">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#DFBD7D]">القاعدة الأساسية · فيليبي 2:4</h3>
              <p className="text-sm leading-[1.8] text-[#CFC6B8]">{CAMPAIGN_META.coreRule}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#DFBD7D]">بصلئيل وأهوليآب · 7 خامات</h3>
              <p className="text-sm leading-[1.8] text-[#CFC6B8]">
                خروج 31: 1–6 بيحط 7 خامات: ذهب، فضة، نحاس، خشب، كتان، زيت، حجر. في القصة كل خامة لوحدها «معيبة» وبتفشل؛ قيمتها بتتولّد بس لما تشتغل مع غيرها.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#DFBD7D]">الرؤية والرسالة</h3>
              <p className="text-sm leading-[1.8] text-[#CFC6B8]">{CAMPAIGN_META.visionLink}</p>
              <p className="text-sm leading-[1.8] text-[#B0A79A] pt-1">{CAMPAIGN_META.missionLink}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#DFBD7D]">السر المركزي</h3>
              <p className="text-sm leading-[1.8] text-[#CFC6B8]">{CAMPAIGN_META.centralMystery}</p>
            </div>
          </div>

          {/* The 7-Word Secret Sentence */}
          <div className="bg-[#1A1816] border border-[#2E2A25] rounded-sm p-6 sm:p-8 print-surface">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2E2A25] pb-5 mb-6">
              <div>
                <h3 className="text-sm font-semibold text-[#F2ECE1]">
                  الجملة السرية (7 كلمات طبيعية — كلمة واحدة في كل حلقة)
                </h3>
                <p className="text-xs text-[#A8A095] mt-1">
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
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F2ECE1] bg-[#24201C] border border-[#3B352D] rounded-sm hover:border-[#C89B4B] transition-colors cursor-pointer no-print"
              >
                {copiedKey === 'sentence' ? (
                  <Check className="w-3.5 h-3.5 text-[#C89B4B]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#C89B4B]" />
                )}
                <span>نسخ الجملة</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
              {EPISODES.map((ep) => (
                <div
                  key={ep.number}
                  className="py-4 px-2 border-t border-b border-[#2E2A25] flex flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[11px] text-[#9B9285] tabular-nums">
                    ح{ep.number} · {ep.materialName}
                  </span>
                  <span className="font-display text-2xl sm:text-[26px] text-[#DFBD7D]">
                    {revealSecrets ? ep.secretWord : '؟'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Characters */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#F2ECE1]">
              الشخصيات الثلاث وأقواس التحوّل
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CHARACTERS.map((char) => (
                <article
                  key={char.id}
                  className="bg-[#1A1816] border border-[#2E2A25] rounded-sm p-6 flex flex-col justify-between gap-5 print-surface"
                >
                  <div className="space-y-3">
                    <div className="text-xs text-[#C89B4B]">{char.role}</div>
                    <h4 className="font-display text-3xl text-[#F2ECE1]">{char.name}</h4>
                    <div className="text-xs text-[#9B9285]">{char.biblicalEcho}</div>
                    <p className="text-sm leading-[1.85] text-[#CFC6B8] pt-1">
                      {char.description}
                    </p>
                  </div>

                  <div className="border-t border-[#2E2A25] pt-4 space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="text-[#9B9285]">من: </span>
                      <span className="text-[#DDD5C8]">{char.arcFrom}</span>
                    </div>
                    <div>
                      <span className="text-[#C89B4B]">إلى: </span>
                      <span className="text-[#F2ECE1]">{char.arcTo}</span>
                    </div>
                    <div className="pt-2 text-[#9B9285]">
                      علامة بصرية: <span className="text-[#B8AFA2]">{char.visualCue}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Emotional Twist Summary */}
          <div className="border-t border-b border-[#3A3228] py-8 max-w-4xl mx-auto text-center space-y-3">
            <div className="text-xs text-[#C89B4B]">النهاية العاطفية · اللي بيكتشفوه في الحلقة 7</div>
            <p className="font-display text-2xl sm:text-[26px] leading-[1.7] text-[#F2ECE1] editorial-balance">
              «دي مش لوحتك... دي لوحة اللي هييجي بعدك.»
            </p>
            <p className="text-sm leading-[1.85] text-[#B8AFA2] max-w-3xl mx-auto">
              {CAMPAIGN_META.twistSummary}
            </p>
          </div>
        </section>

        {/* CHAPTER 02: Interactive 7-Episode Map */}
        <section id="episodes" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-8 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#C89B4B] font-medium">
              الفصل الثاني · {CAMPAIGN_META.scheduleWindow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              02. خريطة وجدول الحلقات السبع
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#B0A79A]">
              حلقتان أسبوعيًا على مدار 3 أسابيع وصولًا لصبيحة 4 فبراير 2027. اضغط على أي خامة لاستعراض الإضاءة والشفرة واللغز البصري، أو استخدم مفتاح إخفاء الجملة أثناء العرض على الفريق.
            </p>
          </div>

          <EpisodeShowcase
            revealSecrets={revealSecrets}
            onToggleReveal={() => setRevealSecrets((prev) => !prev)}
          />
        </section>

        {/* CHAPTER 03 & 04: Full Shot-by-Shot Scripts (Ep 1 & Ep 7) */}
        <section id="scripts" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-12 print-break">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs text-[#C89B4B] font-medium">
                الفصل الثالث والرابع · تفصيل بالثانية والصورة والصوت
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                03–04. سيناريو الحلقة الأولى والأخيرة
              </h2>
            </div>

            <div className="flex items-center gap-1 bg-[#1A1816] border border-[#2E2A25] p-1 rounded-sm no-print">
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep1')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep1'
                    ? 'bg-[#C89B4B] text-[#121110] font-semibold'
                    : 'text-[#B0A79A] hover:text-[#F2ECE1]'
                }`}
              >
                الحلقة 1 · 30 ثانية
              </button>
              <button
                type="button"
                onClick={() => setActiveScriptTab('ep7')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScriptTab === 'ep7'
                    ? 'bg-[#C89B4B] text-[#121110] font-semibold'
                    : 'text-[#B0A79A] hover:text-[#F2ECE1]'
                }`}
              >
                الحلقة 7 · 85 ثانية
              </button>
            </div>
          </div>

          {/* Ep 1 Script (shown when selected on screen, always included in print) */}
          <div className={`space-y-5 ${activeScriptTab !== 'ep1' ? 'hidden print:block' : ''}`}>
            <div className="border-b border-[#2E2A25] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F2ECE1]">
                  03. الحلقة الأولى — السلك المايل (خامة الذهب)
                </h3>
                <p className="text-xs text-[#B0A79A] mt-1 tabular-nums">
                  الخميس 14 يناير 2027 · 30 ثانية · أول 8 ثواني بصرية صامتة بالكامل · كلمة الشفرة: «عينك»
                </p>
              </div>
              <span className="text-xs text-[#DFBD7D]">الإضاءة: نهار بارد مائل</span>
            </div>
            <ScriptTable beats={EPISODE_1_SCRIPT} />
          </div>

          {/* Ep 7 Script */}
          <div className={`space-y-5 ${activeScriptTab !== 'ep7' ? 'hidden print:block print:mt-10' : ''}`}>
            <div className="border-b border-[#2E2A25] pb-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F2ECE1]">
                  04. الحلقة السابعة (النهاية) — لوحة اللي هييجي بعدك (خامة الحجر)
                </h3>
                <p className="text-xs text-[#B0A79A] mt-1 tabular-nums">
                  صباح الخميس 4 فبراير 2027 · 85 ثانية · 3 فصول عاطفية · كلمة الشفرة: «كلها»
                </p>
              </div>
              <span className="text-xs text-[#DFBD7D]">الإضاءة: فجر أزرق ← ذهب شامل</span>
            </div>
            <ScriptTable beats={EPISODE_7_SCRIPT} />
          </div>
        </section>

        {/* CHAPTER 05 & 06: 7 Leaders & 20 Leaders Films */}
        <section id="leaders" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-10 print-break">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs text-[#C89B4B] font-medium">
                الفصل الخامس والسادس · أفكار جديدة خارج أي قالب تقليدي
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                05–06. فيديو الـ7 قادة وفيديو الـ20 ليدر
              </h2>
            </div>

            <div className="flex items-center gap-1 bg-[#1A1816] border border-[#2E2A25] p-1 rounded-sm no-print">
              <button
                type="button"
                onClick={() => setActiveLeaderTab('seven')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'seven'
                    ? 'bg-[#C89B4B] text-[#121110] font-semibold'
                    : 'text-[#B0A79A] hover:text-[#F2ECE1]'
                }`}
              >
                7 قادة · التمريرة الصامتة
              </button>
              <button
                type="button"
                onClick={() => setActiveLeaderTab('twenty')}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLeaderTab === 'twenty'
                    ? 'bg-[#C89B4B] text-[#121110] font-semibold'
                    : 'text-[#B0A79A] hover:text-[#F2ECE1]'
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
                    <div className="border-b border-[#2E2A25] pb-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#B0A79A] mb-2 tabular-nums">
                        <span>{film.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.dropDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{film.duration}</span>
                      </div>
                      <h3 className="font-display text-3xl text-[#F2ECE1]">
                        {film.id === 'seven' ? '05.' : '06.'} «{film.title}»
                      </h3>
                      <div className="text-xs text-[#C89B4B] mt-2">{film.biblicalAnchor}</div>
                    </div>

                    <p className="text-[15.5px] leading-[1.85] text-[#DDD5C8]">
                      {film.coreIdea}
                    </p>
                    <p className="text-sm leading-[1.8] text-[#B0A79A]">
                      <span className="text-[#F2ECE1] font-medium">ليه الفكرة دي أعمق؟ </span>
                      {film.whyDifferent}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#2E2A25]">
                      <div>
                        <h4 className="text-xs font-semibold text-[#DFBD7D] mb-2.5">الديزاين والأجواء</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#CFC6B8]">
                          {film.visualDesign.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#C89B4B] shrink-0">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#DFBD7D] mb-2.5">تجهيزات التصوير (مشهد واحد)</h4>
                        <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#CFC6B8]">
                          {film.setupChecklist.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#C89B4B] shrink-0">·</span>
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

                <p className="font-display text-xl text-[#DFBD7D] text-center pt-2">
                  «{film.closingLine}»
                </p>
              </div>
            );
          })}
        </section>

        {/* CHAPTER 07: Production Rules, Blueprint & Voice Progression */}
        <section id="production" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-14 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#C89B4B] font-medium">
              الفصل السابع · دليل التنفيذ والتصوير
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              07. القواعد الإنتاجية والورشة ذات الزوايا الأربع
            </h2>
          </div>

          {/* Architectural Workshop Blueprint + 4 Angles */}
          <div className="space-y-6">
            <WorkshopFloorplanSvg />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CAMERA_ANGLES.map((angle) => (
                <div
                  key={angle.id}
                  className="bg-[#1A1816] border border-[#2E2A25] rounded-sm p-5 space-y-2 print-surface"
                >
                  <div className="font-mono text-xs text-[#C89B4B]">{angle.id}</div>
                  <h3 className="text-sm font-semibold text-[#F2ECE1]">{angle.label}</h3>
                  <p className="text-xs leading-relaxed text-[#B0A79A]">{angle.position}</p>
                  <p className="text-xs leading-relaxed text-[#9B9285]">{angle.lensMood}</p>
                  <p className="text-xs leading-relaxed text-[#DDD5C8] pt-1 border-t border-[#2E2A25]">
                    {angle.usage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strict Forbidden vs Mandatory Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#2E2A25]">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-[#E5A9A0]">
                قواعد «ممنوع» الصارمة ({PRODUCTION_RULES.forbidden.length})
              </h3>
              <ul className="divide-y divide-[#24201C] border-t border-b border-[#24201C]">
                {PRODUCTION_RULES.forbidden.map((rule, i) => (
                  <li key={rule} className="py-3 text-sm leading-[1.75] text-[#DDD5C8] flex gap-3">
                    <span className="font-mono text-xs text-[#A8827D] tabular-nums shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-semibold text-[#DFBD7D]">
                قواعد «إلزامي» في كل حلقة ({PRODUCTION_RULES.mandatory.length})
              </h3>
              <ul className="divide-y divide-[#24201C] border-t border-b border-[#24201C]">
                {PRODUCTION_RULES.mandatory.map((rule, i) => (
                  <li key={rule} className="py-3 text-sm leading-[1.75] text-[#DDD5C8] flex gap-3">
                    <span className="font-mono text-xs text-[#C89B4B] tabular-nums shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Master's Voice Progression Table */}
          <div className="space-y-4 pt-6 border-t border-[#2E2A25]">
            <h3 className="text-base font-semibold text-[#F2ECE1]">
              تدرّج مصدر صوت المعلم عبر الحلقات السبع
            </h3>
            <div className="overflow-x-auto scroll-subtle border border-[#2E2A25] rounded-sm">
              <table className="w-full text-right text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#1A1816] text-xs text-[#B0A79A] border-b border-[#2E2A25]">
                    <th className="py-3 px-4 font-medium whitespace-nowrap">المرحلة</th>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">مصدر الصوت</th>
                    <th className="py-3 px-4 font-medium">الإحساس الدرامي</th>
                  </tr>
                </thead>
                <tbody>
                  {VOICE_PROGRESSION.map((v) => (
                    <tr key={v.stage} className="border-b border-[#24201C] last:border-b-0 bg-[#141210]">
                      <td className="py-3 px-4 font-medium text-[#DFBD7D] whitespace-nowrap">{v.stage}</td>
                      <td className="py-3 px-4 text-[#F2ECE1] whitespace-nowrap">{v.source}</td>
                      <td className="py-3 px-4 text-[#CFC6B8] text-xs leading-relaxed">{v.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CHAPTER 08: Hooks, CTA & Hashtags */}
        <section id="hooks" className="py-16 sm:py-24 border-b border-[#2E2A25] space-y-8 print-break">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs text-[#C89B4B] font-medium">
              الفصل الثامن · جاهز للنشر المباشر
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              08. جدول الخطافات والـCTA والهاشتاجات
            </h2>
          </div>

          <div className="overflow-x-auto scroll-subtle border border-[#2E2A25] rounded-sm">
            <table className="w-full text-right text-sm border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#1A1816] text-xs text-[#B0A79A] border-b border-[#2E2A25]">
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
                      className="border-b border-[#24201C] last:border-b-0 bg-[#141210] align-top"
                    >
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-medium text-[#F2ECE1] text-xs">{row.label}</div>
                        <div className="text-[11px] text-[#9B9285] mt-0.5 tabular-nums">{row.date}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed text-[#DFBD7D] max-w-[230px]">
                        {row.hook}
                      </td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed text-[#DDD5C8] max-w-[230px]">
                        {row.cta}
                      </td>
                      <td className="py-3.5 px-4 text-[11px] leading-relaxed text-[#A8A095] max-w-[190px]">
                        {row.hashtags.join(' · ')}
                      </td>
                      <td className="py-3.5 px-4 text-center no-print">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(copyText, row.label, `تم نسخ وصف ${row.label}`)
                          }
                          aria-label={`نسخ وصف وهاشتاجات ${row.label}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#3B352D] bg-[#1A1816] text-[#B0A79A] hover:text-[#F2ECE1] hover:border-[#C89B4B] transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-[#C89B4B]" />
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

        {/* CHAPTER 09: Iconic Poster Shot */}
        <section id="poster" className="py-16 sm:py-24 space-y-10 print-break">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <IconicPosterSvg />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="text-xs text-[#C89B4B] font-medium">
                  الفصل التاسع · اللقطة الأيقونية (البوستر الرسمي)
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                  09. «{ICONIC_POSTER_SPEC.title}»
                </h2>
                <div className="text-xs text-[#A8A095]">{ICONIC_POSTER_SPEC.framing}</div>
              </div>

              <dl className="divide-y divide-[#2E2A25] border-t border-b border-[#2E2A25] text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#C89B4B] font-medium sm:col-span-1">التكوين البصري</dt>
                  <dd className="text-[#DDD5C8] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.composition}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#C89B4B] font-medium sm:col-span-1">العنصر البؤري</dt>
                  <dd className="text-[#DDD5C8] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.focalElement}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#C89B4B] font-medium sm:col-span-1">الإضاءة واللون</dt>
                  <dd className="text-[#DDD5C8] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.lightingContrast}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#C89B4B] font-medium sm:col-span-1">تايبوجرافي البوستر</dt>
                  <dd className="text-[#DDD5C8] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.posterTypography}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <dt className="text-[#C89B4B] font-medium sm:col-span-1">ليه تصلح بوستر؟</dt>
                  <dd className="text-[#F2ECE1] leading-[1.8] sm:col-span-3">
                    {ICONIC_POSTER_SPEC.whyItWorks}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#2E2A25] bg-[#100F0E]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-wrap items-center justify-between gap-6 text-xs text-[#A8A095]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono tracking-[0.15em] text-[#F2ECE1]" dir="ltr">
              MOZAIK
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
              className="text-[#DFBD7D] hover:text-[#F2ECE1] transition-colors cursor-pointer"
            >
              تصدير / طباعة الملف
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#B0A79A] hover:text-[#F2ECE1] transition-colors"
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
          className="fixed bottom-6 left-6 z-50 px-4 py-2.5 text-xs font-medium bg-[#211E1B] text-[#F2ECE1] border border-[#C89B4B]/60 rounded-sm shadow-xl no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
