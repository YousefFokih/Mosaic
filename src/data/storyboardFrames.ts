import { GENERATED_ASSETS } from './campaignData';

export interface PanelCropBox {
  panelNumber: number;
  label: string;
  caption: string;
  /** Crop region as percentage (0..100) of the contact sheet */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SheetFrameMap {
  src: string;
  sheetTitle: string;
  nativeWidth?: number;
  nativeHeight?: number;
  panels: PanelCropBox[];
}

export const SHEET_NATIVE_WIDTH = 1376;
export const SHEET_NATIVE_HEIGHT = 768;

const NEW_SHEET_W = 1344;
const NEW_SHEET_H = 756;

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

function buildGrid4x2(
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  const cols = [4.0, 27.6, 51.1, 74.7];
  const rows = [12.1, 55.9];
  return items.map((item, idx) => ({
    panelNumber: item.n,
    label: item.label,
    caption: item.caption,
    x: cols[idx % 4],
    y: rows[Math.floor(idx / 4)],
    w: 21.2,
    h: 37.6,
  }));
}

function buildPyramid3plus2(
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  const topCols = [4.0, 35.4, 66.8];
  const botCols = [19.7, 51.1];
  return items.map((item, idx) => {
    const isTop = idx < 3;
    return {
      panelNumber: item.n,
      label: item.label,
      caption: item.caption,
      x: isTop ? topCols[idx] : botCols[idx - 3],
      y: isTop ? 12.1 : 55.9,
      w: 29.0,
      h: 37.6,
    };
  });
}

function buildPyramid4plus3(
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  const topCols = [4.0, 27.6, 51.1, 74.7];
  const botCols = [15.7, 39.4, 62.9];
  return items.map((item, idx) => {
    const isTop = idx < 4;
    return {
      panelNumber: item.n,
      label: item.label,
      caption: item.caption,
      x: isTop ? topCols[idx] : botCols[idx - 4],
      y: isTop ? 12.1 : 55.9,
      w: 21.2,
      h: 37.6,
    };
  });
}

function buildGrid3x3(
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  const cols = [5.1, 35.8, 66.6];
  const rows = [14.2, 42.2, 70.2];
  return items.map((item, idx) => ({
    panelNumber: item.n,
    label: item.label,
    caption: item.caption,
    x: cols[idx % 3],
    y: rows[Math.floor(idx / 3)],
    w: 28.3,
    h: 23.0,
  }));
}

function buildGrid4x3(
  items: { n: number; label: string; caption: string }[]
): PanelCropBox[] {
  const cols = [5.2, 28.0, 50.7, 73.5];
  const rows = [14.3, 42.3, 70.4];
  return items.map((item, idx) => ({
    panelNumber: item.n,
    label: item.label,
    caption: item.caption,
    x: cols[idx % 4],
    y: rows[Math.floor(idx / 4)],
    w: 21.2,
    h: 22.9,
  }));
}

/**
 * Pixel-measured crop regions for all 10 new 1344x756 storyboard sheets
 * (7 «مين الخامس؟» episodes incl. Ep7 Part 1 & Part 2, plus 7 Leaders & 20 Leaders)
 * and 1376x768 3-day coverage sheets.
 */
export const STORYBOARD_FRAME_MAPS: Record<string, SheetFrameMap> = {
  [GENERATED_ASSETS.storyboardEp1]: {
    src: GENERATED_ASSETS.storyboardEp1,
    sheetTitle: 'ح1 · مش باين (الطين) — الكادرات 1–8',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid4x2([
      { n: 1, label: 'كادر 1 · 85mm · 3ث', caption: 'كلوز إيدين ماسكين الصورة الأبيض وأسود القديمة (في التنفيذ: 4 كشافة + ضِلّ خامس على الأرض!).' },
      { n: 2, label: 'كادر 2 · 35mm · 7ث', caption: 'وايد الترابيزة: القائد يحط اللوحة الخشب ذات العمق والدفتر وسط الأربعة ويخرج بهدوء.' },
      { n: 3, label: 'كادر 3 · 50mm · 2.5ث', caption: 'ماكرو علوي جوه قاع الخانة الفاضية الأولى — مكان الكلمة السرية «عينك».' },
      { n: 4, label: 'كادر 4 · 35mm · 5ث', caption: 'الكبير يحاول يلزق قطعة الطين الطويلة على وش اللوحة باستعجال فتقع.' },
      { n: 5, label: 'كادر 5 · 50mm · 5ث', caption: 'أبو نضارة يفتح الدفتر القديم جنب الفانوس ويقرأ حكاية أول موزاييك طين.' },
      { n: 6, label: 'كادر 6 · 85mm · 6.5ث', caption: 'الصغير يدخّل القطعة لآخرها جوه عمق الخانة فتثبت: «الجزء اللي مش باين هو اللي ماسكها».' },
      { n: 7, label: 'كادر 7 · 50mm · 2.5ث', caption: 'إيد أبو نضارة بتقلب صفحة الدفتر: «النهارده بدأنا إحنا الخمسة».' },
      { n: 8, label: 'كادر 8 · 50mm · 2.5ث', caption: 'رد فعل البنت وهي ماسكة الصورة القديمة باستغراب: «بس دول أربعة!»' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp2]: {
    src: GENERATED_ASSETS.storyboardEp2,
    sheetTitle: 'ح2 · لون مين؟ (الألوان) — الكادرات 1–5',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildPyramid3plus2([
      { n: 1, label: 'كادر 1 · 50mm · 2.5ث', caption: 'ماكرو قاع الخانة التانية الفاضية (الخانة الأولى فيها طين ملوّن) — شفرة «تشوف».' },
      { n: 2, label: 'كادر 2 · 50mm · 3ث', caption: 'البنت بتبص في الصورة الأبيض وأسود جنب الفانوس: «هنعرف لون الحتة دي منين؟»' },
      { n: 3, label: 'كادر 3 · 35mm · 5ث', caption: 'وايد الفرقة حول الترابيزة والقائد يقرأ من الدفتر إن الألوان سافرت من بلد لبلد.' },
      { n: 4, label: 'كادر 4 · 85mm · 6ث', caption: 'ماكرو علوي: أربع إيدين يحطّوا 4 فصوص بألوان مختلفة (أحمر، أصفر، أخضر، أبيض) في نفس الخانة!' },
      { n: 5, label: 'كادر 5 · 85mm · 9.5ث', caption: 'الصغير يلمس الخرزة الزرقا في منديله الأخضر والكبير يسأله: «القائد ادّاهالي أول يوم».' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp3]: {
    src: GENERATED_ASSETS.storyboardEp3,
    sheetTitle: 'ح3 · على مقاسها (الحجر) — الكادرات 1–6',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid3x2([4.0, 35.4, 66.8], 29.0, [12.1, 55.9], 37.6, [
      { n: 1, label: 'كادر 1 · 50mm · 2.5ث', caption: 'ماكرو قاع الخانة التالتة الفاضية — شفرة «مكان».' },
      { n: 2, label: 'كادر 2 · 35mm · 4ث', caption: 'الكبير يحاول يغصب الحجر في الخانة واللوحة بتتهز (ملاحظة تنفيذ: بنت واحدة فقط في الكادر!).' },
      { n: 3, label: 'كادر 3 · 50mm · 4.5ث', caption: 'أبو نضارة يقرأ من الدفتر تحت ضوء الشباك الخلفي البارد والفانوس الدافي.' },
      { n: 4, label: 'كادر 4 · 85mm · 2.5ث', caption: 'كلوز إيد الصغير بتمسك دراع الكبير بهدوء: «ما تغصبهاش. لفّها.»' },
      { n: 5, label: 'كادر 5 · 85mm · 4ث', caption: 'الكبير يلف الحجر بإيديه الاتنين فينزل بسلاسة جوه الخانة وسط سكوت.' },
      { n: 6, label: 'كادر 6 · 85mm · 4.5ث', caption: 'بورتريه هادي للكبير قدام خلفية الدولاب الخشب: «هي كانت صح... أنا اللي كنت ماسكها غلط».' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp4]: {
    src: GENERATED_ASSETS.storyboardEp4,
    sheetTitle: 'ح4 · مين في النص؟ (النص) — الكادرات 1–5',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildPyramid3plus2([
      { n: 1, label: 'كادر 1 · 50mm · 2.5ث', caption: 'ماكرو قاع الخانة اللي في النص — شفرة «غيرك».' },
      { n: 2, label: 'كادر 2 · 85mm · 4.5ث', caption: 'الكبير وأبو نضارة بيشدّوا نفس الحجر ناحية خانة النص بتوتر جنب الفانوس.' },
      { n: 3, label: 'كادر 3 · 50mm · 7ث', caption: 'البنت تقرأ من الدفتر بينما القائد وأبو نضارة في عمق الكادر تحت شعاع النور البارد.' },
      { n: 4, label: 'كادر 4 · 50mm · 4ث', caption: 'سكون — الأربعة والقائد حوالين الترابيزة، والكبير يمد القطعة بهدوء لأبو نضارة.' },
      { n: 5, label: 'كادر 5 · 85mm · 2ث', caption: 'ماكرو إيدين الاتنين على نفس القطعة في الخانة الوسطى: «نحطها سوا.»' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp5]: {
    src: GENERATED_ASSETS.storyboardEp5,
    sheetTitle: 'ح5 · مايلة (الذهب) — الكادرات 1–5',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildPyramid3plus2([
      { n: 1, label: 'كادر 1 · 50mm · 2.5ث', caption: 'ماكرو قاع الخانة الخامسة قبل القطعة الدهبي — شفرة «فتبان».' },
      { n: 2, label: 'كادر 2 · 85mm · 5ث', caption: 'الكبير وأبو نضارة يلاحظوا ميل القطعة الدهبي ويحاولوا يعدلوها جنب الفانوس.' },
      { n: 3, label: 'كادر 3 · 50mm · 4.5ث', caption: 'أبو نضارة يقرأ من الدفتر: «الدهب بيتحط مايل عشان ياخد النور».' },
      { n: 4, label: 'كادر 4 · 85mm · 4.5ث', caption: 'كلوز إيد الصغير بترجّع القطعة الدهبي مايلة فتنفجر لمعتها تاني في نور الفانوس!' },
      { n: 5, label: 'كادر 5 · 50mm · 3.5ث', caption: 'ابتسامة الصغير بخرزته الزرقا وهو بيبص للكبير: «مش كل حاجة مختلفة محتاجة تتعدل».' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp6]: {
    src: GENERATED_ASSETS.storyboardEp6,
    sheetTitle: 'ح6 · مين صوّر؟ (النجمة) — الكادرات 1–6',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid3x2([4.0, 35.4, 66.8], 29.0, [12.1, 55.9], 37.6, [
      { n: 1, label: 'كادر 1 · 50mm · 2.5ث', caption: 'ماكرو قاع الخانة السادسة وسط ألوان الموزاييك المكتملة حواليها — شفرة «الصورة».' },
      { n: 2, label: 'كادر 2 · 35mm · 3.5ث', caption: 'الكبير ماسك آخر قطعة نجمة وسط ترقّب البنت والصغير جنب الفانوس.' },
      { n: 3, label: 'كادر 3 · 50mm · 6ث', caption: 'تركيب قطعة النجمة فتقفل الأشكال مع بعض وأبو نضارة يقرأ من الدفتر.' },
      { n: 4, label: 'كادر 4 · 85mm · 5ث', caption: 'كلوز صباع الصغير بيشاور على الضِلّ الخامس في الصورة الأبيض وأسود: «أمال ده ضِلّ مين؟»' },
      { n: 5, label: 'كادر 5 · 85mm · 3ث', caption: 'لحظة الإدراك على وش البنت قدام السلّم وعمود الخيش: «ضِلّ اللي بيصوّر!»' },
      { n: 6, label: 'كادر 6 · 24mm · 4ث', caption: 'وايد كشف الباب: الستارة تتفتح وضوء خلفي ذهبي يرسم ضِلّ القائد مطابق للصورة القديمة!' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp7]: {
    src: GENERATED_ASSETS.storyboardEp7,
    sheetTitle: 'ح7 · ادخل (الجزء 1) — الكادرات 1–7',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildPyramid4plus3([
      { n: 1, label: 'كادر 1 · 35mm · 5ث', caption: 'البنت رافعة الصورة القديمة قدام الفرقة والقائد حوالين الترابيزة.' },
      { n: 2, label: 'كادر 2 · 50mm · 4ث', caption: 'الكبير يسأل القائد بهدوء ومواجهة إنسانية قريبة عند الفانوس.' },
      { n: 3, label: 'كادر 3 · 85mm · 11ث', caption: 'بورتريه الاعتراف المؤثر للقائد: «ما حدش طلبها مني... كنت بستنى حد ياخد باله.»' },
      { n: 4, label: 'كادر 4 · 85mm · 5ث', caption: 'كلوز إيد الصغير بتفك الخرزة الزرقا من منديله الأخضر: «النهارده دورك.»' },
      { n: 5, label: 'كادر 5 · 50mm · 4ث', caption: 'الخمسة متجمعين حوالين اللوحة والفانوس في لحظة صمت دافئة.' },
      { n: 6, label: 'كادر 6 · 50mm · 4ث', caption: 'أبو نضارة يقلب لآخر صفحة فاضية في الدفتر القديم.' },
      { n: 7, label: 'كادر 7 · 50mm · 2.5ث', caption: 'ماكرو قاع آخر خانة فاضية وسط الموزاييك الكامل — الكلمة السابعة: «كلها».' },
    ]),
  },

  [GENERATED_ASSETS.storyboardEp7B]: {
    src: GENERATED_ASSETS.storyboardEp7B,
    sheetTitle: 'ح7 · ادخل (الجزء 2) — الكادرات 8–13',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid3x2([4.0, 35.4, 66.8], 29.0, [12.1, 55.9], 37.6, [
      { n: 8, label: 'كادر 8 · 85mm · 5ث', caption: 'إيد القائد بتحط الخرزة الزرقا في الخانة السابعة الأخيرة (7/7) فتكتمل اللوحة.' },
      { n: 9, label: 'كادر 9 · 35mm · 6ث', caption: 'التجمع ورا الترابيزة وظبط التايمر (ملاحظة تنفيذ: بنت واحدة فقط في الكادر الفعلي!).' },
      { n: 10, label: 'كادر 10 · 50mm · 4ث', caption: 'لحظة الضحك والدعوة الدافئة للقائد: «ادخل» — والكل مستني يقف معاهم.' },
      { n: 11, label: 'كادر 11 · 35mm · 2.5ث', caption: 'الصورة الجماعية الجديدة بالتايمر: الكل أخيرًا جوه كادر واحد مع اللوحة المكتملة.' },
      { n: 12, label: 'كادر 12 · 85mm · 4ث', caption: 'الصورتين جنب بعض فوق مفرش الخيش: الأبيض وأسود القديمة (4 + ضِلّ) والملوّنة الجديدة.' },
      { n: 13, label: 'كادر 13 · 24mm · 5ث', caption: 'كادر الختام الهادئ للورشة الفاضية: اللوحة الكاملة مضويّة بنور الفانوس وحده.' },
    ]),
  },

  [GENERATED_ASSETS.storyboard7Leaders]: {
    src: GENERATED_ASSETS.storyboard7Leaders,
    sheetTitle: 'خاص · 7 قادة (سبع خامات) — الكادرات 1–9',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid3x3([
      { n: 1, label: 'كادر 1 · 50mm · 3ث', caption: 'اللوحة الخشب الفاضية جنب الدفتر المفتوح وصندوق الفصوص (تنفيذ: 7 خانات).' },
      { n: 2, label: 'كادر 2 · 85mm · 3.5ث', caption: 'قائد 1 يحط «طين» في اللوحة — الكاميرا تطلع من إيده لوشه.' },
      { n: 3, label: 'كادر 3 · 85mm · 3.5ث', caption: 'قائد 2 يحط «صدف» — نقرة صدف خفيفة تعمل النغمة الثانية.' },
      { n: 4, label: 'كادر 4 · 85mm · 3.5ث', caption: 'قائد 3 يحط «حجر» — تكة حجر مكتومة مع طلعة الكاميرا.' },
      { n: 5, label: 'كادر 5 · 85mm · 3.5ث', caption: 'قائد 4 يحط «زجاج» — رنة زجاج صافية ولمعة وسط الدفء.' },
      { n: 6, label: 'كادر 6 · 85mm · 3.5ث', caption: 'قائد 5 يحط «دهب» — رنّة معدنية ناعمة فوق الخشب الداكن.' },
      { n: 7, label: 'كادر 7 · 85mm · 3.5ث', caption: 'قائد 6 يحط «زليج» — طقّة زليج حادة مع النقشة الهندسية.' },
      { n: 8, label: 'كادر 8 · 85mm · 3.5ث', caption: 'قائد 7 يحط «سيراميك مكسّر» — يقفل إيقاع الـ7 خامات.' },
      { n: 9, label: 'كادر 9 · 24mm · 7.5ث', caption: 'السبعة حوالين لوحة واحدة مكتملة: «سبع خامات مختلفة... لوحة واحدة».' },
    ]),
  },

  [GENERATED_ASSETS.storyboard20Leaders]: {
    src: GENERATED_ASSETS.storyboard20Leaders,
    sheetTitle: 'خاص · 20 ليدر (نصّين — 10 تيمات) — الكادرات 1–12',
    nativeWidth: NEW_SHEET_W,
    nativeHeight: NEW_SHEET_H,
    panels: buildGrid4x3([
      { n: 1, label: 'كادر 1 · 35mm · 3ث', caption: 'اللوحة الكبيرة الفاضية (10 خانات) على الحامل الخشب قدام الفانوس.' },
      { n: 2, label: 'كادر 2 · تيم 1 (أحمر)', caption: 'ليدران بمناديل حمرا يركّبوا النصّين — اسم التيم يظهر على الشاشة.' },
      { n: 3, label: 'كادر 3 · تيم 2 (برتقالي)', caption: 'ليدران بمناديل برتقالي يركّبوا النصّين — Match Cut في المنتصف.' },
      { n: 4, label: 'كادر 4 · تيم 3 (كهرماني)', caption: 'تيم 3 بلون مستقل كهرماني (تأكد من تمييزه عن تيم 2 عند التصوير).' },
      { n: 5, label: 'كادر 5 · تيم 4 (أصفر)', caption: 'ليدران بمناديل صفرا يركّبوا النصّين الأصفر.' },
      { n: 6, label: 'كادر 6 · تيم 5 (أخضر)', caption: 'ليدران بمناديل خضرا يركّبوا النصّين الأخضر.' },
      { n: 7, label: 'كادر 7 · تيم 6 (تركواز)', caption: 'ليدران بمناديل تركواز يركّبوا النصّين الفيروزي.' },
      { n: 8, label: 'كادر 8 · تيم 7 (بنفسجي)', caption: 'ليدران بمناديل بنفسجي يركّبوا النصّين البنفسجي.' },
      { n: 9, label: 'كادر 9 · تيم 8 (أزرق)', caption: 'ليدران بمناديل زرقا يركّبوا النصّين الأزرق.' },
      { n: 10, label: 'كادر 10 · تيم 9 (وردي)', caption: 'ليدران بمناديل وردي يركّبوا النصّين الوردي.' },
      { n: 11, label: 'كادر 11 · تيم 10 (أبيض)', caption: 'ليدران بمناديل بيضا يركّبوا آخر نصّين فتكتمل العشر ألوان.' },
      { n: 12, label: 'كادر 12 · 24mm · 7ث', caption: 'الـ20 ليدر حوالين اللوحة المكتملة: «قطع مختلفة... لوحة واحدة متكاملة» + فيلبي ٢: ٤.' },
    ]),
  },

  '/assets/opt/coverage_sb_day1.webp': {
    src: '/assets/opt/coverage_sb_day1.webp',
    sheetTitle: 'تغطية MOSAIC · اليوم 1 (الخميس 4 فبراير — القطع)',
    panels: buildGrid3x2([2.4, 34.4, 66.5], 31.1, [4.6, 51.4], 44.0, [
      { n: 1, label: 'تحضير القاعة الصباحي', caption: 'القاعة الفاضية في شمس الصبح مع فريق التصوير يجهّز الكاميرات والكراسي.' },
      { n: 2, label: 'الوصول والتسجيل', caption: 'وجوه مبتسمة بتوصل وتُسجّل بهدوء بدون أي اسم مكان أو مجموعة.' },
      { n: 3, label: 'بورتريهات القطع', caption: 'صور قريبة طبيعية تُبرز اختلاف وموهبة كل مشارك.' },
      { n: 4, label: 'الافتتاح والبث المباشر', caption: 'الكلمة الأولى ولحظة «الصبح» الموعودة أمام القاعة كاملة.' },
      { n: 5, label: 'لقاء المراسل السريع', caption: 'لقاء 20 ثانية لجمع كوتس حقيقية من المشاركين.' },
      { n: 6, label: 'المونتاج الفوري', caption: 'تعديل ريلز الوصول وأهم لحظات اليوم في أقل من 20 دقيقة.' },
    ]),
  },

  '/assets/opt/coverage_sb_day2.webp': {
    src: '/assets/opt/coverage_sb_day2.webp',
    sheetTitle: 'تغطية MOSAIC · اليوم 2 (الجمعة 5 فبراير — التركيب)',
    panels: buildGrid3x2([1.8, 34.6, 67.4], 30.8, [6.2, 51.6], 42.2, [
      { n: 1, label: 'أيدي تتعاون معًا', caption: 'لقطة علوية لتكاتف المشاركين فوق المخططات والحبال.' },
      { n: 2, label: 'عمل الفرق الجماعي', caption: 'القطع المختلفة بتلاقي بعض في تنفيذ نفس التحدي سوا.' },
      { n: 3, label: 'جيمبال وسط الحركة', caption: 'فيديوغرافر متحرك يتبع طاقة الفرق والضحك الطبيعي داخل القاعة.' },
      { n: 4, label: 'كاميرا البث التعاوني', caption: 'تبديل مباشر بين وايد الأنشطة وكلوز الفرق لبث 15–20 دقيقة.' },
      { n: 5, label: 'تشجيع وكوتس حقيقية', caption: 'لحظات مساندة عفوية في الاستراحة لالتقاط كوت اليوم الثاني.' },
      { n: 6, label: 'النشاط المسائي الدافي', caption: 'أيدي مرفوعة وإضاءة دافية لختام ريلز اليوم الثاني.' },
    ]),
  },

  '/assets/opt/coverage_sb_day3.webp': {
    src: '/assets/opt/coverage_sb_day3.webp',
    sheetTitle: 'تغطية MOSAIC · اليوم 3 (السبت 6 فبراير — اللوحة)',
    panels: buildGrid3x2([1.8, 34.6, 67.4], 30.8, [9.2, 53.0], 37.8, [
      { n: 1, label: 'القاعة الممتلئة في الصباح', caption: 'حوالي 200 مشارك معًا في ضوء صباح ذهبي.' },
      { n: 2, label: 'التفاعل والتصفيق', caption: 'لقطات قريبة إنسانية صادقة للمشاركين خلال فقرة الختام.' },
      { n: 3, label: 'كلمات النهاية وبث الختام', caption: 'بث مباشر 20–30 دقيقة يجمع المسرح وردود فعل القاعة.' },
      { n: 4, label: 'الصورة الجماعية الرسمية', caption: 'زاوية مرتفعة تضم الـ200 مشارك معًا — أفقي ورأسي.' },
      { n: 5, label: 'الأرشفة والنسخ المزدوج', caption: 'نسخ كل كارتات الـ3 أيام على 2 SSD بتسمية موحّدة قبل المغادرة.' },
      { n: 6, label: 'لحظات الوداع والشكر', caption: 'وداع دافئ يختم فيديو أهم لحظات الملتقى.' },
    ]),
  },
};
