import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  ArrowRight,
  FileDown,
  Plus,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { Modal } from '../components/Modal';
import { useInventory } from '../context/InventoryContext';
import { CHURN_ROOT_CAUSES, STATE_COMPARISON_DATA } from '../data/demandData';
import type { ChurnAlert, LostDemandInquiry, PolymerFamily } from '../types/inventory';
import {
  downloadFile,
  formatMT,
  getAvailableToSell,
  getDaysOfCover,
} from '../utils/calculations';

export const SalesDemandPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'sales';

  const {
    inventory,
    warehouses,
    salesOrders,
    reservations,
    lostDemand,
    customers,
    churnAlerts,
    roleMeta,
    getWarehouseById,
    createReservation,
    updateReservationStatus,
    createSalesOrder,
    advanceOrderStage,
    cancelSalesOrder,
    logReturnToQC,
    logLostDemand,
    closeChurnAlert,
    notify,
  } = useInventory();

  const [showRsv, setShowRsv] = useState(false);
  const [rsvForm, setRsvForm] = useState({
    inventoryId: inventory[0]?.id || '',
    customerName: 'Shreeji Packaging',
    quantityMT: 8.5,
    commercialBasis: 'Confirmed PO' as const,
    hours: 48,
    justification: 'Customer PO received; dispatch scheduled tomorrow.',
  });

  const [showSo, setShowSo] = useState(false);
  const [soForm, setSoForm] = useState({
    inventoryId: inventory[0]?.id || '',
    customerName: 'Apex Raffia Industries',
    quantityMT: 12,
    paymentTerms: '30 Days Net',
  });

  const [showLost, setShowLost] = useState(false);
  const [lostForm, setLostForm] = useState({
    customerName: '',
    cluster: 'Ahmedabad / Sanand',
    closestWarehouseId: warehouses[0]?.id || 'wh-amd',
    family: 'LLDPE' as PolymerFamily,
    gradeCode: 'E18010U',
    preferredProducer: 'SABIC',
    targetMT: 12,
    targetPriceInrPerKg: 105,
    source: 'WhatsApp' as LostDemandInquiry['source'],
    reason: 'Grade Not Stocked' as LostDemandInquiry['reason'],
  });

  const [closingAlert, setClosingAlert] = useState<ChurnAlert | null>(null);
  const [closeCause, setCloseCause] = useState(CHURN_ROOT_CAUSES[0]);
  const [closeNotes, setCloseNotes] = useState('');

  // LDM-05 Procurement Candidate detection (>=3 inquiries OR >=25 MT)
  const procurementCandidates = useMemo(() => {
    const map = new Map<string, { count: number; totalMT: number }>();
    lostDemand.forEach((l) => {
      const prev = map.get(l.gradeCode) || { count: 0, totalMT: 0 };
      map.set(l.gradeCode, { count: prev.count + 1, totalMT: prev.totalMT + l.targetMT });
    });
    return Array.from(map.entries())
      .filter(([, v]) => v.count >= 3 || v.totalMT >= 25)
      .map(([grade, v]) => ({ grade, ...v }));
  }, [lostDemand]);

  // ANL-05 Ageing chart buckets
  const ageingBuckets = useMemo(() => {
    const buckets = [
      { range: '0-30d', mt: 0 },
      { range: '31-60d', mt: 0 },
      { range: '61-90d', mt: 0 },
      { range: '91-180d', mt: 0 },
      { range: '>180d', mt: 0 },
    ];
    inventory.forEach((i) => {
      if (i.ageDays <= 30) buckets[0].mt += i.physicalMT;
      else if (i.ageDays <= 60) buckets[1].mt += i.physicalMT;
      else if (i.ageDays <= 90) buckets[2].mt += i.physicalMT;
      else if (i.ageDays <= 180) buckets[3].mt += i.physicalMT;
      else buckets[4].mt += i.physicalMT;
    });
    return buckets.map((b) => ({ ...b, mt: Math.round(b.mt) }));
  }, [inventory]);

  const handleExportAnalytics = () => {
    const header = 'Grade,Warehouse,Net Free MT,Days of Cover,FSN,ABC,Age Days\n';
    const body = inventory
      .map((i) => {
        const wh = getWarehouseById(i.warehouseId);
        return `${i.gradeCode},"${wh?.name}",${formatMT(getAvailableToSell(i))},${getDaysOfCover(i)},${i.fsnClass},${i.abcClass},${i.ageDays}`;
      })
      .join('\n');
    downloadFile('polytrack-buying-cockpit.csv', header + body);
    notify('Executive Buying Cockpit exported to CSV.');
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-3xl">
            Sales, Demand &amp; Buying Cockpit
          </h1>
          <p className="mt-1 text-sm text-[#78847D]">
            Zero double-selling reservations, lost demand capture, churn tracking, and analytics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {activeTab === 'sales' && (
            <>
              <button
                type="button"
                onClick={() => setShowRsv(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15966B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#123C32]"
              >
                <Plus className="h-4 w-4" />
                Lock Reservation
              </button>
              <button
                type="button"
                onClick={() => setShowSo(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
              >
                <Plus className="h-4 w-4 text-[#15966B]" />
                New Sales Order
              </button>
            </>
          )}
          {activeTab === 'demand' && (
            <button
              type="button"
              onClick={() => setShowLost(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#123C32]"
            >
              <Plus className="h-4 w-4" />
              Log Lost Demand (&lt;30s)
            </button>
          )}
          {activeTab === 'cockpit' && (
            <button
              type="button"
              onClick={handleExportAnalytics}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-4 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
            >
              <FileDown className="h-4 w-4 text-[#15966B]" />
              Export Analytics CSV
            </button>
          )}
        </div>
      </div>

      <HorizontalTabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams({ tab })}
        tabs={[
          { id: 'sales', label: 'Sales & Reservations', count: salesOrders.length + reservations.length },
          { id: 'demand', label: 'Demand Intelligence', count: churnAlerts.filter((c) => c.status === 'Open').length },
          { id: 'cockpit', label: 'Buying Cockpit' },
        ]}
      />

      {/* TAB 1: SALES & RESERVATIONS */}
      {activeTab === 'sales' && (
        <div className="space-y-6">
          <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="border-b border-[#EDF1EB] px-5 py-3.5">
              <h2 className="text-sm font-bold text-[#123C32]">Sales Orders (5-Step Dispatch Flow)</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3">Order &amp; Customer</th>
                    <th className="px-4 py-3">Grade / Hub</th>
                    <th className="px-4 py-3 text-right">Qty (MT)</th>
                    <th className="px-4 py-3">Stage</th>
                    <th className="px-5 py-3 text-right">Workflow Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {salesOrders.map((so) => {
                    const wh = getWarehouseById(so.warehouseId);
                    return (
                      <tr key={so.id} className="hover:bg-[#FAFBF8]">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-[#123C32]">{so.soNumber}</div>
                          <div className="text-xs text-[#78847D]">
                            {roleMeta.canViewOtherCustomerNames ? so.customerName : 'Protected Account'} · {so.paymentTerms}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-[#252D29]">{so.gradeCode}</div>
                          <div className="text-xs text-[#78847D]">{wh?.name}</div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-bold text-[#123C32] tabular-nums">
                          {formatMT(so.quantityMT)}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-bold text-[#15966B]">
                          {so.stage}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="flex justify-end gap-2">
                            {so.stage !== 'Dispatched' && so.stage !== 'Cancelled' && so.stage !== 'Returned' && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => advanceOrderStage(so.id)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#123C32] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#15966B]"
                                >
                                  Next
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => cancelSalesOrder(so.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#F2C9C6] px-2.5 py-1 text-xs font-semibold text-[#C9443A] hover:bg-[#FFF5F4]"
                                >
                                  <XCircle className="h-3 w-3" />
                                  Cancel
                                </button>
                              </>
                            )}
                            {so.stage === 'Dispatched' && (
                              <button
                                type="button"
                                onClick={() => logReturnToQC(so.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAE3] px-2.5 py-1 text-xs font-semibold text-[#B87314] hover:bg-[#FFFBF4]"
                              >
                                <RotateCcw className="h-3 w-3" />
                                Return to QC
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="border-b border-[#EDF1EB] px-5 py-3.5">
              <h2 className="text-sm font-bold text-[#123C32]">
                Active Customer Stock Reservations (RSV-03 / RSV-04)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3">Reservation &amp; Account</th>
                    <th className="px-4 py-3">Grade / Basis</th>
                    <th className="px-4 py-3 text-right">Locked MT</th>
                    <th className="px-4 py-3">Expiry / Approval</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {reservations.map((r) => (
                    <tr key={r.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3.5">
                        <div className="font-mono font-bold text-[#123C32]">{r.id}</div>
                        <div className="text-xs text-[#78847D]">
                          {roleMeta.canViewOtherCustomerNames ? r.customerName : 'Held Account'} · {r.accountManager}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-[#252D29]">{r.gradeCode}</div>
                        <div className="text-xs text-[#78847D]">{r.commercialBasis}</div>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-bold text-[#123C32] tabular-nums">
                        {formatMT(r.quantityMT)}
                      </td>
                      <td className="px-4 py-3.5">
                        <div
                          className={`text-xs font-bold ${
                            r.approvalStatus === 'Pending Partner'
                              ? 'text-[#B87314]'
                              : r.approvalStatus === 'Released' || r.approvalStatus === 'Expired'
                              ? 'text-[#78847D]'
                              : 'text-[#15966B]'
                          }`}
                        >
                          {r.approvalStatus}
                        </div>
                        <div className="text-[11px] text-[#78847D]">
                          Expires in {r.expiresInHours}h
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex justify-end gap-2">
                          {r.approvalStatus === 'Pending Partner' && (
                            <button
                              type="button"
                              onClick={() => updateReservationStatus(r.id, 'Approved')}
                              className="rounded-lg bg-[#15966B] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#123C32]"
                            >
                              Approve
                            </button>
                          )}
                          {r.approvalStatus !== 'Released' && r.approvalStatus !== 'Expired' && (
                            <button
                              type="button"
                              onClick={() => updateReservationStatus(r.id, 'Released')}
                              className="rounded-lg border border-[#E5EAE3] px-2.5 py-1 text-xs font-semibold text-[#252D29] hover:bg-[#F7F8F3]"
                            >
                              Release
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: DEMAND INTELLIGENCE */}
      {activeTab === 'demand' && (
        <div className="space-y-6">
          {procurementCandidates.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F4D9B0] bg-[#FFFBF4] px-5 py-4 text-sm">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#E9A34A]" />
                <div>
                  <strong className="text-[#8E5611]">Procurement Candidate Alert (LDM-05):</strong>{' '}
                  {procurementCandidates
                    .map((c) => `${c.grade} (${c.count} inquiries · ${c.totalMT.toFixed(1)} MT)`)
                    .join(', ')}
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-5 xl:grid-cols-2">
            {/* Lost Demand Feed */}
            <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
              <div className="border-b border-[#EDF1EB] px-5 py-3.5">
                <h2 className="text-sm font-bold text-[#123C32]">Unfulfilled Inquiries (Lost Demand)</h2>
              </div>
              <div className="divide-y divide-[#F1F4EF]">
                {lostDemand.map((l) => (
                  <div key={l.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                    <div className="min-w-0">
                      <div className="font-bold text-[#123C32]">
                        {l.gradeCode} · {l.family}
                      </div>
                      <div className="truncate text-xs text-[#78847D]">
                        {l.customerName} · {l.cluster} · {l.reason}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-sm font-bold text-[#B87314] tabular-nums">
                        {l.targetMT} MT
                      </div>
                      <div className="text-[11px] text-[#78847D]">{l.source}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Churn Alerts */}
            <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
              <div className="border-b border-[#EDF1EB] px-5 py-3.5">
                <h2 className="text-sm font-bold text-[#123C32]">
                  Churn &amp; Inactivity Alerts (Mandatory Root Cause)
                </h2>
              </div>
              <div className="divide-y divide-[#F1F4EF]">
                {churnAlerts.map((a) => (
                  <div key={a.id} className="px-5 py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#123C32]">{a.customerName}</span>
                          <span
                            className={`text-xs font-bold ${
                              a.severity === 'Critical' ? 'text-[#C9443A]' : 'text-[#B87314]'
                            }`}
                          >
                            {a.type}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#5C6861]">{a.detail}</p>
                        {a.status === 'Closed' && (
                          <div className="mt-1 text-xs font-medium text-[#15966B]">
                            Closed: {a.rootCause}
                          </div>
                        )}
                      </div>
                      {a.status === 'Open' ? (
                        <button
                          type="button"
                          onClick={() => setClosingAlert(a)}
                          className="shrink-0 rounded-lg bg-[#123C32] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15966B]"
                        >
                          Close
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-[#15966B]">Audited</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Monthly Forecast vs Actual */}
          <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="border-b border-[#EDF1EB] px-5 py-3.5">
              <h2 className="text-sm font-bold text-[#123C32]">Monthly Forecast vs Actual (FCT-04)</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3">Customer / Cluster</th>
                    <th className="px-4 py-3 text-right">Monthly Target</th>
                    <th className="px-4 py-3 text-right">MTD Dispatched</th>
                    <th className="px-4 py-3 text-right">Open Orders</th>
                    <th className="px-5 py-3 text-right">Achievement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {customers.map((c) => {
                    const pct = Math.round((c.mtdDispatchedMT / c.monthlyTargetMT) * 100);
                    return (
                      <tr key={c.id} className="hover:bg-[#FAFBF8]">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-[#123C32]">{c.name}</div>
                          <div className="text-xs text-[#78847D]">
                            {c.cluster} · {c.cadence} buyer
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                          {c.monthlyTargetMT} MT
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#123C32] tabular-nums">
                          {c.mtdDispatchedMT} MT
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-[#78847D] tabular-nums">
                          {c.openOrdersMT} MT
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span
                            className={`font-mono font-bold tabular-nums ${
                              pct < 35
                                ? 'text-[#C9443A]'
                                : pct < 50
                                ? 'text-[#B87314]'
                                : 'text-[#15966B]'
                            }`}
                          >
                            {pct}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: EXECUTIVE BUYING COCKPIT */}
      {activeTab === 'cockpit' && (
        <div className="space-y-6">
          <div className="grid gap-5 xl:grid-cols-2">
            <section className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <h2 className="text-base font-bold text-[#123C32]">Stock Ageing Profile (MT)</h2>
              <p className="mb-4 text-xs text-[#78847D]">
                Flagging specialty additives prone to moisture or caking above 90 days (ANL-06)
              </p>
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ageingBuckets}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1EB" />
                    <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: '#78847D', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#78847D', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="mt" name="Stock (MT)" fill="#15966B" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
              <div className="border-b border-[#EDF1EB] px-5 py-4">
                <h2 className="text-base font-bold text-[#123C32]">State Hub Comparison (ANL-08)</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#FAFBF8] font-semibold text-[#78847D]">
                      <th className="px-5 py-3">State</th>
                      <th className="px-3 py-3 text-right">Hubs</th>
                      <th className="px-3 py-3 text-right">MT</th>
                      <th className="px-3 py-3 text-right">Turn</th>
                      <th className="px-5 py-3 text-right">Slow %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F4EF]">
                    {STATE_COMPARISON_DATA.map((st) => (
                      <tr key={st.state} className="hover:bg-[#FAFBF8]">
                        <td className="px-5 py-3 font-semibold text-[#123C32]">{st.state}</td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums">{st.hubs}</td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums">
                          {st.throughputMT.toLocaleString('en-IN')}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums">
                          {st.stockTurn > 0 ? `${st.stockTurn}x` : '—'}
                        </td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          {st.slowRatio > 0 ? `${st.slowRatio}%` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Modals */}
      <Modal
        open={showRsv}
        onClose={() => setShowRsv(false)}
        title="Lock Customer Stock Reservation"
        subtitle="Auto-approves <=10 MT and <=48h. Strictly rejects above Net Free Stock."
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (createReservation(rsvForm)) setShowRsv(false);
          }}
        >
          <select
            value={rsvForm.inventoryId}
            onChange={(e) => setRsvForm({ ...rsvForm, inventoryId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {inventory.map((i) => (
              <option key={i.id} value={i.id}>
                {i.gradeCode} — Free: {formatMT(getAvailableToSell(i))} MT
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Customer Name"
            value={rsvForm.customerName}
            onChange={(e) => setRsvForm({ ...rsvForm, customerName: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.001"
              required
              placeholder="Quantity MT"
              value={rsvForm.quantityMT}
              onChange={(e) => setRsvForm({ ...rsvForm, quantityMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
            <input
              type="number"
              required
              placeholder="Hold Hours"
              value={rsvForm.hours}
              onChange={(e) => setRsvForm({ ...rsvForm, hours: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
          </div>
          <input
            required
            placeholder="Justification"
            value={rsvForm.justification}
            onChange={(e) => setRsvForm({ ...rsvForm, justification: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Lock Stock
          </button>
        </form>
      </Modal>

      <Modal
        open={showSo}
        onClose={() => setShowSo(false)}
        title="Create Sales Order"
        subtitle="Automatically locks Net Free Stock upon creation"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (createSalesOrder(soForm)) setShowSo(false);
          }}
        >
          <select
            value={soForm.inventoryId}
            onChange={(e) => setSoForm({ ...soForm, inventoryId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {inventory.map((i) => (
              <option key={i.id} value={i.id}>
                {i.gradeCode} — Free: {formatMT(getAvailableToSell(i))} MT
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Customer Name"
            value={soForm.customerName}
            onChange={(e) => setSoForm({ ...soForm, customerName: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.001"
              required
              value={soForm.quantityMT}
              onChange={(e) => setSoForm({ ...soForm, quantityMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
            <input
              required
              value={soForm.paymentTerms}
              onChange={(e) => setSoForm({ ...soForm, paymentTerms: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Create &amp; Allocate Order
          </button>
        </form>
      </Modal>

      <Modal
        open={showLost}
        onClose={() => setShowLost(false)}
        title="Quick Lost Demand Logger (<30s)"
        subtitle="Capture unfulfilled inquiries to trigger procurement alerts (LDM-01)"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!lostForm.customerName) return;
            logLostDemand(lostForm);
            setShowLost(false);
          }}
        >
          <input
            required
            placeholder="Customer or Prospect Name"
            value={lostForm.customerName}
            onChange={(e) => setLostForm({ ...lostForm, customerName: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="Grade Code"
              value={lostForm.gradeCode}
              onChange={(e) => setLostForm({ ...lostForm, gradeCode: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
            <input
              type="number"
              required
              placeholder="Target Volume (MT)"
              value={lostForm.targetMT}
              onChange={(e) => setLostForm({ ...lostForm, targetMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
          </div>
          <select
            value={lostForm.reason}
            onChange={(e) =>
              setLostForm({ ...lostForm, reason: e.target.value as LostDemandInquiry['reason'] })
            }
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          >
            <option>Grade Not Stocked</option>
            <option>Stock Out</option>
            <option>Price Mismatch</option>
            <option>Credit/Payment Terms Refusal</option>
            <option>Delivery Lead Time Incompatible</option>
            <option>MOQ Not Met</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Log Inquiry
          </button>
        </form>
      </Modal>

      <Modal
        open={Boolean(closingAlert)}
        onClose={() => setClosingAlert(null)}
        title="Close Churn Alert with Root Cause"
        subtitle="Mandatory audited interaction record required (CHN-07)"
      >
        {closingAlert && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              closeChurnAlert(closingAlert.id, closeCause, closeNotes);
              setClosingAlert(null);
            }}
          >
            <select
              value={closeCause}
              onChange={(e) => setCloseCause(e.target.value)}
              className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
            >
              {CHURN_ROOT_CAUSES.map((rc) => (
                <option key={rc} value={rc}>
                  {rc}
                </option>
              ))}
            </select>
            <textarea
              required
              rows={3}
              placeholder="Interaction summary and follow-up plan..."
              value={closeNotes}
              onChange={(e) => setCloseNotes(e.target.value)}
              className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#123C32] py-3 text-sm font-bold text-white hover:bg-[#15966B]"
            >
              Save Audit Record &amp; Close
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};
