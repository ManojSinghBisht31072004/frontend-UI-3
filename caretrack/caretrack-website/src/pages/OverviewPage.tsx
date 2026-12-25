import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { ActivityBreakdownChart } from '../components/ActivityBreakdownChart';
import { KpiCard } from '../components/KpiCard';
import { SafeImage } from '../components/SafeImage';
import { VitalsChart } from '../components/VitalsChart';
import { GALLERY_MEDIA } from '../data/activities';
import { TEAM_MEMBERS } from '../data/team';
import { ACTIVITY_BREAKDOWN_BY_RANGE, VITALS_SERIES } from '../data/vitals';
import {
  ActivityMedia,
  ActivityRecord,
  AppSection,
  CareTab,
  Resident,
  TeamTab,
  TimeRange,
} from '../types/care';
import { getStatusTone } from '../utils/formatters';

interface OverviewPageProps {
  resident: Resident;
  activities: ActivityRecord[];
  timeRange: TimeRange;
  onSelectPhoto: (media: ActivityMedia) => void;
  onViewActivity: (activity: ActivityRecord) => void;
  onNavigate: (section: AppSection, careTab?: CareTab, teamTab?: TeamTab) => void;
}

export function OverviewPage({
  resident,
  activities,
  timeRange,
  onSelectPhoto,
  onViewActivity,
  onNavigate,
}: OverviewPageProps) {
  const [vitalMetric, setVitalMetric] = useState<'heartRate' | 'mobility' | 'spO2'>('heartRate');

  const recentUpdates = activities.slice(0, 3);
  const onDuty = TEAM_MEMBERS.filter((t) => t.status === 'On Duty').slice(0, 3);

  const rangeLabel =
    timeRange === 'today' ? 'Updated today' : timeRange === '7d' ? '7-day average' : '30-day average';

  return (
    <div className="space-y-6">
      {/* Calm Resident Banner Line */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#6C7F79]">
            Viewing {resident.name} · {resident.room} · {resident.careStage}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102621] mt-1">
            Care Overview
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('workspace')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F7A63] text-white text-sm font-medium hover:bg-[#186350] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Log Activity
        </button>
      </div>

      {/* Strictly 4 Primary KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Heart Rate"
          value={String(resident.heartRate)}
          unit="bpm"
          statusText={resident.heartRate > 90 ? 'Elevated' : 'Normal'}
          statusTone={resident.heartRate > 90 ? 'attention' : 'normal'}
          subtext={`${rangeLabel} · SpO2 ${resident.spO2}%`}
        />
        <KpiCard
          label="Blood Pressure"
          value={resident.bloodPressure}
          unit="mmHg"
          statusText={resident.status === 'Monitoring' ? 'Monitoring' : 'Normal'}
          statusTone={resident.status === 'Monitoring' ? 'attention' : 'normal'}
          subtext={`Last check ${resident.lastUpdated}`}
        />
        <KpiCard
          label="Mobility Score"
          value={String(resident.mobilityScore)}
          unit="%"
          statusText={resident.mobilityScore >= 80 ? 'Optimal' : 'Progressing'}
          statusTone={resident.mobilityScore >= 80 ? 'normal' : 'info'}
          subtext="Physical therapy gait index"
        />
        <KpiCard
          label="Fluid Intake"
          value={resident.fluidIntakeL.toFixed(1)}
          unit={`/ ${resident.fluidTargetL.toFixed(1)} L`}
          statusText={
            resident.fluidIntakeL >= resident.fluidTargetL * 0.7 ? 'On Track' : 'Monitor'
          }
          statusTone={
            resident.fluidIntakeL >= resident.fluidTargetL * 0.7 ? 'normal' : 'attention'
          }
          subtext="Daily hydration target"
        />
      </section>

      {/* Strictly 2 Core Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 min-w-0">
          <VitalsChart
            data={VITALS_SERIES[timeRange]}
            metric={vitalMetric}
            onMetricChange={setVitalMetric}
          />
        </div>
        <div className="lg:col-span-5 min-w-0">
          <ActivityBreakdownChart data={ACTIVITY_BREAKDOWN_BY_RANGE[timeRange]} />
        </div>
      </section>

      {/* Concise Secondary Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Updates */}
        <div className="lg:col-span-8 bg-white border border-[#E1E7E4] rounded-xl p-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F0F4F2]">
            <h2 className="text-base font-semibold text-[#102621]">
              Latest Activity Updates
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('care', 'timeline')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F7A63] hover:text-[#10322B] cursor-pointer whitespace-nowrap"
            >
              Open full timeline
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#F0F4F2]">
            {recentUpdates.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onViewActivity(item)}
                className="w-full py-3.5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAFBFB] -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#102621] truncate">
                    {item.residentName} · {item.category}
                  </p>
                  <p className="text-xs text-[#6C7F79] truncate mt-0.5 max-w-[62ch]">
                    {item.summary}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-[#6C7F79] tabular-nums">
                    {item.timestamp}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium whitespace-nowrap ${getStatusTone(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Team on Duty & Recent Photos */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#E1E7E4] rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <h2 className="text-sm font-semibold text-[#102621]">
                Care Team On Duty
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('team', undefined, 'directory')}
                className="text-xs font-medium text-[#1F7A63] hover:text-[#10322B] cursor-pointer"
              >
                Directory
              </button>
            </div>
            <div className="space-y-3">
              {onDuty.map((member) => (
                <div key={member.id} className="flex items-center gap-3">
                  {member.avatar ? (
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#E1E7E4]">
                      <SafeImage
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={member.initials}
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold ${member.tone}`}
                    >
                      {member.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#102621] truncate">
                      {member.name}
                    </p>
                    <p className="text-[11px] text-[#6C7F79] truncate">
                      {member.role} · {member.shift}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E1E7E4] rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-[#102621]">
                Recent Photos
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('team', undefined, 'gallery')}
                className="text-xs font-medium text-[#1F7A63] hover:text-[#10322B] cursor-pointer"
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {GALLERY_MEDIA.map((media) => (
                <button
                  key={media.id}
                  type="button"
                  onClick={() => onSelectPhoto(media)}
                  className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E1E7E4] hover:opacity-90 transition-opacity cursor-pointer"
                  aria-label={media.caption}
                >
                  <SafeImage
                    src={media.src}
                    alt={media.caption}
                    className="w-full h-full object-cover"
                    fallbackLabel={media.album}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
