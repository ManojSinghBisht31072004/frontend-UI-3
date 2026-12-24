import { useState } from 'react';
import { RefreshCw, Search, X } from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { PaymentStatusLabel, SubmissionStatusLabel } from '../components/StatusLabels';
import { useAppContext } from '../context/AppContext';
import type { ApplicationRecord, SubmissionStatus } from '../types';
import { formatEur } from '../utils/formatters';

export function AdminApplicationsPage() {
  const { applications, customers, addAdminNote, retrySubmission, updateApplicationStatus } =
    useAppContext();

  const [activeTab, setActiveTab] = useState<'all' | 'submissions' | 'customers'>('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | SubmissionStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const filteredApplications = applications.filter((app) => {
    const query = search.trim().toLowerCase();
    const matchesQuery =
      !query ||
      app.referenceNumber.toLowerCase().includes(query) ||
      app.fullName.toLowerCase().includes(query) ||
      app.applicationType.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesTab =
      activeTab !== 'submissions' ||
      app.status === 'submitted' ||
      app.status === 'processing' ||
      app.status === 'failed';
    return matchesQuery && matchesStatus && matchesTab;
  });

  const selectedApp: ApplicationRecord | undefined = applications.find((a) => a.id === selectedId);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !noteInput.trim()) return;
    addAdminNote(selectedApp.id, noteInput);
    setNoteInput('');
  };

  return (
    <AdminLayout
      title="Applications"
      subtitle="Review filings, submission queue status, and customer directory."
    >
      <div className="space-y-6">
        {/* Horizontal tabs grouping Applications, Submissions, and Customers */}
        <div className="border-b border-[#E7DBD1] flex gap-6 overflow-x-auto">
          {(
            [
              { id: 'all', label: 'All Applications' },
              { id: 'submissions', label: 'Submissions' },
              { id: 'customers', label: 'Customers' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#C4683F] text-[#1F1A17]'
                  : 'border-transparent text-[#66584F] hover:text-[#1F1A17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'customers' ? (
          <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Customer</th>
                    <th className="px-5 py-3 text-left font-medium">Organization</th>
                    <th className="px-5 py-3 text-left font-medium">Country</th>
                    <th className="px-5 py-3 text-right font-medium">Applications</th>
                    <th className="px-5 py-3 text-left font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2E8DF]">
                  {customers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-[#FCF8F4]/70">
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#1F1A17]">{cust.fullName}</p>
                        <p className="text-xs text-[#66584F]">{cust.email}</p>
                      </td>
                      <td className="px-5 py-3.5 text-[#26201D]">{cust.companyName}</td>
                      <td className="px-5 py-3.5 text-[#26201D]">{cust.country}</td>
                      <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#26201D]">
                        {cust.totalApplications}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#66584F]">
                        {cust.joinedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <>
            {/* Single unified filter bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#66584F]"
                  aria-hidden="true"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search reference, customer, or service"
                  className="w-full rounded-md border border-[#DFCABB] bg-white pl-9 pr-3.5 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by submission status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | SubmissionStatus)}
                className="rounded-md border border-[#DFCABB] bg-white px-3.5 py-2 text-sm text-[#26201D] focus:border-[#C4683F] focus:outline-none"
              >
                <option value="all">All statuses</option>
                <option value="submitted">Submitted</option>
                <option value="processing">Processing</option>
                <option value="ready_to_submit">Ready to Submit</option>
                <option value="requires_attention">Requires Attention</option>
                <option value="failed">Failed</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            {/* Concise 6-column table */}
            <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                    <tr>
                      <th className="px-5 py-3 text-left font-medium">Reference ID</th>
                      <th className="px-5 py-3 text-left font-medium">Customer</th>
                      <th className="px-5 py-3 text-left font-medium">Application Type</th>
                      <th className="px-5 py-3 text-left font-medium">Payment</th>
                      <th className="px-5 py-3 text-left font-medium">Integration Status</th>
                      <th className="px-5 py-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8DF]">
                    {filteredApplications.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#66584F]">
                          No matching applications found.
                        </td>
                      </tr>
                    ) : (
                      filteredApplications.map((app) => (
                        <tr key={app.id} className="hover:bg-[#FCF8F4]/70">
                          <td className="px-5 py-3.5 font-mono text-xs font-medium text-[#1F1A17]">
                            {app.referenceNumber}
                          </td>
                          <td className="px-5 py-3.5">
                            <p className="font-medium text-[#26201D]">{app.fullName}</p>
                            <p className="text-xs text-[#66584F]">{app.submittedAt}</p>
                          </td>
                          <td className="px-5 py-3.5 text-[#26201D]">{app.applicationType}</td>
                          <td className="px-5 py-3.5">
                            <PaymentStatusLabel status={app.paymentStatus} />
                          </td>
                          <td className="px-5 py-3.5">
                            <SubmissionStatusLabel status={app.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedId(app.id)}
                              className="text-xs font-semibold text-[#C4683F] hover:text-[#1F1A17] cursor-pointer whitespace-nowrap"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Slide-over detail drawer */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1F1A17]/30"
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${selectedApp.referenceNumber}`}
        >
          <div className="h-full w-full max-w-lg overflow-y-auto bg-white border-l border-[#E7DBD1] p-6 shadow-xl space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFE3D8]">
              <div>
                <p className="text-xs font-mono text-[#66584F]">{selectedApp.referenceNumber}</p>
                <h2 className="mt-1 text-xl font-semibold text-[#1F1A17]">
                  {selectedApp.fullName}
                </h2>
                <p className="text-xs text-[#66584F]">{selectedApp.applicationType}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-md p-1.5 text-[#66584F] hover:bg-[#FCF8F4] cursor-pointer"
                aria-label="Close application details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SubmissionStatusLabel status={selectedApp.status} />
                <PaymentStatusLabel status={selectedApp.paymentStatus} />
              </div>
              {selectedApp.status === 'failed' && (
                <button
                  type="button"
                  onClick={() => retrySubmission(selectedApp.id)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1F1A17] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C4683F] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry Transfer
                </button>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="text-xs font-semibold text-[#1F1A17]">Update Status</h3>
              <select
                value={selectedApp.status}
                onChange={(e) =>
                  updateApplicationStatus(selectedApp.id, e.target.value as SubmissionStatus)
                }
                className="w-full rounded-md border border-[#DFCABB] bg-white px-3 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
              >
                <option value="draft">Draft</option>
                <option value="ready_to_submit">Ready to Submit</option>
                <option value="processing">Processing</option>
                <option value="submitted">Submitted</option>
                <option value="requires_attention">Requires Attention</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <dl className="divide-y divide-[#F2E8DF] border-y border-[#F2E8DF] text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Email</dt>
                <dd className="text-[#26201D] break-all">{selectedApp.email}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Phone</dt>
                <dd className="font-mono text-[#26201D]">{selectedApp.phone}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Organization</dt>
                <dd className="text-[#26201D]">{selectedApp.companyName}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Payment</dt>
                <dd className="font-mono text-[#1F1A17]">
                  {selectedApp.paymentMethod} · {formatEur(selectedApp.serviceFeeEur)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Preferred Date</dt>
                <dd className="font-mono text-[#26201D]">{selectedApp.preferredDate}</dd>
              </div>
            </dl>

            <div className="rounded-lg bg-[#FAF1E8] border border-[#E7DBD1] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#1F1A17]">Mock Integration Response</p>
              <p className="text-xs font-mono text-[#C4683F]">
                {selectedApp.integrationResponseCode || 'Pending dispatch'}
              </p>
              <p className="text-xs text-[#5F534A]">
                {selectedApp.integrationResponseSummary ||
                  'No payload has been dispatched to the sandbox endpoint yet.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#1F1A17]">Admin Notes</h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add an internal note..."
                  className="flex-1 rounded-md border border-[#DFCABB] px-3 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#C4683F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A95430] cursor-pointer"
                >
                  Add
                </button>
              </form>
              {selectedApp.adminNotes.length === 0 ? (
                <p className="text-xs text-[#66584F]">No internal notes recorded yet.</p>
              ) : (
                <ul className="space-y-2">
                  {selectedApp.adminNotes.map((note, idx) => (
                    <li
                      key={`${note}-${idx}`}
                      className="rounded-md bg-[#FCF8F4] border border-[#EFE3D8] px-3 py-2 text-xs text-[#26201D]"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
