import type {
  AuditLogEntry,
  DemoUser,
  PurchaseRecord,
  SubscriptionPlan,
  WebhookEventLog,
} from '@/types';

export const INITIAL_USERS: DemoUser[] = [
  {
    id: 'usr-stu-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@demo.mocktestpro.io',
    role: 'student',
    status: 'Active',
    planId: 'monthly',
    assignedSubjectIds: [],
    joinedAt: '2026-09-14',
    avatarUrl: '/images/avatar-student.svg',
  },
  {
    id: 'usr-stu-2',
    name: 'Priya Nair',
    email: 'priya.nair@demo.mocktestpro.io',
    role: 'student',
    status: 'Active',
    planId: 'annual',
    assignedSubjectIds: [],
    joinedAt: '2026-10-02',
    avatarUrl: '/images/avatar-student.svg',
  },
  {
    id: 'usr-stu-3',
    name: 'Jordan Brooks',
    email: 'jordan.brooks@demo.mocktestpro.io',
    role: 'student',
    status: 'Active',
    planId: 'free',
    assignedSubjectIds: [],
    joinedAt: '2026-11-18',
    avatarUrl: '/images/avatar-student.svg',
  },
  {
    id: 'usr-stu-4',
    name: 'Sofia Lindqvist',
    email: 'sofia.lindqvist@demo.mocktestpro.io',
    role: 'student',
    status: 'Suspended',
    planId: 'free',
    assignedSubjectIds: [],
    joinedAt: '2026-12-01',
    avatarUrl: '/images/avatar-student.svg',
  },
  {
    id: 'usr-tch-1',
    name: 'Dr. Elena Vance',
    email: 'elena.vance@demo.mocktestpro.io',
    role: 'teacher',
    status: 'Active',
    planId: 'annual',
    assignedSubjectIds: ['sub-math', 'sub-phys', 'sub-eng'],
    joinedAt: '2026-08-20',
    avatarUrl: '/images/avatar-teacher.svg',
  },
  {
    id: 'usr-tch-2',
    name: 'Prof. Samuel Okafor',
    email: 'samuel.okafor@demo.mocktestpro.io',
    role: 'teacher',
    status: 'Active',
    planId: 'annual',
    assignedSubjectIds: ['sub-chem', 'sub-bio'],
    joinedAt: '2026-08-24',
    avatarUrl: '/images/avatar-teacher.svg',
  },
  {
    id: 'usr-adm-1',
    name: 'Marcus Chen',
    email: 'marcus.chen@demo.mocktestpro.io',
    role: 'admin',
    status: 'Active',
    planId: 'annual',
    assignedSubjectIds: [],
    joinedAt: '2026-08-01',
    avatarUrl: '/images/avatar-admin.svg',
  },
];

export const INITIAL_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free Plan',
    audience: 'For first-time learners exploring subject drills',
    priceMonthlyDisplay: '$0',
    billingCycle: 'Always free',
    priceCents: 0,
    testLimitLabel: '3 mock exams / month',
    features: [
      '3 timed mock exams per month',
      'Access to foundational subject chapters',
      'Instant score & percentage summary',
      'Last 5 test attempts saved',
    ],
    isActive: true,
  },
  {
    id: 'monthly',
    name: 'Monthly Premium',
    audience: 'For active exam candidates on a 1–3 month sprint',
    priceMonthlyDisplay: '$19',
    billingCycle: 'Billed monthly',
    priceCents: 1900,
    testLimitLabel: 'Unlimited mock exams',
    features: [
      'Unlimited timed mock exams & topic sprints',
      'Full step-by-step answer explanations',
      'Chapter & topic weak-area diagnostics',
      'Unlimited attempt history & time pacing logs',
    ],
    isActive: true,
    isPopular: true,
  },
  {
    id: 'annual',
    name: 'Annual Premium',
    audience: 'For full-year mastery and multi-exam tracks',
    priceMonthlyDisplay: '$12.40',
    billingCycle: 'Billed $149 / year (Save 35%)',
    priceCents: 14900,
    testLimitLabel: 'Unlimited + Priority packs',
    features: [
      'Everything in Monthly Premium',
      'Full-length cross-subject diagnostic mocks',
      '12-month longitudinal score trend analytics',
      'Downloadable PDF-ready attempt summaries',
    ],
    isActive: true,
  },
];

export const INITIAL_PURCHASES: PurchaseRecord[] = [
  {
    id: 'pur-901',
    userId: 'usr-stu-1',
    userName: 'Alex Rivera',
    planId: 'monthly',
    planName: 'Monthly Premium',
    amountCents: 1900,
    status: 'Succeeded',
    stripeSessionId: 'cs_test_a1B2c3D4demo01',
    createdAt: '2026-12-01',
    renewsAt: '2027-01-01',
  },
  {
    id: 'pur-902',
    userId: 'usr-stu-2',
    userName: 'Priya Nair',
    planId: 'annual',
    planName: 'Annual Premium',
    amountCents: 14900,
    status: 'Succeeded',
    stripeSessionId: 'cs_test_e5F6g7H8demo02',
    createdAt: '2026-10-02',
    renewsAt: '2027-10-02',
  },
  {
    id: 'pur-903',
    userId: 'usr-stu-1',
    userName: 'Alex Rivera',
    planId: 'monthly',
    planName: 'Monthly Premium',
    amountCents: 1900,
    status: 'Succeeded',
    stripeSessionId: 'cs_test_i9J0k1L2demo03',
    createdAt: '2026-11-01',
  },
];

export const INITIAL_WEBHOOK_LOGS: WebhookEventLog[] = [
  {
    id: 'wh-1',
    eventType: 'checkout.session.completed',
    stripeEventId: 'evt_test_1Q9xDemo001',
    status: 'Processed',
    receivedAt: '2026-12-01 09:14:22 UTC',
    summary: 'Verified signature; provisioned Monthly Premium entitlement for usr-stu-1.',
  },
  {
    id: 'wh-2',
    eventType: 'invoice.payment_succeeded',
    stripeEventId: 'evt_test_1Q9xDemo002',
    status: 'Processed',
    receivedAt: '2026-12-01 09:14:25 UTC',
    summary: 'Recorded invoice $19.00 for subscription sub_demo_alex.',
  },
  {
    id: 'wh-3',
    eventType: 'checkout.session.completed',
    stripeEventId: 'evt_test_1Q9xDemo001',
    status: 'Idempotent Skip',
    receivedAt: '2026-12-01 09:14:29 UTC',
    summary: 'Duplicate webhook event ID detected; skipped duplicate grant.',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-1',
    actorName: 'Marcus Chen',
    actorRole: 'admin',
    action: 'Updated teacher subject assignment',
    target: 'Dr. Elena Vance -> Mathematics, Physics, English',
    timestamp: '2026-12-16 14:12 UTC',
  },
  {
    id: 'aud-2',
    actorName: 'Dr. Elena Vance',
    actorRole: 'teacher',
    action: 'Published 6 questions',
    target: 'Physics / Electricity & Circuits',
    timestamp: '2026-12-15 11:04 UTC',
  },
  {
    id: 'aud-3',
    actorName: 'Marcus Chen',
    actorRole: 'admin',
    action: 'Suspended student account',
    target: 'sofia.lindqvist@demo.mocktestpro.io',
    timestamp: '2026-12-14 16:40 UTC',
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    name: 'Maya Patel',
    track: 'Pre-Med Candidate · Sample Student Outcome',
    quote:
      'Practicing timed Chemistry and Biology sets cut my per-question hesitation in half. After three weeks of reviewing explanations, my diagnostic average climbed from 64% to 88%.',
  },
  {
    name: 'Daniel Osei',
    track: 'Engineering Entrance Track · Sample Student Outcome',
    quote:
      'Having circuit diagrams and thin-lens schematics directly inside the timed test view felt just like the actual exam center. My Physics pacing improved by 14 minutes.',
  },
  {
    name: 'Hannah Kim',
    track: 'Quantitative Foundations · Sample Student Outcome',
    quote:
      'The chapter breakdown immediately flagged Conditional Probability as my weak spot instead of letting me guess blindly across full-length mocks.',
  },
];

export const LANDING_FAQS = [
  {
    q: 'How are the timed mock tests structured?',
    a: 'Every mock exam delivers multiple-choice questions with an active countdown timer, optional question and answer randomization, question flagging for review, and automatic submission when time runs out.',
  },
  {
    q: 'Do I see explanations after submitting a test?',
    a: 'Yes. Immediately upon submission—manual or timed auto-submit—you receive your total score, accuracy percentage, time taken, and a question-by-question breakdown with the correct option and detailed explanation.',
  },
  {
    q: 'How do teachers manage questions and CSV imports?',
    a: 'Teachers manage questions strictly within their assigned subjects. They can create or edit questions individually with optional diagrams, deactivate outdated items, or bulk-import via CSV with row-level validation and downloadable error reports.',
  },
  {
    q: 'Are payments and user roles live in this preview?',
    a: 'This prototype runs locally with clearly labelled demo data and a demo role switcher so you can explore Student, Teacher, and Administrator workflows. Production Stripe Checkout requires backend webhook verification.',
  },
];
