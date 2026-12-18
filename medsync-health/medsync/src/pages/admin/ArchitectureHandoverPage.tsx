import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Globe,
  Lock,
  Play,
  Server,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AdminShell } from '@/pages/admin/AdminShell';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ARCHITECTURE_LAYERS, HANDOVER_CHECKLISTS } from '@/data/architectureData';
import { useApp } from '@/context/AppContext';

function ArchitectureContent() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
          Intended Production Technical Architecture
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Blueprint illustrating how the MedSync Health frontend prototype connects to production
          backend APIs, relational storage, scheduling/EHR providers, Stripe billing, OAuth 2.0, and
          operational monitoring. This prototype itself uses fictional data and is not HIPAA
          certified.
        </p>
      </div>

      {/* Clean Architecture Flow Diagram */}
      <div className="rounded-2xl border border-[#DCEAF5] bg-white p-6 sm:p-8">
        <h3 className="text-base font-bold text-[#0B1F3A]">System Connectivity Diagram</h3>

        <div className="mt-6 grid gap-4 lg:grid-cols-3 lg:items-center">
          {/* Left: Patient Website */}
          <div className="rounded-xl border border-[#DCEAF5] bg-[#F7FBFE] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
              <Globe className="h-4.5 w-4.5 text-[#0D9488]" />
              Patient Website &amp; Portal
            </div>
            <p className="mt-1 text-xs text-slate-600">
              React / TypeScript SPA · Validated intake forms · Booking &amp; billing UI
            </p>
          </div>

          {/* Center: Backend API -> Database */}
          <div className="space-y-3">
            <div className="rounded-xl border border-[#0D9488]/40 bg-[#EDF9F7] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                <Server className="h-4.5 w-4.5 text-[#0D9488]" />
                Backend API &amp; Webhook Engine
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Node.js / Laravel · Server validation · RBAC · OAuth token vault
              </p>
            </div>
            <div className="flex justify-center text-xs font-semibold text-slate-400">
              ↓ Encrypted Queries &amp; Audit Trail
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                <Database className="h-4.5 w-4.5 text-[#1E40AF]" />
                PostgreSQL / MySQL + Object Vault
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Patients · Appointments · Payments · Integration &amp; Audit logs
              </p>
            </div>
          </div>

          {/* Right: External Providers & Monitoring */}
          <div className="space-y-2.5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5">
              <p className="font-bold text-[#0B1F3A]">Backend API → Scheduling Provider</p>
              <p className="mt-0.5 text-slate-600">Epic, Cerner/Oracle Health, Zocdoc slot sync</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3.5">
              <p className="font-bold text-[#0B1F3A]">Backend API → Stripe Payments</p>
              <p className="mt-0.5 text-slate-600">Checkout sessions &amp; signed webhook events</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3.5">
              <p className="font-bold text-[#0B1F3A]">Backend API → Healthcare Records</p>
              <p className="mt-0.5 text-slate-600">HL7 FHIR R4 lab &amp; clinical summaries</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-950">
                Integration Services → Error Logging → Admin Alerts
              </p>
              <p className="mt-0.5 text-amber-900">
                Retry queues, HTTP diagnostics &amp; email alerts
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Layer Breakdown */}
      <div className="grid gap-5 md:grid-cols-2">
        {ARCHITECTURE_LAYERS.map((layer) => (
          <div key={layer.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-[#0B1F3A]">{layer.title}</h3>
            <p className="mt-1 font-mono text-xs text-[#0D9488]">{layer.stack}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {layer.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Security & Compliance Readiness */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A]">
              Security Architecture &amp; Compliance Path
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Production controls encompass HTTPS/TLS, encryption in transit and at rest, RBAC,
              immutable audit logging, signed file URLs, session timeouts, and cloud secret
              management. Before handling real patient health information, the production
              implementation must undergo an independent HIPAA security review and establish
              Business Associate Agreements (BAAs) with cloud, EHR, and email vendors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PublicArchitecturePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FD]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="text-sm font-semibold text-[#0D9488] hover:underline">
            ← Back to MedSync Health Home
          </Link>
          <div className="flex gap-2.5">
            <Link
              to="/portal"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
            >
              Open Patient Portal
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#133157]"
            >
              Admin Console
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <ArchitectureContent />
      </main>
      <SiteFooter />
    </div>
  );
}

export function AdminArchitecturePage() {
  return (
    <AdminShell>
      <ArchitectureContent />
    </AdminShell>
  );
}

export function AdminHandoverPage() {
  const { testCases, runHandoverTestCase } = useApp();
  const [checklists, setChecklists] = useState(HANDOVER_CHECKLISTS);

  const toggleChecklistItem = (groupIndex: number, itemIndex: number) => {
    setChecklists((prev) =>
      prev.map((group, gIdx) =>
        gIdx !== groupIndex
          ? group
          : {
              ...group,
              items: group.items.map((item, iIdx) =>
                iIdx === itemIndex ? { ...item, done: !item.done } : item
              ),
            }
      )
    );
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            Admin Testing &amp; Project Handover
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Client handover checklists, environment readiness, and sample verification test cases.
          </p>
        </div>

        {/* Checklists */}
        <div className="grid gap-5 lg:grid-cols-2">
          {checklists.map((group, gIdx) => (
            <div key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#0B1F3A]">{group.title}</h3>
              <div className="mt-4 space-y-3">
                {group.items.map((item, iIdx) => (
                  <label
                    key={item.label}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 p-3 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleChecklistItem(gIdx, iIdx)}
                      className="mt-0.5 h-4 w-4 accent-[#0D9488]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">{item.label}</p>
                      <p className="text-xs text-slate-600">{item.detail}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sample Test Cases */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A]">
                Sample Verification Test Cases (Demo QA)
              </h3>
              <p className="text-xs text-slate-500">
                Click Run Check on any failed or pending test case to verify recovery.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6B61]">
              <ShieldCheck className="h-4 w-4" />
              {testCases.filter((t) => t.status === 'Pass').length} / {testCases.length} Passing
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">ID</th>
                  <th className="py-2.5 pr-4 font-semibold">Scenario</th>
                  <th className="py-2.5 pr-4 font-semibold">Area</th>
                  <th className="py-2.5 pr-4 font-semibold">Result</th>
                  <th className="py-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {testCases.map((tc) => (
                  <tr key={tc.id}>
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#0B1F3A]">
                      {tc.id}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0B1F3A]">{tc.name}</p>
                      <p className="text-xs text-slate-500">{tc.expectedOutcome}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">{tc.area}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          tc.status === 'Pass' ? 'text-[#0B6B61]' : 'text-red-600'
                        }`}
                      >
                        {tc.status === 'Pass' ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        {tc.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => runHandoverTestCase(tc.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <Play className="h-3 w-3 text-[#0D9488]" />
                        Run Check
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
