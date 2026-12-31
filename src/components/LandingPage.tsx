import { useEffect, useState, type CSSProperties } from 'react';

type Episode = {
  number: string;
  material: string;
  title: string;
  date: string;
  duration: string;
  secretWord: string;
  accent: string;
  summary: string;
};

const episodes: Episode[] = [
  {
    number: '٠١',
    material: 'الطين',
    title: 'مش باين',
    date: '١٤ يناير ٢٠٢٧',
    duration: '٣٤ ثانية',
    secretWord: 'عينك',
    accent: '#d8ad59',
    summary:
      'القائد بيحط لوحة أول فرقة ومعاها الدفتر ويخرج. الجزء اللي مش باين هو اللي ماسك القطعة — وفي الصورة القديمة أربع عيال وضِلّ خامس!',
  },
  {
    number: '٠٢',
    material: 'الألوان',
    title: 'لون مين؟',
    date: '١٨ يناير ٢٠٢٧',
    duration: '٢٦ ثانية',
    secretWord: 'تشوف',
    accent: '#b8c2bd',
    summary:
      'الصورة أبيض وأسود، فكل واحد يختار لون في نفس الخانة. الصغير يلمس خرزته الزرقا اللي القائد ادّاهاله أول يوم: والخامس جاب إيه؟',
  },
  {
    number: '٠٣',
    material: 'الحجر',
    title: 'على مقاسها',
    date: '٢١ يناير ٢٠٢٧',
    duration: '٢٢ ثانية',
    secretWord: 'مكان',
    accent: '#bd7654',
    summary:
      'الكبير يحاول يدخّل الحجر بالعافية واللوحة تتهز. الصغير يقوله: ما تغصبهاش، لفّها — هي كانت صح وأنا اللي كنت ماسكها غلط.',
  },
  {
    number: '٠٤',
    material: 'النص',
    title: 'مين في النص؟',
    date: '٢٥ يناير ٢٠٢٧',
    duration: '٢٠ ثانية',
    secretWord: 'غيرك',
    accent: '#9b7650',
    summary:
      'الكبير وأبو نضارة يتخانقوا على قطعة النص. البنت تقرأ من الدفتر حكاية الأولانيين، فالكبير يمد القطعة: نحطها سوا.',
  },
  {
    number: '٠٥',
    material: 'الذهب',
    title: 'مايلة',
    date: '٢٨ يناير ٢٠٢٧',
    duration: '٢٠ ثانية',
    secretWord: 'فتبان',
    accent: '#cfc5aa',
    summary:
      'لما الصغير يعدل القطعة الدهبي تطفي لمعتها؛ ولما يرجّعها مايلة تلمع من تاني: مش كل حاجة مختلفة محتاجة تتعدل.',
  },
  {
    number: '٠٦',
    material: 'النجمة',
    title: 'مين صوّر؟',
    date: '١ فبراير ٢٠٢٧',
    duration: '٢٤ ثانية',
    secretWord: 'الصورة',
    accent: '#89906a',
    summary:
      'القطعة تكمل النجمة، والصغير يشاور على الضِلّ الخامس في الصورة القديمة. البنت تفهم: ضِلّ اللي بيصوّر — والباب يتفتح على ضِلّ القائد.',
  },
  {
    number: '٠٧',
    material: 'الخرزة',
    title: 'ادخل',
    date: '٤ فبراير ٢٠٢٧',
    duration: '٦٠ ثانية',
    secretWord: 'كلها',
    accent: '#a2a097',
    summary:
      'الصغير يفك خرزته الزرقا ويدّيها للقائد: النهارده دورك. التايمر يتظبط، والكبير يوسّع له مكان ويقوله: ادخل. تك — الصورة الجديدة جنب القديمة.',
  },
];

const navItems = [
  { href: '#story', label: 'الحكاية' },
  { href: '#episodes', label: 'الحلقات' },
  { href: '#workshop', label: 'الورشة' },
  { href: '#guide', label: 'دليل الإنتاج' },
];

function MosaicMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mosaic-mark ${className}`}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <path className="tile tile--clay" d="M5 5h26v24H5z" />
      <path className="tile tile--gold" d="M37 5h30v15H37z" />
      <path className="tile tile--sage" d="M37 26h30v27H37z" />
      <path className="tile tile--linen" d="M5 35h13v18H5z" />
      <path className="tile tile--copper" d="M24 35h19v18H24z" />
      <path className="tile tile--rust" d="M5 59h26v8H5z" />
      <path className="tile tile--olive" d="M37 59h30v8H37z" />
    </svg>
  );
}

function ArrowIcon({ down = false }: { down?: boolean }) {
  return (
    <svg
      className={down ? 'arrow-icon arrow-icon--down' : 'arrow-icon'}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={down ? 'M12 4v15m0 0 6-6m-6 6-6-6' : 'M19 12H5m0 0 6-6m-6 6 6 6'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="section-label">
      <span className="section-label__number">{number}</span>
      <span className="section-label__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState(0);
  const [revealedEpisodes, setRevealedEpisodes] = useState<number[]>([]);

  const activeEpisode = episodes[activeEpisodeIndex];
  const activeWordIsRevealed = revealedEpisodes.includes(activeEpisodeIndex);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const toggleActiveWord = () => {
    setRevealedEpisodes((current) =>
      current.includes(activeEpisodeIndex)
        ? current.filter((index) => index !== activeEpisodeIndex)
        : [...current, activeEpisodeIndex]
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" dir="rtl">
      <main>
        <section className="hero-section" id="top" aria-labelledby="hero-title">
          <img
            className="hero-backdrop"
            src="/assets/opt/decor_main_wide.webp"
            alt="ورشة مين الخامس الجديدة، تتوسطها طاولة الخيش والفانوس واللوحة الخشب ذات الخانات"
            fetchPriority="high"
          />
          <div className="hero-scrim" aria-hidden="true" />

          <header className="site-header">
            <div className="header-inner page-width">
              <a
                className="brand-lockup"
                href="#top"
                onClick={closeMenu}
                aria-label="MOSAIC، الصفحة الرئيسية"
              >
                <MosaicMark />
                <span className="brand-lockup__text" dir="ltr">
                  MOSAIC
                </span>
              </a>

              <nav
                className={menuOpen ? 'main-nav is-open' : 'main-nav'}
                id="site-navigation"
                aria-label="التنقل الرئيسي"
              >
                {navItems.map((item) => (
                  <a href={item.href} key={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                ))}
                <a className="nav-cta" href="#episodes" onClick={closeMenu}>
                  ادخل الحكاية <ArrowIcon />
                </a>
              </nav>

              <button
                className={menuOpen ? 'menu-toggle is-open' : 'menu-toggle'}
                type="button"
                aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={menuOpen}
                aria-controls="site-navigation"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span />
                <span />
              </button>
            </div>
          </header>

          <div className="hero-layout page-width">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="hero-kicker__dot" aria-hidden="true" />
                حكاية الملتقى الكشفي السادس
              </p>
              <h1 className="hero-title" id="hero-title">
                <span className="hero-wordmark" dir="ltr">
                  MOSAIC
                </span>
                <span className="hero-arabic-title">
                  قطع مختلفة،
                  <em>حكاية واحدة.</em>
                </span>
              </h1>
              <p className="hero-description">
                سبع خامات، وسبع حلقات، وكل كلمة بتقرّبنا من لوحة واحدة.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#story">
                  اكتشف الحكاية <ArrowIcon />
                </a>
                <a className="hero-text-link" href="#episodes">
                  اجمع الكلمات
                </a>
              </div>
            </div>
          </div>

          <a className="hero-scroll page-width" href="#story">
            <span>انزل جوه الحكاية</span>
            <ArrowIcon down />
          </a>
        </section>

        <section className="story-section paper-field" id="story" aria-labelledby="story-title">
          <div className="story-grid page-width">
            <div className="story-copy" data-reveal>
              <SectionLabel number="٠١">أصل الحكاية</SectionLabel>
              <h2 className="section-heading" id="story-title">
                أربعة في الصورة،
                <span>ومين الخامس؟</span>
              </h2>
              <p className="story-intro">
                من سنين، خمس عيال في أول فرقة كشافة بدأوا لوحة موزاييك: أربعة ظهروا في الصورة، والخامس هو اللي صوّرهم وساب كلمة مستخبية تحت كل حتة في دفتره. النهارده هو القائد، وبيدّي اللوحة لأربعة من فرقته عشان يكمّلوها ويكتشفوا مين الخامس.
              </p>

              <blockquote className="verse-quote">
                <span className="verse-quote__line" aria-hidden="true" />
                <p>
                  «لا ينظر كل واحد إلى ما هو لنفسه، بل كل واحد إلى ما هو لآخرين أيضًا».
                </p>
                <cite>فيليبي ٢: ٤</cite>
              </blockquote>
            </div>

            <figure className="story-visual" data-reveal>
              <img
                src="/assets/opt/story_eye.webp"
                alt="عين ترى انعكاس شريك يقف داخل الورشة"
                loading="lazy"
                decoding="async"
              />
              <div className="story-visual__shade" aria-hidden="true" />
              <figcaption>
                <span>الحكاية تبدأ من نظرة</span>
                <strong>شوف اللي قدامك.</strong>
              </figcaption>
              <span className="story-visual__index" aria-hidden="true">
                ٠١ / ٠٧
              </span>
            </figure>
          </div>
        </section>

        <section className="episodes-section" id="episodes" aria-labelledby="episodes-title">
          <div className="episodes-inner page-width">
            <div className="episodes-heading" data-reveal>
              <SectionLabel number="٠٢">رحلة الخامات</SectionLabel>
              <h2 className="section-heading" id="episodes-title">
                كل خامة بتسيب كلمة.
              </h2>
              <p>
                اختار خامة، شوف حكايتها، واجمع الكلمات اللي بتتخبّى في كل حلقة.
              </p>
            </div>

            <div className="episode-selector" role="group" aria-label="اختار خامة وحلقة">
              {episodes.map((episode, index) => (
                <button
                  className={
                    index === activeEpisodeIndex
                      ? 'episode-tab is-active'
                      : 'episode-tab'
                  }
                  type="button"
                  key={episode.number}
                  aria-pressed={index === activeEpisodeIndex}
                  style={{ '--episode-accent': episode.accent } as CSSProperties}
                  onClick={() => setActiveEpisodeIndex(index)}
                >
                  <span className="episode-tab__number">{episode.number}</span>
                  <span className="episode-tab__material">{episode.material}</span>
                </button>
              ))}
            </div>

            <div
              className="episode-panel"
              id="episode-detail"
              key={activeEpisodeIndex}
              style={{ '--episode-accent': activeEpisode.accent } as CSSProperties}
            >
              <div className="material-stage" aria-label={`خامة الحلقة: ${activeEpisode.material}`}>
                <span className="material-stage__overline">
                  الحلقة {activeEpisode.number} <span>/ ٠٧</span>
                </span>
                <div className="material-stage__orbit" aria-hidden="true" />
                <MosaicMark className="material-stage__mark" />
                <span className="material-stage__number" dir="ltr">
                  {activeEpisode.number.replace('٠', '0')}
                </span>
                <span className="material-stage__name">{activeEpisode.material}</span>
              </div>

              <div className="episode-copy" aria-live="polite">
                <p className="episode-meta">
                  <span>{activeEpisode.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.duration}</span>
                </p>
                <h3>{activeEpisode.title}</h3>
                <p className="episode-summary">{activeEpisode.summary}</p>

                <div className="episode-secret">
                  <div className="episode-secret__word">
                    <span>الكلمة المخبّية</span>
                    <strong>{activeWordIsRevealed ? activeEpisode.secretWord : '؟'}</strong>
                  </div>
                  <button
                    className="reveal-button"
                    type="button"
                    aria-pressed={activeWordIsRevealed}
                    onClick={toggleActiveWord}
                  >
                    {activeWordIsRevealed ? 'اخفِ الكلمة' : 'اكشف كلمة الحلقة'}
                    <ArrowIcon />
                  </button>
                </div>
              </div>
            </div>

            <div className="cipher-board" data-reveal>
              <div className="cipher-board__heading">
                <div>
                  <span className="cipher-board__eyebrow">الشفرة الكاملة</span>
                  <h3>كل قطعة تكمّل اللي جنبها.</h3>
                </div>
                <span className="cipher-progress" aria-live="polite">
                  {revealedEpisodes.length} من ٧ كلمات
                </span>
              </div>
              <div className="cipher-words" aria-label="كلمات الشفرة السرية">
                {episodes.map((episode, index) => {
                  const isRevealed = revealedEpisodes.includes(index);
                  return (
                    <button
                      className={
                        isRevealed ? 'cipher-word is-revealed' : 'cipher-word'
                      }
                      type="button"
                      key={episode.number}
                      aria-label={`${isRevealed ? episode.secretWord : 'كلمة مخفية'}، الحلقة ${episode.number}`}
                      aria-pressed={index === activeEpisodeIndex}
                      onClick={() => setActiveEpisodeIndex(index)}
                    >
                      <span className="cipher-word__number">{episode.number}</span>
                      <span className="cipher-word__text">
                        {isRevealed ? episode.secretWord : '•••'}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="cipher-board__hint">
                اختار كل حلقة واكشف كلمتها عشان تسمع الجملة كاملة.
              </p>
              {revealedEpisodes.length === episodes.length && (
                <p className="cipher-complete" role="status">
                  عينك تشوف مكان غيرك فتبان الصورة كلها.
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="workshop-section paper-field" id="workshop" aria-labelledby="workshop-title">
          <div className="workshop-grid page-width">
            <figure className="workshop-visual" data-reveal>
              <img
                src="/assets/opt/set_lighting_rig_bts.webp"
                alt="تجهيز الورشة قبل التصوير، بإضاءة وأخشاب وخامات موزاييك"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>من قلب الورشة</span>
                <span>كل تفصيلة لها دور</span>
              </figcaption>
            </figure>

            <div className="workshop-copy" data-reveal>
              <SectionLabel number="٠٣">وراء الصورة</SectionLabel>
              <h2 className="section-heading" id="workshop-title">
                المكان نفسه
                <span>جزء من الحكاية.</span>
              </h2>
              <p>
                خشب خام، قماش، ضوء بيتغيّر، وحاجز بيخبي نص الصورة. الورشة الحقيقية بتتحول مع كل حلقة، لحد ما النور يجمع الخامات كلها.
              </p>
              <a className="text-link" href="#guide">
                افتح دليل الإنتاج وتغطية الـ3 أيام <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="footer-brand" href="#top" aria-label="MOSAIC، العودة للأعلى">
            <MosaicMark />
            <span dir="ltr">MOSAIC</span>
          </a>
          <p>قطع مختلفة، لوحة واحدة.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a className="footer-top" href="#coverage">
              تغطية 3 أيام
            </a>
            <a className="footer-top" href="#guide">
              دليل الإنتاج
            </a>
            <a className="footer-top" href="#top">
              للأعلى <ArrowIcon down />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
