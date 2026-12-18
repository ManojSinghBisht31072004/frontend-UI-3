import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RefreshCw } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SectionTabs } from '@/components/ui/SectionTabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ARCHITECTURE_LAYERS, INITIAL_TEST_SUITES } from '@/data/mockFinanceData';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { TestSuiteStat } from '@/types/finance';

export function PlatformSettingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { apiEndpoints, testApiEndpoint, pushToast, role } = useFinexaStore();

  const initialTab =
    (searchParams.get('tab') as 'organization' | 'api' | 'architecture' | 'testing') ||
    'organization';
  const [activeTab, setActiveTab] = useState<'organization' | 'api' | 'architecture' | 'testing'>(
    initialTab
  );

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'organization' || t === 'api' || t === 'architecture' || t === 'testing') {
      setActiveTab(t);
    }
  }, [searchParams]);

  const [orgForm, setOrgForm] = useState({
    orgName: 'Finexa Financial Operations Inc.',
    legalEntity: 'US-DE-994021',
    settlementCurrency: 'USD',
    timezone: 'America/New_York (UTC-05:00)',
    alertEmail: 'ops-alerts@finexa.example',
    notifyFailedTx: true,
    notifyVelocityHolds: true,
    requireDualApproval: true,
  });

  const [testSuites, setTestSuites] = useState<TestSuiteStat[]>(INITIAL_TEST_SUITES);
  const [isRunningTests, setIsRunningTests] = useState(false);

  const handleTabChange = (next: string) => {
    setActiveTab(next as typeof activeTab);
    setSearchParams({ tab: next });
  };

  const handleRunTestSimulation = () => {
    setIsRunningTests(true);
    setTimeout(() => {
      setTestSuites((prev) =>
        prev.map((s) => ({
          ...s,
          passed: s.totalTests,
          failed: 0,
          lastRun: 'Just now (Simulated)',
        }))
      );
      setIsRunningTests(false);
      pushToast('Illustrative Vitest + Playwright run completed (152/152 passed).', 'success');
    }, 600);
  };

  return (
    <div>
      <SectionTabs
        activeTab={activeTab}
        onChange={handleTabChange}
        tabs={[
          { id: 'organization', label: 'Organization & Roles' },
          { id: 'api', label: 'API Configuration', count: apiEndpoints.length },
          { id: 'architecture', label: 'Frontend Architecture' },
          { id: 'testing', label: 'Testing & QA' },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* TAB 1: ORGANIZATION & GENERAL SETTINGS */}
        {activeTab === 'organization' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                pushToast('Organization settings saved in local prototype state.', 'success');
              }}
              className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7"
            >
              <div>
                <h1 className="font-display text-lg font-semibold text-slate-900">
                  Organization Profile &amp; Governance Policies
                </h1>
                <p className="mt-0.5 text-xs text-slate-500">
                  Configure workspace defaults, notification preferences, and dual-approval thresholds.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Organization Name</label>
                  <input
                    type="text"
                    value={orgForm.orgName}
                    onChange={(e) => setOrgForm({ ...orgForm, orgName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Legal Entity ID</label>
                  <input
                    type="text"
                    value={orgForm.legalEntity}
                    onChange={(e) => setOrgForm({ ...orgForm, legalEntity: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Primary Reporting Currency
                  </label>
                  <select
                    value={orgForm.settlementCurrency}
                    onChange={(e) => setOrgForm({ ...orgForm, settlementCurrency: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Operations Alert Email
                  </label>
                  <input
                    type="email"
                    value={orgForm.alertEmail}
                    onChange={(e) => setOrgForm({ ...orgForm, alertEmail: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
                <label className="flex items-center justify-between gap-3">
                  <span className="font-medium text-slate-700">
                    Alert immediately on failed rail settlements
                  </span>
                  <input
                    type="checkbox"
                    checked={orgForm.notifyFailedTx}
                    onChange={(e) => setOrgForm({ ...orgForm, notifyFailedTx: e.target.checked })}
                    className="h-4 w-4 accent-brand-600"
                  />
                </label>
                <label className="flex items-center justify-between gap-3">
                  <span className="font-medium text-slate-700">
                    Notify Finance Managers on velocity threshold holds
                  </span>
                  <input
                    type="checkbox"
                    checked={orgForm.notifyVelocityHolds}
                    onChange={(e) =>
                      setOrgForm({ ...orgForm, notifyVelocityHolds: e.target.checked })
                    }
                    className="h-4 w-4 accent-brand-600"
                  />
                </label>
                <label className="flex items-center justify-between gap-3">
                  <span className="font-medium text-slate-700">
                    Require dual-control sign-off for transfers above $50,000
                  </span>
                  <input
                    type="checkbox"
                    checked={orgForm.requireDualApproval}
                    onChange={(e) =>
                      setOrgForm({ ...orgForm, requireDualApproval: e.target.checked })
                    }
                    className="h-4 w-4 accent-brand-600"
                  />
                </label>
              </div>

              <div className="flex justify-end">
                <Button type="submit" disabled={role === 'Read-only Viewer'}>
                  Save Preferences
                </Button>
              </div>
            </form>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Operations Team Directory
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Active operators assigned to Finexa Console roles.
              </p>
              <div className="mt-4 divide-y divide-slate-100">
                {[
                  { name: 'Manoj Kumar', role: 'Administrator', avatar: '/images/avatar-manoj.svg' },
                  { name: 'Elena Rostova', role: 'Finance Manager', avatar: '/images/avatar-elena.svg' },
                  { name: 'Marcus Chen', role: 'Operations Analyst', avatar: '/images/avatar-marcus.svg' },
                  { name: 'Priya Nair', role: 'Read-only Viewer', avatar: '/images/avatar-priya.svg' },
                ].map((member) => (
                  <div key={member.name} className="flex items-center justify-between py-3 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={member.avatar} alt={member.name} className="h-8 w-8 rounded-full" />
                      <div>
                        <p className="font-semibold text-slate-900">{member.name}</p>
                        <p className="text-slate-500">{member.role}</p>
                      </div>
                    </div>
                    <StatusBadge label="Active" tone="success" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: API CONFIGURATION */}
        {activeTab === 'api' && (
          <div className="space-y-4">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                REST API &amp; Webhook Configuration
              </h1>
              <p className="mt-0.5 text-sm text-slate-500">
                Simulated integration health states with placeholder endpoints — no secret keys are exposed.
              </p>
            </div>

            <div className="grid gap-4">
              {apiEndpoints.map((ep) => (
                <div
                  key={ep.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-base font-semibold text-slate-900">
                        {ep.label}
                      </h2>
                      <StatusBadge label={ep.status} />
                    </div>
                    <p className="font-mono text-xs text-slate-600">{ep.endpoint}</p>
                    <p className="text-xs text-slate-500">
                      Auth: <span className="font-medium text-slate-700">{ep.authMethod}</span> ·
                      Last 200 OK: <span className="font-mono">{ep.lastSuccessfulRequest}</span> ·
                      24h Errors: <span className="font-mono tabular-nums">{ep.errorCount24h}</span> ·
                      Latency: <span className="font-mono tabular-nums">{ep.avgLatencyMs} ms</span>
                    </p>
                  </div>

                  <Button variant="secondary" size="sm" onClick={() => testApiEndpoint(ep.id)}>
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Test Connection</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FRONTEND ARCHITECTURE BLUEPRINT (VUE 3 + PINIA) */}
        {activeTab === 'architecture' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                Proposed Production Stack
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
                Vue 3 + TypeScript + Pinia Frontend Architecture
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                While this interactive visual prototype runs on React 18 + Vite for rapid evaluation,
                the recommended production rewrite targets{' '}
                <strong className="text-slate-900">
                  Vue 3 Composition API, TypeScript, Pinia, Vue Router, Vite, and Tailwind CSS
                </strong>
                .
              </p>

              {/* Architecture Pipeline Diagram */}
              <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                {[
                  'Vue 3 Components',
                  'Pinia Stores',
                  'API Service Layer',
                  'REST / GraphQL APIs',
                  'Backend Services',
                  'Ledger Database',
                ].map((node, idx, arr) => (
                  <React.Fragment key={node}>
                    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900">
                      {node}
                    </div>
                    {idx < arr.length - 1 && (
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-600" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {ARCHITECTURE_LAYERS.map((item) => (
                <div key={item.layer} className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">{item.layer}</h2>
                  <p className="mt-1 font-mono text-xs text-brand-700">{item.tech}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.responsibility}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Engineering &amp; Performance Recommendations
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <li>
                    <strong className="text-slate-900">Code Splitting &amp; Lazy Loading:</strong>{' '}
                    Route-level dynamic imports via Vue Router (`() =&gt; import(...)`) to keep
                    initial console bundle under 120 KB gzipped.
                  </li>
                  <li>
                    <strong className="text-slate-900">Table Virtualization:</strong> Use virtual
                    scrolling (`@tanstack/vue-virtual`) for 10,000+ row transaction ledgers without
                    DOM frame drops.
                  </li>
                  <li>
                    <strong className="text-slate-900">API Caching &amp; Idempotency:</strong>{' '}
                    TanStack Vue Query for stale-while-revalidate caching plus UUID idempotency keys
                    on payment mutations.
                  </li>
                  <li>
                    <strong className="text-slate-900">Error Handling &amp; Accessibility:</strong>{' '}
                    Global `onErrorCaptured` boundaries, WCAG AA contrast, keyboard drawer traps, and
                    tabular numerals across all ledgers.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Phased Implementation Roadmap
                </h2>
                <div className="mt-4 space-y-3 text-xs">
                  {[
                    {
                      phase: 'Phase 1 · Weeks 1–2',
                      title: 'Design Tokens, UI Kit & App Shell',
                      detail: 'Tailwind token system, Vue Router RBAC guards, OAuth 2.0 session layer.',
                    },
                    {
                      phase: 'Phase 2 · Weeks 3–5',
                      title: 'Ledger, Payments & Transfer Modules',
                      detail: 'Pinia transaction stores, virtualized tables, payment validation & side drawers.',
                    },
                    {
                      phase: 'Phase 3 · Weeks 6–7',
                      title: 'Customers, Audit Logs & Observability',
                      detail: 'Customer 360 timelines, audit log search, Sentry error monitoring & Core Web Vitals.',
                    },
                    {
                      phase: 'Phase 4 · Week 8',
                      title: 'Hardening, E2E Suite & Cutover',
                      detail: 'Vitest + Playwright CI gates, WCAG audit, staged production rollout.',
                    },
                  ].map((step) => (
                    <div key={step.phase} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                      <p className="font-mono text-[11px] font-semibold text-brand-700">
                        {step.phase}
                      </p>
                      <p className="mt-0.5 font-semibold text-slate-900">{step.title}</p>
                      <p className="mt-0.5 text-slate-600">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TESTING & QA STRATEGY */}
        {activeTab === 'testing' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <h1 className="font-display text-xl font-bold text-slate-900">
                  Testing &amp; Code Quality Strategy (Illustrative Data)
                </h1>
                <p className="mt-1 text-xs text-slate-600">
                  Recommended quality pyramid combining <strong>Vitest</strong>,{' '}
                  <strong>Vue Test Utils</strong>, and <strong>Playwright / Cypress</strong>.
                </p>
              </div>
              <Button onClick={handleRunTestSimulation} disabled={isRunningTests}>
                <Play className="h-4 w-4" />
                <span>{isRunningTests ? 'Running Suites...' : 'Simulate Suite Run'}</span>
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {testSuites.map((suite) => (
                <div key={suite.id} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-brand-600">{suite.category}</p>
                      <h2 className="mt-1 font-display text-sm font-semibold text-slate-900">
                        {suite.suiteName}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {suite.passed}/{suite.totalTests}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Illustrative Coverage</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {suite.coveragePct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-brand-600"
                        style={{ width: `${suite.coveragePct}%` }}
                      />
                    </div>
                  </div>

                  <p className="mt-3 font-mono text-[11px] text-slate-500">
                    Duration: {suite.durationSec}s · Last run: {suite.lastRun}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
