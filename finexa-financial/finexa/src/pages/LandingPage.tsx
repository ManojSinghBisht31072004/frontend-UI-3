import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Layers,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export function LandingPage() {
  const navigate = useNavigate();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    company: '',
    monthlyVolume: '$1M – $10M',
  });
  const [demoError, setDemoError] = useState('');

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.name.trim() || !demoForm.email.includes('@') || !demoForm.company.trim()) {
      setDemoError('Please enter your full name, valid work email, and company name.');
      return;
    }
    setDemoError('');
    setDemoSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <Link to="/" className="shrink-0 whitespace-nowrap focus-visible:outline-none">
            <img src="/images/finexa-logo.svg" alt="Finexa" className="h-7 w-auto" />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#capabilities" className="whitespace-nowrap shrink-0 hover:text-slate-900">
              Capabilities
            </a>
            <a href="#security" className="whitespace-nowrap shrink-0 hover:text-slate-900">
              Security
            </a>
            <Link to="/app/settings?tab=architecture" className="whitespace-nowrap shrink-0 hover:text-slate-900">
              Architecture
            </Link>
            <Link to="/login" className="whitespace-nowrap shrink-0 hover:text-slate-900">
              Log In
            </Link>
          </nav>

          <div className="shrink-0">
            <Button size="sm" onClick={() => navigate('/app/overview')}>
              <span>Open Console</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Split */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Enterprise Financial Operations
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl">
              Build, Manage &amp; Grow{' '}
              <span className="text-brand-600">Financial Operations.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              A secure, scalable operations console to orchestrate multi-rail payments, real-time
              treasury balances, compliance holds, and ledger audits in one unified workspace.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button size="md" onClick={() => navigate('/app/overview')}>
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setDemoSubmitted(false);
                  setDemoModalOpen(true);
                }}
              >
                <Calendar className="h-4 w-4" />
                <span>Book a Demo</span>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-brand-600" />
                  <span>Bank-Grade</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">OAuth 2.0 &amp; RBAC controls</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <Zap className="h-4 w-4 text-brand-600" />
                  <span>Real-Time</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">FedNow, ACH &amp; SWIFT</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <Layers className="h-4 w-4 text-brand-600" />
                  <span>Auditable</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">Full event timelines</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-100 via-indigo-50 to-sky-100 p-3 shadow-lg shadow-brand-600/10">
              <img
                src="/images/hero-console-preview.svg"
                alt="Finexa Operations Console Dashboard Preview"
                className="w-full rounded-xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rail Partners Strip */}
      <section className="border-y border-brand-100 bg-gradient-to-r from-brand-50/70 via-white to-sky-50/70 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
          <span className="text-xs font-semibold text-slate-600">
            Trusted across modern clearing &amp; cloud networks
          </span>
          <div className="flex flex-wrap items-center gap-7">
            <img src="/images/partners/logo-visa.svg" alt="Visa" className="h-6 w-auto" />
            <img src="/images/partners/logo-mastercard.svg" alt="Mastercard" className="h-6 w-auto" />
            <img src="/images/partners/logo-stripe.svg" alt="Stripe" className="h-6 w-auto" />
            <img src="/images/partners/logo-paypal.svg" alt="PayPal" className="h-6 w-auto" />
            <img src="/images/partners/logo-plaid.svg" alt="Plaid" className="h-6 w-auto" />
            <img src="/images/partners/logo-aws.svg" alt="AWS" className="h-6 w-auto" />
            <img src="/images/partners/logo-google-cloud.svg" alt="Google Cloud" className="h-6 w-auto" />
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Grid */}
      <section id="capabilities" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Everything your finance operations team needs
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Purpose-built modules for treasury reconciliation, payment rail routing, and role-based
            approval workflows.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-brand-500/30 bg-gradient-to-br from-brand-600 via-indigo-600 to-sky-600 p-6 text-white shadow-md shadow-brand-600/15 md:col-span-2">
            <p className="text-xs font-semibold text-brand-100">01. Multi-Rail Orchestration</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white">
              Unified Ledger Across FedNow, ACH, SWIFT &amp; SEPA
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Inspect every transaction with full API response diagnostics, correspondent timelines,
              automated velocity holds, and one-click retry for failed settlements.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 border-t border-white/20 pt-4 font-mono text-xs tabular-nums text-white">
              <span className="font-semibold text-emerald-200">$14.8M+ Daily Volume</span>
              <span className="text-white/50">·</span>
              <span className="font-semibold text-sky-100">99.98% Settlement SLA</span>
              <span className="text-white/50">·</span>
              <span className="font-semibold text-amber-200">&lt;150ms API Latency</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold text-brand-600">02. Compliance &amp; Risk</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
              Granular RBAC &amp; Audit Trails
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Enforce separation of duties between Administrators, Finance Managers, Analysts, and
              Read-only Viewers with session revocation and immutable event logs.
            </p>
            <Link
              to="/app/security"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              <span>Inspect Security Console</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Architecture Callout */}
      <section id="security" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-sidebar p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-200">
              <Lock className="h-4 w-4" />
              <span>Vue 3 + Pinia Production Architecture Blueprint Included</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
              Ready to explore the interactive operations console?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Review all 5 operational workspaces, inspect the Vue 3 / Pinia / Vitest architecture
              plan, or test role-based permissions directly in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button size="md" onClick={() => navigate('/app/overview')}>
              <span>Launch Console</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('/app/settings?tab=architecture')}
            >
              <span>View Architecture</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/images/finexa-logo.svg" alt="Finexa" className="h-5 w-auto" />
            <span>·</span>
            <span>© 2026 Finexa Operations Prototype. Fictional demonstration data only.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/app/overview" className="hover:text-slate-900">
              Console
            </Link>
            <Link to="/login" className="hover:text-slate-900">
              Auth Demo
            </Link>
            <Link to="/app/settings?tab=architecture" className="hover:text-slate-900">
              Architecture
            </Link>
          </div>
        </div>
      </footer>

      <Modal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        title="Schedule an Architecture & Product Demo"
        subtitle="Simulated lead capture demonstration — no external data is transmitted."
      >
        {demoSubmitted ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h3 className="font-display text-base font-semibold text-slate-900">
              Demo Request Recorded
            </h3>
            <p className="text-xs text-slate-600">
              Thank you, {demoForm.name}. A walkthrough invite for {demoForm.company} has been
              simulated for {demoForm.email}.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setDemoModalOpen(false)}>
                Close
              </Button>
              <Button size="sm" onClick={() => navigate('/app/overview')}>
                Explore Console Now
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDemoSubmit} className="space-y-4">
            {demoError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {demoError}
              </p>
            )}
            <div>
              <label className="block text-xs font-medium text-slate-700">Full Name</label>
              <input
                type="text"
                value={demoForm.name}
                onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                placeholder="Jordan Taylor"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Work Email</label>
              <input
                type="email"
                value={demoForm.email}
                onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                placeholder="jordan@company.com"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700">Company</label>
                <input
                  type="text"
                  value={demoForm.company}
                  onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                  placeholder="Acme Financial"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Monthly Volume</label>
                <select
                  value={demoForm.monthlyVolume}
                  onChange={(e) => setDemoForm({ ...demoForm, monthlyVolume: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                >
                  <option>$1M – $10M</option>
                  <option>$10M – $50M</option>
                  <option>$50M+</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" size="sm" type="button" onClick={() => setDemoModalOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" type="submit">
                Confirm Request
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
