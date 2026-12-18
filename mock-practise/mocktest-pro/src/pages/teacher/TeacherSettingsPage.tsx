import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';

export const TeacherSettingsPage: React.FC = () => {
  const { currentUser, subjects } = useApp();
  const assignedSubjects = subjects.filter((s) =>
    currentUser.assignedSubjectIds.includes(s.id)
  );

  return (
    <WorkspaceLayout
      title="Teacher Profile & Permissions"
      subtitle="View your assigned subject permissions and authoring access rules."
    >
      <div className="max-w-3xl space-y-6">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[#172033]">
            Demo Educator Account
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Name</p>
              <p className="mt-1 font-medium text-[#172033]">{currentUser.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Email</p>
              <p className="mt-1 font-medium text-[#172033]">{currentUser.email}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB]">
            <p className="text-xs font-medium text-slate-500">
              Assigned Subjects (Controlled by Administrator)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {assignedSubjects.map((sub) => (
                <span
                  key={sub.id}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#172033]"
                >
                  {sub.code} · {sub.name}
                </span>
              ))}
              {assignedSubjects.length === 0 && (
                <span className="text-xs text-slate-500">
                  No subjects currently assigned. Contact an administrator.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" />
          <div className="text-xs text-slate-600 leading-relaxed">
            <p className="font-semibold text-[#172033]">
              Production Authorization Note
            </p>
            <p className="mt-1">
              In production, teacher subject-level permissions are enforced on every Flask endpoint via server-side RBAC decorators and SQLAlchemy ownership checks—not by frontend UI hiding alone.
            </p>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
