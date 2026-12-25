import { ArrowRight, Check } from 'lucide-react';
import { ActivityMedia, ActivityRecord, Resident } from '../types/care';
import { getStatusTone } from '../utils/formatters';
import { SafeImage } from './SafeImage';

interface ActivityCardProps {
  activity: ActivityRecord;
  resident?: Resident;
  onViewDetails: (activity: ActivityRecord) => void;
  onSelectPhoto?: (media: ActivityMedia) => void;
  onMarkResolved?: (id: string) => void;
}

export function ActivityCard({
  activity,
  resident,
  onViewDetails,
  onSelectPhoto,
  onMarkResolved,
}: ActivityCardProps) {
  const statusClass = getStatusTone(activity.status);

  return (
    <article className="bg-white border border-[#E1E7E4] rounded-xl p-5 transition-colors hover:border-[#CDD6D1]">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {resident?.avatar ? (
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[#E1E7E4]">
              <SafeImage
                src={resident.avatar}
                alt={activity.residentName}
                className="w-full h-full object-cover"
                fallbackLabel={resident.initials}
              />
            </div>
          ) : (
            <div
              className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold ${
                resident?.accentBg ?? 'bg-[#E7F2EE] text-[#10322B]'
              }`}
            >
              {resident?.initials ?? 'CT'}
            </div>
          )}

          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#102621] leading-snug">
              {activity.residentName}
              <span className="font-normal text-[#6C7F79]">
                {' '}· {activity.caregiverName}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6C7F79] mt-0.5 font-mono tabular-nums">
              <span>{activity.timestamp}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">{activity.room}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">{activity.category}</span>
            </div>
          </div>
        </div>

        <span
          className={`self-start shrink-0 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${statusClass}`}
        >
          {activity.status}
        </span>
      </div>

      <p className="text-sm text-[#354B45] leading-relaxed mt-3.5 max-w-[74ch]">
        {activity.summary}
      </p>

      {activity.media && activity.media.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2.5">
          {activity.media.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto?.(photo)}
              className="w-32 h-22 sm:w-36 sm:h-24 rounded-lg overflow-hidden border border-[#E1E7E4] hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F7A63]"
              aria-label={`Inspect photo: ${photo.caption}`}
            >
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
                fallbackLabel={photo.album}
              />
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-4 pt-3 border-t border-[#F0F4F2] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onViewDetails(activity)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F7A63] hover:text-[#10322B] transition-colors cursor-pointer"
        >
          View observation details
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {activity.status === 'Requires Attention' && onMarkResolved ? (
          <button
            type="button"
            onClick={() => onMarkResolved(activity.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#10322B] bg-[#EDF4F1] hover:bg-[#DFECE6] transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Mark resolved
          </button>
        ) : activity.vitalsSnapshot ? (
          <span className="text-xs font-mono text-[#6C7F79] tabular-nums">
            {activity.vitalsSnapshot.heartRate ? `HR ${activity.vitalsSnapshot.heartRate} bpm` : ''}
            {activity.vitalsSnapshot.bloodPressure
              ? ` · BP ${activity.vitalsSnapshot.bloodPressure}`
              : ''}
            {activity.vitalsSnapshot.spO2 ? ` · SpO2 ${activity.vitalsSnapshot.spO2}%` : ''}
          </span>
        ) : null}
      </div>
    </article>
  );
}
