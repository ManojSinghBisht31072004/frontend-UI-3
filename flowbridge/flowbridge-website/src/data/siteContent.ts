export const FAQ_ITEMS = [
  {
    question: 'How long does verification take?',
    answer:
      'Standard filings are typically reviewed within 2–5 business days, while Priority and Express tiers move through verification faster. In this prototype, status transitions are simulated immediately so you can preview every milestone.',
  },
  {
    question: 'Is my data encrypted?',
    answer:
      'The production architecture is modeled around TLS in transit and AES-256 encryption at rest with strict permissioned partner access. In this demo environment, all entries stay locally in your browser session.',
  },
  {
    question: 'How do I track my status?',
    answer:
      'Every submission receives a unique reference number (such as FB-2026-8941) linked directly to a live timeline page and your Customer Portal dashboard.',
  },
  {
    question: 'Which payment methods are supported?',
    answer:
      'FLOWBRIDGE showcases dedicated checkout flows for PayPal and Wise in Euro (EUR), plus Stripe and SEPA visual references. All transactions in this prototype are frontend demonstrations only.',
  },
] as const;

export const BENEFIT_ITEMS = [
  {
    index: '01',
    title: 'Structured Field Validation',
    description:
      'Catch formatting mistakes, missing attachments, and date mismatches before an application enters the submission queue.',
  },
  {
    index: '02',
    title: 'Authorized API Architecture',
    description:
      'Built strictly for permissioned partner integrations with clear field mappings, audit logs, and transparent retry controls.',
  },
  {
    index: '03',
    title: 'Clear Payment Reconciliation',
    description:
      'Pair every application reference number with a dedicated PayPal or Wise transfer reference for clean accounting.',
  },
  {
    index: '04',
    title: 'Privacy by Design',
    description:
      'Consent tracking, granular cookie controls, and self-service data request forms aligned with European expectations.',
  },
] as const;
