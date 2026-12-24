import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Check, Plus } from 'lucide-react';
import { UserLayout } from '../components/UserLayout';
import { PaymentStatusLabel, SubmissionStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import { formatEur } from '../utils/formatters';

interface UserDashboardPageProps {
  section: 'overview' | 'applications' | 'payments' | 'account';
}

export function UserDashboardPage({ section }: UserDashboardPageProps) {
  const {
    activeUser,
    updateActiveUser,
    applications,
    payments,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setCookieModalOpen,
    gdprRequests,
    submitGdprRequest,
  } = useAppContext();

  const [statusFilter, setStatusFilter] = useState('all');
  const [accountTab, setAccountTab] = useState<'profile' | 'notifications' | 'privacy'>('profile');
  const [fullName, setFullName] = useState(activeUser.fullName);
  const [phone, setPhone] = useState(activeUser.phone);
  const [companyName, setCompanyName] = useState(activeUser.companyName);
  const [privacyNote, setPrivacyNote] = useState('');

  const myApplications = applications.filter(
    (app) => app.customerId === activeUser.id || app.email === activeUser.email,
  );
  const displayedApps = myApplications.length > 0 ? myApplications : applications.slice(0, 3);
  const filteredApps =
    statusFilter === 'all'
      ? displayedApps
      : displayedApps.filter((app) => app.status === statusFilter);

  const activeApplication = displayedApps[0];
  const paidTotal = payments
    .filter((p) => p.status === 'successful' && p.customerEmail === activeUser.email)
    .reduce((sum, p) => sum + p.amountEur, 0);

  const newAppAction = (
    <Link
      to="/apply"
      className="inline-flex items-center gap-1.5 rounded-md bg-[#C4683F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A95430] transition-colors whitespace-nowrap"
    >
      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      New Application
    </Link>
  );

  if (section === 'applications') {
    return (
      <UserLayout
        title="My Applications"
        subtitle="Track submission progress and review saved filings."
        headerAction={newAppAction}
      >
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All' },
              { id: 'processing', label: 'Processing' },
              { id: 'submitted', label: 'Submitted' },
              { id: 'requires_attention', label: 'Attention' },
              { id: 'draft', label: 'Draft' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  statusFilter === item.id
                    ? 'bg-[#1F1A17] text-white'
                    : 'bg-white border border-[#E7DBD1] text-[#5F534A] hover:bg-[#F6ECE4]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Reference</th>
                    <th className="px-5 py-3 text-left font-medium">Service</th>
                    <th className="px-5 py-3 text-left font-medium">Date</th>
                    <th className="px-5 py-3 text-left font-medium">Payment</th>
                    <th className="px-5 py-3 text-left font-medium">Status</th>
                    <th className="px-5 py-3 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2E8DF]">
                  {filteredApps.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#66584F]">
                        No applications match this status filter.
                      </td>
                    </tr>
                  ) : (
                    filteredApps.map((app) => (
                      <tr key={app.id} className="hover:bg-[#FCF8F4]/70">
                        <td className="px-5 py-3.5 font-mono text-xs font-medium text-[#1F1A17]">
                          {app.referenceNumber}
                        </td>
                        <td className="px-5 py-3.5 text-[#26201D]">{app.applicationType}</td>
                        <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#66584F]">
                          {app.preferredDate}
                        </td>
                        <td className="px-5 py-3.5">
                          <PaymentStatusLabel status={app.paymentStatus} />
                        </td>
                        <td className="px-5 py-3.5">
                          <SubmissionStatusLabel status={app.status} />
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            to={`/status/${app.referenceNumber}`}
                            className="text-xs font-semibold text-[#C4683F] hover:text-[#1F1A17] whitespace-nowrap"
                          >
                            View Status →
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </UserLayout>
    );
  }

  if (section === 'payments') {
    return (
      <UserLayout
        title="Payment History"
        subtitle="Demonstration payment references across Wise and PayPal."
        headerAction={
          <Link
            to="/payments/preview"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1F1A17] px-3.5 py-2 text-xs font-semibold text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition-colors whitespace-nowrap"
          >
            Checkout Preview
          </Link>
        }
      >
        <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">Transaction Ref</th>
                  <th className="px-5 py-3 text-left font-medium">Filing</th>
                  <th className="px-5 py-3 text-left font-medium">Method</th>
                  <th className="px-5 py-3 text-left font-medium">Date</th>
                  <th className="px-5 py-3 text-right font-medium">Amount</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E8DF]">
                {payments.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#FCF8F4]/70">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#1F1A17]">
                      {tx.transactionRef}
                    </td>
                    <td className="px-5 py-3.5 text-[#26201D]">{tx.referenceNumber}</td>
                    <td className="px-5 py-3.5 text-[#26201D]">{tx.method}</td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#66584F]">
                      {tx.date}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#26201D]">
                      {formatEur(tx.amountEur)}
                    </td>
                    <td className="px-5 py-3.5">
                      <PaymentStatusLabel status={tx.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </UserLayout>
    );
  }

  if (section === 'account') {
    return (
      <UserLayout title="Account & Privacy" subtitle="Manage profile details, alerts, and GDPR controls.">
        <div className="space-y-6">
          <div className="border-b border-[#E7DBD1] flex gap-6 overflow-x-auto">
            {(
              [
                { id: 'profile', label: 'Profile' },
                { id: 'notifications', label: 'Notifications' },
                { id: 'privacy', label: 'Privacy & Data' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAccountTab(tab.id)}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  accountTab === tab.id
                    ? 'border-[#C4683F] text-[#1F1A17]'
                    : 'border-transparent text-[#66584F] hover:text-[#1F1A17]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {accountTab === 'profile' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateActiveUser({ fullName, phone, companyName });
              }}
              className="max-w-xl rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-[#26201D]">Full name</label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#26201D]">Email</label>
                <input
                  value={activeUser.email}
                  disabled
                  className="mt-1.5 w-full rounded-md border border-[#EFE3D8] bg-[#FCF8F4] px-3.5 py-2.5 text-sm text-[#66584F]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#26201D]">Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#26201D]">Organization</label>
                <input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#DFCABB] px-3.5 py-2.5 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#C4683F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A95430] cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {accountTab === 'notifications' && (
            <div className="rounded-xl border border-[#E7DBD1] bg-white divide-y divide-[#F2E8DF]">
              <div className="flex items-center justify-between px-6 py-4">
                <p className="text-sm font-semibold text-[#1F1A17]">Activity Notifications</p>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-[#C4683F] hover:underline cursor-pointer"
                >
                  Mark all as read
                </button>
              </div>
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-start justify-between gap-4 px-6 py-4 ${
                    item.read ? 'bg-white' : 'bg-[#FAF1E8]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Bell
                      className={`h-4 w-4 mt-0.5 shrink-0 ${
                        item.read ? 'text-[#9C8D82]' : 'text-[#C4683F]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#1F1A17]">{item.title}</p>
                      <p className="text-xs text-[#66584F] mt-0.5">{item.message}</p>
                      <p className="text-[11px] text-[#66584F] mt-1">{item.timestamp}</p>
                    </div>
                  </div>
                  {!item.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1F1A17] hover:text-[#C4683F] cursor-pointer shrink-0"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Read
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {accountTab === 'privacy' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
                <h3 className="text-base font-semibold text-[#1F1A17]">Cookie &amp; Consent Settings</h3>
                <p className="text-sm text-[#66584F]">
                  Review optional functional and analytics cookies at any time.
                </p>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="rounded-md border border-[#1F1A17] px-4 py-2 text-sm font-semibold text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition-colors cursor-pointer"
                >
                  Open Cookie Preferences
                </button>
                <div className="pt-4 border-t border-[#F2E8DF] space-y-2">
                  <p className="text-xs font-semibold text-[#1F1A17]">Quick Data Export Request</p>
                  <input
                    value={privacyNote}
                    onChange={(e) => setPrivacyNote(e.target.value)}
                    placeholder="Optional note (e.g. export 2026 filings)"
                    className="w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      submitGdprRequest(
                        'access',
                        activeUser.email,
                        privacyNote.trim() || 'Requested copy of stored application records.',
                      );
                      setPrivacyNote('');
                    }}
                    className="rounded-md bg-[#C4683F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A95430] cursor-pointer"
                  >
                    Request Data Archive
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[#1F1A17]">GDPR Request History</h3>
                  <Link to="/privacy-requests" className="text-xs font-semibold text-[#C4683F] hover:underline">
                    Full Privacy Center →
                  </Link>
                </div>
                <ul className="divide-y divide-[#F2E8DF] text-sm">
                  {gdprRequests.map((req) => (
                    <li key={req.id} className="py-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-[#1F1A17]">{req.id}</span>
                        <span className="capitalize text-[#66584F]">
                          {req.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5F534A] capitalize">
                        {req.type} request — {req.details}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout
      title={`Welcome back, ${activeUser.fullName.split(' ')[0]}`}
      subtitle="Overview of your applications, status milestones, and payment references."
      headerAction={newAppAction}
    >
      <div className="space-y-8">
        {/* 3 primary KPI cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Total Applications</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {displayedApps.length}
            </p>
          </div>
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Unread Notifications</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {notifications.filter((n) => !n.read).length}
            </p>
          </div>
          <div className="rounded-xl border border-[#E7DBD1] bg-white p-5">
            <p className="text-xs text-[#66584F]">Recorded Payments (Demo)</p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1F1A17]">
              {formatEur(paidTotal || 225)}
            </p>
          </div>
        </div>

        {/* Active application spotlight */}
        {activeApplication && (
          <div className="rounded-xl border border-[#E5D3C5] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#66584F]">
                  Current Application · {activeApplication.referenceNumber}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#1F1A17]">
                  {activeApplication.applicationType}
                </h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Preferred processing date: {activeApplication.preferredDate} ·{' '}
                  {activeApplication.priority} tier
                </p>
              </div>
              <SubmissionStatusLabel status={activeApplication.status} />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2E8DF] pt-4">
              <PaymentStatusLabel status={activeApplication.paymentStatus} />
              <Link
                to={`/status/${activeApplication.referenceNumber}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4683F] hover:text-[#1F1A17]"
              >
                Open status timeline
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Recent notifications & history split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE3D8]">
              <h2 className="text-base font-semibold text-[#1F1A17]">Submission History</h2>
              <Link
                to="/dashboard/applications"
                className="text-xs font-semibold text-[#C4683F] hover:underline"
              >
                View all →
              </Link>
            </div>
            <div className="divide-y divide-[#F2E8DF]">
              {displayedApps.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 hover:bg-[#FCF8F4]/70"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1F1A17]">{app.applicationType}</p>
                    <p className="text-xs font-mono text-[#66584F]">
                      {app.referenceNumber} · {app.updatedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <SubmissionStatusLabel status={app.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE3D8]">
              <h2 className="text-base font-semibold text-[#1F1A17]">Notifications</h2>
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="text-xs font-medium text-[#66584F] hover:text-[#1F1A17] cursor-pointer"
              >
                Clear unread
              </button>
            </div>
            <div className="divide-y divide-[#F2E8DF]">
              {notifications.slice(0, 3).map((item) => (
                <div key={item.id} className="px-6 py-4">
                  <p className="text-sm font-semibold text-[#1F1A17]">{item.title}</p>
                  <p className="mt-1 text-xs text-[#66584F]">{item.message}</p>
                  <p className="mt-1 text-[11px] text-[#66584F]">{item.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
