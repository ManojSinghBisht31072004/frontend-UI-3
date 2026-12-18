import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';

export const AdminUsersPage: React.FC = () => {
  const { users, subjects, attempts, toggleUserStatus, updateTeacherSubjects } =
    useApp();
  const [activeTab, setActiveTab] = useState<'students' | 'teachers'>('students');
  const [searchQuery, setSearchQuery] = useState('');

  const students = users.filter(
    (u) =>
      u.role === 'student' &&
      (u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const teachers = users.filter((u) => u.role === 'teacher');

  const handleToggleSubject = (teacherId: string, currentIds: string[], subjectId: string) => {
    const exists = currentIds.includes(subjectId);
    const next = exists
      ? currentIds.filter((id) => id !== subjectId)
      : [...currentIds, subjectId];
    updateTeacherSubjects(teacherId, next);
  };

  return (
    <WorkspaceLayout
      title="Users & Role Permissions"
      subtitle="Manage student accounts, teacher accounts, and subject-level authoring permissions."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'students', label: 'Student Accounts', count: students.length },
            { id: 'teachers', label: 'Teacher Permissions', count: teachers.length },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'students' | 'teachers')}
        />

        {activeTab === 'students' ? (
          <div className="space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student name or email..."
                className="w-full rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-4 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">Student</th>
                    <th className="px-5 py-3.5">Plan</th>
                    <th className="px-5 py-3.5 text-right">Attempts</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {students.map((stu) => {
                    const count = attempts.filter((a) => a.studentId === stu.id).length;
                    return (
                      <tr key={stu.id}>
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-[#172033]">{stu.name}</p>
                          <p className="text-xs text-slate-500">{stu.email}</p>
                        </td>
                        <td className="px-5 py-3.5 capitalize text-slate-600">
                          {stu.planId}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#172033]">
                          {count}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold">
                          <span
                            className={
                              stu.status === 'Active'
                                ? 'text-[#16A34A]'
                                : 'text-amber-600'
                            }
                          >
                            {stu.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => toggleUserStatus(stu.id)}
                            className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                          >
                            {stu.status === 'Active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {teachers.map((tch) => (
              <div
                key={tch.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#172033]">
                      {tch.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {tch.email} · Joined {tch.joinedAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleUserStatus(tch.id)}
                    className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                      tch.status === 'Active'
                        ? 'border-emerald-200 bg-emerald-50 text-[#16A34A]'
                        : 'border-amber-200 bg-amber-50 text-amber-700'
                    }`}
                  >
                    Status: {tch.status}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB]">
                  <p className="text-xs font-semibold text-slate-600 mb-3">
                    Assigned Subject Permissions (changes take effect immediately in Teacher Portal)
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {subjects.map((sub) => {
                      const assigned = tch.assignedSubjectIds.includes(sub.id);
                      return (
                        <label
                          key={sub.id}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                            assigned
                              ? 'border-[#4F46E5] bg-indigo-50 text-[#172033]'
                              : 'border-[#E5E7EB] bg-[#F8FAFC] text-slate-600'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={assigned}
                            onChange={() =>
                              handleToggleSubject(
                                tch.id,
                                tch.assignedSubjectIds,
                                sub.id
                              )
                            }
                            className="accent-[#4F46E5]"
                          />
                          <span>{sub.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
};
