import React from 'react';

/**
 * Editorial SVG visual for the Hero: the 7-slot frame around an empty glowing 8th center,
 * representing the 7 Tabernacle materials converging into light aimed outward.
 */
export const HeroFrameVisual: React.FC = () => {
  const slots = [
    { angle: -90, color: '#D4A84B', label: 'ذهب' },
    { angle: -38.5, color: '#C5CBD2', label: 'فضة' },
    { angle: 12.8, color: '#B87344', label: 'نحاس' },
    { angle: 64.2, color: '#8C623D', label: 'خشب' },
    { angle: 115.7, color: '#DDD2BC', label: 'كتان' },
    { angle: 167.1, color: '#E0B23C', label: 'زيت' },
    { angle: 218.5, color: '#8E9AA0', label: 'حجر' },
  ];

  const cx = 220;
  const cy = 220;
  const outerR = 148;
  const innerR = 72;

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[340px] rounded-sm bg-[#161412] border border-[#2E2A25] p-6 overflow-hidden">
      <svg
        viewBox="0 0 440 440"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label="رسم هندسي لقالب الخامات السبعة حول الخانة الثامنة المضيئة"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#DFB15B" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#C89B4B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#161412" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C89B4B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C89B4B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle workshop projection glow */}
        <circle cx={cx} cy={cy} r="196" fill="url(#coreGlow)" />

        {/* Architectural drafting circles */}
        <circle cx={cx} cy={cy} r="186" fill="none" stroke="#2E2A25" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx={cx} cy={cy} r="148" fill="none" stroke="#3D3730" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="72" fill="none" stroke="#C89B4B" strokeOpacity="0.5" strokeWidth="1.2" />

        {/* 7 Material wedge lines & nodes */}
        {slots.map((slot, idx) => {
          const rad = (slot.angle * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * innerR;
          const y1 = cy + Math.sin(rad) * innerR;
          const x2 = cx + Math.cos(rad) * outerR;
          const y2 = cy + Math.sin(rad) * outerR;
          const lx = cx + Math.cos(rad) * (outerR + 24);
          const ly = cy + Math.sin(rad) * (outerR + 24);

          const nextRad = ((slots[(idx + 1) % 7].angle) * Math.PI) / 180;
          const nx2 = cx + Math.cos(nextRad) * outerR;
          const ny2 = cy + Math.sin(nextRad) * outerR;

          return (
            <g key={slot.label}>
              {/* Translucent stained mosaic facet */}
              <polygon
                points={`${x1},${y1} ${x2},${y2} ${nx2},${ny2}`}
                fill={slot.color}
                fillOpacity="0.11"
                stroke={slot.color}
                strokeOpacity="0.28"
                strokeWidth="0.75"
              />
              {/* Radial bridge into center */}
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={slot.color} strokeOpacity="0.65" strokeWidth="1.25" />
              {/* Material socket */}
              <circle cx={x2} cy={y2} r="9" fill="#161412" stroke={slot.color} strokeWidth="2" />
              <circle cx={x2} cy={y2} r="3.5" fill={slot.color} />
              {/* Arabic label */}
              <text
                x={lx}
                y={ly + 4}
                textAnchor="middle"
                fill="#D8CFC1"
                fontSize="12"
                fontFamily="IBM Plex Sans Arabic, sans-serif"
              >
                {slot.label}
              </text>
            </g>
          );
        })}

        {/* Central 8th empty space */}
        <circle cx={cx} cy={cy} r="54" fill="#121110" stroke="#DFB15B" strokeOpacity="0.75" strokeWidth="1" strokeDasharray="4 4" />
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          fill="#DFBD7D"
          fontSize="18"
          fontWeight="700"
          fontFamily="Amiri, serif"
        >
          الخانة 8
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          fill="#B0A79A"
          fontSize="10.5"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
        >
          مكان غيرك
        </text>
      </svg>
    </div>
  );
};

/**
 * Top-down architectural floorplan blueprint for the single workshop location with 4 camera angles.
 */
export const WorkshopFloorplanSvg: React.FC = () => {
  return (
    <div className="rounded-sm bg-[#161412] border border-[#2E2A25] p-5 print-surface">
      <svg
        viewBox="0 0 760 380"
        className="w-full h-auto"
        role="img"
        aria-label="مخطط الورشة الهندسي وزوايا الكاميرا الأربع"
      >
        <defs>
          <linearGradient id="lampAxis" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#E0B23C" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#E0B23C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E0B23C" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Outer workshop walls */}
        <rect x="24" y="24" width="712" height="332" fill="#121110" stroke="#5A5247" strokeWidth="2.5" />
        {/* Architectural grid hints */}
        <line x1="24" y1="190" x2="736" y2="190" stroke="#24201C" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="470" y1="24" x2="470" y2="356" stroke="#8E9AA0" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="10 4" />

        {/* Glass Divider Label */}
        <rect x="442" y="34" width="56" height="20" fill="#121110" />
        <text x="470" y="48" textAnchor="middle" fill="#A6B4BC" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
          حاجز زجاج
        </text>

        {/* Projection wall on the left (West) */}
        <rect x="24" y="70" width="12" height="240" fill="#DFBD7D" fillOpacity="0.7" />
        <text
          x="52"
          y="190"
          textAnchor="middle"
          fill="#DFBD7D"
          fontSize="11"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
          transform="rotate(-90 52 190)"
        >
          حيط الظل الملوّن (الكشف في ح7)
        </text>

        {/* High window (top left) */}
        <rect x="115" y="20" width="120" height="8" fill="#6F8A9E" />
        <text x="175" y="46" textAnchor="middle" fill="#9BB3C4" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          شباك عالي (إضاءة ح1 و ح7)
        </text>

        {/* Paper Countdown strip & door */}
        <rect x="260" y="352" width="84" height="8" fill="#7D6242" />
        <text x="302" y="342" textAnchor="middle" fill="#B0A79A" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          باب الورشة + عدّاد الأيام
        </text>

        {/* Light cone from Frame to Projection Wall */}
        <polygon points="275,190 36,92 36,288" fill="url(#lampAxis)" />

        {/* Main Workbench (Karim & Nada side) */}
        <rect x="210" y="128" width="130" height="124" rx="2" fill="#1E1A16" stroke="#C89B4B" strokeWidth="1.5" />
        <text x="275" y="156" textAnchor="middle" fill="#F2ECE1" fontSize="12" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
          ترابيزة الورشة
        </text>
        <text x="275" y="176" textAnchor="middle" fill="#C89B4B" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          قالب الـ7 خامات + شعلة الزيت
        </text>
        {/* 7 small dots representing slots */}
        {[-36, -24, -12, 0, 12, 24, 36].map((offset) => (
          <circle key={offset} cx={275 + offset} cy={208} r="4" fill="#C89B4B" fillOpacity="0.8" />
        ))}
        <text x="275" y="234" textAnchor="middle" fill="#827A6E" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          مكان كريم ← يسار · ندى ← يمين
        </text>

        {/* Taher's Solo Section (Right of Glass) */}
        <rect x="550" y="142" width="118" height="96" rx="2" fill="#181A1D" stroke="#6E7A82" strokeWidth="1.25" />
        <text x="609" y="178" textAnchor="middle" fill="#C5CBD2" fontSize="12" fontFamily="IBM Plex Sans Arabic, sans-serif">
          قسم طاهر (منعزل)
        </text>
        <text x="609" y="198" textAnchor="middle" fill="#827A6E" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          لوحته المثالية المعتمة
        </text>
        <text x="609" y="218" textAnchor="middle" fill="#827A6E" fontSize="9.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          ضوء أبيض بارد
        </text>

        {/* Camera Angle 1: Wide Axis */}
        <g>
          <circle cx="110" cy="306" r="16" fill="#C89B4B" />
          <text x="110" y="311" textAnchor="middle" fill="#121110" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A1
          </text>
          <line x1="126" y1="298" x2="210" y2="230" stroke="#C89B4B" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="110" y="336" textAnchor="middle" fill="#DFBD7D" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            وايد المحور
          </text>
        </g>

        {/* Camera Angle 2: Overhead Macro */}
        <g>
          <circle cx="275" cy="84" r="16" fill="#2A251F" stroke="#C89B4B" strokeWidth="1.5" />
          <text x="275" y="89" textAnchor="middle" fill="#DFBD7D" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A2
          </text>
          <line x1="275" y1="100" x2="275" y2="128" stroke="#C89B4B" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="336" y="88" textAnchor="start" fill="#D8CFC1" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ماكرو الإيدين (علوي)
          </text>
        </g>

        {/* Camera Angle 3: Nada's POV */}
        <g>
          <circle cx="400" cy="264" r="16" fill="#2A251F" stroke="#DDD2BC" strokeWidth="1.5" />
          <text x="400" y="269" textAnchor="middle" fill="#DDD2BC" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A3
          </text>
          <line x1="386" y1="256" x2="340" y2="228" stroke="#DDD2BC" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="400" y="294" textAnchor="middle" fill="#DDD2BC" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            عين ندى (جانبي)
          </text>
        </g>

        {/* Camera Angle 4: Through Glass (Taher side) */}
        <g>
          <circle cx="678" cy="100" r="16" fill="#2A251F" stroke="#8E9AA0" strokeWidth="1.5" />
          <text x="678" y="105" textAnchor="middle" fill="#C5CBD2" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A4
          </text>
          <line x1="662" y1="106" x2="342" y2="180" stroke="#8E9AA0" strokeWidth="1.1" strokeDasharray="4 4" />
          <text x="678" y="76" textAnchor="middle" fill="#A6B4BC" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ما وراء الزجاج
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Overhead light-ring diagram for the 20 Leaders Film ("كرسي مش ليك").
 */
export const TwentyLeadersRingSvg: React.FC = () => {
  const count = 20;
  const cx = 200;
  const cy = 200;
  const seatR = 148;
  const lampR = 114;

  const leaders = Array.from({ length: count }, (_, i) => {
    const a1 = ((i * 360) / count - 90) * (Math.PI / 180);
    const a2 = (((i + 1) * 360) / count - 90) * (Math.PI / 180);
    const sx = cx + Math.cos(a1) * seatR;
    const sy = cy + Math.sin(a1) * seatR;
    const lx = cx + Math.cos(a1) * lampR;
    const ly = cy + Math.sin(a1) * lampR;
    const tx = cx + Math.cos(a2) * seatR;
    const ty = cy + Math.sin(a2) * seatR;

    const spread = 0.14;
    const txL = cx + Math.cos(a2 - spread) * (seatR - 14);
    const tyL = cy + Math.sin(a2 - spread) * (seatR - 14);
    const txR = cx + Math.cos(a2 + spread) * (seatR + 8);
    const tyR = cy + Math.sin(a2 + spread) * (seatR + 8);

    return { i, sx, sy, lx, ly, tx, ty, txL, tyL, txR, tyR };
  });

  return (
    <div className="rounded-sm bg-[#161412] border border-[#2E2A25] p-5 flex flex-col items-center justify-center print-surface">
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="مخطط علوي لـ20 ليدر يوجّه كل واحد مصباحه لترابيزة جاره فتتكون حلقة نور متصلة"
      >
        <defs>
          <radialGradient id="ringWarm" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#E0B23C" stopOpacity="0.16" />
            <stop offset="85%" stopColor="#E0B23C" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#161412" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={cx} cy={cy} r="175" fill="url(#ringWarm)" />
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#3B352D" strokeWidth="18" />
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#C89B4B" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />

        {/* 20 light cones aimed strictly at the neighbor's seat */}
        {leaders.map((l) => (
          <polygon
            key={`cone-${l.i}`}
            points={`${l.lx},${l.ly} ${l.txL},${l.tyL} ${l.txR},${l.tyR}`}
            fill="#E0B23C"
            fillOpacity="0.18"
          />
        ))}

        {/* 20 seats & small lamp markers */}
        {leaders.map((l) => (
          <g key={`seat-${l.i}`}>
            <circle cx={l.sx} cy={l.sy} r="5.5" fill="#F2ECE1" fillOpacity="0.9" />
            <circle cx={l.lx} cy={l.ly} r="2.6" fill="#E0B23C" />
          </g>
        ))}

        <text x={cx} y={cy - 10} textAnchor="middle" fill="#DFBD7D" fontSize="22" fontWeight="700" fontFamily="Amiri, serif">
          20 مصباح
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill="#B0A79A" fontSize="11.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          كل واحد بينوّر مكان اللي جنبه
        </text>
        <text x={cx} y={cy + 34} textAnchor="middle" fill="#827A6E" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          النتيجة: صفر ضلمة في الدايرة كلها
        </text>
      </svg>
      <p className="mt-3 text-xs text-[#A8A095] text-center">
        كادر علوي (Overhead Top-Down) — تتحقق الحلقة المضيئة بدون أي مؤثرات بصرية معقدة
      </p>
    </div>
  );
};

/**
 * Iconic Poster Visual Composition (Ep 7 Final Frame):
 * Karim & Nada lift the rough 7-material frame together; the lamp projects a giant mosaic
 * with an 8th empty center filled by Taher's hand from behind the glass.
 */
export const IconicPosterSvg: React.FC = () => {
  return (
    <div className="relative rounded-sm overflow-hidden border border-[#3D362E] bg-[#0F1012] p-0 shadow-2xl max-w-[380px] mx-auto w-full">
      <svg
        viewBox="0 0 380 540"
        className="w-full h-auto block"
        role="img"
        aria-label="تصميم تكوين البوستر الأيقوني للقطة الأخيرة من حملة MOZAIK"
      >
        <defs>
          <linearGradient id="dawnBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A2229" />
            <stop offset="48%" stopColor="#181614" />
            <stop offset="100%" stopColor="#0E0D0C" />
          </linearGradient>
          <radialGradient id="wallMosaicGlow" cx="50%" cy="38%" r="42%">
            <stop offset="0%" stopColor="#F2C86A" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#C89B4B" stopOpacity="0.52" />
            <stop offset="68%" stopColor="#5D4322" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1A2229" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="upwardBeam" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#F4CD73" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#C89B4B" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#C89B4B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Background Dawn Wall */}
        <rect x="0" y="0" width="380" height="540" fill="url(#dawnBg)" />

        {/* Subtle Top Header */}
        <text
          x="190"
          y="46"
          textAnchor="middle"
          fill="#DFBD7D"
          fontSize="16"
          fontWeight="600"
          letterSpacing="6"
          fontFamily="IBM Plex Mono, monospace"
        >
          MOZAIK
        </text>
        <line x1="150" y1="60" x2="230" y2="60" stroke="#C89B4B" strokeOpacity="0.4" strokeWidth="1" />

        {/* Giant Stained-Glass Wall Projection */}
        <circle cx="190" cy="212" r="148" fill="url(#wallMosaicGlow)" />

        {/* Mosaic Facets on the Wall */}
        <g opacity="0.72">
          <polygon points="190,104 238,142 190,164" fill="#D4A84B" fillOpacity="0.42" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="190,104 142,142 190,164" fill="#C5CBD2" fillOpacity="0.38" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="238,142 282,196 228,210" fill="#B87344" fillOpacity="0.46" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="142,142 98,196 152,210" fill="#8C623D" fillOpacity="0.52" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="282,196 244,264 218,242" fill="#DDD2BC" fillOpacity="0.38" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="98,196 136,264 162,242" fill="#E0B23C" fillOpacity="0.42" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
          <polygon points="136,264 190,298 244,264 190,248" fill="#8E9AA0" fillOpacity="0.48" stroke="#F2ECE1" strokeOpacity="0.3" strokeWidth="0.7" />
        </g>

        {/* Empty 8th Center Circle + Taher's Silhouette Hand reaching into the light */}
        <circle cx="190" cy="208" r="36" fill="#FFF3D2" fillOpacity="0.88" stroke="#C89B4B" strokeWidth="1.2" />
        {/* Stylized calm open palm silhouette inside the 8th light space */}
        <g fill="#1B1917" opacity="0.88">
          <path d="M180,235 L180,213 C180,210 183,210 183,213 L183,198 C183,195 186.5,195 186.5,198 L186.5,191 C186.5,188 190,188 190,191 L190,194 C190,191 193.5,191 193.5,194 L193.5,200 C193.5,197 197,197 197,200 L197,214 C199,211 202.5,213 201,218 L196,232 C194.5,237 183,238 180,235 Z" />
          <rect x="182" y="232" width="14" height="14" rx="2" />
        </g>

        {/* Light beam rising from the held frame up to the projection wall */}
        <polygon points="138,386 242,386 300,208 80,208" fill="url(#upwardBeam)" />

        {/* The Rough Wooden 7-Material Frame held upward */}
        <g>
          <rect x="128" y="378" width="124" height="16" rx="1.5" fill="#2A221B" stroke="#8C623D" strokeWidth="1.5" />
          <circle cx="190" cy="380" r="6" fill="#FFE8A3" />
        </g>

        {/* Silhouettes of Karim & Nada raising the frame together */}
        <g fill="#0A0908">
          {/* Karim (left) */}
          <circle cx="116" cy="404" r="16" />
          <path d="M84,485 C84,442 98,425 118,425 C128,425 138,430 144,440 L144,394 L134,394 L134,424 C126,422 104,422 92,436 L78,485 Z" />
          {/* Nada (right) */}
          <circle cx="264" cy="409" r="14.5" />
          <path d="M294,485 C294,446 280,430 262,430 C252,430 242,434 236,444 L236,394 L246,394 L246,426 C254,424 274,425 286,439 L300,485 Z" />
          {/* Subtle glass partition line hinting Taher behind */}
          <line x1="322" y1="88" x2="322" y2="485" stroke="#8E9AA0" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
        </g>

        {/* Footer typography inside poster */}
        <rect x="0" y="470" width="380" height="70" fill="#0A0908" />
        <text
          x="190"
          y="498"
          textAnchor="middle"
          fill="#F2ECE1"
          fontSize="17"
          fontWeight="700"
          fontFamily="Amiri, serif"
        >
          قطع مختلفة... لوحة واحدة
        </text>
        <text
          x="190"
          y="521"
          textAnchor="middle"
          fill="#B0A79A"
          fontSize="10.5"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
        >
          صباح الخميس 4 فبراير 2027 · فيليبي 2:4
        </text>
      </svg>
    </div>
  );
};
