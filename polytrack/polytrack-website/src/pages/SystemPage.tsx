import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Globe, ShieldCheck } from 'lucide-react';
import { HorizontalTabs } from '../components/HorizontalTabs';
import { APP_CONFIG } from '../config';
import { useInventory } from '../context/InventoryContext';
import { ROLES } from '../data/warehouses';
import { downloadFile, formatMT, getAvailableToSell } from '../utils/calculations';

export const SystemPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'integrations';

  const {
    inventory,
    salesOrders,
    role,
    setRole,
    togglePortalPublish,
    togglePortalMode,
    notify,
  } = useInventory();

  const handleExportTallyJson = () => {
    const payload = salesOrders
      .filter((s) => s.stage === 'Dispatched')
      .map((s) => ({
        voucher: s.soNumber,
        customer: s.customerName,
        grade: s.gradeCode,
        qtyMT: s.quantityMT,
        hsnCode: inventory.find((i) => i.gradeCode === s.gradeCode)?.hsnCode || '3901',
        taxBreakdown: { igstPct: 18 },
      }));
    downloadFile(
      'polytrack-tally-sync.json',
      JSON.stringify({ exportedAt: new Date().toISOString(), vouchers: payload }, null, 2),
      'application/json'
    );
    notify('Tally ERP JSON payload exported.');
  };

  const handleExportPortalApi = () => {
    const publicGrades = inventory
      .filter((i) => i.portalPublished)
      .map((i) => {
        const ats = getAvailableToSell(i);
        return {
          gradeCode: i.gradeCode,
          family: i.family,
          producer: i.producer,
          availability:
            i.portalMode === 'Exact'
              ? `${formatMT(ats)} MT`
              : ats > i.safetyStockMT
              ? 'In Stock'
              : ats > 0
              ? 'Limited Availability'
              : 'Backorder / In-Transit',
        };
      });
    downloadFile(
      'polytrack-buyer-portal-feed.json',
      JSON.stringify({ grades: publicGrades }, null, 2),
      'application/json'
    );
    notify('Buyer portal REST API feed generated (no internal costs or hub IDs).');
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-3xl">
          Integrations &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-[#78847D]">
          Accounting sync exports, buyer portal publishing rules, and role-based access preview.
        </p>
      </div>

      <HorizontalTabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams({ tab })}
        tabs={[
          { id: 'integrations', label: 'Integrations' },
          { id: 'settings', label: 'Settings & Roles' },
        ]}
      />

      {activeTab === 'integrations' && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <div className="text-sm font-bold text-[#123C32]">Tally ERP &amp; GST Sync</div>
              <p className="mt-1 text-xs text-[#78847D]">
                Export invoice numbers, HSN codes (3901/3902/3904), and tax breakdowns (SAL-06).
              </p>
              <button
                type="button"
                onClick={handleExportTallyJson}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#123C32] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15966B]"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON Payload
              </button>
            </div>

            <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <div className="text-sm font-bold text-[#123C32]">Buyer Portal REST API</div>
              <p className="mt-1 text-xs text-[#78847D]">
                Publish approved live availability without exposing cost, margin, or warehouse IDs.
              </p>
              <button
                type="button"
                onClick={handleExportPortalApi}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#15966B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#123C32]"
              >
                <Globe className="h-3.5 w-3.5" />
                Export Portal Feed
              </button>
            </div>

            <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
              <div className="text-sm font-bold text-[#123C32]">WhatsApp Business Alerts</div>
              <p className="mt-1 text-xs text-[#78847D]">
                Automated templates for 5-day detention countdowns, 24h reservation lapse, and low stock.
              </p>
              <button
                type="button"
                onClick={() => notify('Test alert template verified for dispatch.')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
              >
                Preview Alert Rule
              </button>
            </div>
          </div>

          {/* Buyer Portal Publishing Matrix */}
          <section className="overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
            <div className="border-b border-[#EDF1EB] px-5 py-4">
              <h2 className="text-sm font-bold text-[#123C32]">
                Buyer Portal Publishing Controls (VIS-08 / VIS-09)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="bg-[#FAFBF8] text-xs font-semibold text-[#78847D]">
                    <th className="px-5 py-3">Grade</th>
                    <th className="px-4 py-3">Family</th>
                    <th className="px-4 py-3">Visibility Mode</th>
                    <th className="px-5 py-3 text-right">Published Online</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F4EF]">
                  {inventory.slice(0, 8).map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAFBF8]">
                      <td className="px-5 py-3 font-bold text-[#123C32]">{item.gradeCode}</td>
                      <td className="px-4 py-3 text-xs text-[#5C6861]">{item.family}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => togglePortalMode(item.id)}
                          className="rounded-lg border border-[#E5EAE3] bg-[#F7F8F3] px-2.5 py-1 text-xs font-semibold text-[#123C32] hover:border-[#15966B]"
                        >
                          {item.portalMode}
                        </button>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => togglePortalPublish(item.id)}
                          className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                            item.portalPublished
                              ? 'bg-[#15966B] text-white'
                              : 'bg-[#E5EAE3] text-[#5C6861]'
                          }`}
                        >
                          {item.portalPublished ? 'Published' : 'Hidden'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-card">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#15966B]" />
              <h2 className="text-base font-bold text-[#123C32]">
                Role-Based Access Control Preview (BRD Section 5)
              </h2>
            </div>
            <p className="mb-5 text-xs text-[#78847D]">
              Switch roles to verify that purchase cost, landed margin, and other customer names are hidden for Sales and Warehouse roles.
            </p>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {ROLES.map((r) => {
                const active = r.id === role;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setRole(r.id);
                      notify(`Switched active view to ${r.label}.`);
                    }}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#15966B] bg-[#F2F7F3] ring-1 ring-[#15966B]/30'
                        : 'border-[#E5EAE3] bg-white hover:border-[#C7D5C4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#123C32]">{r.label}</span>
                      {active && (
                        <span className="text-[11px] font-bold text-[#15966B]">Active</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C6861]">
                      {r.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-card">
            <h2 className="text-base font-bold text-[#123C32]">Configured Business Rules</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-[#F7F8F3] p-4">
                <div className="text-xs text-[#78847D]">Auto-Approve Reservation</div>
                <div className="mt-1 font-mono text-lg font-bold text-[#123C32]">
                  ≤ {APP_CONFIG.thresholds.autoApproveReservationMT} MT / {APP_CONFIG.thresholds.autoApproveReservationHours}h
                </div>
              </div>
              <div className="rounded-xl bg-[#F7F8F3] p-4">
                <div className="text-xs text-[#78847D]">Partner Approval Trigger</div>
                <div className="mt-1 font-mono text-lg font-bold text-[#123C32]">
                  &gt; {APP_CONFIG.thresholds.partnerApprovalAdjustmentMT.toFixed(3)} MT
                </div>
              </div>
              <div className="rounded-xl bg-[#F7F8F3] p-4">
                <div className="text-xs text-[#78847D]">Detention Countdown</div>
                <div className="mt-1 font-mono text-lg font-bold text-[#123C32]">
                  {APP_CONFIG.thresholds.detentionWarningDays} Days Prior
                </div>
              </div>
              <div className="rounded-xl bg-[#F7F8F3] p-4">
                <div className="text-xs text-[#78847D]">Bag Size Options</div>
                <div className="mt-1 font-mono text-lg font-bold text-[#123C32]">
                  {APP_CONFIG.bagSizesKg.join(' / ')} kg
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
