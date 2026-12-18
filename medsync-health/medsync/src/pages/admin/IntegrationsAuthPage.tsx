import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  RefreshCw,
  PlugZap,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { AdminShell } from '@/pages/admin/AdminShell';
import { useApp } from '@/context/AppContext';
import { APP_CONFIG } from '@/config';

export function AdminIntegrationsPage() {
  const { integrations, toggleIntegrationConnection, testIntegrationConnection } = useApp();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            API Integration Management
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Demonstration integration adapters. No live external EHR, Stripe, or OAuth APIs are
            connected in this frontend prototype.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {integrations.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">{item.category}</p>
                  <h3 className="mt-0.5 text-lg font-bold text-[#0B1F3A]">{item.name}</h3>
                  <p className="text-xs text-slate-600">{item.provider}</p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                    item.connected ? 'text-[#0B6B61]' : 'text-red-600'
                  }`}
                >
                  {item.connected ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  {item.connected ? 'Connected (Demo)' : 'Disconnected'}
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-[#F7FBFE] p-3 font-mono text-xs text-slate-700">
                {item.endpointLabel}
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-2 text-xs tabular-nums">
                <div>
                  <dt className="text-slate-500">Last Sync</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{item.lastSync}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Error Count</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{item.errorCount}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Latency</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{item.latencyMs} ms</dd>
                </div>
              </dl>

              <p className="mt-3 text-xs text-slate-600">{item.statusNote}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => testIntegrationConnection(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B7C72]"
                >
                  <PlugZap className="h-3.5 w-3.5" />
                  Test Connection
                </button>
                <Link
                  to="/admin/errors"
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                >
                  View Logs
                </Link>
                <button
                  type="button"
                  onClick={() => toggleIntegrationConnection(item.id)}
                  className="ml-auto text-xs font-semibold text-slate-500 hover:text-[#0B1F3A]"
                >
                  {item.connected ? 'Simulate Disconnect' : 'Reconnect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

export function AdminSchedulingConfigPage() {
  const { schedulingProviders, retryProviderSync } = useApp();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            Scheduling &amp; EHR Provider Integration
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Configurable provider demonstrations for Epic, Cerner/Oracle Health, and Zocdoc. No live
            EHR endpoints are connected.
          </p>
        </div>

        <div className="space-y-4">
          {schedulingProviders.map((prov) => (
            <div key={prov.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-[#0B1F3A]">{prov.name}</h3>
                    <span
                      className={`text-xs font-bold ${
                        prov.connected ? 'text-[#0B6B61]' : 'text-red-600'
                      }`}
                    >
                      {prov.connected ? 'Connected (Demo)' : 'Sync Error'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{prov.protocol}</p>
                  <p className="mt-1.5 font-mono text-xs text-slate-500">{prov.endpointLabel}</p>
                </div>

                <button
                  type="button"
                  onClick={() => retryProviderSync(prov.id)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0D9488] px-4 text-xs font-semibold text-white hover:bg-[#0B7C72] shrink-0"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry Synchronization
                </button>
              </div>

              <dl className="mt-4 grid gap-4 border-t border-slate-100 pt-4 text-xs sm:grid-cols-4 tabular-nums">
                <div>
                  <dt className="text-slate-500">Last Successful Sync</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B1F3A]">{prov.lastSuccessfulSync}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Failed Sync Count</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B1F3A]">{prov.failedSyncCount}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">API Response Status</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B1F3A]">{prov.responseStatus}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Polling Cadence</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B1F3A]">
                    Every {prov.syncIntervalMinutes} min
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

export function AdminOAuthConfigPage() {
  const { showToast } = useApp();
  const [connected, setConnected] = useState(true);
  const [expiryMinutes, setExpiryMinutes] = useState(42);
  const [scopes, setScopes] = useState(
    'openid profile patient/Appointment.read patient/Patient.read'
  );

  const handleReconnect = () => {
    setConnected(true);
    setExpiryMinutes(60);
    showToast('Simulated OAuth 2.0 authorization refresh completed (placeholder tokens).');
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
            OAuth 2.0 Configuration Preview
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Demonstrates OAuth 2.0 endpoint structure and token lifecycle monitoring. Client secrets
            and access tokens are strictly stored server-side in production and never displayed
            here.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#DCEAF5] bg-[#F0F7FC] p-4 text-xs text-[#0B1F3A]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
          <p>
            <strong>Security Rule:</strong> All identifiers below are non-sensitive placeholder
            configuration examples. Token exchange and secret signing happen exclusively on the
            backend API in production.
          </p>
        </div>

        <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0B1F3A]">
                  Status: {connected ? 'Authorized (Demo)' : 'Token Expired'}
                </p>
                <p className="text-xs text-slate-500 tabular-nums">
                  Simulated Access Token Expiry: {expiryMinutes} mins remaining
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setConnected(false);
                  setExpiryMinutes(0);
                  showToast('Simulated OAuth token expiration.', 'error');
                }}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Simulate Expiry
              </button>
              <button
                type="button"
                onClick={handleReconnect}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B7C72]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reconnect OAuth (Demo)
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-semibold text-slate-700">Authorization URL</label>
              <input
                type="text"
                readOnly
                value="https://auth.example.medsync-prototype.local/oauth2/authorize"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700">Token URL</label>
              <input
                type="text"
                readOnly
                value="https://auth.example.medsync-prototype.local/oauth2/token"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700">Client ID (Placeholder)</label>
              <input
                type="text"
                readOnly
                value={APP_CONFIG.oauthClientId}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700">Redirect URI</label>
              <input
                type="text"
                readOnly
                value={APP_CONFIG.oauthRedirectUri}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-700"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-semibold text-slate-700">Requested Scopes</label>
            <input
              type="text"
              value={scopes}
              onChange={(e) => setScopes(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-[#0B1F3A] outline-none focus:border-[#0D9488]"
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
