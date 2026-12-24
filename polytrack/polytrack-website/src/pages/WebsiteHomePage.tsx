import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FloatingPillHeader } from '../components/FloatingPillHeader';
import { Modal } from '../components/Modal';
import { useInventory } from '../context/InventoryContext';
import {
  getAvailableToSell,
  getReorderPoint,
  getReplenishmentStatus,
  getSuggestedOrderQty,
} from '../utils/calculations';

const MOVEMENT_SERIES_6M = [
  { month: 'Jul', purchase: 4050, sales: 1920, stockLevel: 4280 },
  { month: 'Aug', purchase: 5420, sales: 3560, stockLevel: 5620 },
  { month: 'Sep', purchase: 4580, sales: 3210, stockLevel: 4890 },
  { month: 'Oct', purchase: 6040, sales: 4720, stockLevel: 6280 },
  { month: 'Nov', purchase: 7180, sales: 4020, stockLevel: 7820 },
  { month: 'Dec', purchase: 6240, sales: 4060, stockLevel: 6420 },
];

const MOVEMENT_SERIES_3M = MOVEMENT_SERIES_6M.slice(-3);

const MOVEMENT_SERIES_12M = [
  { month: 'Jan', purchase: 3100, sales: 1850, stockLevel: 3600 },
  { month: 'Feb', purchase: 3650, sales: 2210, stockLevel: 4120 },
  { month: 'Mar', purchase: 4220, sales: 2680, stockLevel: 4540 },
  { month: 'Apr', purchase: 3890, sales: 2420, stockLevel: 4310 },
  { month: 'May', purchase: 4410, sales: 2950, stockLevel: 4790 },
  { month: 'Jun', purchase: 4680, sales: 3120, stockLevel: 5040 },
  ...MOVEMENT_SERIES_6M,
];

const FEATURES = [
  {
    iconSrc: '/assets/aistudio/10-stock-analytics-icon_fd7cd351.png',
    title: 'Real-Time Stock Visibility',
    desc: 'Know what you have, where it is.',
    to: '/inventory',
  },
  {
    iconSrc: '/assets/aistudio/06-feature-warehouse-icon_a5fdb708.png',
    title: 'Multi-Warehouse Management',
    desc: 'Track across 16 stock points.',
    to: '/inventory?tab=warehouses',
  },
  {
    iconSrc: '/assets/aistudio/07-feature-ai-brain-icon_4b86f692.png',
    title: 'AI-Powered Insights',
    desc: 'Forecast, plan and optimize.',
    to: '/sales-demand?tab=cockpit',
  },
  {
    iconSrc: '/assets/aistudio/08-feature-security-icon_ec5239d6.png',
    title: 'Secure & Reliable',
    desc: 'Built with enterprise-grade security.',
    to: '/system?tab=settings',
  },
  {
    iconSrc: '/assets/aistudio/09-feature-integration-lightning-icon_c613856e.png',
    title: 'Seamless Integrations',
    desc: 'Connect with Tally, GST & more.',
    to: '/system?tab=integrations',
  },
];

const PARTNERS = [
  { name: 'Reliance Industries', src: '/src/assets/images/reliance_color_logo_1798098084223.jpg' },
  { name: 'GAIL', src: '/src/assets/images/gail_color_logo_1798098085126.jpg' },
  { name: 'IndianOil', src: '/src/assets/images/indianoil_color_logo_1798098085538.jpg' },
  { name: 'HP / HPL', src: '/src/assets/images/hp_color_logo_1798098085554.jpg' },
  { name: 'OPaL', src: '/src/assets/images/opal_color_logo_1798098085125.jpg' },
  { name: 'Nayara Energy', src: '/src/assets/images/nayara_color_logo_1798098085836.jpg' },
];

export const WebsiteHomePage: React.FC = () => {
  const { inventory, imports, lostDemand, convertSuggestionToPO, notify } = useInventory();
  const [chartPeriod, setChartPeriod] = useState<'Last 3 Months' | 'Last 6 Months' | 'Last 12 Months'>('Last 6 Months');
  const [assistantOpen, setAssistantOpen] = useState(false);

  const chartData = useMemo(() => {
    if (chartPeriod === 'Last 3 Months') return MOVEMENT_SERIES_3M;
    if (chartPeriod === 'Last 12 Months') return MOVEMENT_SERIES_12M;
    return MOVEMENT_SERIES_6M;
  }, [chartPeriod]);

  const liveRecommendations = useMemo(() => {
    const urgentRestocks = inventory
      .filter((i) => {
        const st = getReplenishmentStatus(i);
        return st === 'Critical' || st === 'Warning';
      })
      .map((item) => ({
        item,
        ats: getAvailableToSell(item),
        rop: getReorderPoint(item),
        qty: getSuggestedOrderQty(item),
        status: getReplenishmentStatus(item),
      }))
      .slice(0, 3);

    const detentionRisks = imports.filter(
      (imp) => imp.status === 'At Port/CFS' && imp.freeDaysAllowed - imp.daysElapsedAtPort <= 5
    );

    const unfulfilled = lostDemand.slice(0, 2);
    return { urgentRestocks, detentionRisks, unfulfilled };
  }, [inventory, imports, lostDemand]);

  const hubSummary = [
    { city: 'Ahmedabad', mt: '3,200 MT', dot: 'bg-[#15966B]' },
    { city: 'Mumbai', mt: '2,980 MT', dot: 'bg-[#D9B83C]' },
    { city: 'Vadodara', mt: '1,760 MT', dot: 'bg-[#15966B]' },
    { city: 'Kolkata', mt: '1,420 MT', dot: 'bg-[#15966B]' },
  ];

  const stateList = [
    'Gujarat',
    'Maharashtra',
    'Rajasthan',
    'Madhya Pradesh',
    'West Bengal',
    'Telangana',
  ];

  const activityItems = [
    {
      title: 'Stock received at Ahmedabad Warehouse',
      time: '2 min ago',
      delta: '+500 MT',
      iconBg: 'bg-[#E6F6EC] text-[#15966B] ring-4 ring-[#F2FAF5]',
      pillBg: 'bg-[#E6F6EC] text-[#127955]',
    },
    {
      title: 'Sales order dispatched to Reliance Industries',
      time: '5 min ago',
      delta: '-250 MT',
      iconBg: 'bg-[#E8F2FC] text-[#2B6CB0] ring-4 ring-[#F3F8FD]',
      pillBg: 'bg-[#E8F2FC] text-[#225A94]',
    },
    {
      title: 'Transfer completed: Mumbai → Pune',
      time: '12 min ago',
      delta: '+300 MT',
      iconBg: 'bg-[#F0EBFC] text-[#6B46C1] ring-4 ring-[#F8F5FE]',
      pillBg: 'bg-[#F0EBFC] text-[#5535A3]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F3] text-[#252D29]">
      {/* Top Website Header matching reference */}
      <FloatingPillHeader />

      {/* HERO SECTION with real industrial polymer facility photograph */}
      <section className="relative overflow-hidden border-b border-[#E5EAE3]">
        <img
          src="/assets/aistudio/image_3b00f35d.png"
          alt="Modern polymer silo storage facility"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-55"
          referrerPolicy="no-referrer"
        />
        {/* Soft ivory-to-transparent gradient overlay for razor-sharp headline legibility */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(247,248,243,0.98) 0%, rgba(247,248,243,0.93) 44%, rgba(235,244,240,0.48) 76%, rgba(220,235,230,0.28) 100%)',
          }}
        />
        {/* Bottom emerald/lime ribbon wave inside hero */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-r from-[#5EB84C]/85 via-[#15966B]/85 to-[#123C32]/90" style={{ clipPath: 'polygon(0 58%, 22% 84%, 52% 62%, 78% 72%, 100% 34%, 100% 100%, 0 100%)' }} />

        <div className="relative mx-auto max-w-[1280px] px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            {/* Left Copy Column */}
            <div className="max-w-[540px]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E1F0E2] px-3.5 py-1.5 text-xs font-bold text-[#123C32] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#15966B]" />
                Intelligent Inventory Control
              </div>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#123C32] sm:text-[52px] lg:text-[58px]">
                Complete visibility.
                <br />
                Smarter inventory.
              </h1>

              <p className="mt-5 text-[17px] leading-relaxed text-[#384740]">
                450+ polymer grades. 16 stock points.
                <br />
                One connected operation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/inventory"
                  className="inline-flex items-center gap-2 rounded-full bg-[#123C32] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15966B]"
                >
                  Explore Inventory
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/sales-demand?tab=cockpit"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8D4C2] bg-white/95 px-6 py-3.5 text-sm font-bold text-[#123C32] shadow-sm transition-colors hover:border-[#15966B] hover:bg-[#F2F7F3]"
                >
                  View Analytics
                  <BarChart3 className="h-4 w-4 text-[#15966B]" />
                </Link>
              </div>

              {/* 3 Compact Stat Items using provided PNG icons */}
              <div className="mt-10 flex flex-wrap items-center gap-7 sm:gap-9">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/05-feature-inventory-cube-icon_f7d3f34c.png"
                    alt="Polymer grades icon"
                    className="h-10 w-10 rounded-xl object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="font-mono text-xl font-extrabold leading-none text-[#123C32] tabular-nums">
                      450+
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-[#4F5D55]">
                      Polymer Grades
                    </div>
                  </div>
                </div>
                <div className="h-8 w-px bg-[#C7D6C8]" />
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/11-location-pin-icon_bfaaec8e.png"
                    alt="Stock points pin icon"
                    className="h-9 w-9 object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="font-mono text-xl font-extrabold leading-none text-[#123C32] tabular-nums">
                      16
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-[#4F5D55]">
                      Stock Points
                    </div>
                  </div>
                </div>
                <div className="h-8 w-px bg-[#C7D6C8]" />
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/12-india-silhouette-icon_8227b257.png"
                    alt="India states icon"
                    className="h-9 w-9 object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="font-mono text-xl font-extrabold leading-none text-[#123C32] tabular-nums">
                      6
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-[#4F5D55]">States</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Inventory Showcase Card */}
            <div className="mx-auto w-full max-w-[495px] rounded-[28px] border border-[#DCE5D9] bg-white/95 p-6 shadow-floating backdrop-blur-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#252D29]">
                    <img
                      src="/assets/aistudio/10-stock-analytics-icon_fd7cd351.png"
                      alt="Total inventory chart"
                      className="h-7 w-7 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    Total Inventory
                  </div>
                  <div className="mt-2 font-mono text-[42px] font-extrabold leading-none tracking-tight text-[#123C32] tabular-nums">
                    8,450{' '}
                    <span className="text-xl font-bold text-[#4F5D55]">MT</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-[#15966B] tabular-nums">
                    ↑ +14.2%
                  </div>
                  <div className="text-[11px] text-[#78847D]">vs last month</div>
                </div>
              </div>

              {/* 3 Tinted Stock Bucket Tiles using provided PNG status tiles */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-2xl bg-[#ECF7F0] p-3">
                  <img
                    src="/assets/aistudio/15-status-available-icon_c73cd8ae.png"
                    alt="Available"
                    className="h-8 w-8 rounded-lg object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-2 text-[11px] font-medium text-[#4F5D55]">Available</div>
                  <div className="font-mono text-sm font-extrabold text-[#123C32] tabular-nums">
                    6,280 MT
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FDF4E7] p-3">
                  <img
                    src="/assets/aistudio/16-status-reserved-icon_f85cefb8.png"
                    alt="Reserved"
                    className="h-8 w-8 rounded-lg object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-2 text-[11px] font-medium text-[#4F5D55]">Reserved</div>
                  <div className="font-mono text-sm font-extrabold text-[#123C32] tabular-nums">
                    1,420 MT
                  </div>
                </div>
                <div className="rounded-2xl bg-[#EDF4FC] p-3">
                  <img
                    src="/assets/aistudio/17-status-in-transit-icon_520bc8fc.png"
                    alt="In Transit"
                    className="h-8 w-8 rounded-lg object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-2 text-[11px] font-medium text-[#4F5D55]">In Transit</div>
                  <div className="font-mono text-sm font-extrabold text-[#123C32] tabular-nums">
                    750 MT
                  </div>
                </div>
              </div>

              {/* India Stock Network panel with provided real India map PNG */}
              <div className="mt-5 rounded-2xl border border-[#EDF1EB] bg-[#F8FAF7] p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#123C32]">
                  <span className="flex items-center gap-1.5">
                    <img
                      src="/assets/aistudio/11-location-pin-icon_bfaaec8e.png"
                      alt=""
                      className="h-4 w-4 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    India Stock Network
                  </span>
                  <span className="text-[#78847D]">6 States</span>
                </div>
                <div className="grid items-center gap-3 sm:grid-cols-[1.28fr_0.72fr]">
                  <div className="overflow-hidden rounded-xl bg-white/70 p-1">
                    <img
                      src="/assets/aistudio/03-india-map-with-pins_299851e0.png"
                      alt="India warehouse network map with emerald stock point pins"
                      className="mx-auto h-44 w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <ul className="space-y-1.5 text-xs font-semibold text-[#252D29]">
                    {stateList.map((st) => (
                      <li key={st} className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            st === 'Telangana' ? 'bg-[#E9A34A]' : 'bg-[#15966B]'
                          }`}
                        />
                        {st}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POWERFUL FEATURES SECTION */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto flex max-w-xs items-center gap-3 text-xs font-bold text-[#123C32]">
            <span className="h-px flex-1 bg-[#CFE0D0]" />
            <span>Powerful Features</span>
            <span className="h-px flex-1 bg-[#CFE0D0]" />
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#123C32] sm:text-4xl">
            Built for Modern Inventory Management
          </h2>
          <p className="mt-2.5 text-sm text-[#5C6861] sm:text-base">
            From procurement to dispatch, manage your entire polymer supply chain with confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="group rounded-2xl border border-[#E5EAE3] bg-white p-5 text-center shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:border-[#15966B]/50 hover:shadow-floating"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF7F1] p-1.5 transition-transform duration-150 group-hover:scale-105">
                <img
                  src={f.iconSrc}
                  alt={f.title}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="mt-4 text-sm font-bold leading-snug text-[#123C32]">
                {f.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#78847D]">{f.desc}</p>
            </Link>
          ))}
        </div>

        {/* MIDDLE SPLIT: Inventory Movement Chart + Warehouse Network */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.58fr_1fr]">
          {/* Inventory Movement Card */}
          <div className="rounded-3xl border border-[#E5EAE3] bg-white p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/10-stock-analytics-icon_fd7cd351.png"
                  alt=""
                  className="h-7 w-7 object-contain"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-lg font-bold text-[#123C32]">Inventory Movement</h3>
              </div>

              <select
                value={chartPeriod}
                onChange={(e) =>
                  setChartPeriod(
                    e.target.value as 'Last 3 Months' | 'Last 6 Months' | 'Last 12 Months'
                  )
                }
                className="rounded-full border border-[#E5EAE3] bg-[#F7F8F3] px-3.5 py-1.5 text-xs font-semibold text-[#252D29] outline-none focus:border-[#15966B]"
              >
                <option value="Last 3 Months">Last 3 Months</option>
                <option value="Last 6 Months">Last 6 Months</option>
                <option value="Last 12 Months">Last 12 Months</option>
              </select>
            </div>

            <div className="mt-3 flex flex-wrap justify-end gap-4 text-xs font-semibold text-[#5C6861]">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15966B]" />
                Purchase
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#123C32]" />
                Sales
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#86CF5E]" />
                Stock Level
              </span>
            </div>

            <div className="mt-2 h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 12, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="sitePurchaseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#15966B" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#15966B" stopOpacity={0.01} />
                    </linearGradient>
                    <linearGradient id="siteSalesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#123C32" stopOpacity={0.14} />
                      <stop offset="95%" stopColor="#123C32" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1EB" />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#78847D', fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#78847D', fontSize: 12 }}
                    tickFormatter={(v) => `${v / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#123C32',
                      border: 'none',
                      borderRadius: 10,
                      color: '#FFFFFF',
                      fontSize: 12,
                    }}
                    itemStyle={{ color: '#C8ED70' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="purchase"
                    name="Purchase (MT)"
                    stroke="#15966B"
                    strokeWidth={2.5}
                    fill="url(#sitePurchaseGrad)"
                    activeDot={{ r: 5, fill: '#15966B', stroke: '#FFFFFF', strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Sales (MT)"
                    stroke="#123C32"
                    strokeWidth={2.2}
                    fill="url(#siteSalesGrad)"
                    activeDot={{ r: 5, fill: '#123C32', stroke: '#FFFFFF', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Warehouse Network Card using provided real India map PNG */}
          <div className="rounded-3xl border border-[#E5EAE3] bg-white p-6 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/08-feature-security-icon_ec5239d6.png"
                  alt=""
                  className="h-7 w-7 rounded-lg object-contain"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-lg font-bold text-[#123C32]">Warehouse Network</h3>
              </div>
              <Link
                to="/inventory?tab=warehouses"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#123C32] hover:text-[#15966B]"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid items-center gap-4 sm:grid-cols-[1.25fr_0.75fr]">
              <img
                src="/assets/aistudio/03-india-map-with-pins_299851e0.png"
                alt="POLYTRACK India warehouse network map"
                className="mx-auto h-60 w-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-4">
                {hubSummary.map((h) => (
                  <div key={h.city} className="flex items-start gap-2.5">
                    <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${h.dot}`} />
                    <div>
                      <div className="text-sm font-bold text-[#123C32]">{h.city}</div>
                      <div className="font-mono text-xs font-semibold text-[#78847D] tabular-nums">
                        {h.mt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SPLIT: Recent Activity Timeline + Dark Forest Intelligence Banner */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Recent Activity Card */}
          <div className="rounded-3xl border border-[#E5EAE3] bg-white p-6 shadow-card">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Activity className="h-5 w-5 text-[#15966B]" />
                <h3 className="text-lg font-bold text-[#123C32]">Recent Activity</h3>
              </div>
              <Link
                to="/inventory?tab=movements"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#123C32] hover:text-[#15966B]"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="relative space-y-5 pl-1">
              <div className="absolute bottom-5 left-[13px] top-5 w-px bg-[#DDE6DA]" />
              {activityItems.map((act) => (
                <div
                  key={act.title}
                  className="relative flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${act.iconBg}`}
                    >
                      <span className="h-2 w-2 rounded-full bg-current" />
                    </span>
                    <span className="truncate text-sm font-semibold text-[#252D29]">
                      {act.title}
                    </span>
                  </div>
                  <div className="ml-8 flex shrink-0 items-center gap-3 sm:ml-0">
                    <span className="text-xs text-[#78847D]">{act.time}</span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-xs font-bold tabular-nums ${act.pillBg}`}
                    >
                      {act.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PolyTrack Intelligence Dark Forest Banner with provided AI illustration */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F382D] via-[#123C32] to-[#0B2820] p-7 text-white shadow-floating">
            <div className="relative z-10 grid items-center gap-4 sm:grid-cols-[1.08fr_0.92fr]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#DCE8DF]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#15966B]/40 text-[#C8ED70]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  PolyTrack Intelligence
                </div>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white">
                  Smarter Decisions with AI Insights
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B9CEC3]">
                  Get intelligent recommendations for procurement, transfers and more.
                </p>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C8ED70] px-5 py-2.5 text-sm font-bold text-[#123C32] transition-colors hover:bg-white"
                >
                  Try AI Assistant
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="relative flex justify-center overflow-hidden rounded-2xl">
                <img
                  src="/assets/aistudio/04-ai-analytics-illustration_46cd0e42.png"
                  alt="PolyTrack AI analytics glowing cube and chart"
                  className="h-48 w-full max-w-[250px] object-contain"
                  style={{
                    clipPath: 'polygon(17% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 24%)',
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY INDUSTRY LEADERS — exact visual match with generated wave & leaves image */}
      <section className="relative overflow-hidden bg-[#FBFDF9] pt-10">
        <img
          src="/src/assets/images/trusted_wave_banner_bg_1798097515785.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-10 mx-auto max-w-[1180px] px-4 pb-16 pt-2 sm:px-6 sm:pb-20 lg:px-8">
          <div className="mx-auto flex max-w-2xl items-center gap-5 text-center text-sm font-bold text-[#123C32]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#CFDCD0]" />
            <span className="whitespace-nowrap tracking-[-0.01em]">
              Trusted by Industry Leaders
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#CFDCD0]" />
          </div>

          <div className="mt-7 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex h-16 items-center justify-center transition-transform duration-150 hover:scale-105 sm:h-[72px]"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-[62px] w-auto object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Procurement & Inventory Recommendations Modal */}
      <Modal
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        title="PolyTrack Intelligence Recommendations"
        subtitle="Computed live from your stock buckets, import detention clocks, and lost demand inquiries"
      >
        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#123C32]">
              <TrendingUp className="h-4 w-4 text-[#15966B]" />
              Reorder Suggestions
            </div>
            <div className="space-y-2">
              {liveRecommendations.urgentRestocks.map(({ item, ats, rop, qty, status }) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5EAE3] bg-[#F8FAF7] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <strong className="text-[#123C32]">{item.gradeCode}</strong> · {status} (Free{' '}
                    <span className="font-mono">{ats.toFixed(1)} MT</span> vs ROP{' '}
                    <span className="font-mono">{rop.toFixed(1)} MT</span>)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      convertSuggestionToPO(item.id, qty);
                      notify(`Draft PO generated for ${item.gradeCode}.`);
                    }}
                    className="rounded-lg bg-[#123C32] px-2.5 py-1 font-semibold text-white hover:bg-[#15966B]"
                  >
                    Draft PO ({qty.toFixed(0)} MT)
                  </button>
                </div>
              ))}
              {liveRecommendations.urgentRestocks.length === 0 && (
                <div className="rounded-xl bg-[#F2F7F3] px-3.5 py-2.5 text-xs text-[#123C32]">
                  All polymer grades are currently above their reorder point.
                </div>
              )}
            </div>
          </div>

          {liveRecommendations.detentionRisks.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-bold text-[#8E5611]">
                Port Free-Time Detention Alerts
              </div>
              <div className="space-y-2">
                {liveRecommendations.detentionRisks.map((imp) => (
                  <div
                    key={imp.id}
                    className="rounded-xl border border-[#F4D9B0] bg-[#FFFBF4] px-3.5 py-2.5 text-xs text-[#8E5611]"
                  >
                    <strong>{imp.blNumber}</strong> ({imp.gradeCode}) at {imp.portOfDischarge} has{' '}
                    <strong>{imp.freeDaysAllowed - imp.daysElapsedAtPort} free days left</strong>.
                    Prioritize duty payment &amp; OOC clearance.
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 text-xs font-bold text-[#123C32]">
              Top Unfulfilled Demand Candidates
            </div>
            <div className="space-y-2">
              {liveRecommendations.unfulfilled.map((ld) => (
                <div
                  key={ld.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5EAE3] px-3.5 py-2.5 text-xs"
                >
                  <span>
                    <strong>{ld.gradeCode}</strong> ({ld.family}) · {ld.reason}
                  </span>
                  <span className="font-mono font-bold text-[#15966B]">{ld.targetMT} MT</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Link
              to="/sales-demand?tab=cockpit"
              onClick={() => setAssistantOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#15966B] px-5 py-2 text-xs font-bold text-white hover:bg-[#123C32]"
            >
              Open Full Buying Cockpit
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
};
