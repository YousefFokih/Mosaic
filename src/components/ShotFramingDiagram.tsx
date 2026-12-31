import React from 'react';

export type CameraZone = 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'OH' | 'SL';

interface ShotFramingDiagramProps {
  zone: CameraZone;
  shotNumber: number;
  lens: string;
  warmth?: 'cool' | 'split' | 'warm' | 'amber' | 'dark' | 'gold';
}

interface ZoneSpec {
  label: string;
  height: string;
  frameLabel: string;
  camX: number;
  camY: number;
  targetX: number;
  targetY: number;
  spread: number;
}

const ZONE_META: Record<CameraZone, ZoneSpec> = {
  A1: {
    label: 'وايد المحور',
    height: '1.35م (صدر)',
    frameLabel: 'الترابيزة + القاعة كاملة',
    camX: 60,
    camY: 85,
    targetX: 60,
    targetY: 38,
    spread: 36,
  },
  A2: {
    label: 'ماكرو الخانات',
    height: 'فوق اللوحة 60–90°',
    frameLabel: 'قاع الخانة والإيدين',
    camX: 52,
    camY: 56,
    targetX: 52,
    targetY: 44,
    spread: 14,
  },
  A3: {
    label: 'حوار الترابيزة',
    height: '1.1م (جالس)',
    frameLabel: 'القارئ + الدفتر + الفانوس',
    camX: 88,
    camY: 66,
    targetX: 58,
    targetY: 42,
    spread: 21,
  },
  A4: {
    label: 'كشف الباب الخلفي',
    height: '1.25م (وسط)',
    frameLabel: 'الستارة + ضِلّ القائد',
    camX: 72,
    camY: 74,
    targetX: 16,
    targetY: 36,
    spread: 26,
  },
  A5: {
    label: 'بورتريه وعاطفة',
    height: 'مستوى العين',
    frameLabel: 'وش أو خرزة مع عزل',
    camX: 68,
    camY: 60,
    targetX: 55,
    targetY: 42,
    spread: 12,
  },
  OH: {
    label: 'علوية Top-Down',
    height: 'عمودي 90°',
    frameLabel: '4 إيدين جوه الخانة',
    camX: 52,
    camY: 44,
    targetX: 52,
    targetY: 44,
    spread: 16,
  },
  SL: {
    label: 'عكسية / سلايدر',
    height: '1.2م (متحرك)',
    frameLabel: 'الدولاب + الأركان',
    camX: 28,
    camY: 22,
    targetX: 72,
    targetY: 70,
    spread: 25,
  },
};

const WARMTH_TINT: Record<NonNullable<ShotFramingDiagramProps['warmth']>, { bg: string; glow: string; rim: string }> = {
  cool: { bg: '#111a20', glow: '#7ca8c9', rim: '#a8cbe4' },
  split: { bg: '#121b1a', glow: '#d5ad61', rim: '#8fb8d6' },
  warm: { bg: '#171612', glow: '#d5ad61', rim: '#ecc87c' },
  amber: { bg: '#1b140e', glow: '#d48640', rim: '#e8aa62' },
  dark: { bg: '#0c0f0e', glow: '#a98546', rim: '#c7a262' },
  gold: { bg: '#1a170e', glow: '#f0c55b', rim: '#f8da85' },
};

const FrameViewfinderPreview: React.FC<{
  zone: CameraZone;
  warmth: NonNullable<ShotFramingDiagramProps['warmth']>;
}> = ({ zone, warmth }) => {
  const palette = WARMTH_TINT[warmth];
  return (
    <svg viewBox="0 0 112 72" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <rect width="112" height="72" fill={palette.bg} />
      {/* subtle ambient wash */}
      {zone === 'A4' ? (
        <ellipse cx="56" cy="40" rx="22" ry="30" fill={palette.glow} opacity="0.28" />
      ) : (
        <ellipse cx="56" cy="22" rx="44" ry="18" fill={palette.rim} opacity="0.12" />
      )}

      {/* Rule of thirds faint grid */}
      <line x1="37" y1="0" x2="37" y2="72" stroke="#f5efdf" strokeOpacity="0.1" strokeWidth="0.6" />
      <line x1="75" y1="0" x2="75" y2="72" stroke="#f5efdf" strokeOpacity="0.1" strokeWidth="0.6" />
      <line x1="0" y1="24" x2="112" y2="24" stroke="#f5efdf" strokeOpacity="0.1" strokeWidth="0.6" />
      <line x1="0" y1="48" x2="112" y2="48" stroke="#f5efdf" strokeOpacity="0.1" strokeWidth="0.6" />

      {/* Subject composition silhouette */}
      {zone === 'A1' && (
        <>
          <rect x="26" y="4" width="60" height="4" fill={palette.rim} opacity="0.5" />
          <rect x="22" y="44" width="68" height="20" fill="#2b241c" stroke={palette.glow} strokeWidth="0.6" opacity="0.9" />
          <rect x="34" y="48" width="26" height="9" fill="none" stroke={palette.glow} strokeWidth="0.7" />
          <circle cx="72" cy="41" r="4" fill={palette.glow} opacity="0.85" />
          {[31, 44, 57, 70, 82].map((cx) => (
            <g key={cx} opacity="0.78">
              <circle cx={cx} cy="27" r="4" fill="#eee6d5" />
              <path d={`M${cx - 5},44 C${cx - 5},34 ${cx + 5},34 ${cx + 5},44`} fill="#9b7650" />
            </g>
          ))}
        </>
      )}

      {(zone === 'A2' || zone === 'OH') && (
        <>
          <rect x="18" y="10" width="76" height="52" fill="#2c2015" stroke={palette.glow} strokeWidth="1" />
          <rect x="26" y="16" width="28" height="19" fill="#18120c" stroke={palette.glow} strokeWidth="0.6" />
          <rect x="58" y="16" width="28" height="19" fill="#18120c" stroke={palette.glow} strokeWidth="0.6" />
          <rect x="26" y="39" width="28" height="17" fill="#18120c" stroke={palette.glow} strokeWidth="0.6" />
          <rect x="58" y="39" width="28" height="17" fill="#18120c" stroke={palette.glow} strokeWidth="0.6" />
          <circle cx="72" cy="25" r="4" fill={palette.glow} opacity="0.85" />
          {zone === 'OH' && (
            <>
              <rect x="12" y="22" width="22" height="5" rx="2" fill="#eee6d5" opacity="0.6" transform="rotate(24 12 22)" />
              <rect x="82" y="20" width="22" height="5" rx="2" fill="#eee6d5" opacity="0.6" transform="rotate(-24 104 20)" />
              <rect x="12" y="54" width="22" height="5" rx="2" fill="#eee6d5" opacity="0.6" transform="rotate(-22 12 54)" />
              <rect x="82" y="54" width="22" height="5" rx="2" fill="#eee6d5" opacity="0.6" transform="rotate(22 104 54)" />
            </>
          )}
        </>
      )}

      {zone === 'A3' && (
        <>
          <rect x="6" y="50" width="100" height="22" fill="#292118" />
          <circle cx="43" cy="26" r="10" fill="#eee6d5" opacity="0.85" />
          <path d="M24,62 C26,40 60,40 62,62" fill="#8b7352" opacity="0.9" />
          <polygon points="34,54 58,52 62,60 30,62" fill="#eee6d5" opacity="0.7" />
          <circle cx="84" cy="40" r="6" fill={palette.glow} opacity="0.88" />
          <rect x="78" y="45" width="12" height="9" rx="1" fill="none" stroke={palette.glow} strokeWidth="0.9" />
        </>
      )}

      {zone === 'A4' && (
        <>
          <rect x="40" y="6" width="32" height="56" fill={palette.glow} opacity="0.55" />
          <circle cx="56" cy="26" r="6" fill="#121b16" />
          <rect x="49" y="32" width="14" height="28" rx="3" fill="#121b16" />
          <polygon points="49,60 63,60 76,72 34,72" fill="#121b16" opacity="0.8" />
          <circle cx="24" cy="38" r="5" fill="#eee6d5" opacity="0.65" />
          <circle cx="88" cy="40" r="5" fill="#eee6d5" opacity="0.65" />
        </>
      )}

      {zone === 'A5' && (
        <>
          <circle cx="56" cy="29" r="14" fill="#eee6d5" opacity="0.88" />
          <path d="M30,72 C32,46 80,46 82,72" fill="#6f5c41" opacity="0.92" />
          <circle cx="56" cy="54" r="3" fill="#2d77d4" />
          <rect x="12" y="18" width="12" height="10" fill={palette.glow} opacity="0.18" />
          <rect x="86" y="40" width="14" height="11" fill="#b94f36" opacity="0.3" />
        </>
      )}

      {zone === 'SL' && (
        <>
          <rect x="10" y="16" width="22" height="46" fill="#4f3723" opacity="0.85" />
          <rect x="44" y="42" width="30" height="18" fill="#2b241c" stroke={palette.glow} strokeWidth="0.6" />
          <rect x="82" y="32" width="18" height="15" rx="1.5" fill="#b94f36" opacity="0.7" />
          <circle cx="58" cy="36" r="4" fill={palette.glow} opacity="0.85" />
          <line x1="20" y1="66" x2="92" y2="66" stroke="#f5efdf" strokeWidth="1" strokeDasharray="3 2" opacity="0.55" />
        </>
      )}

      {/* Corner viewfinder brackets */}
      <path d="M4,12 L4,4 L12,4 M100,4 L108,4 L108,12 M108,60 L108,68 L100,68 M12,68 L4,68 L4,60" fill="none" stroke="#d5ad61" strokeWidth="1.2" opacity="0.85" />
    </svg>
  );
};

export const ShotFramingDiagram: React.FC<ShotFramingDiagramProps> = ({
  zone,
  shotNumber,
  lens,
  warmth = 'warm',
}) => {
  const m = ZONE_META[zone];

  const dx = m.targetX - m.camX;
  const dy = m.targetY - m.camY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  return (
    <div className="space-y-1.5" aria-label={`مخطط زاوية الكاميرا وشكل الكادر للكادر ${shotNumber} (${m.label})`}>
      <div className="grid grid-cols-12 gap-1.5">
        {/* Top-down placement map (7 cols) */}
        <div className="col-span-7 aspect-[16/10] border border-[#24382d]/25 bg-[#121b16] overflow-hidden relative">
          <svg
            viewBox="0 0 120 90"
            className="w-full h-full block"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Wood slat back wall + cool upper daylight slit */}
            <rect x="20" y="4" width="80" height="7" fill="#6b5137" opacity="0.8" />
            <rect x="38" y="3" width="44" height="3" fill="#99c2de" opacity="0.9" />

            {/* Doorway backlight reveal (left) */}
            <rect x="4" y="24" width="8" height="24" fill="#e5b857" opacity="0.7" />
            <text x="15" y="38" fill="#e5b857" fontSize="5" opacity="0.9">
              باب
            </text>

            {/* Trophy corner (top left) */}
            <rect x="6" y="8" width="12" height="10" fill="#d5ad61" opacity="0.35" stroke="#d5ad61" strokeWidth="0.6" />

            {/* Red CRT TV corner (right) */}
            <rect x="104" y="24" width="10" height="14" rx="1" fill="#b94f36" opacity="0.85" />
            <text x="109" y="44" fill="#eee6d5" fontSize="4.6" textAnchor="middle" opacity="0.7">
              TV
            </text>

            {/* Burlap pillars */}
            <rect x="28" y="28" width="6" height="6" fill="#9b7650" stroke="#eee6d5" strokeWidth="0.4" />
            <rect x="86" y="28" width="6" height="6" fill="#9b7650" stroke="#eee6d5" strokeWidth="0.4" />

            {/* Main hero table + recessed board + hurricane lantern */}
            <rect x="36" y="34" width="48" height="22" rx="1" fill="#24382d" stroke="#d5ad61" strokeWidth="0.75" />
            <rect x="42" y="39" width="22" height="12" fill="#18120c" stroke="#eee6d5" strokeWidth="0.5" opacity="0.9" />
            <circle cx="74" cy="44" r="2.6" fill="#f2c86a" />

            {/* Sightline cone */}
            {zone === 'OH' ? (
              <>
                <circle cx={m.camX} cy={m.camY} r="18" fill="none" stroke="#d5ad61" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx={m.camX} cy={m.camY} r="8" fill="#d5ad61" opacity="0.25" />
                <circle cx={m.camX} cy={m.camY} r="3" fill="#d5ad61" stroke="#121b16" strokeWidth="0.8" />
              </>
            ) : (
              <>
                <polygon
                  points={`${m.camX},${m.camY} ${m.targetX + nx * m.spread},${m.targetY + ny * m.spread} ${m.targetX - nx * m.spread},${m.targetY - ny * m.spread}`}
                  fill="#d5ad61"
                  opacity="0.28"
                />
                <line x1={m.camX} y1={m.camY} x2={m.targetX + nx * m.spread} y2={m.targetY + ny * m.spread} stroke="#d5ad61" strokeWidth="0.6" opacity="0.75" />
                <line x1={m.camX} y1={m.camY} x2={m.targetX - nx * m.spread} y2={m.targetY - ny * m.spread} stroke="#d5ad61" strokeWidth="0.6" opacity="0.75" />
                {zone === 'SL' && (
                  <line x1="20" y1="22" x2="54" y2="22" stroke="#f5efdf" strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
                )}
                <circle cx={m.camX} cy={m.camY} r="3.4" fill="#b94f36" stroke="#f5efdf" strokeWidth="0.9" />
              </>
            )}
          </svg>
          <span className="absolute top-1 right-1 bg-[#121b16]/85 px-1.5 py-0.5 text-[9px] text-[#d5ad61] font-semibold">
            مكان الكاميرا
          </span>
        </div>

        {/* Viewfinder preview (5 cols) */}
        <div className="col-span-5 aspect-[16/10] border border-[#24382d]/25 bg-[#121b16] overflow-hidden relative">
          <FrameViewfinderPreview zone={zone} warmth={warmth} />
          <span className="absolute top-1 right-1 bg-[#121b16]/85 px-1.5 py-0.5 text-[9px] text-[#f5efdf] font-semibold">
            شكل الكادر
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#667167] tabular-nums">
        <span>
          <strong className="text-[#1a2921]">{zone}</strong> · {lens} · {m.height}
        </span>
        <span className="text-[#b94f36] font-semibold">{m.frameLabel}</span>
      </div>
    </div>
  );
};
