import type { Language, TranslationDictionary } from '@/types/language';

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      title: 'NOVA DIGITAL — Bilingual Business Solutions (EN / AR)',
      description:
        'We combine thoughtful design, modern technology, and practical digital solutions to help businesses grow in English and Arabic.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
    },
    navAria: {
      main: 'Main navigation',
      toggleMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSwitch: 'Switch language between English and Arabic',
    },
    hero: {
      label: 'Smart Solutions. Meaningful Growth.',
      headlinePrefix: 'Helping Businesses Move Forward with Better ',
      headlineHighlight: 'Digital Solutions.',
      supportingText:
        'We combine thoughtful design, modern technology, and practical digital solutions to help businesses grow.',
      primaryCta: "Let's Get Started",
      secondaryCta: 'Explore Our Services',
      imageAlt: 'Team collaborating around a laptop in a bright modern studio workspace',
    },
    trust: {
      heading: 'Built Around Your Business Needs',
      items: [
        {
          id: 'quality',
          title: 'Quality & Reliability',
          description:
            'Clean engineering standards, responsive layouts across screen sizes, and dependable performance from launch onward.',
        },
        {
          id: 'creativity',
          title: 'Creative Thinking',
          description:
            'Editorial clarity and restrained visual design tailored specifically to both English and Arabic reading habits.',
        },
        {
          id: 'support',
          title: 'Dedicated Support',
          description:
            'Practical maintenance, clear communication, and continuous improvements as your digital requirements evolve.',
        },
      ],
    },
    services: {
      sectionLabel: 'What We Do',
      heading: 'Solutions Designed Around Your Business.',
      intro:
        'Focused digital services built for clarity, bilingual readiness, and long-term maintainability.',
      learnMore: 'Learn More',
      viewAllCta: 'View All Services',
      deliverablesHeading: 'Typical Deliverables',
      requestServiceCta: 'Inquire About This Service',
    },
    about: {
      sectionLabel: 'About Nova Digital',
      heading: 'Technology That Works for Your Business.',
      homeParagraph:
        "We're a team of passionate developers and designers, focused on creating digital solutions that help businesses grow and succeed in the modern world.",
      paragraphs: [
        'NOVA DIGITAL is a fictional demonstration studio created to illustrate how corporate web experiences can serve English and Arabic audiences with equal clarity and craft.',
        'Rather than treating right-to-left languages as a surface translation pass, every grid column, typographic scale, icon orientation, and form control adapts naturally through shared CSS logical properties.',
      ],
      mixedDemoLabel: 'Mixed-Language Rendering Example',
      cta: 'Discover More',
      imageAlt: 'Modern corporate building and workspace representing NOVA DIGITAL',
      principlesHeading: 'How We Approach Bilingual Builds',
      principles: [
        {
          number: '01',
          title: 'Shared Component Architecture',
          description:
            'One reusable codebase powers both languages, keeping updates consistent and avoiding duplicate maintenance.',
        },
        {
          number: '02',
          title: 'CSS Logical Properties',
          description:
            'Spacing, alignment, borders, and positioning use logical start and end rules so mirroring stays predictable.',
        },
        {
          number: '03',
          title: 'Native Typography & Rhythm',
          description:
            'Arabic receives its own typeface, taller line-height, and zero letter-spacing so reading feels effortless.',
        },
      ],
    },
    projects: {
      sectionLabel: 'Our Work',
      heading: 'Work That Moves Things Forward.',
      intro:
        'Sample category prototypes showing how websites, business applications, and storefronts adapt cleanly across English and Arabic.',
      viewProject: 'View Project',
      allProjectsCta: 'Explore All Projects',
      backToProjects: 'Back to Projects',
      scopeHeading: 'Project Scope',
      highlightsHeading: 'Bilingual Layout Highlights',
      startSimilarProject: 'Discuss a Similar Project',
      prototypeNotice:
        'Demonstration concept only. No client names, testimonials, or commercial metrics are represented.',
      filters: {
        all: 'All Categories',
        'corporate-website': 'Corporate Website',
        'business-application': 'Business Application',
        'ecommerce-platform': 'E-commerce Platform',
      },
    },
    supportBanner: {
      heading: 'Need Technical Assistance?',
      description:
        'Get in touch with our team for technical enquiries, support requests, or ongoing project assistance.',
      cta: 'Request Support',
    },
    contact: {
      sectionLabel: 'Get In Touch',
      heading: "Have a Project in Mind? Let's Talk.",
      intro:
        "Tell us what you're working on and where you need support. Our team will be happy to discuss the next steps.",
      directInfoHeading: 'Direct Contact Details',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      hoursLabel: 'Working Hours',
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Full Name',
        email: 'Email Address',
        emailPlaceholder: 'Email Address',
        company: 'Company',
        companyPlaceholder: 'Company',
        service: 'Service Required',
        servicePlaceholder: 'Service Required',
        message: 'Message',
        messagePlaceholder: 'Your Message...',
        submit: 'Send Message',
        sendAnother: 'Send Another Message',
        successTitle: 'Message received',
        successDescription:
          'Thank you for testing the contact form. This frontend prototype validates inputs and displays instant confirmation without sending external emails.',
        errors: {
          fullNameRequired: 'Please enter your full name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          serviceRequired: 'Please choose a service.',
          messageRequired: 'Please enter a brief message.',
          messageShort: 'Please write at least 12 characters.',
        },
      },
    },
    footer: {
      description: 'Innovative solutions for a growing digital world.',
      navigationHeading: 'Quick Links',
      servicesHeading: 'Our Services',
      contactHeading: 'Contact Us',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      copyright: '© 2026 Nova Digital. All rights reserved.',
      socialLabel: 'Social channels',
    },
  },
  ar: {
    meta: {
      title: 'NOVA DIGITAL — حلول رقمية ثنائية اللغة (عربي / إنجليزي)',
      description:
        'نجمع بين التصميم المميز والتكنولوجيا الحديثة والحلول الرقمية العملية باللغتين العربية والإنجليزية لمساعدة أعمالك على النمو.',
    },
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      projects: 'أعمالنا',
      contact: 'تواصل معنا',
    },
    navAria: {
      main: 'التنقل الرئيسي',
      toggleMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      languageSwitch: 'تبديل اللغة بين الإنجليزية والعربية',
    },
    hero: {
      label: 'حلول ذكية. نمو حقيقي.',
      headlinePrefix: 'نساعد الشركات على التقدم بـ ',
      headlineHighlight: 'حلول رقمية أفضل.',
      supportingText:
        'نجمع بين التصميم المميز والتكنولوجيا الحديثة والحلول الرقمية العملية لمساعدة أعمالك على النمو.',
      primaryCta: 'ابدأ الآن',
      secondaryCta: 'اكتشف خدماتنا',
      imageAlt: 'فريق عمل يتعاون أمام الحاسوب في مساحة عمل حديثة ومشرقة',
    },
    trust: {
      heading: 'حلول مصممة لتناسب احتياجات أعمالك',
      items: [
        {
          id: 'quality',
          title: 'الجودة والموثوقية',
          description:
            'معايير هندسية نظيفة وتصاميم متجاوبة مع مختلف أحجام الشاشات وأداء مستقر يعتمد عليه بعد الإطلاق.',
        },
        {
          id: 'creativity',
          title: 'التفكير الإبداعي',
          description:
            'وضوح تحريري وتصميم بصري متزن يراعي طبيعة القراءة وتجربة المستخدم في اللغتين العربية والإنجليزية.',
        },
        {
          id: 'support',
          title: 'الدعم المستمر',
          description:
            'صيانة عملية وتواصل واضح وتطويرات مستمرة تواكب توسع متطلباتك الرقمية مع مرور الوقت.',
        },
      ],
    },
    services: {
      sectionLabel: 'ماذا نقدم',
      heading: 'حلول مصممة خصيصاً لتناسب أعمالك.',
      intro:
        'خدمات رقمية مركزة صُممت بوضوح عالٍ وجاهزية كاملة لتعدد اللغات وسهولة الصيانة على المدى الطويل.',
      learnMore: 'اعرف المزيد',
      viewAllCta: 'عرض جميع الخدمات',
      deliverablesHeading: 'أبرز المخرجات',
      requestServiceCta: 'استفسر عن هذه الخدمة',
    },
    about: {
      sectionLabel: 'عن نوفا ديجيتال',
      heading: 'تقنية تعمل من أجل نجاح أعمالك.',
      homeParagraph:
        'نحن فريق من المطورين والمصممين الشغوفين بصناعة حلول رقمية تساعد الشركات على النمو والنجاح في العالم الحديث.',
      paragraphs: [
        'تُعد NOVA DIGITAL علامة تجريبية توضح كيف يمكن تصميم مواقع الشركات لتخدم القارئ العربي والإنجليزي بنفس مستوى الدقة والوضوح.',
        'بدلاً من الاكتفاء بترجمة النصوص فوق تصميم غير مهيأ، تتكيف جميع الأعمدة والخطوط واتجاهات الأيقونات وحقول النماذج تلقائياً عبر خصائص CSS المنطقية.',
      ],
      mixedDemoLabel: 'مثال على تنسيق النصوص المختلطة',
      cta: 'اكتشف المزيد',
      imageAlt: 'مبنى ومساحة عمل مؤسسية حديثة تمثل NOVA DIGITAL',
      principlesHeading: 'منهجيتنا في بناء المواقع ثنائية اللغة',
      principles: [
        {
          number: '01',
          title: 'بنية مكونات مشتركة',
          description:
            'قاعدة برمجية واحدة تدير اللغتين معاً، مما يحافظ على تناسق التصميم ويمنع تكرار العمل.',
        },
        {
          number: '02',
          title: 'خصائص CSS المنطقية',
          description:
            'تعتمد المسافات والمحاذاة والحدود على قواعد البداية والنهاية المنطقية لضمان انعكاس دقيق للتصميم.',
        },
        {
          number: '03',
          title: 'طباعة عربية أصلية',
          description:
            'تُضبط النصوص العربية بخط مخصص وارتفاع أسطر مريح دون تباعد أحرف مصطنع لسهولة القراءة.',
        },
      ],
    },
    projects: {
      sectionLabel: 'أعمالنا',
      heading: 'أعمال تدفع مشروعك نحو الأمام.',
      intro:
        'نماذج تجريبية توضح كيفية تكيف المواقع المؤسسية والتطبيقات ومنصات التجارة الإلكترونية بسلاسة بين العربية والإنجليزية.',
      viewProject: 'عرض المشروع',
      allProjectsCta: 'استعراض جميع الأعمال',
      backToProjects: 'العودة إلى الأعمال',
      scopeHeading: 'نطاق المشروع',
      highlightsHeading: 'أبرز مزايا التخطيط ثنائي اللغة',
      startSimilarProject: 'ناقش مشروعاً مشابهاً',
      prototypeNotice:
        'نموذج عرض تجريبي فقط. لا يتضمن أسماء عملاء حقيقيين أو تقييمات أو أرقام أداء مختلقة.',
      filters: {
        all: 'جميع الفئات',
        'corporate-website': 'موقع مؤسسي',
        'business-application': 'تطبيق أعمال',
        'ecommerce-platform': 'منصة تجارة إلكترونية',
      },
    },
    supportBanner: {
      heading: 'هل تحتاج إلى مساعدة تقنية؟',
      description:
        'تواصل مع فريقنا للاستفسارات الفنية وطلبات الدعم أو المساعدة المستمرة في مشاريعك الرقمية.',
      cta: 'اطلب الدعم',
    },
    contact: {
      sectionLabel: 'تواصل معنا',
      heading: 'هل لديك مشروع في ذهنك؟ دعنا نتحدث.',
      intro:
        'أخبرنا بما تعمل عليه وأين تحتاج إلى الدعم، وسيسعد فريقنا بمناقشة الخطوات القادمة معك.',
      directInfoHeading: 'بيانات التواصل المباشر',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      locationLabel: 'الموقع',
      hoursLabel: 'ساعات العمل',
      form: {
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'البريد الإلكتروني',
        company: 'الشركة',
        companyPlaceholder: 'الشركة',
        service: 'الخدمة المطلوبة',
        servicePlaceholder: 'الخدمة المطلوبة',
        message: 'الرسالة',
        messagePlaceholder: 'رسالتك...',
        submit: 'إرسال الرسالة',
        sendAnother: 'إرسال رسالة أخرى',
        successTitle: 'تم استلام رسالتك بنجاح',
        successDescription:
          'شكراً لتجربتك نموذج التواصل. يقوم هذا النموذج الأمامي بالتحقق من البيانات وعرض رسالة التأكيد محلياً دون إرسال بريد إلكتروني خارجي.',
        errors: {
          fullNameRequired: 'يرجى إدخال الاسم الكامل.',
          emailRequired: 'يرجى إدخال البريد الإلكتروني.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
          serviceRequired: 'يرجى اختيار الخدمة المطلوبة.',
          messageRequired: 'يرجى كتابة رسالة مختصرة.',
          messageShort: 'يرجى كتابة 12 حرفاً على الأقل.',
        },
      },
    },
    footer: {
      description: 'حلول مبتكرة لعالم رقمي متنامٍ.',
      navigationHeading: 'روابط سريعة',
      servicesHeading: 'خدماتنا',
      contactHeading: 'تواصل معنا',
      privacyPolicy: 'سياسة الخصوصية',
      termsConditions: 'الشروط والأحكام',
      copyright: '© 2026 Nova Digital. جميع الحقوق محفوظة.',
      socialLabel: 'حسابات التواصل الاجتماعي',
    },
  },
};
