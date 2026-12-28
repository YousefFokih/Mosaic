import React from 'react';

export type CameraZone = 'A1' | 'A2' | 'A3' | 'A4' | 'OH' | 'SL';

interface ShotFramingDiagramProps {
  zone: CameraZone;
  shotNumber: number;
  lens: string;
  warmth?: 'cool' | 'split' | 'warm' | 'amber' | 'dark' | 'gold';
}

const ZONE_META: Record<
  CameraZone,
  { label: string; camX: number; camY: number; targetX: number; targetY: number }
> = {
  A1: { label: 'وايد المحور', camX: 16, camY: 82, targetX: 64, targetY: 36 },
  A2: { label: 'ماكرو الترابيزة', camX: 68, camY: 56, targetX: 68, targetY: 40 },
  A3: { label: 'عين الشريك', camX: 90, camY: 66, targetX: 66, targetY: 40 },
  A4: { label: 'خلف المصنفر', camX: 20, camY: 36, targetX: 62, targetY: 40 },
  OH: { label: 'علوية Top-Down', camX: 54, camY: 52, targetX: 54, targetY: 52 },
  SL: { label: 'سلايدر القادة', camX: 34, camY: 72, targetX: 68, targetY: 22 },
};

const LIGHT_COLOR: Record<NonNullable<ShotFramingDiagramProps['warmth']>, string> = {
  cool: '#6aa4db',
  split: '#7fa8d4',
  warm: '#e0b25c',
  amber: '#cc7a38',
  dark: '#c4862d',
  gold: '#f0c45d',
};

/**
 * Compact 16:9 architectural top-down schematic of the transformed room
 * showing exact camera placement, sightline cone, and key decor zones.
 */
export const ShotFramingDiagram: React.FC<ShotFramingDiagramProps> = ({
  zone,
  shotNumber,
  lens,
  warmth = 'warm',
}) => {
  const m = ZONE_META[zone];
  const coneColor = LIGHT_COLOR[warmth];

  const dx = m.targetX - m.camX;
  const dy = m.targetY - m.camY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const spread = zone === 'A1' ? 28 : zone === 'A2' ? 14 : zone === 'A4' ? 18 : 20;

  return (
    <div
      className="relative w-full aspect-[16/7] rounded-[2px] border border-[#cfcaaa] bg-[#00113a] overflow-hidden"
      aria-label={`مخطط زاوية الكاميرا للكادر ${shotNumber} (${m.label})`}
    >
      <svg
        viewBox="0 0 120 96"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle painted mosaic floor patches (low opacity so schematic stays legible) */}
        <path d="M0 54 Q28 48 48 64 T96 58 L120 62 L120 96 L0 96 Z" fill="#890304" opacity="0.16" />
        <path d="M36 68 Q62 56 88 74 L120 70 L120 96 L32 96 Z" fill="#e8e5c3" opacity="0.14" />
        <path d="M0 70 Q24 62 42 80 L40 96 L0 96 Z" fill="#4f8391" opacity="0.22" />

        {/* Back rustic plank wood wall */}
        <rect x="44" y="6" width="72" height="10" fill="#8c623d" opacity="0.85" />
        <rect x="64" y="6" width="22" height="4" fill="#c7dcf0" opacity="0.7" />
        {/* Wooden leaning ladder on right */}
        <line x1="112" y1="16" x2="116" y2="48" stroke="#c8a87a" strokeWidth="1.5" />
        <line x1="116" y1="16" x2="119" y2="48" stroke="#c8a87a" strokeWidth="1.5" />

        {/* Frosted glass booth (left) */}
        <rect
          x="6"
          y="16"
          width="32"
          height="38"
          fill={warmth === 'cool' || warmth === 'split' ? '#6aa4db' : '#e8e5c3'}
          fillOpacity={warmth === 'cool' || warmth === 'split' ? '0.28' : '0.16'}
          stroke="#e8e5c3"
          strokeWidth="1.3"
          strokeDasharray="3 2"
        />
        <text x="22" y="37" fill="#e8e5c3" fontSize="6" textAnchor="middle" opacity="0.85">
          مصنفر
        </text>

        {/* Burlap-wrapped square pillars */}
        <rect x="43" y="42" width="7" height="7" fill="#b9935a" stroke="#f8f2bf" strokeWidth="0.6" />
        <rect x="92" y="42" width="7" height="7" fill="#b9935a" stroke="#f8f2bf" strokeWidth="0.6" />

        {/* Workbench with 7-slot frame & brass lamp */}
        <rect x="53" y="28" width="32" height="18" rx="1" fill="#6b4628" stroke="#f8f2bf" strokeWidth="0.7" />
        <rect x="57" y="31" width="18" height="10" fill="none" stroke="#f8f2bf" strokeWidth="0.6" opacity="0.8" />
        <circle cx="80" cy="36" r="2.2" fill="#f0c45d" />

        {/* Camera sightline cone or overhead ring */}
        {zone === 'OH' ? (
          <>
            <circle cx="62" cy="52" r="22" fill="none" stroke={coneColor} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.8" />
            <circle cx="62" cy="52" r="10" fill={coneColor} opacity="0.28" />
            <circle cx="62" cy="52" r="3.5" fill="#890304" stroke="#f8f2bf" strokeWidth="1" />
          </>
        ) : (
          <>
            <polygon
              points={`${m.camX},${m.camY} ${m.targetX + nx * spread},${m.targetY + ny * spread} ${m.targetX - nx * spread},${m.targetY - ny * spread}`}
              fill={coneColor}
              opacity="0.26"
            />
            <line x1={m.camX} y1={m.camY} x2={m.targetX + nx * spread} y2={m.targetY + ny * spread} stroke={coneColor} strokeWidth="0.7" opacity="0.7" />
            <line x1={m.camX} y1={m.camY} x2={m.targetX - nx * spread} y2={m.targetY - ny * spread} stroke={coneColor} strokeWidth="0.7" opacity="0.7" />
            {zone === 'SL' && (
              <line x1="34" y1="72" x2="88" y2="72" stroke="#f8f2bf" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.75" />
            )}
            <circle cx={m.camX} cy={m.camY} r="3.6" fill="#890304" stroke="#f8f2bf" strokeWidth="1" />
          </>
        )}

        {/* Active light wash indicator for split lighting */}
        {warmth === 'split' && (
          <rect x="70" y="16" width="46" height="44" fill="#e0b25c" opacity="0.1" />
        )}
      </svg>

      {/* Top-right clean label chip */}
      <div className="absolute top-1.5 right-1.5 bg-[#00113a]/85 text-[#f8f2bf] font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] tabular-nums">
        {zone} · {lens}
      </div>
      <div className="absolute bottom-1.5 left-1.5 bg-[#00113a]/85 text-[#e8e5c3] text-[10px] px-1.5 py-0.5 rounded-[2px]">
        {m.label}
      </div>
    </div>
  );
};
