import { SITE_CONFIG } from '@/src/config';
import type {
  ApproachStep,
  NavLinkItem,
  PrincipleItem,
  ProjectItem,
  ServiceItem,
} from '@/src/types';

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Approach', to: '/approach' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_CONTENT = {
  kicker: 'Built for what’s next',
  headline: 'Building Better Solutions. Moving Business Forward.',
  supportingText:
    'Skyforge helps businesses move forward through thoughtful solutions, reliable execution, and a commitment to getting things done right.',
  primaryCta: 'Explore Our Services',
  secondaryCta: 'Contact Our Team',
};

export const ABOUT_CONTENT = {
  kicker: 'About Skyforge',
  headline: 'Practical Thinking. Reliable Solutions.',
  lead: 'A focused partner for organizations seeking structured thinking, dependable delivery, and clear technical direction.',
  paragraphs: [
    'Skyforge is structured around a straightforward principle: understand the operational need clearly before recommending a solution. We partner with business teams to replace fragmented processes with practical, maintainable systems.',
    'This copy is editable sample content designed as a clean placeholder until your final company background, leadership profile, and verified industry focus are added.',
  ],
  cta: 'Discover Skyforge',
  highlights: [
    {
      title: 'Business-First Scope',
      text: 'Decisions are anchored to day-to-day operational needs rather than unnecessary complexity.',
    },
    {
      title: 'Structured Execution',
      text: 'Work is organized into transparent milestones so stakeholders always know what happens next.',
    },
    {
      title: 'Maintainable Foundations',
      text: 'Systems and documentation are designed so internal teams can operate with confidence.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-solutions',
    number: '01',
    title: 'Business Solutions',
    category: 'Advisory',
    shortDescription:
      'Structured problem-solving and operational planning tailored to your workflows, priorities, and team capacity.',
    fullDescription:
      'Editable placeholder description: Align business objectives with clear workflows, documented requirements, and practical implementation roadmaps that keep teams coordinated.',
    deliverables: [
      'Requirements gathering and scope definition',
      'Operational workflow mapping',
      'Solution option comparison and planning',
      'Stakeholder documentation and handoff guides',
    ],
    engagementNote: 'Adapt this service description to reflect your primary consulting focus.',
    iconName: 'briefcase',
  },
  {
    id: 'technology-development',
    number: '02',
    title: 'Technology & Development',
    category: 'Engineering',
    shortDescription:
      'Clean, scalable web applications, internal tools, and custom software built for long-term maintainability.',
    fullDescription:
      'Editable placeholder description: Design and build dependable digital platforms with modern architectures, responsive interfaces, and well-structured codebases.',
    deliverables: [
      'Custom web application development',
      'Internal business portals and dashboards',
      'API architecture and data modeling',
      'Code quality review and release preparation',
    ],
    engagementNote: 'Replace with specific languages, stacks, or product domains once confirmed.',
    iconName: 'code',
  },
  {
    id: 'technical-support',
    number: '03',
    title: 'Technical Support',
    category: 'Operations',
    shortDescription:
      'Responsive troubleshooting, issue triage, and clear technical guidance when your teams need assistance.',
    fullDescription:
      'Editable placeholder description: Provide structured technical assistance for active platforms, covering incident diagnosis, user support workflows, and configuration updates.',
    deliverables: [
      'Issue intake, triage, and root-cause analysis',
      'Bug resolution and minor enhancements',
      'Configuration and environment guidance',
      'Clear status updates and resolution summaries',
    ],
    engagementNote: 'Insert confirmed response windows and support channels prior to launch.',
    iconName: 'headphones',
  },
  {
    id: 'digital-transformation',
    number: '04',
    title: 'Digital Transformation',
    category: 'Advisory',
    shortDescription:
      'Thoughtful modernization of manual routines and legacy processes into connected digital workflows.',
    fullDescription:
      'Editable placeholder description: Help organizations transition steadily from disconnected spreadsheets and manual handoffs to cohesive, easy-to-adopt digital processes.',
    deliverables: [
      'Current-state process assessment',
      'Prioritized modernization roadmap',
      'Phased rollout and adoption planning',
      'Team onboarding documentation',
    ],
    engagementNote: 'Customize with the sectors and transformation initiatives Skyforge serves.',
    iconName: 'compass',
  },
  {
    id: 'systems-integration',
    number: '05',
    title: 'Systems & Integration',
    category: 'Engineering',
    shortDescription:
      'Reliable connections between software tools, databases, and business services to reduce duplicate work.',
    fullDescription:
      'Editable placeholder description: Bridge standalone platforms through well-documented APIs, structured data flows, and dependable synchronization routines.',
    deliverables: [
      'Third-party API and service integration',
      'Data migration and schema mapping',
      'Automated reporting and notification pipelines',
      'Integration testing and validation checks',
    ],
    engagementNote: 'List supported ERP, CRM, or cloud platforms once approved by the owner.',
    iconName: 'layers',
  },
  {
    id: 'ongoing-management',
    number: '06',
    title: 'Ongoing Technical Management',
    category: 'Operations',
    shortDescription:
      'Steady maintenance, updates, and structured oversight to keep essential platforms dependable over time.',
    fullDescription:
      'Editable placeholder description: Sustain critical applications through scheduled maintenance, dependency updates, performance reviews, and continuous improvement.',
    deliverables: [
      'Scheduled maintenance and platform updates',
      'Performance and reliability check-ins',
      'Technical documentation upkeep',
      'Quarterly improvement recommendations',
    ],
    engagementNote: 'Define retainer tiers or SLA terms when ready for client publication.',
    iconName: 'settings',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: 'reliable-execution',
    title: 'Reliable Execution',
    description:
      'We follow through on agreed scopes, verify details before delivery, and prioritize dependable outcomes over rushed shortcuts.',
    iconName: 'check',
  },
  {
    id: 'practical-problem-solving',
    title: 'Practical Problem Solving',
    description:
      'We recommend straightforward approaches matched to the real challenge, avoiding unnecessary tooling or overhead.',
    iconName: 'lightbulb',
  },
  {
    id: 'clear-communication',
    title: 'Clear Communication',
    description:
      'Updates, trade-offs, and next steps are explained in plain language so business and technical stakeholders stay aligned.',
    iconName: 'message',
  },
  {
    id: 'long-term-partnership',
    title: 'Long-Term Partnership',
    description:
      'We design systems and documentation meant to last, supporting steady growth and iterative improvement after launch.',
    iconName: 'handshake',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand',
    summary: 'Understand the business, objectives, and challenges.',
    details:
      'We start by listening carefully to how your organization operates today, identifying bottlenecks, constraints, and the practical outcomes that matter most.',
    outputs: ['Discovery summary', 'Stakeholder goals', 'Initial scope boundaries'],
  },
  {
    number: '02',
    title: 'Plan',
    summary: 'Identify the right approach, priorities, and required resources.',
    details:
      'Before building, we map out clear priorities, architecture choices, milestones, and responsibilities so expectations are transparent from day one.',
    outputs: ['Phased delivery roadmap', 'Technical structure plan', 'Resource outline'],
  },
  {
    number: '03',
    title: 'Deliver',
    summary: 'Execute the work with attention to quality and detail.',
    details:
      'We build and review in structured increments, sharing progress regularly and validating each component against the agreed requirements.',
    outputs: ['Tested implementation', 'Progress check-ins', 'Deployment readiness review'],
  },
  {
    number: '04',
    title: 'Support',
    summary: 'Continue improving, maintaining, and supporting the solution.',
    details:
      'After launch, we remain available for structured technical assistance, maintenance, documentation updates, and measured enhancements.',
    outputs: ['Ongoing support guidance', 'Maintenance schedule', 'Improvement backlog'],
  },
];

export const DEMO_PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-systems-concept',
    title: 'Unified Operations Workspace',
    category: 'Systems & Integration',
    label: 'Demonstration',
    image: SITE_CONFIG.assets.projectSystems,
    imageAlt: 'Modern minimalist workstation displaying dark-navy geometric layout diagrams',
    shortDescription:
      'Sample concept illustrating a centralized operations dashboard connecting internal records and reporting workflows.',
    overview:
      'Demonstration material only — not a real client engagement. This placeholder card shows how Skyforge can present a systems integration project once verified client details and approved outcomes are supplied.',
    scope: [
      'Consolidating multiple operational feeds into a single interface',
      'Standardizing data structures for consistent internal reporting',
      'Providing role-aware views for managers and technical staff',
    ],
    deliverableSummary: 'Replace this placeholder with real project scope and verified deliverables.',
  },
  {
    id: 'workflow-modernization-concept',
    title: 'Workflow Planning & Portal Redesign',
    category: 'Digital Transformation',
    label: 'Demonstration',
    image: SITE_CONFIG.assets.projectCollaboration,
    imageAlt: 'Team reviewing structured workflow architecture diagrams on a desktop monitor',
    shortDescription:
      'Sample concept showing how manual approval steps can be streamlined into a clear, collaborative web portal.',
    overview:
      'Demonstration material only — not a real client engagement. Use this layout to highlight discovery findings, solution architecture, and practical usability improvements when real case studies are ready.',
    scope: [
      'Documenting legacy handoffs and approval bottlenecks',
      'Designing a clean step-by-step web workflow for internal teams',
      'Preparing onboarding guides and training materials',
    ],
    deliverableSummary: 'Replace this placeholder with real project scope and verified deliverables.',
  },
  {
    id: 'custom-web-platform-concept',
    title: 'Modular Web Platform Architecture',
    category: 'Technology & Development',
    label: 'Demonstration',
    image: SITE_CONFIG.assets.projectEngineering,
    imageAlt: 'Software architect working at an ultra-wide monitor in a sunlit modern office',
    shortDescription:
      'Sample concept demonstrating a responsive, maintainable frontend foundation built for future expansion.',
    overview:
      'Demonstration material only — not a real client engagement. Designed to showcase how Skyforge communicates technical architecture, maintainability, and clean execution without fabricated metrics.',
    scope: [
      'Establishing reusable UI components and design tokens',
      'Structuring modular routing and validated enquiry flows',
      'Documenting deployment and ongoing maintenance procedures',
    ],
    deliverableSummary: 'Replace this placeholder with real project scope and verified deliverables.',
  },
];

export const SUPPORT_CATEGORIES = [
  'General Technical Enquiry',
  'Application Bug or Issue',
  'Integration & API Question',
  'Account or Access Assistance',
  'Ongoing Maintenance Request',
];
