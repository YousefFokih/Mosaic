import { GENERATED_ASSETS } from './campaignData';

export interface PanelCropBox {
  panelNumber: number;
  label: string;
  caption: string;
  /** Crop region as percentage (0..100) of the 1376x768 storyboard sheet */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SheetFrameMap {
  src: string;
  sheetTitle: string;
  panels: PanelCropBox[];
}

export const SHEET_NATIVE_WIDTH = 1376;
export const SHEET_NATIVE_HEIGHT = 768;

function buildFiveStrip(
  cols: [number, number, number, number, number],
  w: number,
  y: number,
  h: number,
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  return items.map((item, idx) => ({
    panelNumber: item.n,
    label: item.label,
    caption: item.caption,
    x: cols[idx],
    y,
    w,
    h,
  }));
}

function buildGrid3x2(
  cols: [number, number, number],
  w: number,
  rows: [number, number],
  h: number,
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  return items.map((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    return {
      panelNumber: item.n,
      label: item.label,
      caption: item.caption,
      x: cols[col],
      y: rows[row],
      w,
      h,
    };
  });
}

/**
 * Exact pixel-aligned crop regions for every panel across all 10 generated
 * 1376x768 storyboard contact sheets so users can click any single frame
 * and inspect fine transformed-room decor details at full resolution.
 */
export const STORYBOARD_FRAME_MAPS: Record<string, SheetFrameMap> = {
  [GENERATED_ASSETS.storyboardEp1]: {
    src: GENERATED_ASSETS.storyboardEp1,
    sheetTitle: 'ح1 · السلك المايل — اللوح A (الكادرات 1–5)',
    panels: buildFiveStrip([2.9, 22.1, 41.3, 60.5, 79.7], 17.5, 17.8, 64.2, [
      { n: 1, label: 'وايد ثابت · صمت 0–3ث', caption: 'الورشة الجديدة كاملة: السقف الأسود، الأعمدة الخيش، الأرضية الملوّنة وشعاع النهار.' },
      { n: 2, label: 'زوم بطيء · الحاجز المصنفر 3–6ث', caption: 'ظل المقابل جالس لوحده ورا الحاجز المصنفر (بدون وش).' },
      { n: 3, label: 'ميديوم إيد · سلك الذهب 6–8ث', caption: 'إيد الصانع تحط سلك الذهب الرفيع جنب قالب الـ7 خانات الفاضي.' },
      { n: 4, label: 'ماكرو علوي · ثني السلك 8–16ث', caption: 'الزردية بتثني سلك الذهب جوه الخانة رقم 1 فوق الأرضية الملوّنة.' },
      { n: 5, label: 'ماكرو أومج · ارتداد السلك 19–30ث', caption: 'السلك يرتد في شعاع التراب ويشاور بالظبط على الخانة 2 الفاضية.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp2]: {
    src: GENERATED_ASSETS.storyboardEp2,
    sheetTitle: 'ح2 · المراية الغلط (الفضة) — الكادرات 1–6',
    panels: buildGrid3x2([3.7, 35.1, 66.5], 29.7, [10.4, 51.0], 32.0, [
      { n: 1, label: 'كادر 1 · وايد 24mm', caption: 'القاعة المحوّلة كاملة بإضاءة 3200K دافية، السقف الأسود، الأعمدة الخيش والسلّم اليمين.' },
      { n: 2, label: 'كادر 2 · ميديوم 35mm', caption: 'الصانع يلمّع صفيحة الفضة على الترابيزة الخشب جنب مصباح الزيت وعمود الخيش.' },
      { n: 3, label: 'كادر 3 · ماكرو مورس 50mm', caption: 'نقر الأصابع بإيقاع مورس على حافة الصفيحة الفضية جنب قالب الـ7 خانات.' },
      { n: 4, label: 'كادر 4 · زاوية جانبية 35mm', caption: 'الشريك يعدّي بهدوء ورا الصانع جنب السلّم الخشبي شايل مصباح الزيت الدافي.' },
      { n: 5, label: 'كادر 5 · انعكاس أومج 50mm', caption: 'انعكاس الشريك والمصباح واضح صافي في الفضة في الوقت اللي الصانع ضبابي.' },
      { n: 6, label: 'كادر 6 · خطاف 85mm', caption: 'انزلاق قماشة التلميع وخربشة سطح الفضة قبل القطع المفاجئ.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp3]: {
    src: GENERATED_ASSETS.storyboardEp3,
    sheetTitle: 'ح3 · الرنّة الخرسا (النحاس) — الكادرات 1–6',
    panels: buildGrid3x2([3.7, 35.0, 66.2], 30.0, [11.8, 50.9], 31.7, [
      { n: 1, label: 'كادر 1 · وايد 24mm', caption: 'القاعة كلها في إضاءة عنبر 2800K: الأعمدة الخيش، حيط الخشب، والحاجز المصنفر.' },
      { n: 2, label: 'كادر 2 · ميديوم 35mm', caption: 'ضربة مطرقة على قرص النحاس في الهوا — صوت مكتوم ميت جنب عمود الخيش والسلّم.' },
      { n: 3, label: 'كادر 3 · ماكرو عقد 85mm', caption: '3 عقد كشفية مربوطة بخيط طبيعي في حلقة قرص النحاس بتشفر كلمة «مكان».' },
      { n: 4, label: 'كادر 4 · منخفضة 35mm', caption: 'الصانع يحط القرص على الترابيزة الخام جنب اللاسلكي والأرضية الملوّنة.' },
      { n: 5, label: 'كادر 5 · ماكرو نشارة 50mm', caption: 'لحظة الرنّة: نشارة الخشب بتنط وترسم دايرة صوتية حوالين القرص.' },
      { n: 6, label: 'كادر 6 · خطاف 50mm', caption: 'المطرقة معلّقة سنتيمتر قبل النحاس قدام سواد السقف الأسود قبل القطع.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp4]: {
    src: GENERATED_ASSETS.storyboardEp4,
    sheetTitle: 'ح4 · ضهر الخشبة (الخشب) — الكادرات 1–6',
    panels: buildGrid3x2([3.7, 35.0, 66.4], 29.9, [10.8, 53.5], 31.6, [
      { n: 1, label: 'كادر 1 · خلف المصنفر 85mm', caption: 'لأول مرة الكاميرا ورا الحاجز المصنفر: إيدين المقابل تصنفر خشبة ناعمة.' },
      { n: 2, label: 'كادر 2 · وايد منقسم 24mm', caption: 'القاعة مقسومة لونيًا بين برودة المصنفر يسارًا ودفء الترابيزة والأعمدة يمينًا.' },
      { n: 3, label: 'كادر 3 · كلوز 50mm', caption: 'الخشبة الخشنة بالتجويف المحفور في ضهرها جنب جهاز الكاسيت.' },
      { n: 4, label: 'كادر 4 · ماكرو بيج بن 50mm', caption: 'رموز شفرة بيج بن محفورة وسط النشارة جنب نصل الإزميل.' },
      { n: 5, label: 'كادر 5 · حركة 35mm', caption: 'الشريك يلف الخشبة ناحية الحاجز المصنفر ليتطابق التجويف مع الفتحة الخلفية.' },
      { n: 6, label: 'كادر 6 · خطاف 50mm', caption: 'الإزميل يتوقف فوق التجويف لحظة ما كف المقابل يلمس المصنفر من الناحية التانية.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp5]: {
    src: GENERATED_ASSETS.storyboardEp5,
    sheetTitle: 'ح5 · العقدة اللي بتتقطع (الكتان) — الكادرات 1–6',
    panels: buildGrid3x2([3.6, 35.1, 66.6], 29.7, [9.5, 52.3], 32.0, [
      { n: 1, label: 'كادر 1 · وايد منقسم 24mm', caption: 'انقسام حاد جوه القاعة الجديدة: بارد 6000K في المصنفر vs دافي عند الأعمدة والترابيزة.' },
      { n: 2, label: 'كادر 2 · ماكرو قطع 50mm', caption: 'انقطاع خيط الكتان المفرد في إيد الصانع وهو بيشدّه لوحده.' },
      { n: 3, label: 'كادر 3 · انعكاس فضة 50mm', caption: 'شريط الكتان يعدّي قدام صفيحة الفضة فيظهر الكلام المعكوس «فتبان».' },
      { n: 4, label: 'كادر 4 · ميديوم جدلة 35mm', caption: 'تضفير فتلتين بلونين سوا جنب عمود الخيش الملفوف وحباله.' },
      { n: 5, label: 'كادر 5 · رفع القالب 35mm', caption: 'الجدلة المزدوجة تشيل قالب الـ7 خانات كامل قدام حيط الخشب والشباك.' },
      { n: 6, label: 'كادر 6 · خطاف 85mm', caption: 'طرف الجدلة المشدودة قريب من المشبك النحاس ومش بيتقفل قبل القطع.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp6]: {
    src: GENERATED_ASSETS.storyboardEp6,
    sheetTitle: 'ح6 · المجرى الخفي (الزيت) — الكادرات 1–6',
    panels: buildGrid3x2([3.6, 35.0, 66.3], 30.0, [9.9, 51.9], 31.9, [
      { n: 1, label: 'كادر 1 · وايد ضلمة 24mm', caption: 'القاعة كلها مطفية إلا شعلة مصباح الزيت النحاسي فوق الترابيزة والأرضية الملوّنة.' },
      { n: 2, label: 'كادر 2 · ماكرو قطرة 50mm', caption: 'نزول قطرة زيت زيتون ذهبية على فتيل الكتان جوه مجرى الخشب.' },
      { n: 3, label: 'كادر 3 · تتبّع المجرى 50mm', caption: 'الزيت بيجري لوحده في تجويفات الخشب المحفورة من ح4 نحو باقي الخانات.' },
      { n: 4, label: 'كادر 4 · نقط الحيط 35mm', caption: '7 نقط ضوئية متتابعة على حيط الخشب والسلّم بترسم شفرة «الصورة».' },
      { n: 5, label: 'كادر 5 · علوية 24mm', caption: 'كشف ميل الترابيزة كلها عشان خيط الزيت يوصل لحد الحاجز المصنفر.' },
      { n: 6, label: 'كادر 6 · خطاف 85mm', caption: 'شخط عود الكبريت في الضلمة والشرارة تلمس الفتيل قبل ما يولّع.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp7]: {
    src: GENERATED_ASSETS.storyboardEp7,
    sheetTitle: 'ح7 · النهاية — اللوح A (الكادرات 1–5)',
    panels: buildFiveStrip([2.7, 22.0, 41.3, 60.6, 79.9], 17.4, 18.8, 63.0, [
      { n: 1, label: 'كادر 1 · وايد الفجر 0–8ث', caption: 'فجر أزرق بارد داخل القاعة المحوّلة مع الحجر السابع الخام في إيد الصانع.' },
      { n: 2, label: 'كادر 2 · الظل الميّت 16–25ث', caption: 'لوحة المقابل المثالية تحجب شعلة الزيت تمامًا وتعمل ظل رمادي مصمت.' },
      { n: 3, label: 'كادر 3 · تسليم الحجر 25–34ث', caption: 'إيد الصانع تسلّم الحجر السابع الخام لإيد الشريك فوق الأرضية الملوّنة.' },
      { n: 4, label: 'كادر 4 · الرفع المشترك 43–50ث', caption: 'الاتنين يرفعوا القالب سوا ناحية الحيط الفاضي وانفجار التوهج الذهبي.' },
      { n: 5, label: 'كادر 5 · الفراغ التامن 72–85ث', caption: 'كف إيد واحدة بتملى المركز المضيء وسط دايرة الموزاييك.' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp7B]: {
    src: GENERATED_ASSETS.storyboardEp7B,
    sheetTitle: 'ح7 · النهاية — اللوح B (الكادرات 6–11)',
    panels: buildGrid3x2([3.0, 34.6, 66.3], 30.5, [9.9, 53.0], 30.4, [
      { n: 6, label: 'كادر 6 · ماكرو 50mm', caption: 'إيد الشريك بتلف الحجر السابع بالعكس فينزل بدقة جوه تجويف خشب ح4.' },
      { n: 7, label: 'كادر 7 · ميديوم 35mm', caption: 'الصانع والشريك واقفين جنب بعض بين العمودين الخيش شايلين القالب سوا.' },
      { n: 8, label: 'كادر 8 · وايد الكشف 24mm', caption: 'الورشة كلها بتغرق نور ذهبي ملوّن عبر القالب على الأرضية وحيط الخشب.' },
      { n: 9, label: 'كادر 9 · ماكرو النقش 85mm', caption: 'السطر المحفور بالعكس تحت الحجر السابع بيلمع في نور الفجر.' },
      { n: 10, label: 'كادر 10 · الخانة التامنة 35mm', caption: 'خروج المقابل من ورا الحاجز المصنفر ورفع كفه جوه الشعاع الذهبي.' },
      { n: 11, label: 'كادر 11 · لقطة البوستر 35mm', caption: 'الظل الأيقوني الكامل للقالب والإيدين والكف وسط جدار النور.' },
    ]),
  },

  [GENERATED_ASSETS.storyboard7Leaders]: {
    src: GENERATED_ASSETS.storyboard7Leaders,
    sheetTitle: 'خاص · 7 قادة (التمريرة الصامتة) — الكادرات 1–5',
    panels: buildFiveStrip([3.1, 22.2, 41.3, 60.4, 79.6], 17.3, 18.5, 59.6, [
      { n: 1, label: 'كادر 1 · حلقة الذهب 0–8ث', caption: 'سبوت دافي على القائد 1 قدام حيط الخشب وعمود الخيش يثني حلقة مفتوحة.' },
      { n: 2, label: 'كادر 2 · ضهر الفضة 8–16ث', caption: 'الضوء ينتقل للقائد 2 وهو بيلمّع ضهر القطعة لتعكس النور للي بعده.' },
      { n: 3, label: 'كادر 3 · نحاس وخشب 16–24ث', caption: 'تثبيت مسمار النحاس جوه ساند الخشب لقطع الاهتزاز في تعاون صامت.' },
      { n: 4, label: 'كادر 4 · كتان وزيت 24–44ث', caption: 'جدل فتيل الكتان وصب قطرات الزيت ببطء بدون إشعال.' },
      { n: 5, label: 'كادر 5 · الانسحاب 44–65ث', caption: 'رجوع الـ7 قادة خطوتين لورا قدام حيط الخشب وتوليع الشعلة الوحيدة.' },
    ]),
  },

  [GENERATED_ASSETS.storyboard20Leaders]: {
    src: GENERATED_ASSETS.storyboard20Leaders,
    sheetTitle: 'خاص · 20 ليدر (كرسي مش ليك) — الكادرات 1–5',
    panels: buildFiveStrip([3.9, 22.7, 41.5, 60.3, 79.1], 16.9, 18.8, 56.6, [
      { n: 1, label: 'كادر 1 · ضلمة البداية 0–9ث', caption: '20 كرسي فاضي حوالين الترابيزة فوق الأرضية الملوّنة وتحت السقف الأسود.' },
      { n: 2, label: 'كادر 2 · تجهيز الجار 9–20ث', caption: 'مسح كرسي الجار وترتيب الأدوات الكشفية جنبه في شبه ضلمة.' },
      { n: 3, label: 'كادر 3 · لف الكشاف 20–35ث', caption: 'إيد تلف مصباح المكتب 90° بعيد عن صاحبها نحو مكان زميلها.' },
      { n: 4, label: 'كادر 4 · ارتفاع الكاميرا 35–48ث', caption: 'مخاريط النور بتتداخل حوالين الترابيزة كلها بين الأعمدة الخيش.' },
      { n: 5, label: 'كادر 5 · الوايد العلوي 48–65ث', caption: 'حلقة نور ذهبية مقفولة من فوق — صفر بقعة ضلمة واحدة.' },
    ]),
  },
};
