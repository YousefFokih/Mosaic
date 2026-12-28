import React from 'react';

export const HeroFrameVisual: React.FC = () => {
  const slots = [
    { angle: -90, color: '#890304', label: 'ذهب' },
    { angle: -38.5, color: '#002263', label: 'فضة' },
    { angle: 12.8, color: '#890304', label: 'نحاس' },
    { angle: 64.2, color: '#002263', label: 'خشب' },
    { angle: 115.7, color: '#890304', label: 'كتان' },
    { angle: 167.1, color: '#002263', label: 'زيت' },
    { angle: 218.5, color: '#890304', label: 'حجر' },
  ];

  const cx = 220;
  const cy = 220;
  const outerR = 148;
  const innerR = 72;

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[340px] rounded-sm bg-[#faf8eb] border border-[#cfcaaa] p-4 sm:p-6 overflow-hidden">
      <svg
        viewBox="0 0 440 440"
        className="w-full max-w-[320px] sm:max-w-[380px] h-auto"
        role="img"
        aria-label="رسم هندسي لقالب الخامات السبعة حول الخانة الثامنة المضيئة"
      >
        <defs>
          <radialGradient id="coreWarmGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#f8f2bf" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#e8e5c3" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#faf8eb" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={cx} cy={cy} r="196" fill="url(#coreWarmGlow)" />
        <circle cx={cx} cy={cy} r="186" fill="none" stroke="#cfcaaa" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx={cx} cy={cy} r="148" fill="none" stroke="#002263" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="72" fill="none" stroke="#890304" strokeOpacity="0.55" strokeWidth="1.2" />

        {slots.map((slot, idx) => {
          const rad = (slot.angle * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * innerR;
          const y1 = cy + Math.sin(rad) * innerR;
          const x2 = cx + Math.cos(rad) * outerR;
          const y2 = cy + Math.sin(rad) * outerR;
          const lx = cx + Math.cos(rad) * (outerR + 25);
          const ly = cy + Math.sin(rad) * (outerR + 25);
          const nextRad = (slots[(idx + 1) % 7].angle * Math.PI) / 180;
          const nx2 = cx + Math.cos(nextRad) * outerR;
          const ny2 = cy + Math.sin(nextRad) * outerR;

          return (
            <g key={slot.label}>
              <polygon
                points={`${x1},${y1} ${x2},${y2} ${nx2},${ny2}`}
                fill={slot.color}
                fillOpacity={slot.color === '#890304' ? '0.1' : '0.07'}
                stroke="#002263"
                strokeOpacity="0.18"
                strokeWidth="0.75"
              />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={slot.color} strokeOpacity="0.75" strokeWidth="1.25" />
              <circle cx={x2} cy={y2} r="9" fill="#faf8eb" stroke={slot.color} strokeWidth="2" />
              <circle cx={x2} cy={y2} r="3.5" fill={slot.color} />
              <text
                x={lx}
                y={ly + 4}
                textAnchor="middle"
                fill="#00113a"
                fontSize="12"
                fontWeight="500"
                fontFamily="IBM Plex Sans Arabic, sans-serif"
              >
                {slot.label}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="54" fill="#f8f2bf" stroke="#890304" strokeWidth="1.25" strokeDasharray="4 4" />
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#890304" fontSize="18" fontWeight="700" fontFamily="Amiri, serif">
          الخانة 8
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#002263" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          مكان غيرك
        </text>
      </svg>
    </div>
  );
};

export const WorkshopFloorplanSvg: React.FC = () => {
  return (
    <div className="rounded-sm bg-[#faf8eb] border border-[#cfcaaa] p-3 sm:p-5 print-surface space-y-2">
      <div className="text-[11px] text-[#435375] sm:hidden no-print">
        اسحب المخطط أفقيًا لقراءة تفاصيل الزوايا بوضوح
      </div>
      <div className="overflow-x-auto scroll-subtle">
        <svg
          viewBox="0 0 760 380"
          className="w-full min-w-[540px] sm:min-w-0 h-auto block"
          role="img"
          aria-label="مخطط الورشة الهندسي وزوايا الكاميرا الأربع"
        >
        <defs>
          <linearGradient id="lampAxisPaper" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#890304" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#f8f2bf" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f8f2bf" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <rect x="24" y="24" width="712" height="332" fill="#f3f0dc" stroke="#002263" strokeWidth="2" />
        <line x1="24" y1="190" x2="736" y2="190" stroke="#cfcaaa" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="470" y1="24" x2="470" y2="356" stroke="#002263" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="10 4" />

        <rect x="434" y="34" width="72" height="20" fill="#f3f0dc" />
        <text x="470" y="48" textAnchor="middle" fill="#002263" fontSize="11" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
          حاجز مصنفر
        </text>

        <rect x="24" y="70" width="12" height="240" fill="#890304" />
        <text
          x="52"
          y="190"
          textAnchor="middle"
          fill="#890304"
          fontSize="11"
          fontWeight="600"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
          transform="rotate(-90 52 190)"
        >
          حيط الظل الملوّن (الكشف في ح7)
        </text>

        <rect x="115" y="20" width="120" height="8" fill="#002263" />
        <text x="175" y="46" textAnchor="middle" fill="#002263" fontSize="10.5" fontWeight="500" fontFamily="IBM Plex Sans Arabic, sans-serif">
          الستارة الفضية + أوكتا 120cm
        </text>

        <rect x="260" y="352" width="84" height="8" fill="#890304" />
        <text x="302" y="342" textAnchor="middle" fill="#002263" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          باب الورشة + عدّاد الأيام
        </text>

        <polygon points="275,190 36,92 36,288" fill="url(#lampAxisPaper)" />

        <rect x="210" y="128" width="130" height="124" rx="2" fill="#faf8eb" stroke="#00113a" strokeWidth="1.5" />
        <text x="275" y="156" textAnchor="middle" fill="#00113a" fontSize="12" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
          ترابيزة الورشة
        </text>
        <text x="275" y="176" textAnchor="middle" fill="#890304" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          قالب الـ7 خامات + Tube 2
        </text>
        {[-36, -24, -12, 0, 12, 24, 36].map((offset) => (
          <circle key={offset} cx={275 + offset} cy={208} r="4" fill="#890304" />
        ))}
        <text x="275" y="234" textAnchor="middle" fill="#435375" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          الصانع ← يسار · الشريك ← يمين
        </text>

        <rect x="550" y="142" width="118" height="96" rx="2" fill="#e8e5c3" stroke="#002263" strokeOpacity="0.45" strokeWidth="1.25" />
        <text x="609" y="178" textAnchor="middle" fill="#00113a" fontSize="12" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
          قسم المقابل (منعزل)
        </text>
        <text x="609" y="198" textAnchor="middle" fill="#435375" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          لوحته المثالية المعتمة
        </text>
        <text x="609" y="218" textAnchor="middle" fill="#002263" fontSize="9.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          Tube 1 بارد (6000K)
        </text>

        <g>
          <circle cx="110" cy="306" r="16" fill="#890304" />
          <text x="110" y="311" textAnchor="middle" fill="#f8f2bf" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A1
          </text>
          <line x1="126" y1="298" x2="210" y2="230" stroke="#890304" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="110" y="336" textAnchor="middle" fill="#890304" fontSize="10" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
            وايد المحور
          </text>
        </g>

        <g>
          <circle cx="275" cy="84" r="16" fill="#faf8eb" stroke="#00113a" strokeWidth="1.5" />
          <text x="275" y="89" textAnchor="middle" fill="#00113a" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A2
          </text>
          <line x1="275" y1="100" x2="275" y2="128" stroke="#00113a" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="336" y="88" textAnchor="start" fill="#00113a" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ماكرو الإيدين (علوي)
          </text>
        </g>

        <g>
          <circle cx="400" cy="264" r="16" fill="#faf8eb" stroke="#002263" strokeWidth="1.5" />
          <text x="400" y="269" textAnchor="middle" fill="#002263" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A3
          </text>
          <line x1="386" y1="256" x2="340" y2="228" stroke="#002263" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="400" y="294" textAnchor="middle" fill="#002263" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            عين الشريك (جانبي)
          </text>
        </g>

        <g>
          <circle cx="678" cy="100" r="16" fill="#faf8eb" stroke="#890304" strokeWidth="2" />
          <text x="678" y="105" textAnchor="middle" fill="#890304" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            A4
          </text>
          <line x1="662" y1="106" x2="342" y2="180" stroke="#002263" strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="4 4" />
          <text x="678" y="76" textAnchor="middle" fill="#002263" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ما وراء الحاجز
          </text>
        </g>
      </svg>
      </div>
    </div>
  );
};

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
    const spread = 0.14;
    const txL = cx + Math.cos(a2 - spread) * (seatR - 14);
    const tyL = cy + Math.sin(a2 - spread) * (seatR - 14);
    const txR = cx + Math.cos(a2 + spread) * (seatR + 8);
    const tyR = cy + Math.sin(a2 + spread) * (seatR + 8);

    return { i, sx, sy, lx, ly, txL, tyL, txR, tyR };
  });

  return (
    <div className="rounded-sm bg-[#faf8eb] border border-[#cfcaaa] p-4 sm:p-5 flex flex-col items-center justify-center print-surface">
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-[290px] sm:max-w-[340px] h-auto"
        role="img"
        aria-label="مخطط علوي لـ20 ليدر يوجّه كل واحد مصباحه لترابيزة جاره فتتكون حلقة نور متصلة"
      >
        <defs>
          <radialGradient id="ringPaper" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#f8f2bf" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#e8e5c3" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#faf8eb" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={cx} cy={cy} r="175" fill="url(#ringPaper)" />
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#e8e5c3" strokeWidth="18" />
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#002263" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />

        {leaders.map((l) => (
          <polygon
            key={`cone-${l.i}`}
            points={`${l.lx},${l.ly} ${l.txL},${l.tyL} ${l.txR},${l.tyR}`}
            fill="#890304"
            fillOpacity="0.14"
          />
        ))}

        {leaders.map((l) => (
          <g key={`seat-${l.i}`}>
            <circle cx={l.sx} cy={l.sy} r="5.5" fill="#002263" />
            <circle cx={l.lx} cy={l.ly} r="3" fill="#890304" />
          </g>
        ))}

        <text x={cx} y={cy - 10} textAnchor="middle" fill="#890304" fontSize="22" fontWeight="700" fontFamily="Amiri, serif">
          20 مصباح
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill="#00113a" fontSize="11.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          كل واحد بينوّر مكان اللي جنبه
        </text>
        <text x={cx} y={cy + 34} textAnchor="middle" fill="#435375" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          النتيجة: صفر ضلمة في الدايرة كلها
        </text>
      </svg>
      <p className="mt-3 text-xs text-[#435375] text-center">
        كادر علوي (Overhead Top-Down) — تتحقق الحلقة المضيئة بدون أي مؤثرات بصرية معقدة
      </p>
    </div>
  );
};

export const IconicPosterSvg: React.FC = () => {
  return (
    <div className="relative rounded-sm overflow-hidden border border-[#cfcaaa] bg-[#00113a] p-0 shadow-lg max-w-[300px] sm:max-w-[380px] mx-auto w-full">
      <svg
        viewBox="0 0 380 540"
        className="w-full h-auto block"
        role="img"
        aria-label="تصميم تكوين البوستر الأيقوني للقطة الأخيرة من حملة MOSAIC"
      >
        <defs>
          <linearGradient id="royalDawnBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#002263" />
            <stop offset="52%" stopColor="#00113a" />
            <stop offset="100%" stopColor="#000b26" />
          </linearGradient>
          <radialGradient id="wallMosaicGlow" cx="50%" cy="38%" r="44%">
            <stop offset="0%" stopColor="#f8f2bf" stopOpacity="0.96" />
            <stop offset="36%" stopColor="#e8e5c3" stopOpacity="0.45" />
            <stop offset="72%" stopColor="#890304" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00113a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="upwardBeam" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#f8f2bf" stopOpacity="0.52" />
            <stop offset="58%" stopColor="#e8e5c3" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e8e5c3" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="380" height="540" fill="url(#royalDawnBg)" />

        <text x="190" y="46" textAnchor="middle" fill="#f8f2bf" fontSize="16" fontWeight="600" letterSpacing="6" fontFamily="IBM Plex Mono, monospace">
          MOSAIC
        </text>
        <line x1="150" y1="60" x2="230" y2="60" stroke="#890304" strokeWidth="2" />

        <circle cx="190" cy="212" r="148" fill="url(#wallMosaicGlow)" />

        <g opacity="0.82">
          <polygon points="190,104 238,142 190,164" fill="#890304" fillOpacity="0.72" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="190,104 142,142 190,164" fill="#e8e5c3" fillOpacity="0.32" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="238,142 282,196 228,210" fill="#002263" fillOpacity="0.72" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="142,142 98,196 152,210" fill="#890304" fillOpacity="0.58" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="282,196 244,264 218,242" fill="#e8e5c3" fillOpacity="0.36" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="98,196 136,264 162,242" fill="#f8f2bf" fillOpacity="0.32" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="136,264 190,298 244,264 190,248" fill="#890304" fillOpacity="0.65" stroke="#f8f2bf" strokeOpacity="0.4" strokeWidth="0.8" />
        </g>

        <circle cx="190" cy="208" r="36" fill="#f8f2bf" stroke="#890304" strokeWidth="2" />
        <g fill="#00113a">
          <path d="M180,235 L180,213 C180,210 183,210 183,213 L183,198 C183,195 186.5,195 186.5,198 L186.5,191 C186.5,188 190,188 190,191 L190,194 C190,191 193.5,191 193.5,194 L193.5,200 C193.5,197 197,197 197,200 L197,214 C199,211 202.5,213 201,218 L196,232 C194.5,237 183,238 180,235 Z" />
          <rect x="182" y="232" width="14" height="14" rx="2" />
        </g>

        <polygon points="138,386 242,386 300,208 80,208" fill="url(#upwardBeam)" />

        <g>
          <rect x="128" y="378" width="124" height="16" rx="1.5" fill="#002263" stroke="#e8e5c3" strokeWidth="1.5" />
          <circle cx="190" cy="380" r="6" fill="#f8f2bf" />
        </g>

        <g fill="#000b26">
          <circle cx="116" cy="404" r="16" />
          <path d="M84,485 C84,442 98,425 118,425 C128,425 138,430 144,440 L144,394 L134,394 L134,424 C126,422 104,422 92,436 L78,485 Z" />
          <circle cx="264" cy="409" r="14.5" />
          <path d="M294,485 C294,446 280,430 262,430 C252,430 242,434 236,444 L236,394 L246,394 L246,426 C254,424 274,425 286,439 L300,485 Z" />
          <line x1="322" y1="88" x2="322" y2="485" stroke="#e8e5c3" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />
        </g>

        <rect x="0" y="470" width="380" height="70" fill="#890304" />
        <text x="190" y="498" textAnchor="middle" fill="#f8f2bf" fontSize="17" fontWeight="700" fontFamily="Amiri, serif">
          قطع مختلفة... لوحة واحدة
        </text>
        <text x="190" y="521" textAnchor="middle" fill="#e8e5c3" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          صباح الخميس 4 فبراير 2027 · فيليبي 2:4
        </text>
      </svg>
    </div>
  );
};
