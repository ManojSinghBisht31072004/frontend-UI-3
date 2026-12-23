import { APP_CONFIG } from '@/config';
import type { ProjectItem } from '@/types/language';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'corporate-website',
    category: 'corporate-website',
    categoryLabel: {
      en: 'Corporate Website',
      ar: 'موقع مؤسسي',
    },
    title: {
      en: 'Bilingual Corporate Portal',
      ar: 'بوابة مؤسسية ثنائية اللغة',
    },
    summary: {
      en: 'A clean multi-page corporate website structure featuring mirrored editorial grids, balanced navigation, and Arabic-first readability.',
      ar: 'هيكل موقع مؤسسي متعدد الصفحات يتميز بتخطيطات تحريرية منعكسة وتنقل متوازن ووضوح عالٍ للنص العربي.',
    },
    overview: {
      en: 'This demonstration concept illustrates how a traditional corporate company profile can operate smoothly in both English and Arabic using a single component library. Navigation links, hero splits, and footer columns adapt immediately without reloading the page.',
      ar: 'يوضح هذا النموذج كيف يمكن لموقع شركة مؤسسي أن يعمل بسلاسة باللغتين العربية والإنجليزية باستخدام مكتبة مكونات موحدة، حيث تنعكس القوائم والتقسيمات وتذييل الصفحة فورياً دون إعادة تحميل.',
    },
    scope: {
      en: [
        'Editorial split hero with mirrored media frame',
        'Unified header and footer navigation across EN/AR',
        'Structured service overview and company story pages',
        'Dynamic document lang, dir, and hreflang metadata',
      ],
      ar: [
        'واجهة رئيسية منقسمة مع انعكاس موضع الصورة',
        'رأس وتذييل صفحة موحدان للغتين العربية والإنجليزية',
        'صفحات منظمة لاستعراض الخدمات والتعريف بالشركة',
        'تحديث تلقائي لوسوم اللغة والاتجاه وhreflang',
      ],
    },
    bilingualHighlights: {
      en: [
        'Zero horizontal overflow from 360px mobile to 1440px desktop',
        'Directional arrow icons mirror automatically in RTL mode',
        'Email addresses and phone numbers stay isolated in LTR',
      ],
      ar: [
        'توافق تام دون تمرير أفقي من شاشة 360px حتى 1440px',
        'انعكاس تلقائي لأيقونات الأسهم الاتجاهية في وضع RTL',
        'عزل اتجاهي لأرقام الهواتف والبريد الإلكتروني لتبقى مقروءة',
      ],
    },
    image: APP_CONFIG.images.projectCorporateWeb,
    imageAlt: {
      en: 'Sleek silver laptop displaying a navy and white corporate website concept on architectural concrete',
      ar: 'حاسوب محمول يعرض تصميماً تجريبياً لموقع مؤسسي باللونين الكحلي والأبيض',
    },
  },
  {
    slug: 'business-application',
    category: 'business-application',
    categoryLabel: {
      en: 'Business Application',
      ar: 'تطبيق أعمال',
    },
    title: {
      en: 'Operations Workspace Concept',
      ar: 'نموذج مساحة عمل وتشغيل',
    },
    summary: {
      en: 'A structured web application interface showing how tables, forms, filters, and data panels mirror accurately across reading directions.',
      ar: 'واجهة تطبيق ويب منظمة توضح كيفية انعكاس الجداول والنماذج وأدوات التصفية ولوحات البيانات بدقة في الاتجاهين.',
    },
    overview: {
      en: 'Internal business tools demand strict alignment and predictable keyboard navigation. This prototype demonstrates how logical padding, tabular numerals, and inline form validation behave gracefully when toggled between English (LTR) and Arabic (RTL).',
      ar: 'تتطلب تطبيقات الأعمال الداخلية محاذاة دقيقة وتنقلاً واضحاً. يوضح هذا النموذج كيف تتكيف المسافات المنطقية والأرقام المجدولة ورسائل التحقق عند التبديل بين الإنجليزية (LTR) والعربية (RTL).',
    },
    scope: {
      en: [
        'Responsive tablet and desktop workspace layout',
        'Accessible filter tabs and structured data lists',
        'Inline form validation with localized error messaging',
        'Consistent icon alignment for directional actions',
      ],
      ar: [
        'تخطيط عمل متجاوب للأجهزة اللوحية وسطح المكتب',
        'تبويبات تصفية واضحة وقوائم بيانات منظمة',
        'تحقق فوري من النماذج مع رسائل خطأ مترجمة',
        'محاذاة متسقة للأيقونات الاتجاهية وغير الاتجاهية',
      ],
    },
    bilingualHighlights: {
      en: [
        'CSS logical start/end spacing removes duplicate stylesheets',
        'Clear Arabic line-height prevents clipped descenders in cards',
        'Mixed English technical labels render smoothly inside Arabic text',
      ],
      ar: [
        'استخدام خصائص البداية والنهاية المنطقية يغني عن ملفات تنسيق مكررة',
        'ارتفاع أسطر عربي مريح يمنع ازدحام النصوص داخل البطاقات',
        'عرض متناسق للمصطلحات الإنجليزية التقنية داخل الجمل العربية',
      ],
    },
    image: APP_CONFIG.images.projectBusinessApp,
    imageAlt: {
      en: 'Modern tablet and smartphone displaying a minimal blue and white business application interface',
      ar: 'جهاز لوحي وهاتف ذكي يعرضان واجهة تطبيق أعمال حديثة باللونين الأزرق والأبيض',
    },
  },
  {
    slug: 'ecommerce-platform',
    category: 'ecommerce-platform',
    categoryLabel: {
      en: 'E-commerce Platform',
      ar: 'منصة تجارة إلكترونية',
    },
    title: {
      en: 'Multilingual Retail Storefront',
      ar: 'متجر إلكتروني متعدد اللغات',
    },
    summary: {
      en: 'An editorial online storefront layout emphasizing uncluttered product grids, category filtering, and seamless checkout clarity.',
      ar: 'تخطيط متجر إلكتروني أنيق يركز على وضوح شبكة المنتجات وسهولة التصفية وتناسق تجربة الطلب.',
    },
    overview: {
      en: 'Retail websites serve diverse bilingual shoppers who expect effortless browsing regardless of preferred language. This concept showcases clean product presentation, balanced whitespace, and clear directional hierarchy suited to modern commerce.',
      ar: 'تخدم المتاجر الإلكترونية متسوقين يتوقعون تجربة تصفح سهلة في كلتا اللغتين. يعرض هذا النموذج أسلوباً نظيفاً لتقديم المنتجات مع مساحات بيضاء مريحة وتسلسل بصري واضح.',
    },
    scope: {
      en: [
        'Minimalist catalog grid adapted for desktop and mobile',
        'Category filter controls with active language states',
        'Clear hierarchy for descriptions and action buttons',
        'Light, fast-loading asset pipeline via local static files',
      ],
      ar: [
        'شبكة عرض منتجات بسيطة متوافقة مع الحاسوب والجوال',
        'أزرار تصفية فئات واضحة بالحالتين العربية والإنجليزية',
        'تسلسل واضح للأوصاف وأزرار الإجراءات الرئيسية',
        'أداء سريع بالاعتماد على ملفات محلية ثابتة',
      ],
    },
    bilingualHighlights: {
      en: [
        'Consistent button widths and single-line labels in both languages',
        'Product cards keep balanced visual rhythm across RTL mirroring',
        'Clean URL structure prepared for multilingual route indexing',
      ],
      ar: [
        'تناسق عرض الأزرار والنصوص ذات السطر الواحد في اللغتين',
        'توازن بصري كامل لبطاقات المنتجات بعد انعكاس RTL',
        'هيكلية روابط نظيفة مهيأة للأرشفة متعددة اللغات',
      ],
    },
    image: APP_CONFIG.images.projectEcommerce,
    imageAlt: {
      en: 'Minimalist desktop monitor showing a clean neutral online storefront layout with deep navy header',
      ar: 'شاشة مكتبية حديثة تعرض تصميماً تجريبياً لمتجر إلكتروني أنيق',
    },
  },
];
