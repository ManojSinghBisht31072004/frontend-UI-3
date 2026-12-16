import { CaseStudyItem } from '@/types';
import { SITE_CONFIG } from '@/config';

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'operations-platform-sample',
    category: 'Web Platforms',
    eyebrow: 'Sample Project · Web Platform',
    title: 'Unified Operations & Resource Platform',
    summary:
      'An enterprise operations web application consolidating project pipelines, team capacity, and cross-departmental approvals into one calm, scannable workspace.',
    challenge:
      'Distributed teams frequently struggle across disconnected spreadsheets, manual status threads, and delayed reporting cycles.',
    solution:
      'A structured web workspace pairing role-based project views with clear milestone tracking and real-time operational visibility.',
    architectureHighlights: [
      'Modular sidebar architecture separating projects, teams, and reporting',
      'Clean tabular project schedules designed for high information clarity',
      'Role-aware permissions for project leads, contributors, and executives',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    isDemonstration: true,
    imageSrc: SITE_CONFIG.assets.workOperations,
  },
  {
    id: 'saas-cloud-workspace-sample',
    category: 'SaaS & Cloud',
    eyebrow: 'Sample Project · SaaS & Cloud',
    title: 'Multi-Tenant SaaS Analytics & Tenant Portal',
    summary:
      'A cloud-native B2B subscription platform engineered around isolated organization workspaces, usage telemetry, and self-serve administration.',
    challenge:
      'Scaling bespoke client software into a repeatable SaaS product requires clean tenant boundaries and predictable deployment pipelines.',
    solution:
      'A multi-tenant cloud architecture built with clear organization scoping, modular billing readiness, and high-contrast analytics.',
    architectureHighlights: [
      'Organization-scoped data boundaries with role-based access control',
      'Clean time-series usage visualization and workspace overview',
      'Automated AWS infrastructure and zero-downtime release pipelines',
    ],
    stack: ['Next.js', 'TypeScript', 'Laravel', 'AWS'],
    isDemonstration: true,
    imageSrc: SITE_CONFIG.assets.workCloud,
  },
  {
    id: 'mobile-field-companion-sample',
    category: 'Mobile',
    eyebrow: 'Sample Project · Mobile App',
    title: 'Executive & Field Approvals Mobile Companion',
    summary:
      'A focused iOS and Android companion experience allowing distributed leads to review deliverables, approve requests, and track active schedules on the move.',
    challenge:
      'Approvals stall when stakeholders must return to a desktop portal just to review brief summaries or sign off on milestones.',
    solution:
      'A tactile, high-contrast mobile interface distilled to essential approval decisions, clean status cards, and instant API sync.',
    architectureHighlights: [
      'Thumb-oriented review cards built for rapid triage and approvals',
      'Biometric authentication and resilient offline state handling',
      'Shared design tokens keeping web and mobile interfaces cohesive',
    ],
    stack: ['React', 'TypeScript', 'iOS & Android', 'PostgreSQL'],
    isDemonstration: true,
    imageSrc: SITE_CONFIG.assets.workMobile,
  },
];
