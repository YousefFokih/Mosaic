export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export const HERO_BANNERS = {
  desktop: {
    src: '/assets/aistudio/Gemini_Generated_Image_7ceede67e6f405ad_aafcfe6b.jpeg',
    alt: 'الورشة الرئيسية لحملة MOSAIC وبها القطعة المضيئة والكشافين',
  },
  mobile: {
    src: '/assets/aistudio/Gemini_Generated_Image_7ceede67e6f405ad__1__fa25eb77.jpeg',
    alt: 'الورشة الرئيسية لحملة MOSAIC نسخة الموبايل المربعة',
  },
};

export const EPISODE_POSTERS: Record<number, MediaAsset> = {
  1: {
    src: '/assets/aistudio/Gemini_Generated_Image_ddba575e59ce84f8_17b82210.jpeg',
    alt: 'بوستر الحلقة الأولى: عينك — أول خامة لمعت طلعت مش بتاعتك',
    caption: 'الحلقة 1 · تمهيد · كلمة الشفرة: عينك',
  },
  2: {
    src: '/assets/aistudio/Gemini_Generated_Image_8a4fd303b47d05d9_0889dae8.jpeg',
    alt: 'بوستر الحلقة الثانية: تشوف — الفضة المطفية عكست اللي مش شايفه',
    caption: 'الحلقة 2 · انكشاف · كلمة الشفرة: تشوف',
  },
  3: {
    src: '/assets/aistudio/Gemini_Generated_Image_eba8161d989b7a7e_7fb5037d.jpeg',
    alt: 'بوستر الحلقة الثالثة: مكان — النحاس المطعوج بيكشف المكان اللي محدش شافه',
    caption: 'الحلقة 3 · فجوة · كلمة الشفرة: مكان',
  },
  4: {
    src: '/assets/aistudio/Gemini_Generated_Image_723c44f0ccb177b1_dc260718.jpeg',
    alt: 'بوستر الحلقة الرابعة: غيرك — الخشب المشرشر هو اللي خلّى النور يعدي',
    caption: 'الحلقة 4 · نفاذ · كلمة الشفرة: غيرك',
  },
  5: {
    src: '/assets/aistudio/Gemini_Generated_Image_af7d74332520aa77_b0ef8060.jpeg',
    alt: 'بوستر الحلقة الخامسة: فتبان — الكتان المنسّل بيبان لما يتشد بين طرفين',
    caption: 'الحلقة 5 · شدّ · كلمة الشفرة: فتبان',
  },
  6: {
    src: '/assets/aistudio/Gemini_Generated_Image_77a54506ed61a99c_a9c694cb.jpeg',
    alt: 'بوستر الحلقة السادسة: الصورة — قطرة زيت واحدة كفت ترسم الصورة',
    caption: 'الحلقة 6 · انعكاس · كلمة الشفرة: الصورة',
  },
  7: {
    src: '/assets/aistudio/Gemini_Generated_Image_4c4081f20dabb884_d104cb01.jpeg',
    alt: 'بوستر الحلقة السابعة والأخيرة: كلها — أثقل حجر هو اللي فتح الصورة كلها',
    caption: 'الحلقة 7 · اكتمال · كلمة الشفرة: كلها',
  },
};

export const STORY_VISUALS: MediaAsset[] = [
  {
    src: '/assets/aistudio/Gemini_Generated_Image_b58b2772c3b182aa_cb3caa46.jpeg',
    alt: 'بوستر MOSAIC — قطع مختلفة لوحة واحدة',
    caption: 'الهوية الرسمية: قطع مختلفة... لوحة واحدة',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_6f76844939283add_09696c22.jpeg',
    alt: 'بوستر تشويقي: دور على القطعة اللي مش شبه الباقي',
    caption: 'التشويق الأول للملتقى الكشفي السادس',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_fe44fa51da6e5f1c_d483b2f5.jpeg',
    alt: 'فتحة باب مضيئة: 7 خامات ولسه الباب مقفول',
    caption: '٧ خامات... ولسه الباب مقفول',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_64f8f0b140b4d3eb_ebba679c.jpeg',
    alt: 'حجر يشع شرارة: اللي بيلمع لوحده مش دايمًا بيوصل',
    caption: 'اللي بيلمع لوحده... مش دايمًا بيوصل',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_d374654b32852147_6fbb3e62.jpeg',
    alt: 'خشب مشقوق بنجمة: اللي ناقص مش قطعة اللي ناقص ظل',
    caption: 'اللي ناقص مش قطعة... اللي ناقص ظل',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_e32261f6392380f7_c76883bc.jpeg',
    alt: 'لقطة مقربة لعين تعكس كشاف يحمل خريطة وحبل داخل الورشة',
    caption: 'النظرة الأولى: تشوف اللي هييجي بعدك',
  },
];

export const LEADERS_POSTERS: MediaAsset[] = [
  {
    src: '/assets/aistudio/Gemini_Generated_Image_9a13fbf7c16dc7e9_d0b7197c.jpeg',
    alt: 'بوستر: اللي ناقص هو اللي بيقول كل حاجة',
    caption: 'فيديو الـ7 قادة: اللي ناقص هو اللي بيقول كل حاجة',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_d101f9f8c71d6b71_e3a6b3e0.jpeg',
    alt: 'بوستر: كل حاجة مكتوبة بس مفيش حاجة واضحة',
    caption: 'فيديو الـ20 ليدر: كل حاجة مكتوبة بس مفيش حاجة واضحة',
  },
];

export const ICONIC_FINAL_POSTER: MediaAsset = {
  src: '/assets/aistudio/Gemini_Generated_Image_79f79545ebfdb33c_b6a24af6.jpeg',
  alt: 'كشافان يضيئان نجمة الفسيفساء الكشفية بفانوسين على الحائط الحجري',
  caption: 'النسخة التصويرية المعتمدة للبوستر الرسمي — صباح الخميس 4 فبراير 2027',
};
