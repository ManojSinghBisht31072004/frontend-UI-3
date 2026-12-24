import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckSquare, Plus, Ship, Square } from 'lucide-react';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { useInventory } from '../context/InventoryContext';
import {
  formatMT,
  getAvailableToSell,
  getEffectivePosition,
  getReorderPoint,
  getReplenishmentStatus,
  getSuggestedOrderQty,
} from '../utils/calculations';

export const SupplyChainPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'pos';

  const {
    purchaseOrders,
    imports,
    inventory,
    roleMeta,
    getWarehouseById,
    convertSuggestionToPO,
    markImportMilestone,
  } = useInventory();

  const replenishmentItems = inventory.map((item) => ({
    item,
    ats: getAvailableToSell(item),
    effective: getEffectivePosition(item),
    rop: getReorderPoint(item),
    status: getReplenishmentStatus(item),
    suggestedQty: getSuggestedOrderQty(item),
  }));

  const actionableCount = replenishmentItems.filter(
    (r) => r.status === 'Critical' || r.status === 'Warning'
  ).length;

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-3xl">
          Supply Chain &amp; Procurement
        </h1>
        <p className="mt-1 text-sm text-[#78847D]">
          Domestic producer POs, ocean import customs milestones, and automated replenishment triggers.
        </p>
      </div>

      <HorizontalTabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams({ tab })}
        tabs={[
          { id: 'pos', label: 'Purchase Orders', count: purchaseOrders.length },
          { id: 'imports', label: 'Import Shipments', count: imports.length },
          { id: 'replenishment', label: 'Replenishment', count: actionableCount },
        ]}
      />

      {/* TAB 1: PURCHASE ORDERS */}
      {activeTab === 'pos' && (
        <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                  <th className="px-5 py-3.5">PO &amp; Producer</th>
                  <th className="px-4 py-3.5">Grade / Hub</th>
                  <th className="px-4 py-3.5">Progress (Staggered)</th>
                  <th className="px-4 py-3.5">Transporter / ETA</th>
                  {roleMeta.canViewCostAndMargin && (
                    <th className="px-4 py-3.5 text-right">Rate (₹/kg)</th>
                  )}
                  <th className="px-5 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F4EF]">
                {purchaseOrders.map((po) => {
                  const wh = getWarehouseById(po.warehouseId);
                  const pct = po.contractedMT > 0 ? Math.round((po.receivedMT / po.contractedMT) * 100) : 0;
                  return (
                    <tr key={po.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-[#123C32]">{po.poNumber}</div>
                        <div className="text-xs text-[#78847D]">
                          {po.producer} · {po.priceTerms}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-[#252D29]">{po.gradeCode}</div>
                        <div className="text-xs text-[#78847D]">{wh?.name}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-[#EFF3ED]">
                            <div
                              className="h-full rounded-full bg-[#15966B]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs text-[#252D29] tabular-nums">
                            {po.receivedMT}/{po.contractedMT} MT
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#78847D]">
                          {po.inTransitMT} MT in domestic transit
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#5C6861]">
                        <div className="font-semibold text-[#252D29]">{po.transporter}</div>
                        <div>
                          {po.lrNumber} · ETA {po.eta}
                        </div>
                      </td>
                      {roleMeta.canViewCostAndMargin && (
                        <td className="px-4 py-3.5 text-right font-mono text-[#252D29] tabular-nums">
                          ₹{po.unitPriceInrPerKg.toFixed(2)}
                        </td>
                      )}
                      <td className="px-5 py-3.5 text-right text-xs font-bold text-[#15966B]">
                        {po.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: IMPORT SHIPMENTS & FREE-TIME DETENTION */}
      {activeTab === 'imports' && (
        <div className="space-y-4">
          {imports.map((imp) => {
            const freeLeft = imp.freeDaysAllowed - imp.daysElapsedAtPort;
            const detentionWarning = imp.status === 'At Port/CFS' && freeLeft <= 5;
            return (
              <div
                key={imp.id}
                className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EDF1EB] pb-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EE] text-[#15966B]">
                      <Ship className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-base font-bold text-[#123C32]">
                          {imp.blNumber}
                        </span>
                        <span className="text-xs font-medium text-[#78847D]">
                          · {imp.shippingLine} · {imp.vesselVoyage}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-[#5C6861]">
                        {imp.supplier} ({imp.country}) · {imp.gradeCode} ·{' '}
                        <strong className="font-mono">{imp.totalMT} MT</strong> ({imp.containerCount} × {imp.containerSize})
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                        detentionWarning ? 'text-[#C9443A]' : 'text-[#15966B]'
                      }`}
                    >
                      {detentionWarning && <AlertTriangle className="h-4 w-4" />}
                      {imp.status === 'At Port/CFS'
                        ? `${freeLeft} free days remaining`
                        : imp.eta}
                    </div>
                    <div className="text-xs text-[#78847D]">
                      {imp.portOfLoading} → {imp.portOfDischarge} · {imp.paymentMode}
                    </div>
                  </div>
                </div>

                {/* Milestones + Multi-Warehouse Container Splits */}
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <div className="mb-2 text-xs font-semibold text-[#78847D]">
                      Customs Milestones (click to toggle)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { key: 'igmFiled', label: 'IGM Filed' },
                          { key: 'dutyPaid', label: 'Duty Paid' },
                          { key: 'oocCleared', label: 'OOC Cleared' },
                        ] as const
                      ).map((ms) => {
                        const done = imp[ms.key];
                        return (
                          <button
                            key={ms.key}
                            type="button"
                            onClick={() => markImportMilestone(imp.id, ms.key)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              done
                                ? 'border-[#CFE5D8] bg-[#EAF4EE] text-[#123C32]'
                                : 'border-[#E5EAE3] bg-[#F7F8F3] text-[#78847D] hover:text-[#123C32]'
                            }`}
                          >
                            {done ? (
                              <CheckSquare className="h-3.5 w-3.5 text-[#15966B]" />
                            ) : (
                              <Square className="h-3.5 w-3.5" />
                            )}
                            {ms.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold text-[#78847D]">
                      Multi-Hub Container Allocation (PRC-10)
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#252D29]">
                      {imp.splitAllocations.map((sp) => {
                        const wh = getWarehouseById(sp.warehouseId);
                        return (
                          <span key={sp.warehouseId} className="font-mono">
                            <strong className="font-sans text-[#123C32]">{wh?.city}:</strong>{' '}
                            {sp.containers} ctrs ({sp.mt} MT)
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: REPLENISHMENT */}
      {activeTab === 'replenishment' && (
        <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                  <th className="px-5 py-3.5">Grade / Warehouse</th>
                  <th className="px-4 py-3.5 text-right">Net Free</th>
                  <th className="px-4 py-3.5 text-right">Effective Pos.</th>
                  <th className="px-4 py-3.5 text-right">ROP Trigger</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Suggested Order</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F4EF]">
                {replenishmentItems.map(({ item, ats, effective, rop, status, suggestedQty }) => {
                  const wh = getWarehouseById(item.warehouseId);
                  return (
                    <tr key={item.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-[#123C32]">{item.gradeCode}</div>
                        <div className="text-xs text-[#78847D]">
                          {wh?.name} · Lead {item.leadTimeDays}d ({item.sourceOrigin})
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                        {formatMT(ats)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#123C32] tabular-nums">
                        {formatMT(effective)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-[#78847D] tabular-nums">
                        {formatMT(rop)}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-bold">
                        <span
                          className={
                            status === 'Critical'
                              ? 'text-[#C9443A]'
                              : status === 'Warning'
                              ? 'text-[#B87314]'
                              : status === 'Overstock'
                              ? 'text-[#3A7D8C]'
                              : 'text-[#15966B]'
                          }
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-bold text-[#123C32] tabular-nums">
                        {suggestedQty > 0 ? `${suggestedQty.toFixed(1)} MT` : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {suggestedQty > 0 && status !== 'Overstock' ? (
                          <button
                            type="button"
                            onClick={() => convertSuggestionToPO(item.id, suggestedQty)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#123C32] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15966B]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Create PO
                          </button>
                        ) : (
                          <span className="text-xs text-[#9AA59F]">Balanced</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
