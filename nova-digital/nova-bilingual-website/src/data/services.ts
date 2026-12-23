import type { ServiceItem } from '@/types/language';

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    number: '01',
    title: {
      en: 'Website Development',
      ar: 'تطوير المواقع الإلكترونية',
    },
    description: {
      en: 'Building modern and responsive business websites engineered for clarity in both English and Arabic.',
      ar: 'بناء مواقع إلكترونية حديثة ومتجاوبة تمنح شركتك حضوراً واضحاً باللغتين العربية والإنجليزية.',
    },
    details: {
      en: 'From corporate introductions to structured multi-page portals, every layout uses semantic HTML, logical CSS properties, and native typography tailored to each script.',
      ar: 'بدءاً من المواقع التعريفية وحتى البوابات متعددة الصفحات، يُبنى كل تخطيط باستخدام خصائص CSS المنطقية والخطوط المناسبة لكل لغة.',
    },
    deliverables: {
      en: [
        'Responsive desktop, tablet, and mobile layouts',
        'Shared RTL/LTR component system',
        'Accessible navigation and contact workflows',
        'Multilingual SEO metadata and hreflang structure',
      ],
      ar: [
        'واجهات متجاوبة لأجهزة الحاسوب واللوحيات والهواتف',
        'نظام مكونات موحد يدعم RTL وLTR',
        'تنقل سلس ونماذج تواصل سهلة الاستخدام',
        'تهيئة البيانات الوصفية ووسوم hreflang لتعدد اللغات',
      ],
    },
  },
  {
    id: 'custom-applications',
    number: '02',
    title: {
      en: 'Custom Applications',
      ar: 'التطبيقات المخصصة',
    },
    description: {
      en: 'Developing practical digital applications tailored to internal workflows and customer-facing services.',
      ar: 'تطوير تطبيقات رقمية عملية مصممة لتسهيل سير العمل الداخلي وتقديم خدمات سلسة للعملاء.',
    },
    details: {
      en: 'We structure modular React and TypeScript interfaces that remain legible, predictable, and easy for teams to extend as business operations expand.',
      ar: 'نصمم واجهات مرنة باستخدام React وTypeScript تتميز بسهولة الاستخدام وقابلية التطوير المستقبلي مع نمو احتياجات المؤسسة.',
    },
    deliverables: {
      en: [
        'Interactive dashboards and client portals',
        'Validated multi-step forms and data entry flows',
        'Consistent Arabic and English state handling',
        'Clean modular codebase ready for team handoff',
      ],
      ar: [
        'لوحات تحكم تفاعلية وبوابات للعملاء',
        'نماذج إدخال بيانات دقيقة ومتعددة الخطوات',
        'إدارة متناسقة للغة العربية والإنجليزية',
        'شيفرة برمجية منظمة وجاهزة لتطوير الفرق',
      ],
    },
  },
  {
    id: 'digital-solutions',
    number: '03',
    title: {
      en: 'Digital Solutions',
      ar: 'الحلول الرقمية',
    },
    description: {
      en: 'Helping businesses strengthen their digital presence with clear structure and practical tools.',
      ar: 'مساعدة الشركات على تعزيز حضورها الرقمي بهيكلية واضحة وأدوات عملية مدروسة.',
    },
    details: {
      en: 'We align information architecture, bilingual content hierarchy, and reusable design tokens so your brand communicates consistently across every digital touchpoint.',
      ar: 'نعمل على تنظيم بنية المحتوى والتسلسل البصري وتوحيد معايير التصميم لتعكس علامتك التجارية صورة متسقة عبر جميع القنوات الرقمية.',
    },
    deliverables: {
      en: [
        'Bilingual information architecture planning',
        'Reusable visual design system and tokens',
        'Mixed-language content formatting guidelines',
        'Performance-minded static deployment setup',
      ],
      ar: [
        'تخطيط بنية المحتوى باللغتين العربية والإنجليزية',
        'نظام تصميم متكامل وقابل لإعادة الاستخدام',
        'إرشادات واضحة لتنسيق النصوص المختلطة',
        'إعداد نشر سريع ومتوافق مع المنصات الحديثة',
      ],
    },
  },
  {
    id: 'technical-support',
    number: '04',
    title: {
      en: 'Technical Support',
      ar: 'الدعم الفني',
    },
    description: {
      en: 'Maintaining, updating, and improving business websites and applications with steady care.',
      ar: 'صيانة المواقع والتطبيقات وتحديثها وتحسين أدائها باستمرار لضمان موثوقية التشغيل.',
    },
    details: {
      en: 'Ongoing support covers layout regression checks across English and Arabic, dependency updates, accessibility refinements, and iterative content additions.',
      ar: 'يشمل الدعم المستمر فحص تناسق العرض في اللغتين، وتحديث المكتبات البرمجية، وتحسين سهولة الوصول، وإضافة المحتوى والصفحات الجديدة.',
    },
    deliverables: {
      en: [
        'Cross-viewport RTL/LTR quality checks',
        'Routine package and build maintenance',
        'Accessibility and keyboard navigation audits',
        'Documentation for internal editing teams',
      ],
      ar: [
        'مراجعة جودة عرض RTL وLTR على مختلف الشاشات',
        'تحديث الحزم وصيانة بيئة البناء بشكل دوري',
        'تدقيق سهولة الوصول والتنقل بلوحة المفاتيح',
        'توثيق تقني واضح لفرق العمل الداخلية',
      ],
    },
  },
];
