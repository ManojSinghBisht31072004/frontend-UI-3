import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileDown,
  Lock,
  Plus,
  Share2,
} from 'lucide-react';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { Modal } from '../components/Modal';
import { useInventory } from '../context/InventoryContext';
import type { BagSizeKg, InventoryItem } from '../types/inventory';
import {
  downloadFile,
  formatMT,
  getAvailableToSell,
  mtToBags,
} from '../utils/calculations';

export const InventorySectionPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'live';

  const {
    inventory,
    warehouses,
    movements,
    ledger,
    roleMeta,
    globalSearch,
    getWarehouseById,
    addWarehouse,
    toggleWarehouseStatus,
    recordGRN,
    createTransfer,
    submitAdjustment,
    approveMovement,
    notify,
  } = useInventory();

  // Live stock filters
  const [familyFilter, setFamilyFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [shareItem, setShareItem] = useState<InventoryItem | null>(null);

  // Modals state
  const [showAddWh, setShowAddWh] = useState(false);
  const [whForm, setWhForm] = useState({
    code: '',
    name: '',
    city: '',
    state: 'Telangana',
    gstin: '36AAACP1234A1Z8',
    regionalHead: '',
    capacityMT: 700,
    status: 'Active' as 'Active' | 'Planned',
  });

  const [showGrn, setShowGrn] = useState(false);
  const [grnForm, setGrnForm] = useState({
    inventoryId: inventory[0]?.id || '',
    bagCount: 990,
    bagSizeKg: 25 as BagSizeKg,
    damagedBags: 0,
    transporter: 'VRL Logistics',
    vehicleNumber: 'GJ-01-HT-9021',
    lrNumber: 'LR-440912',
  });

  const [showTransfer, setShowTransfer] = useState(false);
  const [strForm, setStrForm] = useState({
    inventoryId: inventory[0]?.id || '',
    destinationWarehouseId: warehouses[1]?.id || '',
    volumeMT: 15,
    transporter: 'TCI Freight',
    vehicleNumber: 'GJ-12-BW-3341',
    eWayBill: 'EWB-249981234560',
  });

  const [showAdjust, setShowAdjust] = useState(false);
  const [adjForm, setAdjForm] = useState({
    inventoryId: inventory[0]?.id || '',
    deltaMT: 0.501,
    reasonCode: 'Floor Count Discrepancy',
    remarks: 'Physical cycle count verification.',
  });

  const families = useMemo(
    () => ['All', ...Array.from(new Set(inventory.map((i) => i.family)))],
    [inventory]
  );
  const states = useMemo(
    () => ['All', ...Array.from(new Set(warehouses.map((w) => w.state)))],
    [warehouses]
  );

  const filteredInventory = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return inventory.filter((item) => {
      const wh = getWarehouseById(item.warehouseId);
      if (familyFilter !== 'All' && item.family !== familyFilter) return false;
      if (stateFilter !== 'All' && wh?.state !== stateFilter) return false;
      if (!q) return true;
      return (
        item.gradeCode.toLowerCase().includes(q) ||
        item.gradeName.toLowerCase().includes(q) ||
        item.producer.toLowerCase().includes(q) ||
        item.application.toLowerCase().includes(q) ||
        (wh?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [inventory, familyFilter, stateFilter, globalSearch, getWarehouseById]);

  const handleExportCSV = () => {
    const header = [
      'Grade Code',
      'Family',
      'Producer',
      'Warehouse',
      'Physical MT',
      'Reserved MT',
      'Hold MT',
      'Net Free MT',
      'In-Transit MT',
      'ETA',
    ].join(',');
    const rows = filteredInventory.map((i) => {
      const wh = getWarehouseById(i.warehouseId);
      return [
        i.gradeCode,
        i.family,
        i.producer,
        `"${wh?.name || i.warehouseId}"`,
        formatMT(i.physicalMT),
        formatMT(i.reservedMT),
        formatMT(i.holdMT),
        formatMT(getAvailableToSell(i)),
        formatMT(i.inTransitMT),
        i.earliestEta,
      ].join(',');
    });
    downloadFile('polytrack-live-stock.csv', [header, ...rows].join('\n'));
    notify('Exported live stock ledger to CSV.');
  };

  const handleCopyWhatsApp = (item: InventoryItem) => {
    const wh = getWarehouseById(item.warehouseId);
    const ats = getAvailableToSell(item);
    const text = [
      `*POLYTRACK Live Stock Availability*`,
      `Grade: ${item.gradeCode} (${item.gradeName})`,
      `Producer: ${item.producer} | Family: ${item.family}`,
      `Warehouse: ${wh?.name || item.warehouseId} (${wh?.state || ''})`,
      `Confirmed Available: ${formatMT(ats)} MT (${mtToBags(ats, item.bagSizeKg).toLocaleString('en-IN')} bags of ${item.bagSizeKg} kg)`,
      `Earliest Inbound ETA: ${item.earliestEta}`,
      `Specs: MFI ${item.mfi} | Density ${item.density}`,
    ].join('\n');
    navigator.clipboard?.writeText(text);
    notify('Branded WhatsApp spec card copied to clipboard.');
  };

  const setTab = (tab: string) => setSearchParams({ tab });

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-3xl">
            Inventory Operations
          </h1>
          <p className="mt-1 text-sm text-[#78847D]">
            Exact 3-decimal MT tracking with Physical, Reserved, Hold, and Net Free buckets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'live' && (
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
            >
              <FileDown className="h-4 w-4 text-[#15966B]" />
              Export CSV
            </button>
          )}
          {activeTab === 'warehouses' && (
            <button
              type="button"
              onClick={() => setShowAddWh(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#123C32]"
            >
              <Plus className="h-4 w-4" />
              Add Warehouse
            </button>
          )}
          {activeTab === 'movements' && (
            <>
              <button
                type="button"
                onClick={() => setShowGrn(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15966B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#123C32]"
              >
                <Plus className="h-4 w-4" />
                Record GRN
              </button>
              <button
                type="button"
                onClick={() => setShowTransfer(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
              >
                <ArrowLeftRight className="h-4 w-4 text-[#15966B]" />
                Transfer (STR)
              </button>
              <button
                type="button"
                onClick={() => setShowAdjust(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
              >
                <ClipboardCheck className="h-4 w-4 text-[#E9A34A]" />
                Cycle Adjustment
              </button>
            </>
          )}
        </div>
      </div>

      <HorizontalTabs
        activeTab={activeTab}
        onChange={setTab}
        tabs={[
          { id: 'live', label: 'Live Stock', count: filteredInventory.length },
          { id: 'warehouses', label: 'Warehouses', count: warehouses.length },
          { id: 'movements', label: 'Stock Movements', count: movements.length },
          { id: 'ledger', label: 'Ledger Log', count: ledger.length },
        ]}
      />

      {/* TAB 1: LIVE STOCK */}
      {activeTab === 'live' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E5EAE3] bg-white p-4 shadow-card">
            <select
              value={familyFilter}
              onChange={(e) => setFamilyFilter(e.target.value)}
              className="rounded-xl border border-[#E5EAE3] bg-[#F7F8F3] px-3 py-2 text-xs font-semibold text-[#252D29] outline-none focus:border-[#15966B]"
            >
              {families.map((f) => (
                <option key={f} value={f}>
                  {f === 'All' ? 'All Polymer Families' : f}
                </option>
              ))}
            </select>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="rounded-xl border border-[#E5EAE3] bg-[#F7F8F3] px-3 py-2 text-xs font-semibold text-[#252D29] outline-none focus:border-[#15966B]"
            >
              {states.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All 6 States' : s}
                </option>
              ))}
            </select>
            {!roleMeta.canViewCostAndMargin && (
              <span className="ml-auto text-xs font-medium text-[#78847D]">
                Purchase cost &amp; margin hidden for {roleMeta.shortLabel} role (TEC-07)
              </span>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3.5">Grade &amp; Producer</th>
                    <th className="px-4 py-3.5">Warehouse</th>
                    <th className="px-4 py-3.5 text-right">Physical (MT)</th>
                    <th className="px-4 py-3.5 text-right">Reserved (MT)</th>
                    <th className="px-4 py-3.5 text-right">Net Free (MT)</th>
                    <th className="px-4 py-3.5 text-right">In Transit</th>
                    {roleMeta.canViewCostAndMargin && (
                      <th className="px-4 py-3.5 text-right">Cost (₹/kg)</th>
                    )}
                    <th className="px-5 py-3.5 text-right">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {filteredInventory.map((item) => {
                    const wh = getWarehouseById(item.warehouseId);
                    const ats = getAvailableToSell(item);
                    const lowStock = ats <= item.safetyStockMT;
                    return (
                      <tr key={item.id} className="hover:bg-[#FAFBF8]">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-[#123C32]">{item.gradeCode}</div>
                          <div className="text-xs text-[#78847D]">
                            {item.family} · {item.producer} · {item.application}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-[#252D29]">{wh?.name}</div>
                          <div className="text-xs text-[#78847D]">
                            {item.subLocation} · {item.bagSizeKg} kg bags
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-medium text-[#252D29] tabular-nums">
                          {formatMT(item.physicalMT)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-medium text-[#B87314] tabular-nums">
                          {formatMT(item.reservedMT)}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div
                            className={`font-mono font-bold tabular-nums ${
                              lowStock ? 'text-[#C9443A]' : 'text-[#15966B]'
                            }`}
                          >
                            {formatMT(ats)}
                          </div>
                          <div className="text-[11px] text-[#78847D]">
                            {mtToBags(ats, item.bagSizeKg).toLocaleString('en-IN')} bags
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="font-mono text-[#252D29] tabular-nums">
                            {formatMT(item.inTransitMT)}
                          </div>
                          <div className="text-[11px] text-[#78847D]">{item.earliestEta}</div>
                        </td>
                        {roleMeta.canViewCostAndMargin && (
                          <td className="px-4 py-3.5 text-right font-mono text-[#252D29] tabular-nums">
                            ₹{item.unitCostInrPerKg.toFixed(2)}
                          </td>
                        )}
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => setShareItem(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAE3] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#123C32] hover:border-[#15966B] hover:text-[#15966B]"
                          >
                            <Share2 className="h-3.5 w-3.5" />
                            Card
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WAREHOUSES */}
      {activeTab === 'warehouses' && (
        <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3.5">Stock Point &amp; City</th>
                    <th className="px-4 py-3.5">State GSTIN</th>
                    <th className="px-4 py-3.5">Utilization</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {warehouses.map((wh) => {
                    const pct = wh.capacityMT > 0 ? Math.round((wh.utilizedMT / wh.capacityMT) * 100) : 0;
                    return (
                      <tr key={wh.id} className="hover:bg-[#FAFBF8]">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-[#123C32]">{wh.name}</div>
                          <div className="text-xs text-[#78847D]">
                            {wh.code} · {wh.city}, {wh.state} · {wh.regionalHead}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#5C6861]">
                          {wh.gstin}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-24 overflow-hidden rounded-full bg-[#EFF3ED]">
                              <div
                                className={`h-full rounded-full ${
                                  pct >= 85 ? 'bg-[#E9A34A]' : 'bg-[#15966B]'
                                }`}
                                style={{ width: `${Math.min(100, pct)}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs font-semibold text-[#252D29] tabular-nums">
                              {pct}%
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#78847D]">
                            {wh.utilizedMT} / {wh.capacityMT} MT
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`text-xs font-bold ${
                              wh.status === 'Active' ? 'text-[#15966B]' : 'text-[#B87314]'
                            }`}
                          >
                            {wh.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => toggleWarehouseStatus(wh.id)}
                            className="text-xs font-semibold text-[#123C32] underline-offset-2 hover:text-[#15966B] hover:underline"
                          >
                            {wh.status === 'Active' ? 'Set Planned' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <h2 className="text-base font-bold text-[#123C32]">Network Footprint</h2>
              <p className="mb-3 text-xs text-[#78847D]">
                Gujarat (8) · Maharashtra (4) · RJ (1) · WB (1) · MP (1) · Telangana Planned (1)
              </p>
              <img
                src="/assets/aistudio/03-india-map-with-pins_299851e0.png"
                alt="POLYTRACK India warehouse network map"
                className="mx-auto max-h-[260px] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <h3 className="text-sm font-bold text-[#123C32]">Connected Hub Operations</h3>
              <p className="mb-3 text-xs text-[#78847D]">
                Live GRN receipts, dispatch instructions, and bag-level inventory tracking.
              </p>
              <img
                src="/assets/aistudio/image_a45e9ffa.png"
                alt="Isometric smart polymer warehouse and dashboard"
                className="mx-auto max-h-[210px] w-full rounded-xl object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STOCK MOVEMENTS */}
      {activeTab === 'movements' && (
        <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                  <th className="px-5 py-3.5">Document &amp; Type</th>
                  <th className="px-4 py-3.5">Grade / Hub</th>
                  <th className="px-4 py-3.5 text-right">Volume &amp; Bags</th>
                  <th className="px-4 py-3.5">Transport / Reason</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F4EF]">
                {movements.map((m) => {
                  const wh = getWarehouseById(m.warehouseId);
                  return (
                    <tr key={m.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-[#123C32]">{m.docNumber}</div>
                        <div className="text-xs text-[#78847D]">
                          {m.type} · {m.timestamp}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-[#252D29]">{m.gradeCode}</div>
                        <div className="text-xs text-[#78847D]">{wh?.name}</div>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="font-mono font-bold text-[#123C32] tabular-nums">
                          {m.volumeMT > 0 ? '+' : ''}
                          {formatMT(m.volumeMT)} MT
                        </div>
                        <div className="text-[11px] text-[#78847D]">
                          {Math.abs(m.bagCount)} × {m.bagSizeKg} kg
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#5C6861]">
                        {m.eWayBill ? (
                          <div>
                            <div className="font-mono font-medium text-[#123C32]">{m.eWayBill}</div>
                            <div>{m.transporter}</div>
                          </div>
                        ) : (
                          m.reasonCode || m.transporter || 'Weighbridge verified'
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-bold text-[#15966B]">
                        <span
                          className={
                            m.status === 'Pending Approval'
                              ? 'text-[#B87314]'
                              : m.status === 'Quarantine'
                              ? 'text-[#C9443A]'
                              : 'text-[#15966B]'
                          }
                        >
                          {m.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {m.status === 'Pending Approval' ? (
                          <button
                            type="button"
                            onClick={() => approveMovement(m.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#123C32] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15966B]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Approve
                          </button>
                        ) : (
                          <span className="text-xs text-[#9AA59F]">Logged</span>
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

      {/* TAB 4: APPEND-ONLY LEDGER LOG */}
      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#DCE5D9] bg-[#F2F6F0] px-4 py-3 text-xs font-semibold text-[#123C32]">
            <Lock className="h-4 w-4 text-[#15966B]" />
            Append-only audit ledger (`stock_ledger_log`) — edits and deletes are permanently disabled (WHS-10, TEC-08).
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EDF1EB] bg-[#FAFBF8] font-semibold text-[#78847D]">
                    <th className="px-5 py-3">Timestamp (UTC)</th>
                    <th className="px-3 py-3">Source Doc</th>
                    <th className="px-3 py-3">Grade / Bucket</th>
                    <th className="px-3 py-3 text-right">Delta (MT)</th>
                    <th className="px-3 py-3 text-right">Pre → Post</th>
                    <th className="px-5 py-3">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {ledger.map((e) => (
                    <tr key={e.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3 font-mono text-[#5C6861] tabular-nums">
                        {e.timestamp}
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold text-[#123C32]">
                        {e.sourceDocId}
                      </td>
                      <td className="px-3 py-3">
                        <span className="font-bold text-[#252D29]">{e.gradeCode}</span>{' '}
                        <span className="text-[#78847D]">· {e.bucket}</span>
                      </td>
                      <td
                        className={`px-3 py-3 text-right font-mono font-bold tabular-nums ${
                          e.deltaMT >= 0 ? 'text-[#15966B]' : 'text-[#C9443A]'
                        }`}
                      >
                        {e.deltaMT >= 0 ? '+' : ''}
                        {formatMT(e.deltaMT)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-[#5C6861] tabular-nums">
                        {formatMT(e.preQtyMT)} → {formatMT(e.postQtyMT)}
                      </td>
                      <td className="px-5 py-3 text-[#5C6861]">
                        {e.actionType} — {e.remarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp / Spec Card Share Modal */}
      <Modal
        open={Boolean(shareItem)}
        onClose={() => setShareItem(null)}
        title="Branded Stock Spec Card"
        subtitle="Ready to share via WhatsApp or buyer inquiry (VIS-06)"
      >
        {shareItem && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#123C32] p-5 text-white">
              <div className="text-xs font-bold tracking-[0.12em] text-[#C8ED70]">
                POLYTRACK STOCK AVAILABILITY
              </div>
              <div className="mt-2 text-2xl font-extrabold">{shareItem.gradeCode}</div>
              <div className="text-sm text-[#B7C9C0]">
                {shareItem.gradeName} · {shareItem.producer}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs">
                <div>
                  <div className="text-[#9CB3A8]">Confirmed Net Free</div>
                  <div className="mt-0.5 font-mono text-lg font-bold text-[#C8ED70] tabular-nums">
                    {formatMT(getAvailableToSell(shareItem))} MT
                  </div>
                </div>
                <div>
                  <div className="text-[#9CB3A8]">Earliest Inbound ETA</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-white">
                    {shareItem.earliestEta}
                  </div>
                </div>
                <div>
                  <div className="text-[#9CB3A8]">MFI / Density</div>
                  <div className="mt-0.5 font-semibold">
                    {shareItem.mfi} · {shareItem.density}
                  </div>
                </div>
                <div>
                  <div className="text-[#9CB3A8]">Location</div>
                  <div className="mt-0.5 font-semibold">
                    {getWarehouseById(shareItem.warehouseId)?.name}
                  </div>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyWhatsApp(shareItem)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
            >
              <Copy className="h-4 w-4" />
              Copy WhatsApp Text Card
            </button>
          </div>
        )}
      </Modal>

      {/* Add Warehouse Modal */}
      <Modal
        open={showAddWh}
        onClose={() => setShowAddWh(false)}
        title="Add New Warehouse"
        subtitle="Configure State GSTIN and capacity without code changes (PRD-14)"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!whForm.code || !whForm.name || !whForm.city) return;
            addWarehouse(whForm);
            setShowAddWh(false);
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="Hub Code (e.g. TS-HYD2)"
              value={whForm.code}
              onChange={(e) => setWhForm({ ...whForm, code: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm outline-none focus:border-[#15966B]"
            />
            <input
              required
              placeholder="City"
              value={whForm.city}
              onChange={(e) => setWhForm({ ...whForm, city: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm outline-none focus:border-[#15966B]"
            />
          </div>
          <input
            required
            placeholder="Warehouse Name"
            value={whForm.name}
            onChange={(e) => setWhForm({ ...whForm, name: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm outline-none focus:border-[#15966B]"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="State"
              value={whForm.state}
              onChange={(e) => setWhForm({ ...whForm, state: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm outline-none focus:border-[#15966B]"
            />
            <input
              required
              placeholder="State GSTIN"
              value={whForm.gstin}
              onChange={(e) => setWhForm({ ...whForm, gstin: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 font-mono text-sm outline-none focus:border-[#15966B]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="Regional Head"
              value={whForm.regionalHead}
              onChange={(e) => setWhForm({ ...whForm, regionalHead: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm outline-none focus:border-[#15966B]"
            />
            <input
              type="number"
              required
              placeholder="Capacity (MT)"
              value={whForm.capacityMT}
              onChange={(e) => setWhForm({ ...whForm, capacityMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2.5 font-mono text-sm outline-none focus:border-[#15966B]"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Save &amp; Activate Warehouse
          </button>
        </form>
      </Modal>

      {/* Record GRN Modal */}
      <Modal
        open={showGrn}
        onClose={() => setShowGrn(false)}
        title="Record Goods Receipt Note (GRN)"
        subtitle="990 bags × 25 kg = exact 24.750 MT (AC-01)"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            recordGRN(grnForm);
            setShowGrn(false);
          }}
        >
          <select
            value={grnForm.inventoryId}
            onChange={(e) => setGrnForm({ ...grnForm, inventoryId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {inventory.map((i) => (
              <option key={i.id} value={i.id}>
                {i.gradeCode} — {getWarehouseById(i.warehouseId)?.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#78847D]">Total Bags</label>
              <input
                type="number"
                required
                value={grnForm.bagCount}
                onChange={(e) => setGrnForm({ ...grnForm, bagCount: Number(e.target.value) })}
                className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#78847D]">Bag Size (kg)</label>
              <select
                value={grnForm.bagSizeKg}
                onChange={(e) => setGrnForm({ ...grnForm, bagSizeKg: Number(e.target.value) as BagSizeKg })}
                className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
              >
                <option value={25}>25 kg</option>
                <option value={50}>50 kg</option>
                <option value={750}>750 kg</option>
                <option value={1000}>1,000 kg</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#78847D]">Damaged Bags</label>
              <input
                type="number"
                min={0}
                value={grnForm.damagedBags}
                onChange={(e) => setGrnForm({ ...grnForm, damagedBags: Number(e.target.value) })}
                className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
              />
            </div>
          </div>
          <div className="rounded-xl bg-[#F2F6F0] px-4 py-2.5 text-xs font-semibold text-[#123C32]">
            Net Weight:{' '}
            <span className="font-mono">
              {((grnForm.bagCount * grnForm.bagSizeKg) / 1000).toFixed(3)} MT
            </span>
            {grnForm.damagedBags > 0 && ' · Damaged bags auto-routed to Quarantine Hold'}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Transporter"
              value={grnForm.transporter}
              onChange={(e) => setGrnForm({ ...grnForm, transporter: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
            />
            <input
              placeholder="LR Number"
              value={grnForm.lrNumber}
              onChange={(e) => setGrnForm({ ...grnForm, lrNumber: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Validate &amp; Post GRN
          </button>
        </form>
      </Modal>

      {/* Transfer STR Modal */}
      <Modal
        open={showTransfer}
        onClose={() => setShowTransfer(false)}
        title="Create Inter-Warehouse Transfer (STR)"
        subtitle="Mandatory e-Way Bill for stock transfers (WHS-05)"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (createTransfer(strForm)) setShowTransfer(false);
          }}
        >
          <select
            value={strForm.inventoryId}
            onChange={(e) => setStrForm({ ...strForm, inventoryId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {inventory.map((i) => (
              <option key={i.id} value={i.id}>
                {i.gradeCode} — {getWarehouseById(i.warehouseId)?.name} (Free: {formatMT(getAvailableToSell(i))} MT)
              </option>
            ))}
          </select>
          <select
            value={strForm.destinationWarehouseId}
            onChange={(e) => setStrForm({ ...strForm, destinationWarehouseId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                Destination: {w.name} ({w.state})
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.001"
              required
              placeholder="Volume MT"
              value={strForm.volumeMT}
              onChange={(e) => setStrForm({ ...strForm, volumeMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
            <input
              required
              placeholder="e-Way Bill Number"
              value={strForm.eWayBill}
              onChange={(e) => setStrForm({ ...strForm, eWayBill: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#15966B] py-3 text-sm font-bold text-white hover:bg-[#123C32]"
          >
            Dispatch Transfer-Out
          </button>
        </form>
      </Modal>

      {/* Cycle Adjustment Modal */}
      <Modal
        open={showAdjust}
        onClose={() => setShowAdjust(false)}
        title="Cycle Count & Stock Adjustment"
        subtitle="Adjustments > 0.500 MT require Executive Partner sign-off (WHS-09)"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            submitAdjustment(adjForm);
            setShowAdjust(false);
          }}
        >
          <select
            value={adjForm.inventoryId}
            onChange={(e) => setAdjForm({ ...adjForm, inventoryId: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2.5 text-sm"
          >
            {inventory.map((i) => (
              <option key={i.id} value={i.id}>
                {i.gradeCode} — {getWarehouseById(i.warehouseId)?.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.001"
              required
              placeholder="Delta MT (e.g. -0.501)"
              value={adjForm.deltaMT}
              onChange={(e) => setAdjForm({ ...adjForm, deltaMT: Number(e.target.value) })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 font-mono text-sm"
            />
            <select
              value={adjForm.reasonCode}
              onChange={(e) => setAdjForm({ ...adjForm, reasonCode: e.target.value })}
              className="rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
            >
              <option>Floor Count Discrepancy</option>
              <option>Packaging Tear/Spillage</option>
              <option>Moisture/Evaporation Variance</option>
              <option>Repacking Loss</option>
              <option>Sampling Allocation</option>
            </select>
          </div>
          <input
            required
            placeholder="Audit remarks"
            value={adjForm.remarks}
            onChange={(e) => setAdjForm({ ...adjForm, remarks: e.target.value })}
            className="w-full rounded-xl border border-[#E5EAE3] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-[#123C32] py-3 text-sm font-bold text-white hover:bg-[#15966B]"
          >
            {Math.abs(adjForm.deltaMT) > 0.5
              ? 'Submit for Partner Approval'
              : 'Apply Adjustment'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
