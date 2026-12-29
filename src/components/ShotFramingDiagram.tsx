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

/**
 * Flat architectural top-down schematic using single font & single crimson accent.
 */
export const ShotFramingDiagram: React.FC<ShotFramingDiagramProps> = ({
  zone,
  shotNumber,
  lens,
}) => {
  const m = ZONE_META[zone];

  const dx = m.targetX - m.camX;
  const dy = m.targetY - m.camY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const spread = zone === 'A1' ? 28 : zone === 'A2' ? 14 : zone === 'A4' ? 18 : 20;

  return (
    <div className="space-y-1.5" aria-label={`مخطط زاوية الكاميرا للكادر ${shotNumber} (${m.label})`}>
      <div className="w-full aspect-[16/7] rounded-[2px] border border-[#cfc9ac] bg-[#0f172a] overflow-hidden">
        <svg
          viewBox="0 0 120 96"
          className="w-full h-full block"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Back rustic plank wood wall */}
          <rect x="44" y="6" width="72" height="10" fill="#64748b" opacity="0.5" />
          <rect x="64" y="6" width="22" height="4" fill="#e8e5c3" opacity="0.65" />
          {/* Wooden leaning ladder on right */}
          <line x1="112" y1="16" x2="116" y2="48" stroke="#e8e5c3" strokeWidth="1.3" opacity="0.7" />
          <line x1="116" y1="16" x2="119" y2="48" stroke="#e8e5c3" strokeWidth="1.3" opacity="0.7" />

          {/* Frosted glass booth (left) */}
          <rect
            x="6"
            y="16"
            width="32"
            height="38"
            fill="#e8e5c3"
            fillOpacity="0.14"
            stroke="#e8e5c3"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text x="22" y="37" fill="#e8e5c3" fontSize="6" textAnchor="middle" opacity="0.9">
            مصنفر
          </text>

          {/* Burlap-wrapped square pillars */}
          <rect x="43" y="42" width="7" height="7" fill="#e8e5c3" fillOpacity="0.4" stroke="#f8f2bf" strokeWidth="0.6" />
          <rect x="92" y="42" width="7" height="7" fill="#e8e5c3" fillOpacity="0.4" stroke="#f8f2bf" strokeWidth="0.6" />

          {/* Workbench */}
          <rect x="53" y="28" width="32" height="18" rx="1" fill="#334155" stroke="#f8f2bf" strokeWidth="0.7" />
          <rect x="57" y="31" width="18" height="10" fill="none" stroke="#f8f2bf" strokeWidth="0.6" opacity="0.8" />
          <circle cx="80" cy="36" r="2.2" fill="#f8f2bf" />

          {/* Single-accent sightline cone */}
          {zone === 'OH' ? (
            <>
              <circle cx="62" cy="52" r="22" fill="none" stroke="#890304" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="62" cy="52" r="10" fill="#890304" opacity="0.28" />
              <circle cx="62" cy="52" r="3.5" fill="#890304" stroke="#f8f2bf" strokeWidth="1" />
            </>
          ) : (
            <>
              <polygon
                points={`${m.camX},${m.camY} ${m.targetX + nx * spread},${m.targetY + ny * spread} ${m.targetX - nx * spread},${m.targetY - ny * spread}`}
                fill="#890304"
                opacity="0.32"
              />
              <line x1={m.camX} y1={m.camY} x2={m.targetX + nx * spread} y2={m.targetY + ny * spread} stroke="#f8f2bf" strokeWidth="0.6" opacity="0.65" />
              <line x1={m.camX} y1={m.camY} x2={m.targetX - nx * spread} y2={m.targetY - ny * spread} stroke="#f8f2bf" strokeWidth="0.6" opacity="0.65" />
              {zone === 'SL' && (
                <line x1="34" y1="72" x2="88" y2="72" stroke="#f8f2bf" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.75" />
              )}
              <circle cx={m.camX} cy={m.camY} r="3.6" fill="#890304" stroke="#f8f2bf" strokeWidth="1" />
            </>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-between gap-2 text-[11px] text-[#4b5563] tabular-nums">
        <span>{zone} · {lens}</span>
        <span>{m.label}</span>
      </div>
    </div>
  );
};
