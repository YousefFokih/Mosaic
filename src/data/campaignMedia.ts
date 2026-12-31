export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export const HERO_BANNERS = {
  desktop: {
    src: '/assets/opt/hero_desktop.webp',
    alt: 'الورشة الرئيسية لحملة MOSAIC وبها القطعة المضيئة والكشافين',
  },
  mobile: {
    src: '/assets/opt/hero_mobile.webp',
    alt: 'الورشة الرئيسية لحملة MOSAIC نسخة الموبايل المربعة',
  },
};

export interface DecorAngleAsset extends MediaAsset {
  id: string;
  label: string;
  cameraStation: string;
  detail: string;
}

export const DECOR_ANGLES_GALLERY: DecorAngleAsset[] = [
  {
    id: 'main-wide',
    src: '/assets/opt/decor_main_wide.webp',
    label: 'الوايد الرئيسي للورشة',
    cameraStation: 'A1 · 24mm / 35mm',
    alt: 'المنظر الرئيسي الواسع لديكور الورشة الجديد لحملة مين الخامس',
    caption: 'الوايد الرئيسي: سقف أسود مكشكش، أعمدة خيش وحبل، فتحه نور بارد فوق حيط الخشب، والترابيزة الرئيسية بالفانوس والدفتر والصورة.',
    detail: 'الزاوية الأساسية اللي بتثبت التباين بين برودة فتحة النهار فوق الخشب ودفء الفانوس النحاسي على الترابيزة.',
  },
  {
    id: 'table-angle',
    src: '/assets/opt/decor_table_angle.webp',
    label: 'زاوية الترابيزة والخرزة الزرقا',
    cameraStation: 'A1 / A3 · 35mm / 50mm',
    alt: 'زاوية موازية للترابيزة الرئيسية تعرض لوحة الموزاييك والدفتر والصورة والمنديل بالخرزة الزرقا',
    caption: 'زاوية الترابيزة: علبة القطع المعدنية، الدفتر المفتوح، الصورة الأبيض وأسود، المنديل الأخضر بالخرزة الزرقا، والتلفزيون الأحمر على اليمين.',
    detail: 'زاوية مثالية لإظهار تفاصيل الخانات المحفورة وإدخال التلفزيون الأحمر القديم والستارة الخلفية في عمق الكادر.',
  },
  {
    id: 'reverse-angle',
    src: '/assets/opt/decor_reverse_angle.webp',
    label: 'الزاوية العكسية والدولاب',
    cameraStation: 'SL · 35mm',
    alt: 'الزاوية العكسية للورشة وتظهر الدولاب الخشبي القديم وعمود الخيش والترابيزة الجانبية',
    caption: 'الزاوية العكسية: الدولاب الخشبي القديم، عمود الخيش الملفوف حبل، ترابيزة الخرائط الجانبية، والأرضية الملوّنة الخام.',
    detail: 'بتسمح نصوّر ردود فعل القائد والأربعة في ح1–ح7 من غير ما نكسر الجدار الرابع أو يبان أي جزء فاضي من القاعة.',
  },
  {
    id: 'corner-trophies',
    src: '/assets/opt/decor_corner_trophies.webp',
    label: 'ركن الكؤوس والصور القديمة',
    cameraStation: 'A4 / SL · 24mm / 35mm',
    alt: 'ركن جانبي به رف كؤوس وصور كشفية قديمة مضاء بلمبة قفص دافئة وصناديق خشب وخرائط',
    caption: 'ركن الذاكرة: رف كؤوس وصور كشفية قديمة بلمبة قفص نحاسي، صناديق خشب، حبال، وطاولة تحضير جانبية بالفرش والقطع.',
    detail: 'بيدّي عمق تاريخي طبيعي لإحساس «أول فرقة كشافة زمان» وبيظهر بشكل رائع في لقطة دخول القائد عند الباب في ح6.',
  },
  {
    id: 'corner-tv',
    src: '/assets/opt/decor_corner_tv.webp',
    label: 'ركن التلفزيون الأحمر والخرائط',
    cameraStation: 'SL / A5 · 50mm / 85mm',
    alt: 'ركن خلفي به تلفزيون قديم أحمر مغطى بخيش فوق صندوق خشب وخرائط ملفوفة وألواح وشبك سلك',
    caption: 'ركن الأرشيف: تلفزيون أحمر قديم على صندوق خيش، خرائط ملفوفة، ألواح خشب أفقية وشبك سلك بحبل أحمر.',
    detail: 'خلفية بصرية غنية (Texture) بتفصل وش الصغير أو الكبير في لقطات الـ85mm وتفكّر المشاهد إن المكان ده عايش من سنين.',
  },
];

export const EPISODE_POSTERS: Record<number, MediaAsset> = {
  1: {
    src: '/assets/opt/ep1.webp',
    alt: 'بوستر الحلقة الأولى: عينك — مش باين',
    caption: 'الحلقة 1 · الطين · كلمة الشفرة: عينك',
  },
  2: {
    src: '/assets/opt/ep2.webp',
    alt: 'بوستر الحلقة الثانية: تشوف — لون مين؟',
    caption: 'الحلقة 2 · الألوان · كلمة الشفرة: تشوف',
  },
  3: {
    src: '/assets/opt/ep3.webp',
    alt: 'بوستر الحلقة الثالثة: مكان — على مقاسها',
    caption: 'الحلقة 3 · الحجر · كلمة الشفرة: مكان',
  },
  4: {
    src: '/assets/opt/ep4.webp',
    alt: 'بوستر الحلقة الرابعة: غيرك — مين في النص؟',
    caption: 'الحلقة 4 · النص · كلمة الشفرة: غيرك',
  },
  5: {
    src: '/assets/opt/ep5.webp',
    alt: 'بوستر الحلقة الخامسة: فتبان — مايلة',
    caption: 'الحلقة 5 · الذهب · كلمة الشفرة: فتبان',
  },
  6: {
    src: '/assets/opt/ep6.webp',
    alt: 'بوستر الحلقة السادسة: الصورة — مين صوّر؟',
    caption: 'الحلقة 6 · النجمة · كلمة الشفرة: الصورة',
  },
  7: {
    src: '/assets/opt/ep7.webp',
    alt: 'بوستر الحلقة السابعة والأخيرة: كلها — ادخل',
    caption: 'الحلقة 7 · الخرزة · كلمة الشفرة: كلها',
  },
};

export const STORY_VISUALS: MediaAsset[] = [
  {
    src: '/assets/opt/story_brand.webp',
    alt: 'بوستر MOSAIC — قطع مختلفة لوحة واحدة',
    caption: 'الهوية الرسمية: قطع مختلفة... لوحة واحدة',
  },
  {
    src: '/assets/opt/story_teaser.webp',
    alt: 'بوستر تشويقي: دور على القطعة اللي مش شبه الباقي',
    caption: 'التشويق الأول للملتقى الكشفي السادس',
  },
  {
    src: '/assets/opt/story_keyhole.webp',
    alt: 'فتحة باب مضيئة: مين الخامس؟',
    caption: 'ضِلّ واحد ناقص... والباب لسه مقفول',
  },
  {
    src: '/assets/opt/story_stone.webp',
    alt: 'حجر يشع شرارة: مش كل حاجة مختلفة محتاجة تتعدل',
    caption: 'اللي بيلمع لوحده... مش دايمًا بيوصل',
  },
  {
    src: '/assets/opt/story_wood.webp',
    alt: 'خشب مشقوق بنجمة: اللي ناقص مش قطعة اللي ناقص ظل',
    caption: 'اللي ناقص مش قطعة... اللي ناقص ضِلّ',
  },
  {
    src: '/assets/opt/story_eye.webp',
    alt: 'لقطة مقربة لعين تعكس كشاف يحمل خريطة وحبل داخل الورشة',
    caption: 'النظرة الأولى: عينك تشوف مكان غيرك',
  },
];

export const LEADERS_POSTERS: MediaAsset[] = [
  {
    src: '/assets/opt/leaders_7.webp',
    alt: 'بوستر: سبع خامات مختلفة... لوحة واحدة',
    caption: 'فيديو الـ7 قادة «سبع خامات»: سبع خامات مختلفة... لوحة واحدة (35ث)',
  },
  {
    src: '/assets/opt/leaders_20.webp',
    alt: 'بوستر: قطع مختلفة... لوحة واحدة متكاملة',
    caption: 'فيديو الـ20 ليدر «نصّين»: 10 تيمات × نصّين... لوحة واحدة متكاملة (45ث)',
  },
];

export const ICONIC_FINAL_POSTER: MediaAsset = {
  src: '/assets/opt/iconic_final.webp',
  alt: 'كشافان يضيئان نجمة الفسيفساء الكشفية بفانوسين على الحائط الحجري',
  caption: 'النسخة التصويرية المعتمدة للبوستر الرسمي — صباح الخميس 4 فبراير 2027',
};
