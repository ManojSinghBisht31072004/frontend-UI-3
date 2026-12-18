import type { ReactNode } from 'react';
import {
  LayoutDashboard,
  CalendarHeart,
  FileHeart,
  CreditCard,
  UserCog,
} from 'lucide-react';
import { WorkspaceShell, type SidebarSection } from '@/components/WorkspaceShell';

const PATIENT_SECTIONS: SidebarSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    to: '/portal',
    matchPrefixes: ['/portal'],
  },
  {
    id: 'care-visits',
    label: 'Care & Visits',
    icon: CalendarHeart,
    to: '/portal/appointments',
    matchPrefixes: [
      '/portal/appointments',
      '/portal/doctors',
      '/portal/book',
      '/portal/confirmation',
      '/portal/video-consult',
    ],
    tabs: [
      { label: 'My Appointments', to: '/portal/appointments' },
      { label: 'Find a Doctor', to: '/portal/doctors' },
      { label: 'Book Appointment', to: '/portal/book' },
      { label: 'Video Consult Preview', to: '/portal/video-consult' },
    ],
  },
  {
    id: 'health-records',
    label: 'Health Records',
    icon: FileHeart,
    to: '/portal/records',
    matchPrefixes: [
      '/portal/records',
      '/portal/labs',
      '/portal/prescriptions',
      '/portal/documents',
    ],
    tabs: [
      { label: 'Medical Records', to: '/portal/records' },
      { label: 'Lab Results', to: '/portal/labs' },
      { label: 'Prescriptions', to: '/portal/prescriptions' },
      { label: 'Document Upload', to: '/portal/documents' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing & Coverage',
    icon: CreditCard,
    to: '/portal/payments',
    matchPrefixes: ['/portal/payments', '/portal/insurance'],
    tabs: [
      { label: 'Payment History', to: '/portal/payments' },
      { label: 'Insurance Info', to: '/portal/insurance' },
    ],
  },
  {
    id: 'profile-intake',
    label: 'Profile & Intake',
    icon: UserCog,
    to: '/portal/settings',
    matchPrefixes: ['/portal/settings', '/portal/intake'],
    tabs: [
      { label: 'Profile & Settings', to: '/portal/settings' },
      { label: 'Patient Intake Form', to: '/portal/intake' },
    ],
  },
];

export function PatientShell({ children }: { children: ReactNode }) {
  return (
    <WorkspaceShell
      workspaceTitle="Patient Portal"
      workspaceSubtitle="Jordan Taylor · Demo Patient"
      switchAction={{ label: 'Switch to Admin Console', to: '/admin' }}
      sections={PATIENT_SECTIONS}
    >
      {children}
    </WorkspaceShell>
  );
}
