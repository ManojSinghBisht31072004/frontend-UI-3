export const APP_CONFIG = {
  brandName: 'MockTest Pro',
  tagline: 'Prepare smarter. Practice with confidence.',
  supportingCopy:
    'Build your exam confidence with structured practice tests, timed mock exams and detailed performance insights.',
  storageKey: 'mocktest_pro_state_v1',
  demoBannerText:
    'Demo Environment · Sample data is stored locally in your browser. Role switching previews Student, Teacher, and Admin interfaces without real server authentication.',
  availableQuestionImages: [
    { label: 'None (Text Only)', path: '' },
    { label: 'DC Circuit Schematic', path: '/images/question-circuit.svg' },
    { label: 'Convex Lens Ray Diagram', path: '/images/question-optics.svg' },
    { label: 'Plant Cell Schematic', path: '/images/question-cell.svg' },
    { label: 'Quadratic Function Graph', path: '/images/question-parabola.svg' },
  ],
  palette: {
    canvas: '#F8FAFC',
    surface: '#FFFFFF',
    ink: '#172033',
    primary: '#4F46E5',
    secondary: '#3B82F6',
    success: '#16A34A',
    border: '#E5E7EB',
  },
} as const;
