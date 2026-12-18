import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Globe,
  Menu,
  Truck,
  Workflow,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'overview' | 'documents' | 'shipments'>('overview');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoEmail, setDemoEmail] = useState('');
  const [demoCompany, setDemoCompany] = useState('');
  const [demoVolume, setDemoVolume] = useState('500–2,500 shipments / month');

  const handleBookDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim() || !demoCompany.trim()) return;
    setDemoSubmitted(true);
  };

  const resetDemoModal = () => {
    setDemoModalOpen(false);
    setDemoSubmitted(false);
    setDemoEmail('');
    setDemoCompany('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#172033]">
      {/* Sticky Minimal Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#E8EAF0] bg-[#FAFAF8]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[#172033] whitespace-nowrap shrink-0"
          >
            <img
              src="/images/cargoflow-logo.svg"
              alt="CargoFlow AI"
              className="h-6 w-6 rounded"
            />
            <span>{APP_CONFIG.appName}</span>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B]">
            <a href="#product" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Product
            </a>
            <a href="#solutions" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Solutions
            </a>
            <a href="#integrations" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Integrations
            </a>
            <a href="#resources" className="hover:text-[#172033] transition-colors whitespace-nowrap shrink-0">
              Resources
            </a>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/overview')}
              className="text-sm font-medium text-[#172033] hover:text-[#315EFB] transition-colors whitespace-nowrap cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="rounded-md bg-[#315EFB] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#244EDB] transition-colors whitespace-nowrap cursor-pointer"
            >
              Get a demo
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="md:hidden rounded-md p-2 text-[#64748B] hover:bg-white hover:text-[#172033]"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-[#E8EAF0] bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-[#64748B]">
              <a href="#product" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-[#172033]">
                Product
              </a>
              <a href="#solutions" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-[#172033]">
                Solutions
              </a>
              <a href="#integrations" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-[#172033]">
                Integrations
              </a>
              <a href="#resources" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-[#172033]">
                Resources
              </a>
            </div>
            <div className="pt-3 border-t border-[#E8EAF0] flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/overview')}
                className="flex-1 rounded-md border border-[#E8EAF0] bg-white px-3 py-2 text-sm font-medium text-[#172033]"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setDemoModalOpen(true);
                }}
                className="flex-1 rounded-md bg-[#315EFB] px-3 py-2 text-sm font-medium text-white"
              >
                Get a demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with Dark Logistics Background */}
      <section className="relative overflow-hidden bg-[#FAFAF8]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] sm:h-[620px] bg-[#111827] overflow-hidden">
          <img
            src="/src/assets/images/hero_dark_logistics_1797574615856.jpg"
            alt="Container port terminal at dusk"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#172033]/75 to-[#172033]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/30 via-transparent to-[#111827]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
              LOGISTICS OPERATIONS PLATFORM
            </p>
            <h1 className="mt-4 text-4xl sm:text-[52px] font-semibold tracking-[-0.03em] text-white leading-[1.08] text-balance">
              Less manual work.
              <br />
              More control over logistics.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Automate document processing, connect your operations, and keep every shipment moving — all from one workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md bg-[#315EFB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#244EDB] transition-colors cursor-pointer"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/overview')}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <span>Explore the Platform</span>
              </button>
            </div>
          </div>

          {/* Product Centerpiece UI Mockup */}
          <div className="mt-14 rounded-lg border border-[#E8EAF0] bg-white shadow-[0_16px_44px_-18px_rgba(15,23,42,0.28)] overflow-hidden">
          {/* App Window Bar */}
          <div className="flex items-center justify-between border-b border-[#E8EAF0] bg-[#FAFAF8] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="ml-3 text-xs font-mono text-[#64748B]">
                app.cargoflow-demo.io/overview
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#64748B]">
              Product Preview (Sample Data)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Compact Mock Sidebar */}
            <div className="hidden lg:block lg:col-span-3 border-r border-[#E8EAF0] bg-[#FAFAF8] p-4 space-y-1">
              <div className="px-2.5 py-2 text-xs font-semibold text-[#172033] mb-2">
                CargoFlow AI
              </div>
              {[
                { label: 'Overview', active: true },
                { label: 'Documents', active: false },
                { label: 'Shipments', active: false },
                { label: 'Automations', active: false },
                { label: 'Workflow Builder', active: false },
                { label: 'Activity', active: false },
              ].map((nav) => (
                <div
                  key={nav.label}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                    nav.active
                      ? 'bg-white text-[#172033] border border-[#E8EAF0]'
                      : 'text-[#64748B]'
                  }`}
                >
                  {nav.label}
                </div>
              ))}
            </div>

            {/* Product Workspace View */}
            <div className="lg:col-span-9 p-5 sm:p-6 bg-white space-y-5">
              {/* Mini Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Total shipments', val: '1,284' },
                  { label: 'Documents processed', val: '3,842' },
                  { label: 'Pending approvals', val: '26' },
                  { label: 'Success rate', val: '96.8%' },
                ].map((m) => (
                  <div key={m.label} className="rounded-md border border-[#E8EAF0] px-3.5 py-3">
                    <p className="text-[11px] text-[#64748B]">{m.label}</p>
                    <p className="mt-1 text-lg font-semibold text-[#172033] tabular-nums">
                      {m.val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Split Table + Activity */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7 rounded-md border border-[#E8EAF0] overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-[#E8EAF0] bg-[#FAFAF8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#172033]">Active Shipments</span>
                    <span className="text-[11px] text-[#64748B]">Updated 2m ago</span>
                  </div>
                  <div className="divide-y divide-[#E8EAF0] text-xs">
                    {[
                      { ref: 'SF-1001', cust: 'Global Trade Co.', route: 'NYC → LON', status: 'In Transit', color: 'text-[#315EFB]' },
                      { ref: 'SF-1002', cust: 'Acme Corp', route: 'LAX → DXB', status: 'Delivered', color: 'text-emerald-700' },
                      { ref: 'SF-1003', cust: 'Tech Solutions', route: 'SIN → LON', status: 'Delayed', color: 'text-amber-700' },
                      { ref: 'SF-1004', cust: 'Nordic MedTech', route: 'HAM → GOT', status: 'Review Needed', color: 'text-red-700' },
                    ].map((row) => (
                      <div key={row.ref} className="grid grid-cols-4 items-center px-3.5 py-2.5">
                        <span className="font-mono font-medium text-[#172033] tabular-nums">{row.ref}</span>
                        <span className="text-[#172033] truncate pr-2">{row.cust}</span>
                        <span className="font-mono text-[#64748B]">{row.route}</span>
                        <span className={`text-right font-medium ${row.color}`}>{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 rounded-md border border-[#E8EAF0] overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-[#E8EAF0] bg-[#FAFAF8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#172033]">Document Extraction</span>
                    <span className="text-[11px] text-emerald-700 font-medium">96% avg</span>
                  </div>
                  <div className="divide-y divide-[#E8EAF0] text-xs">
                    {[
                      { doc: 'INV-2026-8841.pdf', type: 'Commercial Invoice', state: 'Needs review' },
                      { doc: 'MAEU-904821-BOL.png', type: 'Bill of Lading', state: 'Needs review' },
                      { doc: 'AWB-176-582910.pdf', type: 'Air Waybill', state: 'Approved' },
                      { doc: 'POD-2026-4419.jpg', type: 'Proof of Delivery', state: 'Approved' },
                    ].map((item) => (
                      <div key={item.doc} className="flex items-center justify-between px-3.5 py-2.5 gap-2">
                        <div className="min-w-0">
                          <p className="font-mono text-[#172033] truncate">{item.doc}</p>
                          <p className="text-[11px] text-[#64748B]">{item.type}</p>
                        </div>
                        <span className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">
                          {item.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* A. Trusted Operations (Clearly marked as example placeholders) */}
      <section className="border-y border-[#E8EAF0] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-xs font-medium text-[#64748B]">
            Built for freight forwarders, customs brokers, and global supply chain teams (example organizations)
          </p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center text-center">
            {[
              'Nordic Freight (Example)',
              'Meridian Maritime (Example)',
              'Vanguard Air (Example)',
              'Atlas Customs (Example)',
              'Harborline Ops (Example)',
            ].map((logo) => (
              <div
                key={logo}
                className="text-xs sm:text-sm font-semibold tracking-tight text-slate-400"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. The Problem */}
      <section id="solutions" className="mx-auto max-w-6xl px-4 sm:px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            THE PROBLEM
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#172033] text-balance">
            Logistics work shouldn&apos;t mean endless paperwork.
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Operations teams still spend hours copying fields across PDFs, email threads, and disconnected freight systems.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border border-[#E8EAF0] rounded-lg bg-white divide-y md:divide-y-0 md:divide-x divide-[#E8EAF0]">
          {[
            {
              num: '01',
              title: 'Manual document entry',
              body: 'Commercial invoices, bills of lading, and air waybills arrive in inconsistent formats that require tedious re-keying and error checking.',
            },
            {
              num: '02',
              title: 'Disconnected systems',
              body: 'OCR scripts, spreadsheets, ERP databases, and carrier updates operate in silos without a unified audit trail.',
            },
            {
              num: '03',
              title: 'Delayed operational updates',
              body: 'Missing customs paperwork and shipment delays are caught hours too late, creating preventable demurrage and customer friction.',
            },
          ].map((item) => (
            <div key={item.num} className="p-7 space-y-3">
              <span className="font-mono text-xs font-medium text-[#64748B]">{item.num}</span>
              <h3 className="text-base font-semibold text-[#172033]">{item.title}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Product Capabilities */}
      <section id="product" className="border-t border-[#E8EAF0] bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-24">
          {/* 1. Document Intelligence */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#315EFB]">
                01 · DOCUMENT INTELLIGENCE
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
                Extract and validate shipping documents in seconds.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Process invoices, BOLs, AWBs and PODs with AI-assisted extraction and validation. Low-confidence or missing fields are highlighted immediately for operator review.
              </p>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315EFB] hover:underline cursor-pointer"
              >
                <span>Try Document Processing</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[#E8EAF0] bg-[#FAFAF8] p-5">
              <div className="rounded-md border border-[#E8EAF0] bg-white overflow-hidden">
                <div className="px-4 py-3 border-b border-[#E8EAF0] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#172033]">
                    INV-2026-8841 · Commercial Invoice
                  </span>
                  <span className="text-xs font-medium text-amber-700">1 field flagged</span>
                </div>
                <div className="divide-y divide-[#E8EAF0] text-xs">
                  {[
                    { field: 'Document Number', value: 'INV-2026-8841', conf: '99%', warn: false },
                    { field: 'Shipper', value: 'Shenzhen Precision Electronics', conf: '97%', warn: false },
                    { field: 'Consignee', value: 'Global Trade Co. UK Ltd', conf: '98%', warn: false },
                    { field: 'Total Amount', value: '48,200.00 USD', conf: '76%', warn: true },
                  ].map((f) => (
                    <div key={f.field} className="grid grid-cols-12 items-center px-4 py-2.5 gap-2">
                      <span className="col-span-4 text-[#64748B]">{f.field}</span>
                      <span className="col-span-6 font-medium text-[#172033]">{f.value}</span>
                      <span
                        className={`col-span-2 text-right font-mono tabular-nums ${
                          f.warn ? 'text-amber-700 font-semibold' : 'text-emerald-700'
                        }`}
                      >
                        {f.conf}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Workflow Automation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1 rounded-lg border border-[#E8EAF0] bg-[#FAFAF8] p-5">
              <div className="rounded-md border border-[#E8EAF0] bg-white p-5">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E8EAF0]">
                  <span className="text-xs font-semibold text-[#172033]">
                    Invoice & Customs Approval Flow
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">6 steps</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    '1. Document received',
                    '2. AI extraction',
                    '3. Validation',
                    '4. Approval',
                    '5. Database update',
                    '6. Notification',
                  ].map((step, i) => (
                    <div
                      key={step}
                      className={`rounded-md border px-3 py-2.5 text-xs font-medium ${
                        i === 2
                          ? 'border-[#315EFB] bg-[#315EFB]/5 text-[#315EFB]'
                          : 'border-[#E8EAF0] bg-[#FAFAF8] text-[#172033]'
                      }`}
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#315EFB]">
                02 · WORKFLOW AUTOMATION
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
                Turn repetitive handoffs into reliable workflows.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Connect repetitive operational tasks into reliable automated workflows — from document ingestion and validation rules to human approvals and database sync.
              </p>
              <button
                type="button"
                onClick={() => navigate('/workflows')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315EFB] hover:underline cursor-pointer"
              >
                <span>Open Workflow Builder</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 3. Shipment Visibility */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#315EFB]">
                03 · SHIPMENT VISIBILITY
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
                Every shipment, document, and exception in one view.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Keep shipment information, documents and exceptions organized in one place so teams resolve holds before cargo reaches port.
              </p>
              <button
                type="button"
                onClick={() => navigate('/shipments')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315EFB] hover:underline cursor-pointer"
              >
                <span>View Shipments Workspace</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[#E8EAF0] bg-[#FAFAF8] p-5">
              <div className="rounded-md border border-[#E8EAF0] bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#172033]">SF-1001</p>
                    <p className="text-xs text-[#64748B]">Global Trade Co. · Maersk Line</p>
                  </div>
                  <span className="text-xs font-medium text-[#315EFB]">In Transit · 74%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-[#315EFB] w-3/4" />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="rounded border border-[#E8EAF0] p-2.5">
                    <p className="text-[#64748B]">Linked Documents</p>
                    <p className="mt-0.5 font-medium text-[#172033]">Invoice + Ocean B/L</p>
                  </div>
                  <div className="rounded border border-[#E8EAF0] p-2.5">
                    <p className="text-[#64748B]">Open Exception</p>
                    <p className="mt-0.5 font-medium text-amber-700">Port code verification</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Product Interface Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              WORKSPACE PREVIEW
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Software designed for daily operations.
            </h2>
          </div>

          <div className="inline-flex items-center rounded-md border border-[#E8EAF0] bg-white p-1 self-start">
            {(['overview', 'documents', 'shipments'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPreviewTab(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer ${
                  previewTab === tab
                    ? 'bg-[#172033] text-white'
                    : 'text-[#64748B] hover:text-[#172033]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E8EAF0] bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#E8EAF0] bg-[#FAFAF8] px-4 py-2.5">
            <span className="text-xs font-mono text-[#64748B]">
              cargoflow-demo / {previewTab}
            </span>
            <button
              type="button"
              onClick={() => navigate(`/${previewTab}`)}
              className="text-xs font-medium text-[#315EFB] hover:underline cursor-pointer"
            >
              Open live {previewTab} →
            </button>
          </div>

          <div className="p-6">
            {previewTab === 'overview' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-md border border-[#E8EAF0] p-4">
                  <p className="text-xs text-[#64748B]">Automation Success Rate</p>
                  <p className="mt-1 text-2xl font-semibold text-[#172033] tabular-nums">96.8%</p>
                  <p className="mt-2 text-xs text-emerald-700">+2.1% vs prior 30 days</p>
                </div>
                <div className="rounded-md border border-[#E8EAF0] p-4">
                  <p className="text-xs text-[#64748B]">Pending Approvals</p>
                  <p className="mt-1 text-2xl font-semibold text-[#172033] tabular-nums">26</p>
                  <p className="mt-2 text-xs text-[#64748B]">Flagged for operator review</p>
                </div>
                <div className="rounded-md border border-[#E8EAF0] p-4">
                  <p className="text-xs text-[#64748B]">Documents Processed</p>
                  <p className="mt-1 text-2xl font-semibold text-[#172033] tabular-nums">3,842</p>
                  <p className="mt-2 text-xs text-[#64748B]">Invoices, BOLs, AWBs, PODs</p>
                </div>
              </div>
            )}

            {previewTab === 'documents' && (
              <div className="divide-y divide-[#E8EAF0] border border-[#E8EAF0] rounded-md text-xs">
                {[
                  { ref: 'INV-2026-8841', shp: 'SF-1001', type: 'Commercial Invoice', status: 'Needs Review' },
                  { ref: 'MAEU-904821-BOL', shp: 'SF-1001', type: 'Bill of Lading (BOL)', status: 'Needs Review' },
                  { ref: '176-58291044', shp: 'SF-1002', type: 'Air Waybill (AWB)', status: 'Approved' },
                ].map((d) => (
                  <div key={d.ref} className="grid grid-cols-4 px-4 py-3 items-center">
                    <span className="font-mono font-medium text-[#172033]">{d.ref}</span>
                    <span className="font-mono text-[#64748B]">{d.shp}</span>
                    <span className="text-[#172033]">{d.type}</span>
                    <span className="text-right font-medium text-[#64748B]">{d.status}</span>
                  </div>
                ))}
              </div>
            )}

            {previewTab === 'shipments' && (
              <div className="divide-y divide-[#E8EAF0] border border-[#E8EAF0] rounded-md text-xs">
                {[
                  { ref: 'SF-1001', customer: 'Global Trade Co.', route: 'New York → London', eta: '2026-04-28', status: 'In Transit' },
                  { ref: 'SF-1002', customer: 'Acme Corp', route: 'Los Angeles → Dubai', eta: '2026-04-26', status: 'Delivered' },
                  { ref: 'SF-1003', customer: 'Tech Solutions', route: 'Singapore → London', eta: '2026-04-27', status: 'Delayed' },
                ].map((s) => (
                  <div key={s.ref} className="grid grid-cols-5 px-4 py-3 items-center">
                    <span className="font-mono font-medium text-[#172033]">{s.ref}</span>
                    <span className="text-[#172033]">{s.customer}</span>
                    <span className="text-[#64748B]">{s.route}</span>
                    <span className="font-mono text-[#64748B] tabular-nums">{s.eta}</span>
                    <span className="text-right font-medium text-[#172033]">{s.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* E. How It Works */}
      <section id="resources" className="border-t border-[#E8EAF0] bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Operational clarity in three steps.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Connect your systems.',
                desc: 'Route incoming emails, portal PDFs, PostgreSQL tables, and carrier webhooks into a single ingestion layer.',
              },
              {
                step: '02',
                title: 'Automate repetitive work.',
                desc: 'Classify shipping documents, extract structured fields, validate tolerances, and route exceptions for quick approval.',
              },
              {
                step: '03',
                title: 'Monitor everything from one workspace.',
                desc: 'Track shipment milestones, audit automation runs, and answer operations questions using live workspace context.',
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-[#E8EAF0] pt-5 space-y-2.5">
                <span className="font-mono text-xs font-medium text-[#315EFB]">{item.step}</span>
                <h3 className="text-base font-semibold text-[#172033]">{item.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Integrations */}
      <section id="integrations" className="border-t border-[#E8EAF0] bg-[#FAFAF8] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              INTEGRATIONS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Designed to fit your existing stack.
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Available integration options — configure endpoints and credentials in Settings when connecting production infrastructure.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'OpenAI', role: 'Structured extraction & operations queries', icon: FileText },
              { name: 'n8n', role: 'Webhook-driven workflow orchestration', icon: Workflow },
              { name: 'Python APIs', role: 'FastAPI OCR & PDF layout parsing', icon: Cpu },
              { name: 'PostgreSQL', role: 'Relational operational system of record', icon: Database },
              { name: 'External Logistics Systems', role: 'Carrier AIS, EDI, and TMS tracking APIs', icon: Globe },
              { name: 'Custom REST Webhooks', role: 'ERP, customs broker, and email alerts', icon: GitBranch },
            ].map((int) => {
              const Icon = int.icon;
              return (
                <div
                  key={int.name}
                  className="rounded-lg border border-[#E8EAF0] bg-white p-5 flex items-start gap-3.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E8EAF0] bg-[#FAFAF8] text-[#172033] shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#172033]">{int.name}</p>
                    <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{int.role}</p>
                    <p className="mt-2 text-[11px] font-medium text-[#64748B]">
                      Optional integration
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Final CTA */}
      <section className="border-t border-[#E8EAF0] bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#172033]">
            Make your logistics operations work smarter.
          </h2>
          <p className="mt-3 text-base text-[#64748B] max-w-xl mx-auto">
            Explore the interactive prototype with sample shipping data or schedule a technical walkthrough.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="rounded-md bg-[#315EFB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#244EDB] transition-colors cursor-pointer"
            >
              Book a Demo
            </button>
            <button
              type="button"
              onClick={() => navigate('/overview')}
              className="rounded-md border border-[#E8EAF0] bg-white px-5 py-2.5 text-sm font-medium text-[#172033] hover:bg-[#FAFAF8] transition-colors cursor-pointer"
            >
              Open Demo Workspace
            </button>
          </div>
        </div>
      </section>

      {/* H. Minimal Footer */}
      <footer className="border-t border-[#E8EAF0] bg-[#FAFAF8] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#172033]">
              <Truck className="h-4 w-4 text-[#315EFB]" />
              <span>{APP_CONFIG.appName}</span>
            </div>
            <p className="text-xs text-[#64748B]">{APP_CONFIG.appTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#64748B]">
            <Link to="/overview" className="hover:text-[#172033]">
              Dashboard
            </Link>
            <Link to="/documents" className="hover:text-[#172033]">
              Document Processing
            </Link>
            <Link to="/shipments" className="hover:text-[#172033]">
              Shipments
            </Link>
            <Link to="/workflows" className="hover:text-[#172033]">
              Workflow Builder
            </Link>
            <Link to="/settings" className="hover:text-[#172033]">
              Integrations
            </Link>
          </div>

          <div className="text-xs text-[#64748B] md:text-right">
            <p>Contact (Placeholder): hello@cargoflow-example.io</p>
            <p className="mt-0.5">San Francisco · Rotterdam</p>
          </div>
        </div>
      </footer>

      {/* Demo Booking Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/40 p-4">
          <div className="w-full max-w-md rounded-lg border border-[#E8EAF0] bg-white shadow-xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E8EAF0] px-5 py-4">
              <div>
                <h3 className="text-base font-semibold text-[#172033]">Book a Demo</h3>
                <p className="text-xs text-[#64748B]">
                  Prototype walkthrough & architecture discussion
                </p>
              </div>
              <button
                type="button"
                onClick={resetDemoModal}
                aria-label="Close modal"
                className="rounded p-1 text-[#64748B] hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {demoSubmitted ? (
              <div className="p-6 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#172033]">
                    Demo request noted (Prototype)
                  </h4>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Thank you, {demoCompany}. In a live deployment this form submits to your CRM webhook. You can explore the interactive platform immediately below.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoModal();
                      navigate('/overview');
                    }}
                    className="flex-1 rounded-md bg-[#315EFB] px-4 py-2 text-xs font-medium text-white hover:bg-[#244EDB] cursor-pointer"
                  >
                    Enter Demo Workspace
                  </button>
                  <button
                    type="button"
                    onClick={resetDemoModal}
                    className="rounded-md border border-[#E8EAF0] px-4 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookDemoSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#172033] mb-1">
                    Work email
                  </label>
                  <input
                    type="email"
                    required
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-md border border-[#E8EAF0] px-3 py-2 text-sm text-[#172033] focus:border-[#315EFB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172033] mb-1">
                    Company name
                  </label>
                  <input
                    type="text"
                    required
                    value={demoCompany}
                    onChange={(e) => setDemoCompany(e.target.value)}
                    placeholder="Meridian Freight Forwarding"
                    className="w-full rounded-md border border-[#E8EAF0] px-3 py-2 text-sm text-[#172033] focus:border-[#315EFB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172033] mb-1">
                    Monthly shipment volume
                  </label>
                  <select
                    value={demoVolume}
                    onChange={(e) => setDemoVolume(e.target.value)}
                    className="w-full rounded-md border border-[#E8EAF0] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#315EFB] focus:outline-none"
                  >
                    <option>Under 500 shipments / month</option>
                    <option>500–2,500 shipments / month</option>
                    <option>2,500–10,000 shipments / month</option>
                    <option>10,000+ shipments / month</option>
                  </select>
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={resetDemoModal}
                    className="rounded-md border border-[#E8EAF0] px-3.5 py-2 text-xs font-medium text-[#64748B] hover:text-[#172033]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-[#315EFB] px-4 py-2 text-xs font-medium text-white hover:bg-[#244EDB] cursor-pointer"
                  >
                    Request Demo
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
