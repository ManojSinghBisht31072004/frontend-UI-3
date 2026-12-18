import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';

export const StudentSettingsPage: React.FC = () => {
  const { currentUser, resetDemoData } = useApp();
  const [showTimerWarning, setShowTimerWarning] = useState(true);
  const [keyboardShortcuts, setKeyboardShortcuts] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <WorkspaceLayout
      title="Account & Exam Settings"
      subtitle="Manage demo profile preferences, exam timer behavior, and local prototype storage."
    >
      <div className="max-w-3xl space-y-6">
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-5"
        >
          <h2 className="font-display text-base font-semibold text-[#172033]">
            Demo Student Profile
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600">
                Full Name
              </label>
              <input
                type="text"
                readOnly
                value={currentUser.name}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">
                Demo Email
              </label>
              <input
                type="email"
                readOnly
                value={currentUser.email}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-700"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#172033]">
              Live Exam Preferences
            </h3>
            <label className="flex items-center justify-between gap-4 text-sm text-slate-700">
              <span>Highlight countdown timer under 2 minutes remaining</span>
              <input
                type="checkbox"
                checked={showTimerWarning}
                onChange={(e) => setShowTimerWarning(e.target.checked)}
                className="h-4 w-4 accent-[#4F46E5]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 text-sm text-slate-700">
              <span>Save selected answers automatically during attempt</span>
              <input
                type="checkbox"
                checked={keyboardShortcuts}
                onChange={(e) => setKeyboardShortcuts(e.target.checked)}
                className="h-4 w-4 accent-[#4F46E5]"
              />
            </label>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#16A34A] font-medium">
              {savedNotice ? 'Preferences saved locally.' : ''}
            </span>
            <button
              type="submit"
              className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Reset Local Demo Storage
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Restore default subjects, questions, mock tests, and sample attempt history.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            Reset Demo Data
          </button>
        </div>
      </div>
    </WorkspaceLayout>
  );
};
