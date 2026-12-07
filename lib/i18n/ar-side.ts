/**
 * Arabic page only: personal projects, shown in their own section after the work grid.
 * Product names stay in Latin script; numbers use Arabic-Indic digits.
 */

export type SideProject = {
  name: string;
  tag: string;
  url: string;
  host: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const arSideProjects = {
  eyebrow: 'مشاريع شخصية',
  title: 'منتجات بنيتُها لنفسي',
  intro: 'خارج العمل مع العملاء، أبني منتجات عربية أولًا وأطلقها بنفسي — من الفكرة إلى النسخة الحية.',
  live: 'زيارة الموقع',
  items: [
    {
      name: 'Seegha',
      tag: 'أداة تسويق عربية بالذكاء الاصطناعي',
      url: 'https://seegha-kappa.vercel.app',
      host: 'seegha-kappa.vercel.app',
      summary:
        'منصة SaaS للمشاريع الصغيرة في مصر والخليج تكتب منشورات السوشيال ميديا ووصف المنتجات باللهجة المصرية أو الخليجية أو العربية المبسّطة — ٣ نسخ لكل طلب مع الهاشتاجات.',
      highlights: [
        'مولّد صفحات هبوط من نموذج واحد — مميزات وأسئلة شائعة وزر واتساب — مع جمع العملاء المحتملين وتحليلات الزيارات والنقرات.',
        'تسجيل دخول ولوحة تحكم بتتبّع الاستخدام لكل طلب، وباقات متدرّجة: مجانية وشهرية وللوكالات.',
      ],
      stack: ['Next.js', 'Supabase', 'AI'],
    },
    {
      name: 'TalaPart',
      tag: 'سوق عكسي لقطع غيار السيارات',
      url: 'https://talaparts.vercel.app',
      host: 'talaparts.vercel.app',
      summary:
        'المشتري ينشر طلب القطعة ببيانات السيارة أو الصور أو رقم الشاسيه، والتجّار الموثّقون يتنافسون بعروض تشمل الصور والضمان وتكلفة الشحن.',
      highlights: [
        'مسارا المشتري والتاجر كاملان: نشر الطلبات، ومقارنة العروض وقبولها، وتسجيل التجّار والتحقق منهم.',
        'نظام لحل النزاعات وتحويل المحادثة إلى واتساب بعد قبول العرض — بواجهة عربية أولًا باللهجة المصرية.',
      ],
      stack: ['Next.js', 'RTL', 'WhatsApp'],
    },
  ] satisfies SideProject[],
};

export type SideProjectsCopy = typeof arSideProjects;
