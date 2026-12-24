import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Plus, XCircle } from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { useAppContext } from '../context/AppContext';
import type { FieldMappingItem } from '../types';

export function AdminIntegrationsPage() {
  const {
    fieldMappings,
    toggleFieldMapping,
    updateFieldMapping,
    addFieldMapping,
    integrationSettings,
    updateIntegrationSettings,
    integrationLogs,
  } = useAppContext();

  const [activeTab, setActiveTab] = useState<'configuration' | 'mapping' | 'logs'>('mapping');
  const [newWebField, setNewWebField] = useState('');
  const [newExtField, setNewExtField] = useState('');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const handleAddMapping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWebField.trim() || !newExtField.trim()) return;
    addFieldMapping({
      websiteField: newWebField.trim(),
      websiteKey: newWebField.trim().toLowerCase().replace(/\s+/g, '_'),
      externalField: newExtField.trim(),
      externalKey: newExtField.trim().toLowerCase().replace(/\s+/g, '_'),
      required: false,
      transform: 'Trim',
      enabled: true,
    });
    setNewWebField('');
    setNewExtField('');
  };

  return (
    <AdminLayout
      title="Integrations"
      subtitle="Mock external platform configuration, field mapping, and delivery logs."
    >
      <div className="space-y-6">
        <div className="rounded-md border border-[#EBC8B1] bg-[#FBF0E8] px-4 py-3 text-xs sm:text-sm text-[#A85426]">
          Simulated architecture preview only. No external website automation or live API calls are
          executed until authorized credentials or written permission are configured.
        </div>

        <div className="border-b border-[#E7DBD1] flex gap-6 overflow-x-auto">
          {(
            [
              { id: 'mapping', label: 'Field Mapping' },
              { id: 'configuration', label: 'Configuration' },
              { id: 'logs', label: 'Integration Logs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#C4683F] text-[#1F1A17]'
                  : 'border-transparent text-[#66584F] hover:text-[#1F1A17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'mapping' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-[#EFE3D8] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-[#1F1A17]">
                    Website Field → External Platform Field
                  </h2>
                  <p className="text-xs text-[#66584F]">
                    Toggle mappings or adjust value transforms before sandbox dispatch.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#66584F]">
                  {fieldMappings.filter((f) => f.enabled).length} of {fieldMappings.length} active
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                    <tr>
                      <th className="px-5 py-3 text-left font-medium">Website Field</th>
                      <th className="px-2 py-3 text-center font-medium w-10" aria-label="Maps to" />
                      <th className="px-5 py-3 text-left font-medium">External Platform Field</th>
                      <th className="px-5 py-3 text-left font-medium">Transform</th>
                      <th className="px-5 py-3 text-right font-medium">Enabled</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E8DF]">
                    {fieldMappings.map((row) => (
                      <tr key={row.id} className={row.enabled ? '' : 'opacity-55'}>
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-[#1F1A17]">{row.websiteField}</p>
                          <p className="text-xs font-mono text-[#66584F]">{row.websiteKey}</p>
                        </td>
                        <td className="px-2 py-3.5 text-center text-[#C4683F]">
                          <ArrowRight className="h-4 w-4 inline" aria-hidden="true" />
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-[#26201D]">{row.externalField}</p>
                          <p className="text-xs font-mono text-[#66584F]">{row.externalKey}</p>
                        </td>
                        <td className="px-5 py-3.5">
                          <select
                            value={row.transform}
                            onChange={(e) =>
                              updateFieldMapping(row.id, {
                                transform: e.target.value as FieldMappingItem['transform'],
                              })
                            }
                            className="rounded-md border border-[#DFCABB] bg-white px-2.5 py-1.5 text-xs focus:border-[#C4683F] focus:outline-none"
                          >
                            <option>None</option>
                            <option>Trim</option>
                            <option>ISO Date</option>
                            <option>E.164 Phone</option>
                            <option>Uppercase</option>
                          </select>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <input
                            type="checkbox"
                            checked={row.enabled}
                            onChange={() => toggleFieldMapping(row.id)}
                            aria-label={`Enable mapping for ${row.websiteField}`}
                            className="h-4 w-4 accent-[#C4683F] cursor-pointer"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <form
              onSubmit={handleAddMapping}
              className="rounded-xl border border-[#E7DBD1] bg-white p-5 flex flex-col gap-3 sm:flex-row sm:items-end"
            >
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#66584F]">Website Field</label>
                <input
                  value={newWebField}
                  onChange={(e) => setNewWebField(e.target.value)}
                  placeholder="e.g. VAT Number"
                  className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#66584F]">
                  External Platform Field
                </label>
                <input
                  value={newExtField}
                  onChange={(e) => setNewExtField(e.target.value)}
                  placeholder="e.g. Tax Registration ID"
                  className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm focus:border-[#C4683F] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#C4683F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#A95430] whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Mapping
              </button>
            </form>
          </div>
        )}

        {activeTab === 'configuration' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#1F1A17]">Connection Profile</h2>
              <div>
                <label className="block text-xs font-medium text-[#66584F]">Target Platform</label>
                <input
                  value={integrationSettings.platformName}
                  onChange={(e) =>
                    updateIntegrationSettings({ platformName: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#66584F]">
                  Simulated Endpoint URL
                </label>
                <input
                  value={integrationSettings.endpointUrl}
                  onChange={(e) =>
                    updateIntegrationSettings({ endpointUrl: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#66584F] mb-2">
                  Simulated Connection State
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'sandbox_ready', label: 'Sandbox Ready' },
                      { id: 'paused', label: 'Paused' },
                      { id: 'disconnected', label: 'Disconnected' },
                    ] as const
                  ).map((state) => (
                    <button
                      key={state.id}
                      type="button"
                      onClick={() => updateIntegrationSettings({ connectionState: state.id })}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        integrationSettings.connectionState === state.id
                          ? 'bg-[#1F1A17] text-white'
                          : 'bg-[#F6ECE4] text-[#5F534A] hover:bg-[#F6ECE4]'
                      }`}
                    >
                      {state.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#1F1A17]">
                Error Handling &amp; Retry Policy
              </h2>
              <label className="flex items-center justify-between gap-4 text-sm cursor-pointer">
                <span className="text-[#26201D]">Enable automatic sandbox retries</span>
                <input
                  type="checkbox"
                  checked={integrationSettings.autoRetryEnabled}
                  onChange={(e) =>
                    updateIntegrationSettings({ autoRetryEnabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#C4683F]"
                />
              </label>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#66584F]">Max Retries</label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={integrationSettings.maxRetries}
                    onChange={(e) =>
                      updateIntegrationSettings({ maxRetries: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#66584F]">Backoff (s)</label>
                  <input
                    type="number"
                    min={5}
                    max={300}
                    value={integrationSettings.backoffSeconds}
                    onChange={(e) =>
                      updateIntegrationSettings({ backoffSeconds: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#66584F]">Timeout (s)</label>
                  <input
                    type="number"
                    min={2}
                    max={60}
                    value={integrationSettings.timeoutSeconds}
                    onChange={(e) =>
                      updateIntegrationSettings({ timeoutSeconds: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-md border border-[#DFCABB] px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <p className="text-xs text-[#66584F] pt-2 border-t border-[#F2E8DF]">
                Last mock verification: {integrationSettings.lastChecked}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FCF8F4] text-xs text-[#66584F]">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Timestamp</th>
                    <th className="px-5 py-3 text-left font-medium">Request ID</th>
                    <th className="px-5 py-3 text-left font-medium">Reference</th>
                    <th className="px-5 py-3 text-left font-medium">Status</th>
                    <th className="px-5 py-3 text-right font-medium">Retries</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2E8DF]">
                  {integrationLogs.map((log) => {
                    const expanded = expandedLogId === log.id;
                    const Icon =
                      log.status === 'delivered'
                        ? CheckCircle2
                        : log.status === 'failed'
                          ? XCircle
                          : Clock;
                    const colorClass =
                      log.status === 'delivered'
                        ? 'text-[#1F1A17]'
                        : log.status === 'failed'
                          ? 'text-[#B42318]'
                          : 'text-[#A85426]';
                    return (
                      <tr
                        key={log.id}
                        onClick={() => setExpandedLogId(expanded ? null : log.id)}
                        className="hover:bg-[#FCF8F4]/70 cursor-pointer"
                      >
                        <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#66584F]">
                          {log.timestamp}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#1F1A17]">
                          <div>{log.requestId}</div>
                          {expanded && log.errorMessage && (
                            <p className="mt-1.5 font-sans text-xs text-[#B42318]">
                              {log.errorMessage}
                            </p>
                          )}
                          {expanded && log.retryHistory.length > 0 && (
                            <ul className="mt-1.5 space-y-0.5 text-[11px] text-[#66584F]">
                              {log.retryHistory.map((item) => (
                                <li key={item.attempt}>
                                  Attempt {item.attempt}: {item.outcome} ({item.timestamp})
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#26201D]">
                          {log.referenceNumber}
                        </td>
                        <td className={`px-5 py-3.5 text-xs font-medium ${colorClass}`}>
                          <span className="inline-flex items-center gap-1.5">
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            {log.status} ({log.httpCode})
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#26201D]">
                          {log.retryCount}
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
    </AdminLayout>
  );
}
