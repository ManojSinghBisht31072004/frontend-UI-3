import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { useStore } from '@/src/context/StoreContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn, showToast } = useStore();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('elena.conti@example.it');
  const [fullName, setFullName] = useState('Elena Conti');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode !== 'forgot' && password.trim().length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }
    setError('');

    if (mode === 'forgot') {
      showToast(`Password reset instructions sent to ${email} (demo)`);
      setMode('login');
      return;
    }

    signIn(email, mode === 'register' ? fullName : undefined);
    navigate('/account');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 lg:py-24">
      <div className="bg-[#FFFFFF] border border-[#E8E1D7] p-8 sm:p-10 space-y-8">
        <div className="text-center space-y-2">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            CAEVULA Client Profile
          </p>
          <h1 className="font-serif text-3xl text-[#202020]">
            {mode === 'login' && 'Sign In'}
            {mode === 'register' && 'Create Profile'}
            {mode === 'forgot' && 'Reset Password'}
          </h1>
          <p className="text-xs text-[#88847F]">
            Access private wishlist archives, saved addresses, and order tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p className="text-xs text-[#202020] border border-[#202020] p-3 bg-[#F7F5F0]">
              {error}
            </p>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 pr-10 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#88847F] hover:text-[#202020] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <Button type="submit" fullWidth>
            {mode === 'login' && 'Sign In'}
            {mode === 'register' && 'Create Account'}
            {mode === 'forgot' && 'Send Reset Link'}
          </Button>
        </form>

        <div className="pt-5 border-t border-[#E8E1D7] flex flex-col items-center gap-2 text-xs text-[#88847F]">
          {mode === 'login' ? (
            <>
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="hover:text-[#202020] cursor-pointer"
              >
                Forgot your password?
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className="text-[#202020] border-b border-[#202020] pb-0.5 cursor-pointer"
              >
                New to CAEVULA? Register
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-[#202020] border-b border-[#202020] pb-0.5 cursor-pointer"
            >
              Return to Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
