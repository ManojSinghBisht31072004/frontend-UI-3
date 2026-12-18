import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { UserRole } from '@/types/finance';

type AuthStep = 'login' | 'forgot' | 'mfa';

export function AuthPage() {
  const navigate = useNavigate();
  const { role, setRole, pushToast } = useFinexaStore();
  const [step, setStep] = useState<AuthStep>('login');
  const [email, setEmail] = useState('manoj.kumar@finexa.example');
  const [password, setPassword] = useState('••••••••••••');
  const [otp, setOtp] = useState('482910');
  const [resetSent, setResetSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('mfa');
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast(`Signed in as ${role} (Demo Session)`, 'success');
    navigate('/app/overview');
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Finexa</span>
          </Link>
          <img src="/images/finexa-logo.svg" alt="Finexa" className="h-6 w-auto" />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          {step === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <h1 className="font-display text-xl font-bold text-slate-900">
                  Sign in to Operations Console
                </h1>
                <p className="mt-1 text-xs text-slate-500">
                  Interactive authentication prototype. No live credentials are verified.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">Work Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetSent(false);
                      setStep('forgot');
                    }}
                    className="text-xs font-medium text-brand-600 hover:text-brand-700"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Simulated Access Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                >
                  <option value="Administrator">Administrator</option>
                  <option value="Finance Manager">Finance Manager</option>
                  <option value="Operations Analyst">Operations Analyst</option>
                  <option value="Read-only Viewer">Read-only Viewer</option>
                </select>
              </div>

              <Button type="submit" className="w-full">
                <Lock className="h-4 w-4" />
                <span>Continue to Two-Factor Verification</span>
              </Button>
            </form>
          )}

          {step === 'mfa' && (
            <form onSubmit={handleMfaSubmit} className="space-y-4">
              <div className="flex items-center gap-2.5 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Step 2 of 2 · MFA Challenge
                </span>
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-slate-900">
                  Two-Factor Authentication
                </h1>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the 6-digit verification code from your authenticator device for {email}.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  6-Digit Verification Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-center font-mono text-lg tracking-widest focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setStep('login')}
                >
                  Back
                </Button>
                <Button type="submit" className="flex-1">
                  Verify &amp; Sign In
                </Button>
              </div>
            </form>
          )}

          {step === 'forgot' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-600">
                <KeyRound className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Account Recovery
                </span>
              </div>
              <h1 className="font-display text-xl font-bold text-slate-900">Reset Password</h1>
              {resetSent ? (
                <div className="space-y-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                  <p className="font-semibold">Simulated Reset Link Prepared</p>
                  <p>
                    In production, a time-limited recovery token would be dispatched to{' '}
                    <span className="font-mono">{email}</span>.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-600">
                  Enter your corporate email to simulate sending a hardware-key-verified password
                  reset notice.
                </p>
              )}

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              />

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setStep('login')}
                >
                  Back to Login
                </Button>
                <Button
                  type="button"
                  className="flex-1"
                  onClick={() => setResetSent(true)}
                >
                  Send Reset Link
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
