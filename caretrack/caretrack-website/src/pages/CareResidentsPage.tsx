import { Download, Plus } from 'lucide-react';
import { useState } from 'react';
import { ActivityCard } from '../components/ActivityCard';
import { SafeImage } from '../components/SafeImage';
import { TabBar } from '../components/TabBar';
import { VITALS_SERIES } from '../data/vitals';
import {
  ActivityMedia,
  ActivityRecord,
  ActivityStatus,
  CareTab,
  Resident,
  TimeRange,
} from '../types/care';
import {
  exportActivitiesToCsv,
  getResidentStatusTone,
} from '../utils/formatters';

interface CareResidentsPageProps {
  activeTab: CareTab;
  onTabChange: (tab: CareTab) => void;
  residents: Resident[];
  selectedResidentId: string;
  onSelectResident: (id: string) => void;
  activities: ActivityRecord[];
  searchQuery: string;
  timeRange: TimeRange;
  onViewActivity: (activity: ActivityRecord) => void;
  onSelectPhoto: (media: ActivityMedia) => void;
  onResolveAttention: (id: string) => void;
  onGoLogUpdate: () => void;
}

export function CareResidentsPage({
  activeTab,
  onTabChange,
  residents,
  selectedResidentId,
  onSelectResident,
  activities,
  searchQuery,
  timeRange,
  onViewActivity,
  onSelectPhoto,
  onResolveAttention,
  onGoLogUpdate,
}: CareResidentsPageProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | ActivityStatus>('All');
  const [onlySelectedResident, setOnlySelectedResident] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredActivities = activities.filter((item) => {
    if (onlySelectedResident && item.residentId !== selectedResidentId) return false;
    if (statusFilter !== 'All' && item.status !== statusFilter) return false;
    if (normalizedQuery) {
      const hay = `${item.residentName} ${item.caregiverName} ${item.category} ${item.summary} ${item.room}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const attentionCount = activities.filter(
    (a) => a.status === 'Requires Attention'
  ).length;

  const vitalsRows = VITALS_SERIES[timeRange];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102621]">
            Care & Residents
          </h1>
          <p className="text-sm text-[#6C7F79] mt-1">
            Unified resident timelines, directory status, and clinical vitals logs
          </p>
        </div>
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => exportActivitiesToCsv(filteredActivities)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3DF] bg-white text-xs font-medium text-[#102621] hover:bg-[#F5F7F6] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onGoLogUpdate}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F7A63] text-white text-xs font-medium hover:bg-[#186350] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Log Activity
          </button>
        </div>
      </div>

      {/* Side-by-side Horizontal Tabs */}
      <TabBar
        ariaLabel="Care and residents views"
        activeTab={activeTab}
        onChange={onTabChange}
        tabs={[
          { id: 'timeline', label: 'Activity Timeline', count: activities.length },
          { id: 'residents', label: 'Resident Directory', count: residents.length },
          { id: 'vitals', label: 'Health Logs', count: vitalsRows.length },
        ]}
      />

      {/* Tab 1: Activity Timeline */}
      {activeTab === 'timeline' ? (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF1EF] rounded-lg self-start"
              role="group"
              aria-label="Filter timeline status"
            >
              {(
                [
                  { id: 'All', label: 'All Activities' },
                  { id: 'Completed', label: 'Completed' },
                  { id: 'In Progress', label: 'In Progress' },
                  {
                    id: 'Requires Attention',
                    label: `Requires Attention (${attentionCount})`,
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    statusFilter === item.id
                      ? 'bg-white text-[#10322B] shadow-xs'
                      : 'text-[#5A6D67] hover:text-[#102621]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#4B605A] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlySelectedResident}
                onChange={(e) => setOnlySelectedResident(e.target.checked)}
                className="accent-[#1F7A63] rounded"
              />
              Selected resident only
            </label>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="bg-white border border-[#E1E7E4] rounded-xl p-10 text-center">
              <p className="text-sm font-semibold text-[#102621]">
                No matching activity updates
              </p>
              <p className="text-xs text-[#6C7F79] mt-1">
                Adjust your status filter or log a new observation for this resident.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setOnlySelectedResident(false);
                }}
                className="mt-4 px-4 py-2 rounded-lg border border-[#DCE3DF] text-xs font-medium text-[#102621] hover:bg-[#F5F7F6] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  resident={residents.find((r) => r.id === activity.residentId)}
                  onViewDetails={onViewActivity}
                  onSelectPhoto={onSelectPhoto}
                  onMarkResolved={onResolveAttention}
                />
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* Tab 2: Resident Directory (concise 5-column table) */}
      {activeTab === 'residents' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E1E7E4] bg-[#FAFBFB] text-xs font-semibold text-[#5B6E68]">
                  <th className="py-3 px-5">Resident</th>
                  <th className="py-3 px-4">Room</th>
                  <th className="py-3 px-4">Care Stage</th>
                  <th className="py-3 px-4">Latest Vitals</th>
                  <th className="py-3 px-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4F2] text-sm">
                {residents.map((resident) => {
                  const isActive = resident.id === selectedResidentId;
                  return (
                    <tr
                      key={resident.id}
                      onClick={() => {
                        onSelectResident(resident.id);
                        setOnlySelectedResident(true);
                        onTabChange('timeline');
                      }}
                      className={`cursor-pointer transition-colors ${
                        isActive ? 'bg-[#F2F7F5]' : 'hover:bg-[#FAFBFB]'
                      }`}
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          {resident.avatar ? (
                            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#E1E7E4]">
                              <SafeImage
                                src={resident.avatar}
                                alt={resident.name}
                                className="w-full h-full object-cover"
                                fallbackLabel={resident.initials}
                              />
                            </div>
                          ) : (
                            <div
                              className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold ${resident.accentBg}`}
                            >
                              {resident.initials}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-[#102621]">
                              {resident.name}
                            </p>
                            <p className="text-xs text-[#6C7F79]">
                              {resident.primaryClinician}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#4B605A] tabular-nums whitespace-nowrap">
                        {resident.room}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#354B45] whitespace-nowrap">
                        {resident.careStage}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#102621] tabular-nums whitespace-nowrap">
                        {resident.heartRate} bpm · {resident.bloodPressure} · {resident.spO2}%
                      </td>
                      <td
                        className={`py-3.5 px-5 text-right text-xs font-semibold whitespace-nowrap ${getResidentStatusTone(
                          resident.status
                        )}`}
                      >
                        {resident.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* Tab 3: Health Logs (concise 6-column table) */}
      {activeTab === 'vitals' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E1E7E4] bg-[#FAFBFB] text-xs font-semibold text-[#5B6E68]">
                  <th className="py-3 px-5">Recorded</th>
                  <th className="py-3 px-4 text-right">Heart Rate</th>
                  <th className="py-3 px-4 text-right">Blood Pressure</th>
                  <th className="py-3 px-4 text-right">SpO2</th>
                  <th className="py-3 px-4 text-right">Mobility</th>
                  <th className="py-3 px-5">Recorded By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4F2] text-sm">
                {vitalsRows.map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAFBFB] transition-colors">
                    <td className="py-3.5 px-5 font-mono text-xs font-medium text-[#102621] tabular-nums">
                      {row.time}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-[#102621] tabular-nums">
                      {row.heartRate} bpm
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-[#102621] tabular-nums">
                      {row.systolic}/{row.diastolic}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-[#102621] tabular-nums">
                      {row.spO2}%
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-[#102621] tabular-nums">
                      {row.mobility}%
                    </td>
                    <td className="py-3.5 px-5 text-xs text-[#4B605A]">
                      {row.recordedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
