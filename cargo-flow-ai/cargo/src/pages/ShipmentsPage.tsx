import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Plane,
  Search,
  Ship,
  Truck,
  X,
} from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import type { Shipment, ShipmentStatus } from '@/types/logistics';

const STATUS_OPTIONS: Array<'All' | ShipmentStatus> = [
  'All',
  'In Transit',
  'Delivered',
  'Delayed',
  'Customs Hold',
  'Exception',
];

export const ShipmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { shipments, documents, globalSearch } = useApp();
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ShipmentStatus>('All');
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const filteredShipments = useMemo(() => {
    const query = (localSearch || globalSearch).trim().toLowerCase();
    return shipments.filter((s) => {
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      const matchesQuery =
        !query ||
        s.reference.toLowerCase().includes(query) ||
        s.customer.toLowerCase().includes(query) ||
        s.carrier.toLowerCase().includes(query) ||
        s.origin.toLowerCase().includes(query) ||
        s.destination.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [globalSearch, localSearch, shipments, statusFilter]);

  const linkedDocsForSelected = useMemo(() => {
    if (!selectedShipment) return [];
    return documents.filter(
      (d) =>
        selectedShipment.linkedDocumentIds.includes(d.id) ||
        d.fields.some(
          (f) =>
            f.key === 'shipmentReference' &&
            f.value.toLowerCase() === selectedShipment.reference.toLowerCase()
        )
    );
  }, [documents, selectedShipment]);

  const modeBadge = (mode: Shipment['mode']) => {
    if (mode === 'Air') {
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-violet-100 text-violet-700 shrink-0">
          <Plane className="h-3.5 w-3.5" />
        </span>
      );
    }
    if (mode === 'Ocean') {
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-sky-100 text-sky-700 shrink-0">
          <Ship className="h-3.5 w-3.5" />
        </span>
      );
    }
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700 shrink-0">
        <Truck className="h-3.5 w-3.5" />
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Shipments</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Monitor active shipments, linked documents, and carrier exceptions (sample data).
          </p>
        </div>

        <span className="text-xs text-[#64748B] tabular-nums">
          {filteredShipments.length} of {shipments.length} shipments
        </span>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]" />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter reference, customer, carrier..."
            className="w-full rounded-lg border border-[#E8EAF0] bg-white pl-8 pr-3 py-1.5 text-xs text-[#172033] focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-[#3B82F6] text-white'
                  : 'border border-[#E8EAF0] bg-white text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Shipments Table */}
      <div className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-[#E8EAF0] text-[#64748B] font-medium">
              <tr>
                <th className="px-4 py-2.5">Reference</th>
                <th className="px-4 py-2.5">Customer</th>
                <th className="px-4 py-2.5">Carrier</th>
                <th className="px-4 py-2.5">Origin</th>
                <th className="px-4 py-2.5">Destination</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Estimated delivery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAF0]">
              {filteredShipments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-xs text-[#64748B]">
                    No shipments match your search or filter.
                  </td>
                </tr>
              ) : (
                filteredShipments.map((shipment) => (
                  <tr
                    key={shipment.id}
                    onClick={() => setSelectedShipment(shipment)}
                    className="hover:bg-sky-50/40 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {modeBadge(shipment.mode)}
                        <span className="font-mono font-semibold text-[#172033] tabular-nums">
                          {shipment.reference}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[#172033]">{shipment.customer}</td>
                    <td className="px-4 py-3 text-[#64748B]">{shipment.carrier}</td>
                    <td className="px-4 py-3 text-[#172033] whitespace-nowrap">{shipment.origin}</td>
                    <td className="px-4 py-3 text-[#172033] whitespace-nowrap">{shipment.destination}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={shipment.status} />
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[#64748B] tabular-nums">
                      {shipment.estimatedDelivery}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shipment Detail Drawer */}
      {selectedShipment && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#172033]/35">
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#E8EAF0] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8EAF0] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-base font-semibold text-[#172033]">
                    {selectedShipment.reference}
                  </span>
                  <StatusBadge status={selectedShipment.status} />
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  {selectedShipment.customer} · {selectedShipment.carrier} ({selectedShipment.mode})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedShipment(null)}
                aria-label="Close shipment details"
                className="rounded p-1 text-[#64748B] hover:bg-slate-100 hover:text-[#172033]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Route Progress */}
              <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-medium text-[#172033]">
                  <span>
                    {selectedShipment.origin} ({selectedShipment.originCode})
                  </span>
                  <span>
                    {selectedShipment.destination} ({selectedShipment.destinationCode})
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white border border-sky-100 overflow-hidden">
                  <div
                    className="h-full bg-[#3B82F6]"
                    style={{ width: `${selectedShipment.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] tabular-nums">
                  <span>Departed {selectedShipment.departureDate}</span>
                  <span>Est. {selectedShipment.estimatedDelivery}</span>
                </div>
              </div>

              {/* Exceptions */}
              {selectedShipment.exceptions.length > 0 && (
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-800">
                    <AlertCircle className="h-4 w-4 text-rose-600" />
                    <span>Exceptions</span>
                  </div>
                  <ul className="space-y-1 text-xs text-rose-900 list-disc list-inside">
                    {selectedShipment.exceptions.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => navigate('/documents')}
                    className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
                  >
                    Review in Documents →
                  </button>
                </div>
              )}

              {/* Related Documents */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-[#172033]">
                    Related documents ({linkedDocsForSelected.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => navigate('/documents')}
                    className="text-xs font-medium text-[#3B82F6] hover:underline cursor-pointer"
                  >
                    Open Documents
                  </button>
                </div>
                {linkedDocsForSelected.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#E8EAF0] p-4 text-center text-xs text-[#64748B]">
                    No documents linked to {selectedShipment.reference}.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {linkedDocsForSelected.map((doc) => (
                      <div
                        key={doc.id}
                        onClick={() => navigate('/documents')}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#E8EAF0] p-3 hover:bg-slate-50 cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="h-4 w-4 text-[#3B82F6] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#172033] truncate">
                              {doc.fileName}
                            </p>
                            <p className="text-[11px] text-[#64748B]">{doc.documentType}</p>
                          </div>
                        </div>
                        <StatusBadge status={doc.validationStatus} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-[#172033]">Event timeline</h3>
                <div className="space-y-3">
                  {selectedShipment.events.map((ev) => (
                    <div key={ev.id} className="flex gap-3 border-b border-[#E8EAF0] pb-3 last:border-b-0">
                      <div className="mt-0.5 shrink-0">
                        {ev.type === 'success' ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : ev.type === 'error' || ev.type === 'warning' ? (
                          <AlertCircle className="h-4 w-4 text-amber-600" />
                        ) : (
                          <Clock className="h-4 w-4 text-sky-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-medium text-[#172033]">{ev.title}</p>
                          <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                            {ev.timestamp}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#64748B]">{ev.description}</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                          <MapPin className="h-3 w-3" />
                          {ev.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
