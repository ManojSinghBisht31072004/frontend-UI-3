import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';

export const AdminSettingsPage: React.FC = () => {
  const { auditLogs, resetDemoData } = useApp();

  return (
    <WorkspaceLayout
      title="Platform Settings & Security Audit"
      subtitle="Inspect administrative audit logs and production Flask/PostgreSQL security specifications."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#4F46E5]" />
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Production Architecture & Security Controls
            </h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            This Vite + React prototype demonstrates the complete frontend workflows. For the Flask + PostgreSQL production deployment (documented in README.md), server-side enforcement covers: Argon2id/bcrypt password hashing, HttpOnly/Secure/SameSite session cookies, CSRF tokens, RBAC decorators per blueprint (auth, student, teacher, admin, tests, questions, payments, reports), teacher subject-level authorization, idempotent Stripe webhook signature verification, and parameterized SQLAlchemy queries.
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
          <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-[#172033]">
              Audit Log ({auditLogs.length})
            </h2>
            <button
              type="button"
              onClick={resetDemoData}
              className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
            >
              Reset Demo Environment
            </button>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Timestamp</th>
                <th className="px-5 py-3">Actor</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-xs">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-5 py-3 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="px-5 py-3 font-medium text-[#172033]">
                    {log.actorName} ({log.actorRole})
                  </td>
                  <td className="px-5 py-3 text-slate-700">{log.action}</td>
                  <td className="px-5 py-3 text-slate-500">{log.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
