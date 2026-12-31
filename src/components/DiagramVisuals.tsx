import React from 'react';

export const HeroFrameVisual: React.FC = () => {
  const slots = [
    { angle: -90, label: 'ذهب', color: '#d8ad59' },
    { angle: -38.5, label: 'فضة', color: '#b8c2bd' },
    { angle: 12.8, label: 'نحاس', color: '#bd7654' },
    { angle: 64.2, label: 'خشب', color: '#9b7650' },
    { angle: 115.7, label: 'كتان', color: '#cfc5aa' },
    { angle: 167.1, label: 'زيت', color: '#89906a' },
    { angle: 218.5, label: 'حجر', color: '#a2a097' },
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
        aria-label="رسم هندسي لقالب الخامات السبعة حول الخانة الثامنة"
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
                fillOpacity="0.22"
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
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#d5ad61" fontSize="18" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
          الخانة 8
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#f5efdf" fillOpacity="0.75" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
          مكان غيرك
        </text>
      </svg>
    </div>
  );
};

export const WorkshopFloorplanSvg: React.FC = () => {
  return (
    <div className="bg-[#f5efdf] border border-[#cfc5aa] p-6 print-surface space-y-4">
      <div className="text-[11px] text-[#667167] sm:hidden no-print">
        اسحب المخطط أفقيًا لقراءة تفاصيل الزوايا بوضوح
      </div>
      <div className="overflow-x-auto scroll-subtle">
        <svg
          viewBox="0 0 760 380"
          className="w-full min-w-[540px] sm:min-w-0 h-auto block"
          role="img"
          aria-label="مخطط الورشة الهندسي وزوايا الكاميرا الأربع"
        >
          <rect x="24" y="24" width="712" height="332" fill="#eee6d5" stroke="#1a2921" strokeWidth="1.5" />
          <line x1="24" y1="190" x2="736" y2="190" stroke="#cfc5aa" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="470" y1="24" x2="470" y2="356" stroke="#24382d" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="10 4" />

          <rect x="434" y="34" width="72" height="20" fill="#eee6d5" />
          <text x="470" y="48" textAnchor="middle" fill="#1a2921" fontSize="11" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
            حاجز مصنفر
          </text>

          <rect x="24" y="70" width="10" height="240" fill="#b94f36" />
          <text
            x="52"
            y="190"
            textAnchor="middle"
            fill="#b94f36"
            fontSize="11"
            fontWeight="600"
            fontFamily="IBM Plex Sans Arabic, sans-serif"
            transform="rotate(-90 52 190)"
          >
            حيط الظل (الكشف في ح7)
          </text>

          <rect x="115" y="20" width="120" height="8" fill="#1a2921" />
          <text x="175" y="46" textAnchor="middle" fill="#465349" fontSize="10.5" fontWeight="500" fontFamily="IBM Plex Sans Arabic, sans-serif">
            الستارة الفضية + أوكتا 120cm
          </text>

          <rect x="260" y="352" width="84" height="8" fill="#b94f36" />
          <text x="302" y="342" textAnchor="middle" fill="#465349" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            باب الورشة + عدّاد الأيام
          </text>

          <polygon points="275,190 34,92 34,288" fill="#d5ad61" fillOpacity="0.22" />

          <rect x="210" y="128" width="130" height="124" rx="2" fill="#f5efdf" stroke="#1a2921" strokeWidth="1.5" />
          <text x="275" y="156" textAnchor="middle" fill="#1a2921" fontSize="12" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
            ترابيزة الورشة
          </text>
          <text x="275" y="176" textAnchor="middle" fill="#b94f36" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            قالب الـ7 خامات + Tube 2
          </text>
          {[-36, -24, -12, 0, 12, 24, 36].map((offset) => (
            <rect key={offset} x={275 + offset - 3} y={204} width="6" height="6" fill="#b94f36" />
          ))}
          <text x="275" y="234" textAnchor="middle" fill="#667167" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            الصانع ← يسار · الشريك ← يمين
          </text>

          <rect x="550" y="142" width="118" height="96" rx="2" fill="#e4dbc6" stroke="#24382d" strokeOpacity="0.45" strokeWidth="1.25" />
          <text x="609" y="178" textAnchor="middle" fill="#1a2921" fontSize="12" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
            قسم المقابل (منعزل)
          </text>
          <text x="609" y="198" textAnchor="middle" fill="#667167" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
            لوحته المثالية المعتمة
          </text>
          <text x="609" y="218" textAnchor="middle" fill="#465349" fontSize="9.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
            Tube 1 بارد (6000K)
          </text>

          <g>
            <circle cx="110" cy="306" r="16" fill="#b94f36" />
            <text x="110" y="311" textAnchor="middle" fill="#f5efdf" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              A1
            </text>
            <line x1="126" y1="298" x2="210" y2="230" stroke="#b94f36" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="110" y="336" textAnchor="middle" fill="#b94f36" fontSize="10" fontWeight="600" fontFamily="IBM Plex Sans Arabic, sans-serif">
              وايد المحور
            </text>
          </g>

          <g>
            <circle cx="275" cy="84" r="16" fill="#1a2921" stroke="#d5ad61" strokeWidth="1.5" />
            <text x="275" y="89" textAnchor="middle" fill="#d5ad61" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              A2
            </text>
            <line x1="275" y1="100" x2="275" y2="128" stroke="#1a2921" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="336" y="88" textAnchor="start" fill="#1a2921" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
              ماكرو الإيدين (علوي)
            </text>
          </g>

          <g>
            <circle cx="400" cy="264" r="16" fill="#1a2921" stroke="#d5ad61" strokeWidth="1.5" />
            <text x="400" y="269" textAnchor="middle" fill="#d5ad61" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              A3
            </text>
            <line x1="386" y1="256" x2="340" y2="228" stroke="#1a2921" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="400" y="294" textAnchor="middle" fill="#465349" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
              عين الشريك (جانبي)
            </text>
          </g>

          <g>
            <circle cx="678" cy="100" r="16" fill="#24382d" stroke="#b94f36" strokeWidth="1.5" />
            <text x="678" y="105" textAnchor="middle" fill="#f5efdf" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
              A4
            </text>
            <line x1="662" y1="106" x2="342" y2="180" stroke="#465349" strokeOpacity="0.6" strokeWidth="1.1" strokeDasharray="4 4" />
            <text x="678" y="76" textAnchor="middle" fill="#465349" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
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
    <div className="forest-field border border-[#d5ad61]/30 p-6 flex flex-col items-center justify-center print-surface">
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-[290px] sm:max-w-[340px] h-auto"
        role="img"
        aria-label="مخطط علوي لـ20 ليدر يوجّه كل واحد مصباحه لترابيزة جاره فتتكون حلقة نور متصلة"
      >
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#d5ad61" strokeOpacity="0.16" strokeWidth="18" />
        <circle cx={cx} cy={cy} r={seatR} fill="none" stroke="#f5efdf" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />

        {leaders.map((l) => (
          <polygon
            key={`cone-${l.i}`}
            points={`${l.lx},${l.ly} ${l.txL},${l.tyL} ${l.txR},${l.tyR}`}
            fill="#d5ad61"
            fillOpacity="0.22"
          />
        ))}

        {leaders.map((l) => (
          <g key={`seat-${l.i}`}>
            <circle cx={l.sx} cy={l.sy} r="5" fill="#f5efdf" />
            <circle cx={l.lx} cy={l.ly} r="2.75" fill="#d5ad61" />
          </g>
        ))}

        <text x={cx} y={cy - 10} textAnchor="middle" fill="#d5ad61" fontSize="22" fontWeight="700" fontFamily="IBM Plex Sans Arabic, sans-serif">
          20 مصباح
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill="#f5efdf" fontSize="11.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
          كل واحد بينوّر مكان اللي جنبه
        </text>
        <text x={cx} y={cy + 34} textAnchor="middle" fill="#f5efdf" fillOpacity="0.6" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
          النتيجة: صفر ضلمة في الدايرة كلها
        </text>
      </svg>
      <p className="mt-4 text-xs text-[#f5efdf]/65 text-center">
        كادر علوي (Top-Down) — تتحقق الحلقة المضيئة بدون مؤثرات بصرية معقدة
      </p>
    </div>
  );
};
