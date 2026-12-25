import { CareDocument } from '../types/care';

export const CARE_DOCUMENTS: CareDocument[] = [
  {
    id: 'doc-1',
    title: 'Weekly Mobility & Gait Progress Summary',
    category: 'PT Assessment',
    residentName: 'Arthur Pendelton',
    updatedAt: 'Oct 16, 2026',
    author: 'Elena Rostova, RN',
    size: '420 KB',
    summary:
      'Documents steady improvement in courtyard walking distance from 110m to 180m over 14 days with stable post-exercise heart rate recovery.',
  },
  {
    id: 'doc-2',
    title: 'Post-Op Discharge & Recovery Plan',
    category: 'Clinical Summary',
    residentName: 'Evelyn Brooks',
    updatedAt: 'Oct 16, 2026',
    author: 'Dr. Sarah Jenkins',
    size: '610 KB',
    summary:
      'Follow-up wound care timeline, daily gentle mobility targets, and evening check-in instructions cleared by surgical team.',
  },
  {
    id: 'doc-3',
    title: 'October Morning Medication Reconciliation',
    category: 'Medication Audit',
    residentName: 'All East Wing',
    updatedAt: 'Oct 15, 2026',
    author: 'Dr. Marcus Chen',
    size: '285 KB',
    summary:
      'Verified 99.4% on-schedule completion across 14 active residents with zero missed evening doses and two pending pharmacy refills.',
  },
  {
    id: 'doc-4',
    title: 'Family Care Digest — Autumn Edition',
    category: 'Family Brief',
    residentName: 'Arthur Pendelton',
    updatedAt: 'Oct 14, 2026',
    author: 'Liam Vance',
    size: '540 KB',
    summary:
      'Plain-language summary of nutrition habits, painting studio participation, courtyard walks, and upcoming weekend visit schedule.',
  },
  {
    id: 'doc-5',
    title: 'Blood Pressure Trend Review',
    category: 'Clinical Summary',
    residentName: 'Walter Simmons',
    updatedAt: 'Oct 14, 2026',
    author: 'Dr. Marcus Chen',
    size: '310 KB',
    summary:
      '14-day morning systolic average 129 mmHg. Recommends continued quiet rest readings before lunch and low-sodium breakfast adjustments.',
  },
];
