import React, { useMemo, useState } from 'react';
import { AlertCircle, Search } from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import type { ActivityStatus } from '@/types/logistics';

const FILTER_OPTIONS: Array<'All' | ActivityStatus> = [
  'All',
  'Success',
  'Failed',
  'Pending',
];

export const ActivityLogsPage: React.FC = () => {
  const { activityLogs, globalSearch } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ActivityStatus>('All');

  const filteredLogs = useMemo(() => {
    const q = (search || globalSearch).trim().toLowerCase();
    return activityLogs.filter((log) => {
      const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
      const matchesQuery =
        !q ||
        log.workflowName.toLowerCase().includes(q) ||
        log.trigger.toLowerCase().includes(q) ||
        log.reference.toLowerCase().includes(q) ||
        (log.errorDetails && log.errorDetails.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [activityLogs, globalSearch, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Activity</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Audit log of workflow triggers, processing durations, and exceptions.
          </p>
        </div>

        <span className="text-xs text-[#64748B] tabular-nums">
          {filteredLogs.length} executions
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search workflow, trigger, reference..."
            className="w-full rounded-lg border border-[#E8EAF0] bg-white pl-8 pr-3 py-1.5 text-xs text-[#172033] focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setStatusFilter(opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === opt
                  ? 'bg-[#3B82F6] text-white'
                  : 'border border-[#E8EAF0] bg-white text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {opt === 'All' ? 'All runs' : opt}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-[#E8EAF0] text-[#64748B] font-medium">
              <tr>
                <th className="px-4 py-2.5">Timestamp</th>
                <th className="px-4 py-2.5">Workflow</th>
                <th className="px-4 py-2.5">Trigger</th>
                <th className="px-4 py-2.5">Reference</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAF0]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-xs text-[#64748B]">
                    No activity logs match your filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <React.Fragment key={log.id}>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 py-3 font-mono text-[#64748B] tabular-nums whitespace-nowrap">
                        {log.timestamp}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#172033]">{log.workflowName}</td>
                      <td className="px-4 py-3 text-[#64748B]">{log.trigger}</td>
                      <td className="px-4 py-3 font-mono text-[#3B82F6] font-medium">{log.reference}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={log.status} />
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[#64748B] tabular-nums">
                        {log.duration}
                      </td>
                    </tr>
                    {log.errorDetails && (
                      <tr className="bg-rose-50/50">
                        <td colSpan={6} className="px-4 py-2">
                          <div className="flex items-start gap-2 text-xs text-rose-800">
                            <AlertCircle className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" />
                            <span>{log.errorDetails}</span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
