import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, GitBranch } from 'lucide-react';
import { APP_CONFIG } from '@/config';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 text-xs font-medium text-slate-600">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              Secure Workflow Architecture
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-teal-600" />
              OAuth 2.0 Integration Pattern
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="h-4 w-4 text-indigo-600" />
              Stripe Sandbox Simulation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GitBranch className="h-4 w-4 text-teal-600" />
              HL7 / FHIR API Ready
            </span>
          </div>

          <span className="text-slate-500">
            Prototype demonstration · Fictional clinical data only
          </span>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            <Link to="/architecture" className="hover:text-[#0B1F3A]">
              About & Architecture
            </Link>
            <Link to="/portal/doctors" className="hover:text-[#0B1F3A]">
              Providers
            </Link>
            <Link to="/portal/intake" className="hover:text-[#0B1F3A]">
              Privacy & Consent
            </Link>
            <Link to="/portal" className="hover:text-[#0B1F3A]">
              Patient Portal
            </Link>
            <Link to="/admin" className="hover:text-[#0B1F3A]">
              Admin Console
            </Link>
            <Link to="/admin/handover" className="hover:text-[#0B1F3A]">
              Handover & Terms
            </Link>
            <a
              href="mailto:architecture@medsync-prototype.example"
              className="hover:text-[#0B1F3A]"
            >
              Contact
            </a>
          </nav>

          <p className="text-xs text-slate-500">
            © 2026 {APP_CONFIG.legalEntity}. All rights reserved.
          </p>
        </div>

        <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
          {APP_CONFIG.prototypeNotice}
        </p>
      </div>
    </footer>
  );
}
