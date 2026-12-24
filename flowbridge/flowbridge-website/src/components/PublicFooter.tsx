import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useAppContext } from '../context/AppContext';

export function PublicFooter() {
  const { setCookieModalOpen } = useAppContext();

  return (
    <footer className="bg-[#181716] text-[#B8AFA8]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="max-w-xs text-xs leading-relaxed text-[#9C928B]">
              A structured European digital pipeline for collecting customer applications,
              previewing authorized integrations, and organizing Wise and PayPal payments.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5EFEA] mb-3">Solutions</h3>
            <ul className="space-y-2 text-xs text-[#9C928B]">
              <li>
                <Link to="/apply" className="hover:text-white transition-colors">
                  Smart Intake Forms
                </Link>
              </li>
              <li>
                <Link to="/status/FB-2026-8941" className="hover:text-white transition-colors">
                  Status Tracking
                </Link>
              </li>
              <li>
                <Link to="/payments/preview" className="hover:text-white transition-colors">
                  Payment Preview
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5EFEA] mb-3">Company</h3>
            <ul className="space-y-2 text-xs text-[#9C928B]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Desk
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5EFEA] mb-3">Resources</h3>
            <ul className="space-y-2 text-xs text-[#9C928B]">
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Customer Portal
                </Link>
              </li>
              <li>
                <Link to="/admin/integrations" className="hover:text-white transition-colors">
                  Field Mapping
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5EFEA] mb-3">Legal</h3>
            <ul className="space-y-2 text-xs text-[#9C928B]">
              <li>
                <Link to="/legal/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy-requests" className="hover:text-white transition-colors">
                  GDPR Center
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#8E847D]">
          <p>© 2027 FLOWBRIDGE. All rights reserved. Prototype using sample data only.</p>
          <p>Sample legal policies require review by qualified counsel before production use.</p>
        </div>
      </div>
    </footer>
  );
}
