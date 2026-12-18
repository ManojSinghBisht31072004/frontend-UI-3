import type { ReactNode } from 'react';
import {
  Activity,
  PlugZap,
  AlertOctagon,
  Layers,
} from 'lucide-react';
import { WorkspaceShell, type SidebarSection } from '@/components/WorkspaceShell';

const ADMIN_SECTIONS: SidebarSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: Activity,
    to: '/admin',
    matchPrefixes: ['/admin'],
  },
  {
    id: 'integrations-auth',
    label: 'Integrations & Auth',
    icon: PlugZap,
    to: '/admin/integrations',
    matchPrefixes: ['/admin/integrations', '/admin/scheduling', '/admin/oauth'],
    tabs: [
      { label: 'API Integrations', to: '/admin/integrations' },
      { label: 'Scheduling Providers', to: '/admin/scheduling' },
      { label: 'OAuth 2.0 Config', to: '/admin/oauth' },
    ],
  },
  {
    id: 'payments-logs',
    label: 'Payments & Monitoring',
    icon: AlertOctagon,
    to: '/admin/payments',
    matchPrefixes: ['/admin/payments', '/admin/errors', '/admin/alerts'],
    tabs: [
      { label: 'Stripe Payments', to: '/admin/payments' },
      { label: 'Error Monitoring', to: '/admin/errors' },
      { label: 'Failed Sync Alerts', to: '/admin/alerts' },
    ],
  },
  {
    id: 'architecture-handover',
    label: 'Architecture & Handover',
    icon: Layers,
    to: '/admin/architecture',
    matchPrefixes: ['/admin/architecture', '/admin/handover'],
    tabs: [
      { label: 'Technical Architecture', to: '/admin/architecture' },
      { label: 'Testing & Handover', to: '/admin/handover' },
    ],
  },
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <WorkspaceShell
      workspaceTitle="Admin Operations"
      workspaceSubtitle="API Monitoring & Handover"
      switchAction={{ label: 'Switch to Patient Portal', to: '/portal' }}
      sections={ADMIN_SECTIONS}
    >
      {children}
    </WorkspaceShell>
  );
}
