import React, { useMemo, useState } from 'react';
import { Bell, Eye, FileText, Pause, Play, ShieldCheck, Truck, X } from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import type { AutomationTemplate } from '@/types/logistics';

const CATEGORIES: Array<'All' | AutomationTemplate['category']> = [
  'All',
  'Document AI',
  'Tracking',
  'Governance',
];

export const AutomationPage: React.FC = () => {
  const { automations, toggleAutomation, runAutomationDemo } = useApp();
  const [category, setCategory] = useState<'All' | AutomationTemplate['category']>('All');
  const [inspected, setInspected] = useState<AutomationTemplate | null>(null);

  const filteredAutomations = useMemo(() => {
    if (category === 'All') return automations;
    return automations.filter((a) => a.category === category);
  }, [automations, category]);

  const activeCount = automations.filter((a) => a.status === 'Active').length;

  const categoryIcon = (cat: AutomationTemplate['category']) => {
    if (cat === 'Document AI') {
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700 shrink-0">
          <FileText className="h-4 w-4" />
        </span>
      );
    }
    if (cat === 'Tracking') {
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-700 shrink-0">
          <Truck className="h-4 w-4" />
        </span>
      );
    }
    return (
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700 shrink-0">
        <ShieldCheck className="h-4 w-4" />
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Automations</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Configure and monitor operational workflow templates (demo state).
          </p>
        </div>

        <span className="text-xs text-[#64748B] tabular-nums">
          {activeCount} of {automations.length} active
        </span>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              category === cat
                ? 'bg-[#3B82F6] text-white'
                : 'border border-[#E8EAF0] bg-white text-[#64748B] hover:text-[#172033]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Automation Table */}
      <div className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-[#E8EAF0] text-[#64748B] font-medium">
              <tr>
                <th className="px-4 py-2.5">Automation name</th>
                <th className="px-4 py-2.5">Trigger</th>
                <th className="px-4 py-2.5">Last execution</th>
                <th className="px-4 py-2.5">Runs</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAF0]">
              {filteredAutomations.map((item) => {
                const isActive = item.status === 'Active';
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {categoryIcon(item.category)}
                        <div>
                          <p className="font-semibold text-[#172033]">{item.name}</p>
                          <p className="text-[11px] text-[#64748B] mt-0.5 line-clamp-1 max-w-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#64748B]">{item.trigger}</td>
                    <td className="px-4 py-3.5 font-mono text-[#64748B] whitespace-nowrap">
                      {item.lastExecuted}
                    </td>
                    <td className="px-4 py-3.5 font-mono font-semibold text-[#172033] tabular-nums">
                      {item.executions}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleAutomation(item.id)}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                            isActive
                              ? 'border border-[#E8EAF0] bg-white text-[#172033] hover:bg-slate-50'
                              : 'bg-emerald-500 text-white hover:bg-emerald-600'
                          }`}
                        >
                          {isActive ? (
                            <>
                              <Pause className="h-3 w-3 text-[#64748B]" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" />
                              <span>Resume</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => runAutomationDemo(item.id)}
                          className="rounded-md bg-sky-50 border border-sky-200 px-2.5 py-1 text-[11px] font-medium text-sky-700 hover:bg-sky-100 cursor-pointer"
                        >
                          Test
                        </button>
                        <button
                          type="button"
                          onClick={() => setInspected(item)}
                          aria-label={`Inspect ${item.name}`}
                          className="rounded-md border border-[#E8EAF0] bg-white p-1 text-[#64748B] hover:text-[#172033] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Drawer */}
      {inspected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#172033]/35">
          <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-[#E8EAF0] flex flex-col">
            <div className="px-6 py-4 border-b border-[#E8EAF0] flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-[#172033]">{inspected.name}</h3>
                <p className="text-xs text-[#64748B] mt-0.5">{inspected.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Close automation details"
                className="rounded p-1 text-[#64748B] hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={inspected.status} />
                <span className="text-xs font-mono text-[#64748B] tabular-nums">
                  {inspected.successRate}% success · {inspected.avgDuration}
                </span>
              </div>

              <p className="text-xs text-[#64748B] leading-relaxed">{inspected.description}</p>

              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-[#64748B]">Trigger</p>
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs font-medium text-[#172033] flex items-center gap-2">
                  <Bell className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                  <span>{inspected.trigger}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-medium text-[#64748B]">Workflow steps</p>
                <div className="divide-y divide-[#E8EAF0] rounded-lg border border-[#E8EAF0]">
                  {inspected.actions.map((step, idx) => (
                    <div key={step} className="flex items-center gap-3 px-3 py-2.5 text-xs text-[#172033]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-[11px] font-semibold text-[#3B82F6]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#E8EAF0] bg-slate-50 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleAutomation(inspected.id);
                  setInspected((prev) =>
                    prev
                      ? { ...prev, status: prev.status === 'Active' ? 'Paused' : 'Active' }
                      : null
                  );
                }}
                className="rounded-lg border border-[#E8EAF0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#172033] cursor-pointer"
              >
                {inspected.status === 'Active' ? 'Pause' : 'Resume'}
              </button>
              <button
                type="button"
                onClick={() => runAutomationDemo(inspected.id)}
                className="rounded-lg bg-[#3B82F6] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Run demo test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
