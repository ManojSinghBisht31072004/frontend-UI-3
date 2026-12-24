import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { useAppContext } from '../context/AppContext';
import { isValidEmail } from '../utils/formatters';

export function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const [email, setEmail] = useState('elena.rostova@rostova-advisory.eu');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    showToast(role === 'admin' ? 'Signed in to Admin Console (demo).' : 'Signed in to Customer Portal (demo).');
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-14 sm:px-6">
        <div className="w-full max-w-md rounded-xl border border-[#E7DBD1] bg-white p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl font-bold text-[#1F1A17]">Sign in to FLOWBRIDGE</h1>
          <p className="mt-1.5 text-sm text-[#66584F]">
            Choose a prototype workspace to preview customer tracking or admin operations.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-md bg-[#F6ECE4] p-1">
            <button
              type="button"
              onClick={() => {
                setRole('customer');
                setEmail('elena.rostova@rostova-advisory.eu');
              }}
              className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
                role === 'customer'
                  ? 'bg-white text-[#1F1A17] shadow-xs'
                  : 'text-[#66584F] hover:text-[#1F1A17]'
              }`}
            >
              Applicant Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setRole('admin');
                setEmail('ops@flowbridge-demo.eu');
              }}
              className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
                role === 'admin'
                  ? 'bg-white text-[#1F1A17] shadow-xs'
                  : 'text-[#66584F] hover:text-[#1F1A17]'
              }`}
            >
              Admin Console
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-[#26201D]">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm text-[#26201D] focus:border-[#C4683F] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-[#26201D]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#DFCABB] bg-white px-3.5 py-2.5 text-sm text-[#26201D] focus:border-[#C4683F] focus:outline-none"
                required
              />
            </div>

            {error && <p className="text-xs font-medium text-[#B42318]">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C4683F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A95430] transition-colors cursor-pointer"
            >
              Continue to {role === 'admin' ? 'Admin Console' : 'Customer Portal'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#66584F]">
            Demo sign-in only — no account credentials are stored or transmitted.{' '}
            <Link to="/apply" className="font-semibold text-[#C4683F] hover:text-[#1F1A17]">
              Start an application
            </Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
