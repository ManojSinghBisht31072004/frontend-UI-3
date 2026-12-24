import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, ArrowUpRight, Filter, Layers } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { OVERVIEW_VOLUME_SERIES } from '../data/demandData';
import { formatMTCompact, getAvailableToSell } from '../utils/calculations';

export const OverviewPage: React.FC = () => {
  const {
    inventory,
    warehouses,
    movements,
    imports,
    globalSearch,
    selectedTimeframe,
    getWarehouseById,
  } = useInventory();

  const metrics = useMemo(() => {
    const physical = inventory.reduce((s, i) => s + i.physicalMT, 0);
    const reserved = inventory.reduce((s, i) => s + i.reservedMT, 0);
    const hold = inventory.reduce((s, i) => s + i.holdMT, 0);
    const available = inventory.reduce((s, i) => s + getAvailableToSell(i), 0);
    const inTransit = inventory.reduce((s, i) => s + i.inTransitMT, 0);
    return { physical, reserved, hold, available, inTransit };
  }, [inventory]);

  const activeHubsCount = warehouses.filter((w) => w.status === 'Active').length;
  const highestUtilizationHub = [...warehouses].sort(
    (a, b) => b.utilizedMT / b.capacityMT - a.utilizedMT / a.capacityMT
  )[0];

  const topRegions = useMemo(() => {
    return [
      {
        label: 'Mumbai Bhiwandi Hub',
        volumeMT: 1188,
        pct: Math.round((1188 / 1350) * 100),
        warning: true,
      },
      {
        label: 'Gujarat Complex (8 Hubs)',
        volumeMT: 4549,
        pct: 71,
        warning: false,
      },
      {
        label: 'Nhava Sheva CFS Annex',
        volumeMT: 724,
        pct: 76,
        warning: false,
      },
      {
        label: 'Kolkata & Jaipur Hubs',
        volumeMT: 858,
        pct: 61,
        warning: false,
      },
    ];
  }, []);

  const chartData = useMemo(() => {
    if (selectedTimeframe === 'Last 7 Days') {
      return OVERVIEW_VOLUME_SERIES.slice(-4);
    }
    return OVERVIEW_VOLUME_SERIES;
  }, [selectedTimeframe]);

  const filteredMovements = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return movements.slice(0, 5);
    return movements
      .filter(
        (m) =>
          m.gradeCode.toLowerCase().includes(q) ||
          m.docNumber.toLowerCase().includes(q) ||
          m.family.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [movements, globalSearch]);

  const statusTextColor = (status: string) => {
    if (status === 'Received' || status === 'Dispatched') return 'text-[#15966B]';
    if (status === 'In Transit') return 'text-[#2D6E7E]';
    if (status === 'Allocated' || status === 'Pending Approval') return 'text-[#B87314]';
    return 'text-[#C9443A]';
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-[32px]">
            Good morning, here&apos;s your inventory.
          </h1>
          <p className="mt-1 text-sm text-[#78847D]">
            {activeHubsCount} active stock points · 1 planned (Hyderabad) · {selectedTimeframe}
          </p>
        </div>

        <Link
          to="/sales-demand?tab=cockpit"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15966B] hover:text-[#123C32]"
        >
          Open Buying Cockpit
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* 4 Primary KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#78847D]">Total Active Stock</span>
            <span className="font-mono text-xs font-semibold text-[#15966B] tabular-nums">
              +14.2%
            </span>
          </div>
          <div className="mt-3 font-mono text-[32px] font-bold leading-none tracking-tight text-[#123C32] tabular-nums">
            {formatMTCompact(metrics.physical)}{' '}
            <span className="text-base font-semibold text-[#78847D]">MT</span>
          </div>
          <div className="mt-2.5 text-xs text-[#78847D]">
            450+ polymer grades · 6 states
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#78847D]">Available Volume</span>
            <span className="font-mono text-xs font-semibold text-[#15966B] tabular-nums">
              +8.4%
            </span>
          </div>
          <div className="mt-3 font-mono text-[32px] font-bold leading-none tracking-tight text-[#123C32] tabular-nums">
            {formatMTCompact(metrics.available)}{' '}
            <span className="text-base font-semibold text-[#78847D]">MT</span>
          </div>
          <div className="mt-2.5 text-xs text-[#78847D]">
            Net Free Stock ready for booking
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#78847D]">In Transit / Incoming</span>
            <span className="font-mono text-xs font-semibold text-[#15966B] tabular-nums">
              +12.1%
            </span>
          </div>
          <div className="mt-3 font-mono text-[32px] font-bold leading-none tracking-tight text-[#123C32] tabular-nums">
            {formatMTCompact(metrics.inTransit)}{' '}
            <span className="text-base font-semibold text-[#78847D]">MT</span>
          </div>
          <div className="mt-2.5 text-xs text-[#78847D]">
            {imports.length} ocean B/Ls &amp; active road POs
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#78847D]">Reserved / Allocated</span>
            <span className="font-mono text-xs font-semibold text-[#B87314] tabular-nums">
              {formatMTCompact(metrics.hold)} MT hold
            </span>
          </div>
          <div className="mt-3 font-mono text-[32px] font-bold leading-none tracking-tight text-[#123C32] tabular-nums">
            {formatMTCompact(metrics.reserved)}{' '}
            <span className="text-base font-semibold text-[#78847D]">MT</span>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#B87314]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {highestUtilizationHub.city} at{' '}
              {Math.round(
                (highestUtilizationHub.utilizedMT / highestUtilizationHub.capacityMT) * 100
              )}
              % capacity
            </span>
          </div>
        </div>
      </div>

      {/* Main Analytics Split: Emerald Area Chart + Regional Distribution */}
      <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-card">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#123C32]">
                Live Inventory Volume &amp; Flow
              </h2>
              <p className="text-xs text-[#78847D]">
                Weekly metric ton trajectory across stock buckets
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5C6861]">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15966B]" />
                Available
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C8ED70]" />
                Reserved
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#78847D]" />
                In Transit
              </span>
            </div>
          </div>

          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="availGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#15966B" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#15966B" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="rsvGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8ED70" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#C8ED70" stopOpacity={0.04} />
                  </linearGradient>
                  <linearGradient id="transitGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#78847D" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#78847D" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1EB" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#78847D', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#78847D', fontSize: 12 }}
                  tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E5EAE3',
                    boxShadow: '0 8px 24px rgba(18,60,50,0.08)',
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="available"
                  name="Available (MT)"
                  stroke="#15966B"
                  strokeWidth={2.5}
                  fill="url(#availGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="inTransit"
                  name="In Transit (MT)"
                  stroke="#78847D"
                  strokeWidth={2}
                  fill="url(#transitGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="reserved"
                  name="Reserved (MT)"
                  stroke="#9AC93A"
                  strokeWidth={2}
                  fill="url(#rsvGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#123C32]">
                Stock Distribution by Region
              </h2>
              <p className="text-xs text-[#78847D]">Capacity utilization across key hubs</p>
            </div>
            <Layers className="h-4 w-4 text-[#78847D]" />
          </div>

          <div className="flex-1 space-y-5">
            {topRegions.map((reg) => (
              <div key={reg.label}>
                <div className="mb-2 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold text-[#252D29]">{reg.label}</span>
                  <span className="shrink-0 font-mono text-xs text-[#78847D] tabular-nums">
                    {reg.volumeMT.toLocaleString('en-IN')} MT · {reg.pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFF3ED]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      reg.warning ? 'bg-[#E9A34A]' : 'bg-[#15966B]'
                    }`}
                    style={{ width: `${Math.min(100, reg.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/inventory?tab=warehouses"
            className="mt-6 inline-flex items-center justify-between rounded-xl border border-[#E5EAE3] bg-[#F7F8F3] px-4 py-2.5 text-xs font-semibold text-[#123C32] transition-colors hover:border-[#15966B]/40 hover:bg-[#EFF5ED]"
          >
            Inspect all 16 stock points
            <ArrowUpRight className="h-4 w-4 text-[#15966B]" />
          </Link>
        </section>
      </div>

      {/* Recent Stock Movements Table (concise 5 columns) */}
      <section className="rounded-2xl border border-[#E5EAE3] bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EB] px-6 py-4">
          <h2 className="text-base font-bold text-[#123C32]">
            Recent Stock Movements &amp; Shipments
          </h2>
          <Link
            to="/inventory?tab=movements"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAE3] bg-white px-3 py-1.5 text-xs font-semibold text-[#123C32] hover:bg-[#F7F8F3]"
          >
            <Filter className="h-3.5 w-3.5 text-[#15966B]" />
            View all movements
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDF1EB] text-xs font-semibold text-[#78847D]">
                <th className="px-6 py-3">Grade / Material</th>
                <th className="px-4 py-3">Warehouse</th>
                <th className="px-4 py-3 text-right">Volume</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-6 py-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F4EF]">
              {filteredMovements.map((m) => {
                const wh = getWarehouseById(m.warehouseId);
                return (
                  <tr
                    key={m.id}
                    className="transition-colors hover:bg-[#FAFBF8]"
                  >
                    <td className="px-6 py-3.5">
                      <div className="font-semibold text-[#123C32]">
                        {m.family} — {m.gradeCode}
                      </div>
                      <div className="text-xs text-[#78847D]">{m.docNumber} · {m.type}</div>
                    </td>
                    <td className="px-4 py-3.5 text-[#252D29]">
                      {wh ? wh.name : m.warehouseId}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#123C32] tabular-nums">
                      {m.volumeMT > 0 ? '+' : ''}
                      {m.volumeMT.toFixed(3)} MT
                    </td>
                    <td className={`px-4 py-3.5 font-semibold ${statusTextColor(m.status)}`}>
                      {m.status}
                    </td>
                    <td className="px-6 py-3.5 text-right text-xs text-[#78847D]">
                      {m.timestamp}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
