import React, { useState } from 'react';
import {
  Cpu,
  Database,
  Globe,
  KeyRound,
  Mail,
  MessageSquare,
  RotateCcw,
  Settings,
  Workflow,
  X,
} from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import type { IntegrationConfig } from '@/types/logistics';

interface CardTheme {
  surface: string;
  iconBg: string;
  buttonBg: string;
}

const CARD_THEMES: Record<string, CardTheme> = {
  'int-openai': {
    surface: 'border-emerald-200 bg-emerald-50/70',
    iconBg: 'bg-emerald-500 text-white',
    buttonBg: 'bg-emerald-500 hover:bg-emerald-600 text-white',
  },
  'int-n8n': {
    surface: 'border-orange-200 bg-orange-50/70',
    iconBg: 'bg-orange-500 text-white',
    buttonBg: 'bg-orange-500 hover:bg-orange-600 text-white',
  },
  'int-python': {
    surface: 'border-violet-200 bg-violet-50/70',
    iconBg: 'bg-violet-600 text-white',
    buttonBg: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  'int-postgres': {
    surface: 'border-sky-200 bg-sky-50/70',
    iconBg: 'bg-sky-500 text-white',
    buttonBg: 'bg-sky-500 hover:bg-sky-600 text-white',
  },
  'int-email': {
    surface: 'border-amber-200 bg-amber-50/70',
    iconBg: 'bg-amber-500 text-white',
    buttonBg: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  'int-logistics': {
    surface: 'border-indigo-200 bg-indigo-50/70',
    iconBg: 'bg-indigo-600 text-white',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
};

export const SettingsPage: React.FC = () => {
  const { integrations, updateIntegration, resetAllDemoData } = useApp();
  const [editing, setEditing] = useState<IntegrationConfig | null>(null);
  const [endpointInput, setEndpointInput] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState('');

  const openConfig = (item: IntegrationConfig) => {
    setEditing(item);
    setEndpointInput(item.endpointUrl);
    setApiKeyInput('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateIntegration(editing.id, endpointInput, apiKeyInput);
    setEditing(null);
    setApiKeyInput('');
  };

  const iconFor = (id: string) => {
    switch (id) {
      case 'int-openai':
        return <MessageSquare className="h-4.5 w-4.5" />;
      case 'int-n8n':
        return <Workflow className="h-4.5 w-4.5" />;
      case 'int-python':
        return <Cpu className="h-4.5 w-4.5" />;
      case 'int-postgres':
        return <Database className="h-4.5 w-4.5" />;
      case 'int-email':
        return <Mail className="h-4.5 w-4.5" />;
      default:
        return <Globe className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Settings</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Configure integration endpoints for your backend environment. Demo mode runs locally in your browser.
          </p>
        </div>

        <button
          type="button"
          onClick={resetAllDemoData}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 self-start cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#64748B]" />
          <span>Reset demo data</span>
        </button>
      </div>

      {/* Warm Amber Security Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
        Secret API keys should always be stored in server-side environment variables (<code className="font-mono font-semibold">OPENAI_API_KEY</code>, <code className="font-mono font-semibold">DATABASE_URL</code>) rather than frontend code.
      </div>

      {/* Color-Coded Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {integrations.map((item) => {
          const theme = CARD_THEMES[item.id] || CARD_THEMES['int-logistics'];
          return (
            <article
              key={item.id}
              className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${theme.surface}`}
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg shrink-0 ${theme.iconBg}`}
                    >
                      {iconFor(item.id)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-[#172033] truncate">{item.name}</h2>
                      <p className="text-xs text-[#64748B] truncate">{item.category}</p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{item.description}</p>

                <div className="rounded-lg border border-white/80 bg-white/95 p-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#64748B]">Endpoint</span>
                    <span className="font-mono text-[11px] font-medium text-[#172033] truncate max-w-[240px]">
                      {item.endpointUrl}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#64748B]">Env var</span>
                    <span className="font-mono text-[11px] font-medium text-[#172033] truncate">
                      {item.envVariableHint}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600">{item.lastSynced}</span>
                <button
                  type="button"
                  onClick={() => openConfig(item)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${theme.buttonBg}`}
                >
                  <Settings className="h-3.5 w-3.5" />
                  <span>Configure</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Config Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/35 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-xl border border-[#E8EAF0] bg-white shadow-xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#E8EAF0] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#172033]">
                  Configure {editing.name}
                </h3>
                <p className="text-xs text-[#64748B]">{editing.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded p-1 text-[#64748B] hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#172033] mb-1">
                  Endpoint URL
                </label>
                <input
                  type="url"
                  required
                  value={endpointInput}
                  onChange={(e) => setEndpointInput(e.target.value)}
                  className="w-full rounded-lg border border-[#E8EAF0] px-3 py-2 text-xs font-mono text-[#172033] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172033] mb-1">
                  API key (masked in demo session)
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]" />
                  <input
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder={editing.apiKeyMask || 'Enter token (not stored in plaintext)'}
                    className="w-full rounded-lg border border-[#E8EAF0] pl-8 pr-3 py-2 text-xs text-[#172033] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#64748B]">
                  Server env: <code className="font-mono">{editing.envVariableHint}</code>
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-[#E8EAF0] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-[#E8EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#64748B]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#3B82F6] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Save configuration
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
