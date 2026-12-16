import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-development',
    number: '01',
    title: 'Web Application Development',
    shortDescription: 'Custom web platforms built around business needs.',
    heroEyebrow: '01 · Web Application Development',
    heroTitle: 'Custom Web Platforms Engineered Around Your Workflows',
    heroSummary:
      'We build fast, maintainable web applications—from internal operations portals and client dashboards to customer-facing digital platforms.',
    outcomes: [
      'Clean, modular frontend and backend architectures designed for long-term maintenance',
      'Role-based access controls, secure session handling, and clear data validation',
      'Responsive interfaces verified across desktop, tablet, and mobile viewports',
    ],
    deliverables: [
      {
        title: 'Customer & Partner Portals',
        description:
          'Dedicated self-service portals where clients track requests, documents, and account activity.',
      },
      {
        title: 'Internal Operations Dashboards',
        description:
          'Unified web tools replacing fragmented spreadsheets and manual reporting workflows.',
      },
      {
        title: 'Full-Stack Web Platforms',
        description:
          'Type-safe React and Next.js applications backed by structured APIs and PostgreSQL.',
      },
      {
        title: 'Legacy System Modernization',
        description:
          'Incremental upgrades of older web applications into modern, testable codebases.',
      },
    ],
    capabilities: [
      {
        name: 'Frontend Engineering',
        items: ['React & Next.js', 'TypeScript', 'Component Libraries', 'Accessible UI'],
      },
      {
        name: 'Backend & Data',
        items: ['Node.js', 'Laravel & PHP', 'PostgreSQL', 'REST & GraphQL APIs'],
      },
    ],
    idealFor: [
      'Businesses replacing manual spreadsheets with centralized web software',
      'Product teams launching customer-facing web applications',
      'Organizations modernizing core operational portals',
    ],
  },
  {
    slug: 'mobile-app-development',
    number: '02',
    title: 'Mobile App Development',
    shortDescription: 'Modern applications for Android and iOS.',
    heroEyebrow: '02 · Mobile App Development',
    heroTitle: 'Dependable iOS and Android Experiences',
    heroSummary:
      'We design and engineer mobile applications that feel responsive in hand, stay synchronized with your core backend, and handle real-world connectivity cleanly.',
    outcomes: [
      'Consistent product ergonomics across both iOS and Android platforms',
      'Fast startup times, clear navigation, and reliable offline data caching',
      'Direct API integration with your existing web and cloud systems',
    ],
    deliverables: [
      {
        title: 'Cross-Platform iOS & Android Apps',
        description:
          'Unified mobile codebases delivering smooth native interactions and predictable updates.',
      },
      {
        title: 'Mobile Companion Applications',
        description:
          'Bring approvals, field updates, and notifications from your web system to mobile devices.',
      },
      {
        title: 'Offline-Capable Workflows',
        description:
          'Local persistence and predictable synchronization when network coverage varies.',
      },
      {
        title: 'Store Packaging & Release Support',
        description:
          'Structured QA, crash monitoring, and preparation for App Store and Google Play review.',
      },
    ],
    capabilities: [
      {
        name: 'Mobile Experience',
        items: ['iOS & Android', 'Push Notifications', 'Biometric Auth', 'Gesture Navigation'],
      },
      {
        name: 'Sync & APIs',
        items: ['Secure Token Auth', 'Background Sync', 'Real-Time Feeds', 'Telemetry Hygiene'],
      },
    ],
    idealFor: [
      'Service organizations equipping distributed or field teams',
      'Companies launching mobile-first customer products',
      'SaaS platforms extending key workflows to mobile users',
    ],
  },
  {
    slug: 'saas-cloud',
    number: '03',
    title: 'SaaS Development',
    shortDescription: 'Scalable software products and subscription platforms.',
    heroEyebrow: '03 · SaaS Development',
    heroTitle: 'Subscription Software & Multi-Tenant Platforms Built to Grow',
    heroSummary:
      'From initial MVP scoping to production multi-tenant architectures, we build SaaS products structured around tenant isolation, billing readiness, and clear onboarding.',
    outcomes: [
      'Clean organization workspaces, invitations, and role permission matrices',
      'Subscription lifecycle integration and usage entitlement structure',
      'Repeatable staging and production deployments',
    ],
    deliverables: [
      {
        title: 'Multi-Tenant Core Architecture',
        description:
          'Strict tenant data boundaries, organization switching, and workspace administration.',
      },
      {
        title: 'Onboarding & Workspace Flows',
        description:
          'Guided setup flows helping new teams get productive within minutes.',
      },
      {
        title: 'Subscription & Billing Integration',
        description:
          'Tiered plans, seat management, invoicing hooks, and webhook handling.',
      },
      {
        title: 'Audit Logs & Security Controls',
        description:
          'Account activity logs, role permissions, and enterprise-ready security hygiene.',
      },
    ],
    capabilities: [
      {
        name: 'SaaS Foundations',
        items: ['Multi-Tenancy', 'Role-Based Access', 'Subscription Billing', 'Tenant Provisioning'],
      },
      {
        name: 'Platform Engineering',
        items: ['React & Next.js', 'TypeScript', 'PostgreSQL', 'Automated Testing'],
      },
    ],
    idealFor: [
      'Founders taking a B2B SaaS product from concept to commercial launch',
      'Businesses turning internal tools into a commercial software offering',
      'Product teams refactoring single-tenant apps for multi-customer scale',
    ],
  },
  {
    slug: 'ui-ux-design',
    number: '04',
    title: 'UI/UX Design',
    shortDescription: 'Simple, intuitive, user-focused digital experiences.',
    heroEyebrow: '04 · UI/UX Design',
    heroTitle: 'Clear Interfaces That Reduce Friction and Support Real Work',
    heroSummary:
      'We pair workflow research and information architecture with disciplined UI systems so complex software feels calm, scannable, and straightforward to use.',
    outcomes: [
      'Shorter task paths, clearer hierarchy, and reduced onboarding friction',
      'Reusable UI component libraries documented directly for engineering teams',
      'Interactive prototypes validated with stakeholders before development begins',
    ],
    deliverables: [
      {
        title: 'User Flows & Wireframing',
        description:
          'Structured screen architecture mapping every user path, edge case, and empty state.',
      },
      {
        title: 'Interface & Visual Design',
        description:
          'Readable typography, clear contrast, and restrained layouts built for daily use.',
      },
      {
        title: 'Design Systems & UI Kits',
        description:
          'Consistent buttons, tables, forms, and spacing tokens ready for React implementation.',
      },
      {
        title: 'Interactive Prototypes',
        description:
          'Clickable prototypes to verify product usability prior to full engineering build.',
      },
    ],
    capabilities: [
      {
        name: 'Product UX',
        items: ['Information Architecture', 'Wireframes', 'Workflow Audits', 'Usability Testing'],
      },
      {
        name: 'Interface Craft',
        items: ['Design Systems', 'Responsive Layouts', 'WCAG AA Contrast', 'Developer Handoff'],
      },
    ],
    idealFor: [
      'Teams designing a new software product from first principles',
      'Existing platforms needing clearer navigation and modern usability',
      'Engineering teams establishing a consistent multi-product design system',
    ],
  },
  {
    slug: 'api-integrations',
    number: '05',
    title: 'API & System Integrations',
    shortDescription:
      'Connect business tools, automate workflows, and simplify operations.',
    heroEyebrow: '05 · API & System Integrations',
    heroTitle: 'Connect Disconnected Tools Into One Reliable Data Flow',
    heroSummary:
      'We engineer clean APIs, webhook pipelines, and third-party integrations that eliminate manual double-entry and keep critical business systems synchronized.',
    outcomes: [
      'Automated synchronization across CRM, ERP, billing, and operational platforms',
      'Idempotent webhook processors, retries, and transparent error logging',
      'Well-documented internal and partner APIs built with clear schemas',
    ],
    deliverables: [
      {
        title: 'Custom REST & GraphQL APIs',
        description:
          'Versioned, schema-validated endpoints engineered for internal apps and external partners.',
      },
      {
        title: 'Third-Party SaaS Integrations',
        description:
          'Reliable bridges connecting payment gateways, CRMs, accounting tools, and identity providers.',
      },
      {
        title: 'Workflow & Data Automation',
        description:
          'Event-driven background jobs replacing repetitive manual exports and CSV imports.',
      },
      {
        title: 'Legacy Data Bridges',
        description:
          'Secure integration layers exposing older internal databases to modern web and mobile apps.',
      },
    ],
    capabilities: [
      {
        name: 'Integration Engineering',
        items: ['REST & GraphQL', 'Webhook Pipelines', 'OAuth 2.0 Flows', 'Event Queues'],
      },
      {
        name: 'Reliability',
        items: ['Schema Validation', 'Idempotency & Retries', 'Rate-Limit Handling', 'API Docs'],
      },
    ],
    idealFor: [
      'Operations teams manually copying data between disconnected software tools',
      'Platforms offering partner integrations or public developer APIs',
      'Growing businesses automating billing, onboarding, and reporting pipelines',
    ],
  },
  {
    slug: 'cloud-backend',
    number: '06',
    title: 'Cloud & Backend Development',
    shortDescription: 'Reliable architecture, databases, and backend systems.',
    heroEyebrow: '06 · Cloud & Backend Development',
    heroTitle: 'Dependable Backend Systems & Cloud Infrastructure Built to Last',
    heroSummary:
      'We architect relational databases, resilient backend services, and automated AWS deployment pipelines so your applications stay fast, secure, and predictable under load.',
    outcomes: [
      'Indexed relational database schemas designed for clean query performance',
      'Automated CI/CD pipelines, staging parity, and zero-downtime deployments',
      'Practical observability, automated backups, and least-privilege access controls',
    ],
    deliverables: [
      {
        title: 'Backend Service Architecture',
        description:
          'Maintainable Node.js or Laravel services structured around clear domain boundaries.',
      },
      {
        title: 'Database Modeling & Optimization',
        description:
          'PostgreSQL schema design, migrations, indexing, and query performance tuning.',
      },
      {
        title: 'AWS Cloud Infrastructure',
        description:
          'Compute, managed databases, object storage, and SSL networking configured cleanly.',
      },
      {
        title: 'CI/CD & Testing Automation',
        description:
          'Automated build, test, and deployment checks ensuring every release ships safely.',
      },
    ],
    capabilities: [
      {
        name: 'Backend & Data',
        items: ['Node.js', 'Laravel & PHP', 'PostgreSQL', 'Background Workers'],
      },
      {
        name: 'Cloud & DevOps',
        items: ['AWS Infrastructure', 'CI/CD Pipelines', 'Automated Backups', 'Monitoring'],
      },
    ],
    idealFor: [
      'Applications outgrowing initial prototypes and needing structured backend scale',
      'Teams migrating workloads to managed AWS cloud infrastructure',
      'Products requiring dependable uptime, backups, and automated releases',
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
