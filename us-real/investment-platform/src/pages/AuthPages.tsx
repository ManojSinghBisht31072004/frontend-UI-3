import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { PublicNavbar } from '@/components/PublicNavbar';
import { PublicFooter } from '@/components/PublicFooter';
import { useAuth } from '@/hooks/useAuth';
import { APP_CONFIG } from '@/config';
import { InvestorUser } from '@/types/investment';

export function LoginPage() {
  const [email, setEmail] = useState('alex.morgan@crestline-demo.io');
  const [password, setPassword] = useState('demo-investor-2026');
  const [error, setError] = useState('');
  const { signIn, supabaseReady } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = (location.state as { from?: string } | null)?.from || '/app';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    signIn(email);
    navigate(redirectTo, { replace: true });
  };

  const handleQuickDemo = () => {
    signIn('alex.morgan@crestline-demo.io', 'Alex Morgan');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />
      <main className="flex-1 flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7">
          <div className="text-xs font-semibold text-[#D99B16]">Investor Workspace Access</div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">Sign in to Crestline</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Access your saved properties, underwriting analyses, and market watchlists.
          </p>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
            <Info className="h-4 w-4 text-[#D99B16] shrink-0 mt-0.5" />
            <span>
              {supabaseReady
                ? 'Supabase authentication environment detected.'
                : APP_CONFIG.authNotice}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Sign In
              <ArrowRight className="h-4 w-4 text-[#F5B731]" />
            </button>
          </form>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Continue with Demo Investor Session
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-slate-600">
            New to Crestline?{' '}
            <Link to="/signup" className="font-semibold text-[#0B1120] hover:text-[#D99B16]">
              Create an investor profile
            </Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

export function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [strategy, setStrategy] = useState<InvestorUser['strategy']>('Buy & Hold');
  const [marketsInput, setMarketsInput] = useState('Charlotte, NC; Columbus, OH');
  const [error, setError] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Choose a password with at least 6 characters.');
      return;
    }
    setError('');
    const targetMarkets = marketsInput
      .split(/[;,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    signUp({
      name,
      email,
      strategy,
      targetMarkets,
    });
    navigate('/app', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />
      <main className="flex-1 flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7">
          <div className="text-xs font-semibold text-[#D99B16]">Create Investor Account</div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">Get Started Free</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Configure your primary strategy and target US markets to open the investor dashboard.
          </p>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
            <Info className="h-4 w-4 text-[#D99B16] shrink-0 mt-0.5" />
            <span>{APP_CONFIG.authNotice}</span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signup-name" className="block text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                placeholder="Jordan Taylor"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="jordan@firm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-strategy" className="block text-xs font-semibold text-slate-700">
                  Primary Strategy
                </label>
                <select
                  id="signup-strategy"
                  value={strategy}
                  onChange={(e) => setStrategy(e.target.value as InvestorUser['strategy'])}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
                >
                  <option value="Buy & Hold">Buy & Hold</option>
                  <option value="BRRRR">BRRRR</option>
                  <option value="Fix & Flip">Fix & Flip</option>
                  <option value="Multi-Family">Multi-Family</option>
                </select>
              </div>
              <div>
                <label htmlFor="signup-markets" className="block text-xs font-semibold text-slate-700">
                  Target Markets
                </label>
                <input
                  id="signup-markets"
                  type="text"
                  value={marketsInput}
                  onChange={(e) => setMarketsInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-[#0B1120] focus:outline-none"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5B731] px-4 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846]"
            >
              Create Account & Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600">
            Already have a session?{' '}
            <Link to="/login" className="font-semibold text-[#0B1120] hover:text-[#D99B16]">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
