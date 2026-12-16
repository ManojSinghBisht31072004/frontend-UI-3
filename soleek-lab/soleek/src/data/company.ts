import { ProcessStep, ValuePillar } from '@/types';

export const TRUST_SERVICE_TAGS = [
  'Web Applications',
  'Mobile Applications',
  'SaaS Platforms',
  'UI/UX Design',
  'Cloud Solutions',
] as const;

export const TECH_STACK = [
  'React',
  'Next.js',
  'Node.js',
  'Laravel',
  'PHP',
  'TypeScript',
  'PostgreSQL',
  'AWS',
] as const;

export const THREE_COLUMN_VALUE = [
  {
    title: 'Built around your business',
    description:
      'We develop digital solutions based on your business requirements, workflows, and long-term goals.',
  },
  {
    title: 'Design and technology together',
    description:
      'We combine thoughtful UI/UX design with reliable engineering to create useful digital experiences.',
  },
  {
    title: 'A team you can work with',
    description:
      'From initial planning to development and ongoing improvements, we focus on clear communication and dependable support.',
  },
] as const;

export const WHY_CHOOSE_US: ValuePillar[] = [
  {
    title: 'Business-focused development.',
    description:
      'Every feature and architectural choice is grounded in operational value, clear workflows, and measurable commercial priorities.',
  },
  {
    title: 'Thoughtful user experience.',
    description:
      'We design clean, intuitive software interfaces that minimize training time and help your teams and customers work with clarity.',
  },
  {
    title: 'Scalable technical architecture.',
    description:
      'Structured codebases, clean data models, and modern cloud foundations built so your product grows smoothly without costly rewrites.',
  },
  {
    title: 'Ongoing support and collaboration.',
    description:
      'From discovery through launch and continuous iteration, you work directly with a responsive team committed to long-term reliability.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepLabel: 'STEP 1',
    number: '01',
    title: 'Discovery',
    description: 'Understand your business, goals, and requirements.',
    visualType: 'discovery',
    targetSlug: 'ui-ux-design',
  },
  {
    stepLabel: 'STEP 2',
    number: '02',
    title: 'Planning',
    description: 'Define features, technology, timelines, and architecture.',
    visualType: 'planning',
    targetSlug: 'saas-cloud',
  },
  {
    stepLabel: 'STEP 3',
    number: '03',
    title: 'UI/UX Design',
    description: 'Create wireframes and polished user interfaces.',
    visualType: 'design',
    targetSlug: 'ui-ux-design',
  },
  {
    stepLabel: 'STEP 4',
    number: '04',
    title: 'Development',
    description: 'Build the frontend, backend, and integrations.',
    visualType: 'development',
    targetSlug: 'web-development',
  },
  {
    stepLabel: 'STEP 5',
    number: '05',
    title: 'Testing',
    description: 'Test functionality, performance, responsiveness, and reliability.',
    visualType: 'testing',
    targetSlug: 'api-integrations',
  },
  {
    stepLabel: 'STEP 6',
    number: '06',
    title: 'Launch & Support',
    description: 'Deploy the product and provide ongoing improvements.',
    visualType: 'launch',
    targetSlug: 'cloud-backend',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    name: 'Dedicated Product Team',
    summary:
      'An embedded squad of designers, full-stack engineers, and QA working alongside your leadership on an ongoing roadmap.',
    highlights: [
      'Direct collaboration with senior engineers and product designers',
      'Flexible sprint priorities as user feedback arrives',
      'Well-suited for evolving SaaS platforms and multi-phase initiatives',
    ],
  },
  {
    name: 'Scoped Milestone Delivery',
    summary:
      'Structured delivery for well-defined web applications, mobile launches, or integration initiatives with clear milestone checkpoints.',
    highlights: [
      'Defined technical architecture and schedule upfront',
      'Clear review checkpoints across discovery, design, and release',
      'Ideal for new product launches and standalone platforms',
    ],
  },
];
