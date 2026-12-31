import type { ReactNode } from 'react';

export function MosaicMark({ className = '' }: { className?: string }) {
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

export function ArrowIcon({ down = false, className = '' }: { down?: boolean; className?: string }) {
  return (
    <svg
      className={`${down ? 'arrow-icon arrow-icon--down' : 'arrow-icon'} ${className}`}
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

interface EditorialLabelProps {
  number: string;
  children: ReactNode;
  tone?: 'paper' | 'forest';
}

export function EditorialLabel({ number, children, tone = 'paper' }: EditorialLabelProps) {
  const isForest = tone === 'forest';
  return (
    <p
      className={`flex items-center gap-3 text-xs tracking-[0.04em] ${
        isForest ? 'text-[#b8c1b4]' : 'text-[#667167]'
      }`}
    >
      <span
        className={`font-[Arial,sans-serif] text-[13px] font-bold leading-none tracking-[0.06em] tabular-nums ${
          isForest ? 'text-[#d5ad61]' : 'text-[#b94f36]'
        }`}
      >
        {number}
      </span>
      <span
        className={`w-8 h-px shrink-0 ${isForest ? 'bg-[#d5ad61]/80' : 'bg-[#b94f36]/75'}`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  );
}

interface GuideHeroBannerProps {
  id?: string;
  chapterNumber: string;
  kicker: string;
  titleMain: string;
  titleAccent: string;
  description: string;
  imageSrc: string;
  mobileImageSrc?: string;
  imageAlt: string;
  meta?: string;
  actions?: ReactNode;
  tall?: boolean;
  priority?: boolean;
}

export function GuideHeroBanner({
  id,
  chapterNumber,
  kicker,
  titleMain,
  titleAccent,
  description,
  imageSrc,
  mobileImageSrc,
  imageAlt,
  meta,
  actions,
  tall = false,
  priority = false,
}: GuideHeroBannerProps) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden bg-[#121b16] text-[#f5efdf] scroll-mt-16 border-b border-[#d5ad61]/20 ${
        tall ? 'min-h-[430px] sm:min-h-[500px]' : 'min-h-[300px] sm:min-h-[350px]'
      } flex items-end`}
    >
      <picture className="absolute inset-0 -z-10 block w-full h-full">
        {mobileImageSrc && <source media="(max-width: 639px)" srcSet={mobileImageSrc} />}
        <img
          src={imageSrc}
          alt={imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Atmospheric directional scrim matching LandingPage vibrancy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(270deg, rgba(12, 20, 15, 0.88) 0%, rgba(16, 26, 20, 0.68) 46%, rgba(12, 18, 14, 0.16) 100%), linear-gradient(0deg, rgba(18, 27, 22, 0.82) 0%, rgba(18, 27, 22, 0.14) 50%, rgba(18, 27, 22, 0.30) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-9 py-12 sm:py-16">
        <div className="max-w-2xl space-y-5">
          <EditorialLabel number={chapterNumber} tone="forest">
            {kicker}
          </EditorialLabel>

          <h1 className="text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.28] editorial-balance">
            <span className="block text-[#f5efdf]">{titleMain}</span>
            <span className="block text-[#d5ad61]">{titleAccent}</span>
          </h1>

          <p className="text-sm sm:text-base text-[#f5efdf]/80 leading-[1.9] max-w-xl">
            {description}
          </p>

          {(meta || actions) && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {actions}
              {meta && (
                <span className="text-xs text-[#f5efdf]/65 tabular-nums">{meta}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
