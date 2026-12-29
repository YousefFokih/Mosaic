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

export const EPISODE_POSTERS: Record<number, MediaAsset> = {
  1: {
    src: '/assets/opt/ep1.webp',
    alt: 'بوستر الحلقة الأولى: عينك — أول خامة لمعت طلعت مش بتاعتك',
    caption: 'الحلقة 1 · تمهيد · كلمة الشفرة: عينك',
  },
  2: {
    src: '/assets/opt/ep2.webp',
    alt: 'بوستر الحلقة الثانية: تشوف — الفضة المطفية عكست اللي مش شايفه',
    caption: 'الحلقة 2 · انكشاف · كلمة الشفرة: تشوف',
  },
  3: {
    src: '/assets/opt/ep3.webp',
    alt: 'بوستر الحلقة الثالثة: مكان — النحاس المطعوج بيكشف المكان اللي محدش شافه',
    caption: 'الحلقة 3 · فجوة · كلمة الشفرة: مكان',
  },
  4: {
    src: '/assets/opt/ep4.webp',
    alt: 'بوستر الحلقة الرابعة: غيرك — الخشب المشرشر هو اللي خلّى النور يعدي',
    caption: 'الحلقة 4 · نفاذ · كلمة الشفرة: غيرك',
  },
  5: {
    src: '/assets/opt/ep5.webp',
    alt: 'بوستر الحلقة الخامسة: فتبان — الكتان المنسّل بيبان لما يتشد بين طرفين',
    caption: 'الحلقة 5 · شدّ · كلمة الشفرة: فتبان',
  },
  6: {
    src: '/assets/opt/ep6.webp',
    alt: 'بوستر الحلقة السادسة: الصورة — قطرة زيت واحدة كفت ترسم الصورة',
    caption: 'الحلقة 6 · انعكاس · كلمة الشفرة: الصورة',
  },
  7: {
    src: '/assets/opt/ep7.webp',
    alt: 'بوستر الحلقة السابعة والأخيرة: كلها — أثقل حجر هو اللي فتح الصورة كلها',
    caption: 'الحلقة 7 · اكتمال · كلمة الشفرة: كلها',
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
    alt: 'فتحة باب مضيئة: 7 خامات ولسه الباب مقفول',
    caption: '٧ خامات... ولسه الباب مقفول',
  },
  {
    src: '/assets/opt/story_stone.webp',
    alt: 'حجر يشع شرارة: اللي بيلمع لوحده مش دايمًا بيوصل',
    caption: 'اللي بيلمع لوحده... مش دايمًا بيوصل',
  },
  {
    src: '/assets/opt/story_wood.webp',
    alt: 'خشب مشقوق بنجمة: اللي ناقص مش قطعة اللي ناقص ظل',
    caption: 'اللي ناقص مش قطعة... اللي ناقص ظل',
  },
  {
    src: '/assets/opt/story_eye.webp',
    alt: 'لقطة مقربة لعين تعكس كشاف يحمل خريطة وحبل داخل الورشة',
    caption: 'النظرة الأولى: تشوف اللي هييجي بعدك',
  },
];

export const LEADERS_POSTERS: MediaAsset[] = [
  {
    src: '/assets/opt/leaders_7.webp',
    alt: 'بوستر: اللي ناقص هو اللي بيقول كل حاجة',
    caption: 'فيديو الـ7 قادة: اللي ناقص هو اللي بيقول كل حاجة',
  },
  {
    src: '/assets/opt/leaders_20.webp',
    alt: 'بوستر: كل حاجة مكتوبة بس مفيش حاجة واضحة',
    caption: 'فيديو الـ20 ليدر: كل حاجة مكتوبة بس مفيش حاجة واضحة',
  },
];

export const ICONIC_FINAL_POSTER: MediaAsset = {
  src: '/assets/opt/iconic_final.webp',
  alt: 'كشافان يضيئان نجمة الفسيفساء الكشفية بفانوسين على الحائط الحجري',
  caption: 'النسخة التصويرية المعتمدة للبوستر الرسمي — صباح الخميس 4 فبراير 2027',
};
