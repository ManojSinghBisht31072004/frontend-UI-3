import { Link } from 'react-router-dom';
import { APP_CONFIG } from '@/config';

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-800 bg-[#070B14] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <img
                src="/images/logo-crestline.svg"
                alt="Crestline logo"
                className="h-7 w-7"
              />
              <span className="font-display text-lg font-bold tracking-tight">Crestline</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Quantitative underwriting, renovation scoping, and neighborhood trend intelligence built for US residential real estate investors and operators.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              {APP_CONFIG.sampleDataNotice}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/properties" className="hover:text-white transition-colors">
                  Property Discovery
                </Link>
              </li>
              <li>
                <Link to="/app/analysis" className="hover:text-white transition-colors">
                  AI Deal Analysis
                </Link>
              </li>
              <li>
                <Link to="/app/analysis?tab=renovation" className="hover:text-white transition-colors">
                  Renovation Estimator
                </Link>
              </li>
              <li>
                <Link to="/app/market-insights" className="hover:text-white transition-colors">
                  Market Insights
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Account</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition-colors">
                  Create Investor Account
                </Link>
              </li>
              <li>
                <Link to="/app" className="hover:text-white transition-colors">
                  Investor Dashboard
                </Link>
              </li>
              <li>
                <Link to="/app/settings" className="hover:text-white transition-colors">
                  Data & Integration Status
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Crestline Real Estate Analytics. Illustrative SaaS Prototype.</p>
          <p>Not licensed financial, tax, or contractor advice. Verify all deal inputs independently.</p>
        </div>
      </div>
    </footer>
  );
}
