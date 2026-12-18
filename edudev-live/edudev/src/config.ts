export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'EduDev Live',
  prototypeMode: import.meta.env.VITE_PROTOTYPE_MODE !== 'false',
  tagline: 'Live Tutoring & Interactive LMS Platform',
  heroHeadlinePrefix: 'Master Full-Stack Web',
  heroHeadlineAccent: 'Development. Live.',
  heroSubtitle:
    'Learn Next.js, React, Node.js & Laravel with live interactive group classes, real projects, and 1-on-1 tutor support.',
  heroMicroCopy: 'Start learning today • No credit card required',
  pricingTitle: 'Flexible Plans for Every Learner',
  monthlyPassTitle: 'Monthly Live Pass',
  monthlyPassPrice: '€/$49/mo',
  monthlyPassDescription:
    '€/$49/mo • Live sessions, recorded replays, worksheets, homework grading, Stripe-secured.',
  bottomCtaSubtitle: 'Ready to build the future?',
  bottomCtaTitle: 'Start Practicing for Free',
  copyright: '© 2026 EduDev Live',
  prototypeNotice:
    'Prototype Notice: YouTube IFrame API, Stripe Checkout, authentication, and PDF file storage are simulated locally using browser state and localStorage.',
} as const;
