import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { TabBar } from '../components/TabBar';
import {
  ActivityRecord,
  FacilitySettings,
  SettingsTab,
} from '../types/care';

interface SettingsPageProps {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
  settings: FacilitySettings;
  activities: ActivityRecord[];
  onUpdateSettings: (partial: Partial<FacilitySettings>) => void;
  onResetAll: () => void;
}

export function SettingsPage({
  activeTab,
  onTabChange,
  settings,
  activities,
  onUpdateSettings,
  onResetAll,
}: SettingsPageProps) {
  const [savedToast, setSavedToast] = useState(false);

  const notifySaved = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2500);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify({ settings, activities }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'caretrack-backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102621]">
            Settings
          </h1>
          <p className="text-sm text-[#6C7F79] mt-1">
            Configure residence profile, alert thresholds, and local workspace data
          </p>
        </div>
        {savedToast ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
            <CheckCircle2 className="w-4 h-4" />
            Preferences saved
          </span>
        ) : null}
      </div>

      <TabBar
        ariaLabel="Settings categories"
        activeTab={activeTab}
        onChange={onTabChange}
        tabs={[
          { id: 'facility', label: 'Facility Profile' },
          { id: 'thresholds', label: 'Alert Preferences' },
          { id: 'data', label: 'Data & Reset' },
        ]}
      />

      {activeTab === 'facility' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Facility Name
              </label>
              <input
                type="text"
                value={settings.facilityName}
                onChange={(e) => {
                  onUpdateSettings({ facilityName: e.target.value });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Active Wing / Unit
              </label>
              <input
                type="text"
                value={settings.wingName}
                onChange={(e) => {
                  onUpdateSettings({ wingName: e.target.value });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>
          </div>

          <div className="space-y-1.5 max-w-sm">
            <label className="block text-xs font-medium text-[#4B605A]">
              Default Author / Lead Clinician
            </label>
            <input
              type="text"
              value={settings.leadClinician}
              onChange={(e) => {
                onUpdateSettings({ leadClinician: e.target.value });
                notifySaved();
              }}
              className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm text-[#102621] focus:outline-none focus:border-[#1F7A63]"
            />
          </div>

          <div className="pt-4 border-t border-[#F0F4F2] space-y-3">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-[#102621]">
                  Automatic family digest updates
                </p>
                <p className="text-xs text-[#6C7F79]">
                  Include completed recreation notes and approved photos in weekly briefs
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.autoNotifyFamily}
                onChange={(e) => {
                  onUpdateSettings({ autoNotifyFamily: e.target.checked });
                  notifySaved();
                }}
                className="w-4 h-4 accent-[#1F7A63]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-[#102621]">
                  Daily shift handoff email summary
                </p>
                <p className="text-xs text-[#6C7F79]">
                  Compile flagged items before morning and evening team rounds
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.dailyDigestEmail}
                onChange={(e) => {
                  onUpdateSettings({ dailyDigestEmail: e.target.checked });
                  notifySaved();
                }}
                className="w-4 h-4 accent-[#1F7A63]"
              />
            </label>
          </div>
        </div>
      ) : null}

      {activeTab === 'thresholds' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Minimum Heart Rate Alert (bpm)
              </label>
              <input
                type="number"
                value={settings.thresholds.minHeartRate}
                onChange={(e) => {
                  onUpdateSettings({
                    thresholds: {
                      ...settings.thresholds,
                      minHeartRate: Number(e.target.value),
                    },
                  });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Maximum Heart Rate Alert (bpm)
              </label>
              <input
                type="number"
                value={settings.thresholds.maxHeartRate}
                onChange={(e) => {
                  onUpdateSettings({
                    thresholds: {
                      ...settings.thresholds,
                      maxHeartRate: Number(e.target.value),
                    },
                  });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Minimum Oxygen (SpO2 %)
              </label>
              <input
                type="number"
                value={settings.thresholds.minSpO2}
                onChange={(e) => {
                  onUpdateSettings({
                    thresholds: {
                      ...settings.thresholds,
                      minSpO2: Number(e.target.value),
                    },
                  });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4B605A]">
                Default Daily Fluid Target (L)
              </label>
              <input
                type="number"
                step="0.1"
                value={settings.thresholds.dailyFluidTargetL}
                onChange={(e) => {
                  onUpdateSettings({
                    thresholds: {
                      ...settings.thresholds,
                      dailyFluidTargetL: Number(e.target.value),
                    },
                  });
                  notifySaved();
                }}
                className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
              />
            </div>
          </div>
        </div>
      ) : null}

      {activeTab === 'data' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F0F4F2]">
            <div>
              <h2 className="text-sm font-semibold text-[#102621]">
                Export Workspace Backup
              </h2>
              <p className="text-xs text-[#6C7F79] mt-0.5">
                Download all {activities.length} locally saved activity records and preferences as JSON
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="px-4 py-2 rounded-lg border border-[#DCE3DF] bg-white text-xs font-medium text-[#102621] hover:bg-[#F5F7F6] cursor-pointer whitespace-nowrap"
            >
              Download JSON
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#102621]">
                Reset Sample Data
              </h2>
              <p className="text-xs text-[#6C7F79] mt-0.5">
                Restore the original CareTrack demonstration records and default settings
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onResetAll();
                notifySaved();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E8C5C3] text-xs font-medium text-[#9A3412] hover:bg-[#FEF2F2] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restore Defaults
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
