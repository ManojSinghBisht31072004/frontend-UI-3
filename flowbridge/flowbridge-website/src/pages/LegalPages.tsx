import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText } from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { useAppContext } from '../context/AppContext';
import { isValidEmail } from '../utils/formatters';

export function LegalPage({ documentType }: { documentType: 'privacy' | 'terms' }) {
  const isPrivacy = documentType === 'privacy';

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-md border border-[#EBC8B1] bg-[#FBF0E8] px-4 py-3 text-sm text-[#A85426] mb-8">
          Sample template for legal review only. This prototype text does not constitute legal
          advice or certified regulatory compliance.
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#1F1A17]">
          {isPrivacy ? 'Privacy Policy (Draft Template)' : 'Terms of Service (Draft Template)'}
        </h1>
        <p className="mt-2 text-xs text-[#66584F]">Last updated: 24 December 2026</p>

        <div className="mt-8 space-y-6 rounded-xl border border-[#E7DBD1] bg-white p-6 sm:p-8 text-sm leading-relaxed text-[#5F534A]">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">1. Data Collected</h2>
                <p className="mt-1.5">
                  When an applicant completes a form, the platform processes contact details,
                  application preferences, and optional supporting documents solely to administer
                  the requested filing.
                </p>
              </section>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">
                  2. Authorized External Transfers
                </h2>
                <p className="mt-1.5">
                  Data is transmitted to an external partner platform only under explicit written
                  authorization and documented field mappings. In this prototype, transfers are
                  simulated locally.
                </p>
              </section>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">3. Your Rights</h2>
                <p className="mt-1.5">
                  Applicants may request access, correction, or deletion of personal records via our{' '}
                  <Link to="/privacy-requests" className="font-semibold text-[#C4683F] underline">
                    GDPR Data Requests page
                  </Link>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">1. Scope of Service</h2>
                <p className="mt-1.5">
                  FLOWBRIDGE provides guided intake forms, submission tracking, and payment
                  coordination workflows. This prototype environment uses mock data exclusively.
                </p>
              </section>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">2. Applicant Accuracy</h2>
                <p className="mt-1.5">
                  Applicants are responsible for reviewing entered details prior to submitting an
                  application and keeping supporting records current.
                </p>
              </section>
              <section>
                <h2 className="text-base font-semibold text-[#1F1A17]">3. Payment Terms</h2>
                <p className="mt-1.5">
                  Processing fees displayed for PayPal and Wise are illustrative Euro estimates. No
                  actual charges occur inside this prototype.
                </p>
              </section>
            </>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

export function PrivacyRequestsPage() {
  const { gdprRequests, submitGdprRequest, activeUser, setCookieModalOpen } = useAppContext();
  const [type, setType] = useState<'access' | 'correction' | 'deletion'>('access');
  const [email, setEmail] = useState(activeUser.email);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [createdId, setCreatedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (details.trim().length < 8) {
      setError('Please describe your request clearly.');
      return;
    }
    setError('');
    const record = submitGdprRequest(type, email.trim(), details.trim());
    setCreatedId(record.id);
    setDetails('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F4]">
      <PublicHeader />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#1F1A17]">
              GDPR &amp; Data Privacy Center
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#66584F]">
              Submit data access, correction, or account deletion requests, or update cookie
              categories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCookieModalOpen(true)}
            className="rounded-md border border-[#DFCABB] bg-white px-4 py-2 text-sm font-medium text-[#1F1A17] hover:bg-[#F6ECE4] cursor-pointer"
          >
            Manage Cookie Preferences
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-[#E7DBD1] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#1F1A17]">Submit a Data Request</h2>
            <div className="mt-4 grid grid-cols-3 gap-1 rounded-md bg-[#F6ECE4] p-1">
              {(
                [
                  { id: 'access', label: 'Data Access' },
                  { id: 'correction', label: 'Correction' },
                  { id: 'deletion', label: 'Deletion' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setType(tab.id)}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    type === tab.id
                      ? 'bg-white text-[#1F1A17] shadow-xs'
                      : 'text-[#66584F] hover:text-[#1F1A17]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="gdpr-email" className="block text-sm font-medium text-[#26201D]">
                  Account email address
                </label>
                <input
                  id="gdpr-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="gdpr-details" className="block text-sm font-medium text-[#26201D]">
                  Request details
                </label>
                <textarea
                  id="gdpr-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    type === 'access'
                      ? 'Specify which application records or time period you would like exported.'
                      : type === 'correction'
                        ? 'List the field(s) that should be corrected and the updated value.'
                        : 'Confirm that you want to request account deletion (demo log only).'
                  }
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs font-medium text-[#B42318]">{error}</p>}
              {createdId && (
                <p className="flex items-center gap-2 rounded-md bg-[#F6ECE4] px-3 py-2 text-xs font-medium text-[#1F1A17]">
                  <CheckCircle2 className="h-4 w-4 text-[#C4683F]" aria-hidden="true" />
                  Request {createdId} logged in the prototype privacy queue.
                </p>
              )}

              <button
                type="submit"
                className="rounded-md bg-[#C4683F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A95430] transition-colors cursor-pointer"
              >
                Submit {type === 'access' ? 'Access' : type === 'correction' ? 'Correction' : 'Deletion'} Request
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-base font-semibold text-[#1F1A17]">Recent Requests</h2>
            <div className="divide-y divide-[#E7DBD1] rounded-xl border border-[#E7DBD1] bg-white">
              {gdprRequests.map((req) => (
                <div key={req.id} className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#1F1A17]">
                      <FileText className="h-3.5 w-3.5 text-[#C4683F]" aria-hidden="true" />
                      {req.id}
                    </span>
                    <span className="capitalize text-[#66584F]">{req.status.replace('_', ' ')}</span>
                  </div>
                  <p className="text-sm font-medium text-[#26201D] capitalize">
                    Data {req.type} request
                  </p>
                  <p className="text-xs text-[#66584F]">{req.details}</p>
                  <p className="text-[11px] text-[#66584F] font-mono tabular-nums">
                    {req.submittedAt} · {req.requesterEmail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
