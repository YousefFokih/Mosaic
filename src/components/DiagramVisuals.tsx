import React from 'react';

export const HeroFrameVisual: React.FC = () => {
  const slots = [
    { angle: -90, label: 'الطين', color: '#d8ad59' },
    { angle: -38.5, label: 'الألوان', color: '#b8c2bd' },
    { angle: 12.8, label: 'الحجر', color: '#bd7654' },
    { angle: 64.2, label: 'النص', color: '#9b7650' },
    { angle: 115.7, label: 'الذهب', color: '#cfc5aa' },
    { angle: 167.1, label: 'النجمة', color: '#89906a' },
    { angle: 218.5, label: 'الخرزة', color: '#4d87c9' },
  ];

  const cx = 220;
  const cy = 220;
  const outerR = 148;
  const innerR = 72;

  return (
    <div className="flex items-center justify-center w-full h-full min-h-[260px] forest-field border border-[#d5ad61]/25 p-6">
      <svg
        viewBox="0 0 440 440"
        className="w-full max-w-[320px] sm:max-w-[360px] h-auto"
        role="img"
        aria-label="رسم هندسي للخانات السبع في لوحة مين الخامس"
      >
        <circle cx={cx} cy={cy} r="186" fill="none" stroke="#f5efdf" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx={cx} cy={cy} r="148" fill="none" stroke="#d5ad61" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="72" fill="none" stroke="#d5ad61" strokeWidth="1.25" />

        {slots.map((slot, idx) => {
          const rad = (slot.angle * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * innerR;
          const y1 = cy + Math.sin(rad) * innerR;
          const x2 = cx + Math.cos(rad) * outerR;
          const y2 = cy + Math.sin(rad) * outerR;
          const lx = cx + Math.cos(rad) * (outerR + 28);
          const ly = cy + Math.sin(rad) * (outerR + 28);
          const nextRad = (slots[(idx + 1) % 7].angle * Math.PI) / 180;
          const nx2 = cx + Math.cos(nextRad) * outerR;
          const ny2 = cy + Math.sin(nextRad) * outerR;

          return (
            <g key={slot.label}>
              <polygon
                points={`${x1},${y1} ${x2},${y2} ${nx2},${ny2}`}
                fill={slot.color}
                fillOpacity="0.24"
                stroke="#f5efdf"
                strokeOpacity="0.14"
                strokeWidth="0.75"
              />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={slot.color} strokeWidth="1.4" />
              <circle cx={x2} cy={y2} r="8" fill="#121b16" stroke={slot.color} strokeWidth="2" />
              <circle cx={x2} cy={y2} r="3" fill={slot.color} />
              <text
                x={lx}
                y={ly + 4}
                textAnchor="middle"
                fill="#f5efdf"
                fontSize="12"
                fontWeight="600"
                fontFamily="IBM Plex Sans Arabic, sans-serif"
              >
                {slot.label}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="54" fill="#121b16" stroke="#d5ad61" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#d5ad61" fontSize="17" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
          مين الخامس؟
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#f5efdf" fillOpacity="0.75" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
          7 خانات · ضِلّ واحد
        </text>
      </svg>
    </div>
  );
};

export const WorkshopFloorplanSvg: React.FC = () => {
  return (
    <div className="bg-[#f5efdf] border border-[#cfc5aa] p-6 print-surface space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#667167]">
        <span>مخطط هندسي أفقي للورشة الجديدة — أماكن الكاميرات الست (A1–A5 + SL) واتجاه الضوء</span>
        <span className="sm:hidden no-print">اسحب أفقيًا لقراءة الزوايا</span>
      </div>
      <div className="overflow-x-auto scroll-subtle">
        <svg
          viewBox="0 0 760 400"
          className="w-full min-w-[580px] sm:min-w-0 h-auto block"
          role="img"
          aria-label="مخطط ورشة مين الخامس الهندسي مع أماكن الكاميرات الست وتوزيع الإضاءة"
        >
          {/* Room shell */}
          <rect x="24" y="24" width="712" height="352" fill="#eee6d5" stroke="#1a2921" strokeWidth="1.5" />
          {/* Subtle painted mosaic floor blocks */}
          <ellipse cx="240" cy="280" rx="85" ry="44" fill="#bd7654" opacity="0.12" />
          <ellipse cx="430" cy="295" rx="95" ry="42" fill="#d8ad59" opacity="0.14" />
          <ellipse cx="560" cy="235" rx="70" ry="50" fill="#89906a" opacity="0.14" />

          {/* Wood slat back wall + cool upper daylight slit */}
          <rect x="130" y="24" width="500" height="18" fill="#6b5137" />
          <rect x="260" y="18" width="240" height="8" fill="#99c2de" stroke="#1a2921" strokeWidth="0.7" />
          <text x="380" y="58" textAnchor="middle" fill="#2e5f80" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
            شق النهار البارد 5600K (OCTA-1) فوق حيط الألواح الخشبية
          </text>
          {/* Cool cone */}
          <polygon points="280,26 480,26 520,190 240,190" fill="#99c2de" fillOpacity="0.12" />

          {/* Rear wooden table */}
          <rect x="295" y="72" width="170" height="32" fill="#ded4bd" stroke="#6b5137" strokeWidth="1.2" />
          <text x="380" y="92" textAnchor="middle" fill="#465349" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ترابيزة خلفية (خرائط + صناديق)
          </text>

          {/* Backlit doorway reveal (left wall) */}
          <rect x="18" y="140" width="14" height="106" fill="#d5ad61" stroke="#1a2921" strokeWidth="1" />
          <polygon points="32,144 32,242 290,260 290,126" fill="#d5ad61" fillOpacity="0.16" />
          <text
            x="52"
            y="194"
            textAnchor="middle"
            fill="#b94f36"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Sans Arabic, sans-serif"
            transform="rotate(-90 52 194)"
          >
            باب الكشف (ح6 · OCTA-2)
          </text>

          {/* Trophy shelf corner (top-left) */}
          <rect x="34" y="34" width="84" height="66" fill="#e4dbc6" stroke="#b94f36" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="52" cy="54" r="5" fill="#d5ad61" />
          <text x="76" y="74" textAnchor="middle" fill="#1a2921" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ركن الكؤوس
          </text>
          <text x="76" y="88" textAnchor="middle" fill="#667167" fontSize="8.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            لمبة قفص 2200K
          </text>

          {/* Wooden wardrobe (bottom-left) */}
          <rect x="36" y="294" width="90" height="58" fill="#6b5137" fillOpacity="0.25" stroke="#6b5137" strokeWidth="1.2" />
          <text x="81" y="326" textAnchor="middle" fill="#1a2921" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
            الدولاب الخشب
          </text>

          {/* Vintage red CRT TV corner (right wall) */}
          <rect x="642" y="130" width="80" height="106" fill="#b94f36" fillOpacity="0.16" stroke="#b94f36" strokeWidth="1.2" />
          <rect x="656" y="148" width="52" height="36" rx="3" fill="#b94f36" />
          <rect x="662" y="154" width="32" height="24" rx="2" fill="#2b332e" />
          <text x="682" y="206" textAnchor="middle" fill="#b94f36" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
            التلفزيون الأحمر
          </text>
          <text x="682" y="220" textAnchor="middle" fill="#667167" fontSize="8.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            صناديق وخرائط
          </text>

          {/* 4 Burlap-wrapped pillars */}
          {[
            [185, 132],
            [565, 132],
            [185, 286],
            [565, 286],
          ].map(([px, py]) => (
            <g key={`${px}-${py}`}>
              <rect x={px} y={py} width="24" height="24" fill="#9b7650" stroke="#1a2921" strokeWidth="1.2" />
              <line x1={px} y1={py + 8} x2={px + 24} y2={py + 8} stroke="#f5efdf" strokeWidth="0.9" strokeOpacity="0.7" />
              <line x1={px} y1={py + 16} x2={px + 24} y2={py + 16} stroke="#f5efdf" strokeWidth="0.9" strokeOpacity="0.7" />
            </g>
          ))}
          <text x="577" y="122" textAnchor="middle" fill="#667167" fontSize="8.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            عمود خيش وحبل
          </text>

          {/* Main hero worktable */}
          <rect x="285" y="156" width="190" height="106" rx="2" fill="#f5efdf" stroke="#1a2921" strokeWidth="1.75" />
          <text x="380" y="176" textAnchor="middle" fill="#1a2921" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
            الترابيزة الرئيسية (خيش)
          </text>

          {/* Recessed 7-slot wooden board */}
          <rect x="304" y="190" width="90" height="54" fill="#59402a" stroke="#1a2921" strokeWidth="1" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={`r1-${i}`} x={310 + i * 20} y="196" width="16" height="18" fill="#1a2921" opacity="0.6" />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={`r2-${i}`} x={320 + i * 20} y="220" width="16" height="18" fill="#1a2921" opacity="0.6" />
          ))}
          <text x="349" y="256" textAnchor="middle" fill="#667167" fontSize="8.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            لوحة الـ7 خانات
          </text>

          {/* Hurricane lantern & notebook/photo */}
          <circle cx="436" cy="204" r="14" fill="#f2c86a" opacity="0.35" />
          <circle cx="436" cy="204" r="7" fill="#d5ad61" stroke="#1a2921" strokeWidth="1" />
          <text x="436" y="232" textAnchor="middle" fill="#465349" fontSize="8.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            فانوس + دفتر + صورة
          </text>

          {/* Camera Stations */}
          {/* A1: Wide Master */}
          <g>
            <circle cx="380" cy="340" r="16" fill="#b94f36" />
            <text x="380" y="344" textAnchor="middle" fill="#f5efdf" fontSize="11" fontWeight="700">A1</text>
            <line x1="380" y1="324" x2="380" y2="264" stroke="#b94f36" strokeWidth="1.3" strokeDasharray="3 3" />
            <text x="380" y="368" textAnchor="middle" fill="#b94f36" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              وايد المحور (24/35mm)
            </text>
          </g>

          {/* A2: Overhead Slot Macro */}
          <g>
            <circle cx="349" cy="134" r="15" fill="#1a2921" stroke="#d5ad61" strokeWidth="1.5" />
            <text x="349" y="138" textAnchor="middle" fill="#d5ad61" fontSize="10.5" fontWeight="700">A2</text>
            <line x1="349" y1="149" x2="349" y2="188" stroke="#1a2921" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="349" y="114" textAnchor="middle" fill="#1a2921" fontSize="9" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
              علوي الخانات (50mm)
            </text>
          </g>

          {/* A3: Side Table Dialogue */}
          <g>
            <circle cx="536" cy="242" r="15" fill="#1a2921" stroke="#d5ad61" strokeWidth="1.5" />
            <text x="536" y="246" textAnchor="middle" fill="#d5ad61" fontSize="10.5" fontWeight="700">A3</text>
            <line x1="521" y1="236" x2="476" y2="218" stroke="#1a2921" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="536" y="270" textAnchor="middle" fill="#465349" fontSize="9" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
              حوار جانبي (35/50mm)
            </text>
          </g>

          {/* A4: Doorway Backlight Reveal */}
          <g>
            <circle cx="468" cy="316" r="15" fill="#24382d" stroke="#d5ad61" strokeWidth="1.5" />
            <text x="468" y="320" textAnchor="middle" fill="#d5ad61" fontSize="10.5" fontWeight="700">A4</text>
            <line x1="454" y1="308" x2="38" y2="196" stroke="#b94f36" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="515" y="338" textAnchor="middle" fill="#24382d" fontSize="9" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              كشف الباب (24mm)
            </text>
          </g>

          {/* A5: Tight Portrait / Bead */}
          <g>
            <circle cx="458" cy="148" r="15" fill="#1a2921" stroke="#99c2de" strokeWidth="1.5" />
            <text x="458" y="152" textAnchor="middle" fill="#99c2de" fontSize="10.5" fontWeight="700">A5</text>
            <line x1="448" y1="160" x2="430" y2="188" stroke="#1a2921" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="506" y="150" textAnchor="middle" fill="#2e5f80" fontSize="9" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
              بورتريه (85mm)
            </text>
          </g>

          {/* SL: Reverse / Corners / Slider */}
          <g>
            <circle cx="220" cy="84" r="15" fill="#1a2921" stroke="#eee6d5" strokeWidth="1.4" />
            <text x="220" y="88" textAnchor="middle" fill="#eee6d5" fontSize="10.5" fontWeight="700">SL</text>
            <line x1="228" y1="98" x2="310" y2="160" stroke="#465349" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="166" y="84" textAnchor="middle" fill="#465349" fontSize="9" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
              عكسية / سلايدر
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export const TwentyLeadersRingSvg: React.FC = () => {
  const teams = [
    { name: 'تيم 1', color: '#c43e33' },
    { name: 'تيم 2', color: '#de6f2c' },
    { name: 'تيم 3', color: '#c9882c' },
    { name: 'تيم 4', color: '#e2c249' },
    { name: 'تيم 5', color: '#4c9a55' },
    { name: 'تيم 6', color: '#2b918a' },
    { name: 'تيم 7', color: '#784e9f' },
    { name: 'تيم 8', color: '#2d68b2' },
    { name: 'تيم 9', color: '#d47093' },
    { name: 'تيم 10', color: '#ece6d8' },
  ];

  return (
    <div className="forest-field border border-[#d5ad61]/30 p-6 flex flex-col items-center justify-center print-surface space-y-4">
      <div className="text-center space-y-1">
        <div className="text-lg font-bold text-[#d5ad61]">لوحة الـ10 ألوان × نصّين</div>
        <div className="text-xs text-[#f5efdf]/70">كل ليدرين يركّبوا نصّي القطعة بلون تيمهم</div>
      </div>

      <div className="w-full max-w-[340px] border-2 border-[#7b5732] bg-[#1a241d] p-2.5 grid grid-cols-5 gap-2">
        {teams.map((team) => (
          <div
            key={team.name}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-full aspect-[4/3] grid grid-cols-2 gap-[2px] bg-[#121b16] p-[2px]">
              <div className="h-full" style={{ backgroundColor: team.color }} />
              <div className="h-full opacity-90" style={{ backgroundColor: team.color }} />
            </div>
            <span className="text-[10px] font-semibold text-[#f5efdf]/75 tabular-nums">
              {team.name}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#d5ad61]/90 text-center">
        «قطع مختلفة... لوحة واحدة متكاملة» · فيلبي ٢: ٤
      </p>
    </div>
  );
};
