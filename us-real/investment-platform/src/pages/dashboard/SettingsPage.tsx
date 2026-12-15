import { FormEvent, useState } from 'react';
import { Check, Info } from 'lucide-react';
import { DashboardLayout, WorkspaceTab } from '@/components/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { APP_CONFIG } from '@/config';
import { InvestorUser } from '@/types/investment';
import { getPropertyDataProvider } from '@/services/propertyProvider';
import { getValuationProvider } from '@/services/valuationProvider';
import { getMarketDataProvider } from '@/services/marketDataProvider';

const SETTINGS_TABS: WorkspaceTab[] = [
  { id: 'profile', label: 'Investor Profile' },
  { id: 'integrations', label: 'Data & Auth Architecture' },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const { user, supabaseReady, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name ?? '');
  const [strategy, setStrategy] = useState<InvestorUser['strategy']>(user?.strategy ?? 'Buy & Hold');
  const [marketsText, setMarketsText] = useState((user?.targetMarkets ?? []).join(', '));
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Investor Account',
      strategy,
      targetMarkets: marketsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const propertyProvider = getPropertyDataProvider();
  const valuationProvider = getValuationProvider();
  const marketProvider = getMarketDataProvider();

  const providers = [
    {
      layer: 'Property Listing & Foreclosure Feed',
      activeAdapter: propertyProvider.providerName,
      status: propertyProvider.isLive ? 'Live API' : 'Sample Prototype Data',
      envVar: 'VITE_PROPERTY_DATA_PROVIDER / ATTOM_API_KEY',
    },
    {
      layer: 'Property Valuation & Rental AVM',
      activeAdapter: valuationProvider.providerName,
      status: valuationProvider.isLive ? 'Live API' : 'Sample Benchmark Layer',
      envVar: 'RENTCAST_API_KEY (server-side)',
    },
    {
      layer: 'Neighborhood & Census Market Trends',
      activeAdapter: marketProvider.providerName,
      status: marketProvider.isLive ? 'Live API' : 'Sample Prototype Data',
      envVar: 'VITE_MARKET_DATA_PROVIDER',
    },
    {
      layer: 'LLM Deal & Renovation Analysis',
      activeAdapter: '/api/ai-analysis (Vercel Serverless + @google/genai)',
      status: 'Server-side optional + local preview fallback',
      envVar: 'GEMINI_API_KEY (server-side only)',
    },
    {
      layer: 'User Authentication & Watchlist DB',
      activeAdapter: supabaseReady ? 'Supabase / PostgreSQL' : 'Local Demo Session (localStorage)',
      status: supabaseReady ? 'Configured' : 'Demo Mode',
      envVar: 'VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY',
    },
  ];

  return (
    <DashboardLayout
      title="Account & Integration Settings"
      breadcrumb="Crestline Workspace / Settings"
      tabs={SETTINGS_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'profile' ? (
        <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-bold text-slate-900">
            Investor Profile & Underwriting Preferences
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Update your display name, investment strategy, and target US markets.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                value={user?.email ?? ''}
                disabled
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Primary Strategy</label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as InvestorUser['strategy'])}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              >
                <option value="Buy & Hold">Buy & Hold</option>
                <option value="BRRRR">BRRRR</option>
                <option value="Fix & Flip">Fix & Flip</option>
                <option value="Multi-Family">Multi-Family</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Target US Markets (comma-separated)
              </label>
              <input
                type="text"
                value={marketsText}
                onChange={(e) => setMarketsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {saved && <Check className="h-3.5 w-3.5 text-[#F5B731]" />}
                {saved ? 'Profile Saved' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <Info className="h-4 w-4 text-[#D99B16] shrink-0 mt-0.5" />
            <span>{APP_CONFIG.authNotice}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3">Integration Layer</th>
                  <th className="px-6 py-3">Active Adapter</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Configuration Variable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {providers.map((row) => (
                  <tr key={row.layer}>
                    <td className="px-6 py-3.5 font-medium text-slate-900">{row.layer}</td>
                    <td className="px-6 py-3.5 text-slate-600">{row.activeAdapter}</td>
                    <td className="px-6 py-3.5 text-xs font-medium text-slate-700">{row.status}</td>
                    <td className="px-6 py-3.5 font-mono text-xs text-slate-500">{row.envVar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
