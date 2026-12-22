import { useMemo, useState } from 'react';
import { Check, Search, Trash2, X } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { AppointmentRequest, AppointmentStatus } from '@/types';
import { STATUS_ORDER, formatDateLabel } from '@/utils/format';
import { StatusBadge } from '@/components/StatusBadge';

interface AdminAppointmentsProps {
  activeTab: string;
}

export function AdminAppointments({ activeTab }: AdminAppointmentsProps) {
  const { appointments, updateAppointmentStatus, deleteAppointment } = usePawcareStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [adminNotesDraft, setAdminNotesDraft] = useState('');

  const selected = useMemo(
    () => appointments.find((a) => a.id === selectedId) ?? null,
    [appointments, selectedId],
  );

  const openDetails = (req: AppointmentRequest) => {
    setSelectedId(req.id);
    setAdminNotesDraft(req.adminNotes ?? '');
  };

  // Pet Owners view (aggregated dynamically from appointments)
  if (activeTab === 'owners') {
    const ownerMap = new Map<
      string,
      {
        ownerName: string;
        email: string;
        phone: string;
        pets: Set<string>;
        count: number;
        lastDate: string;
      }
    >();

    appointments.forEach((req) => {
      const key = req.email.toLowerCase();
      const existing = ownerMap.get(key);
      if (existing) {
        existing.pets.add(`${req.petName} (${req.petType})`);
        existing.count += 1;
        if (req.preferredDate > existing.lastDate) existing.lastDate = req.preferredDate;
      } else {
        ownerMap.set(key, {
          ownerName: req.ownerName,
          email: req.email,
          phone: req.phone,
          pets: new Set([`${req.petName} (${req.petType})`]),
          count: 1,
          lastDate: req.preferredDate,
        });
      }
    });

    const owners = Array.from(ownerMap.values()).filter((o) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        o.ownerName.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q) ||
        Array.from(o.pets).some((p) => p.toLowerCase().includes(q))
      );
    });

    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-forest">Pet Owners</h2>
            <p className="text-xs text-muted">
              Directory automatically compiled from demo appointment requests.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search owner or pet..."
              className="w-full rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ivory/60 text-xs font-semibold text-muted">
                  <th className="px-6 py-3">Owner</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Pets</th>
                  <th className="px-4 py-3 text-right">Requests</th>
                  <th className="px-6 py-3">Latest Visit Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {owners.map((owner) => (
                  <tr key={owner.email} className="hover:bg-ivory/60">
                    <td className="px-6 py-3.5 font-semibold text-forest">
                      {owner.ownerName}
                    </td>
                    <td className="px-4 py-3.5 text-muted">
                      <div>{owner.email}</div>
                      <div className="text-xs tabular-nums">{owner.phone}</div>
                    </td>
                    <td className="px-4 py-3.5 text-charcoal">
                      {Array.from(owner.pets).join(', ')}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-forest tabular-nums">
                      {owner.count}
                    </td>
                    <td className="px-6 py-3.5 text-muted tabular-nums">
                      {formatDateLabel(owner.lastDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Filter logic respecting active horizontal tab
  const filtered = appointments.filter((req) => {
    if (activeTab === 'pending' && req.status !== 'Pending') return false;
    if (
      activeTab === 'confirmed' &&
      req.status !== 'Confirmed' &&
      req.status !== 'Completed'
    ) {
      return false;
    }
    if (activeTab === 'all' && statusFilter !== 'All' && req.status !== statusFilter) {
      return false;
    }
    if (dateFilter && req.preferredDate !== dateFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const hay = `${req.id} ${req.ownerName} ${req.petName} ${req.serviceName} ${req.email}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, owner, pet, or service..."
            className="w-full rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeTab === 'all' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | AppointmentStatus)}
              aria-label="Filter by status"
              className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-charcoal"
            >
              <option value="All">All statuses</option>
              {STATUS_ORDER.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          )}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by preferred date"
            className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-charcoal"
          />
          {(search || statusFilter !== 'All' || dateFilter) && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setDateFilter('');
              }}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-forest hover:bg-sage-soft"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Appointments Table */}
      <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
        {filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-base font-semibold text-forest">
              No appointment requests match these filters.
            </p>
            <p className="mt-1 text-xs text-muted">
              Try clearing your search or switching to another status tab.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ivory/60 text-xs font-semibold text-muted">
                  <th className="px-6 py-3">Request</th>
                  <th className="px-4 py-3">Pet &amp; Owner</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Preferred Schedule</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((req) => (
                  <tr
                    key={req.id}
                    className={`transition-colors hover:bg-ivory/65 ${
                      selectedId === req.id ? 'bg-sage-soft/45' : ''
                    }`}
                  >
                    <td className="px-6 py-3.5 font-medium text-forest tabular-nums">
                      {req.id}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-charcoal">
                        {req.petName}{' '}
                        <span className="font-normal text-muted">({req.petType})</span>
                      </div>
                      <div className="text-xs text-muted">{req.ownerName}</div>
                    </td>
                    <td className="px-4 py-3.5 text-muted">{req.serviceName}</td>
                    <td className="px-4 py-3.5 text-muted tabular-nums">
                      <div>{formatDateLabel(req.preferredDate)}</div>
                      <div className="text-xs">{req.preferredTime}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {req.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => updateAppointmentStatus(req.id, 'Confirmed')}
                            title="Approve and confirm request"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sage/60 bg-sage-soft text-forest hover:bg-sage"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openDetails(req)}
                          className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest hover:bg-sage-soft/60 whitespace-nowrap"
                        >
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slide-over Detail Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-forest/35 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-sage-deep tabular-nums">
                  {selected.id}
                </p>
                <h3 className="font-display text-lg font-semibold text-forest">
                  {selected.petName} — {selected.serviceName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close appointment details"
                className="rounded-lg p-1.5 text-forest hover:bg-sage-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">Current Status</span>
                <StatusBadge status={selected.status} />
              </div>

              <div className="rounded-xl border border-line bg-ivory/60 p-4 space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Owner Information
                </h4>
                <p className="font-semibold text-charcoal">{selected.ownerName}</p>
                <p className="text-muted">{selected.email}</p>
                <p className="text-muted tabular-nums">{selected.phone}</p>
              </div>

              <div className="rounded-xl border border-line bg-ivory/60 p-4 space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Pet Information
                </h4>
                <p>
                  <span className="text-muted">Name:</span>{' '}
                  <strong className="font-semibold text-charcoal">{selected.petName}</strong>
                </p>
                <p>
                  <span className="text-muted">Type:</span> {selected.petType}
                </p>
                <p>
                  <span className="text-muted">Breed:</span> {selected.breed}
                </p>
                <p>
                  <span className="text-muted">Age:</span> {selected.age}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Preferred Schedule
                </h4>
                <p className="tabular-nums">
                  {formatDateLabel(selected.preferredDate)} at {selected.preferredTime}
                </p>
                <p className="text-xs text-muted">
                  Preferred Vet: {selected.preferredVetName ?? 'No preference'}
                </p>
              </div>

              {selected.notes && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                    Owner Notes
                  </h4>
                  <p className="rounded-xl bg-ivory p-3 text-charcoal/90">{selected.notes}</p>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-notes-input"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest"
                >
                  Internal Clinic Notes
                </label>
                <textarea
                  id="admin-notes-input"
                  rows={3}
                  value={adminNotesDraft}
                  onChange={(e) => setAdminNotesDraft(e.target.value)}
                  placeholder="Optional internal note for this demo request..."
                  className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm focus:bg-white"
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Update Status
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateAppointmentStatus(selected.id, 'Confirmed', adminNotesDraft)
                    }
                    className="rounded-xl bg-forest px-3 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-hover"
                  >
                    Approve &amp; Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateAppointmentStatus(selected.id, 'Completed', adminNotesDraft)
                    }
                    className="rounded-xl border border-sage bg-sage-soft px-3 py-2.5 text-xs font-semibold text-forest hover:bg-sage"
                  >
                    Mark Completed
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateAppointmentStatus(selected.id, 'Rejected', adminNotesDraft)
                    }
                    className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    Reject Request
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateAppointmentStatus(selected.id, 'Cancelled', adminNotesDraft)
                    }
                    className="rounded-xl border border-line bg-ivory px-3 py-2.5 text-xs font-semibold text-charcoal hover:bg-stone-200/70"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-line px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  deleteAppointment(selected.id);
                  setSelectedId(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Request
              </button>
              <button
                type="button"
                onClick={() => {
                  updateAppointmentStatus(selected.id, selected.status, adminNotesDraft);
                  setSelectedId(null);
                }}
                className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-forest hover:bg-sage-soft"
              >
                Save Notes &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
