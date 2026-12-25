import { Check, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { ActivityRecord } from '../types/care';
import { getStatusTone } from '../utils/formatters';
import { SafeImage } from './SafeImage';

interface ActivityDetailModalProps {
  activity: ActivityRecord | null;
  onClose: () => void;
  onResolve?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function ActivityDetailModal({
  activity,
  onClose,
  onResolve,
  onDelete,
}: ActivityDetailModalProps) {
  useEffect(() => {
    if (!activity) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activity, onClose]);

  if (!activity) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B241F]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Observation details"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-[#E1E7E4] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E1E7E4] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#6C7F79]">
              {activity.category} · {activity.room} · {activity.timestamp}
            </p>
            <h2 className="text-lg font-semibold text-[#102621] mt-1">
              {activity.residentName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-[#E1E7E4] flex items-center justify-center text-[#4B605A] hover:bg-[#F5F7F6] transition-colors cursor-pointer shrink-0"
            aria-label="Close observation details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-[#4B605A]">
              Logged by{' '}
              <span className="font-semibold text-[#102621]">
                {activity.caregiverName}
              </span>{' '}
              ({activity.caregiverRole})
            </span>
            <span
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${getStatusTone(
                activity.status
              )}`}
            >
              {activity.status}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#6C7F79]">Summary</h3>
            <p className="text-sm text-[#102621] leading-relaxed">
              {activity.summary}
            </p>
          </div>

          {activity.detailedNotes ? (
            <div className="space-y-2 pt-3 border-t border-[#F0F4F2]">
              <h3 className="text-xs font-semibold text-[#6C7F79]">
                Clinical & Shift Notes
              </h3>
              <p className="text-sm text-[#354B45] leading-relaxed">
                {activity.detailedNotes}
              </p>
            </div>
          ) : null}

          {activity.vitalsSnapshot ? (
            <div className="pt-3 border-t border-[#F0F4F2]">
              <h3 className="text-xs font-semibold text-[#6C7F79] mb-2.5">
                Vitals at Entry
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#F5F7F6] rounded-lg p-3">
                  <p className="text-xs text-[#6C7F79]">Heart Rate</p>
                  <p className="font-mono text-base font-semibold text-[#102621] mt-0.5 tabular-nums">
                    {activity.vitalsSnapshot.heartRate ?? '—'} bpm
                  </p>
                </div>
                <div className="bg-[#F5F7F6] rounded-lg p-3">
                  <p className="text-xs text-[#6C7F79]">Blood Pressure</p>
                  <p className="font-mono text-base font-semibold text-[#102621] mt-0.5 tabular-nums">
                    {activity.vitalsSnapshot.bloodPressure ?? '—'}
                  </p>
                </div>
                <div className="bg-[#F5F7F6] rounded-lg p-3">
                  <p className="text-xs text-[#6C7F79]">SpO2</p>
                  <p className="font-mono text-base font-semibold text-[#102621] mt-0.5 tabular-nums">
                    {activity.vitalsSnapshot.spO2 ?? '—'}%
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {activity.media && activity.media.length > 0 ? (
            <div className="pt-3 border-t border-[#F0F4F2]">
              <h3 className="text-xs font-semibold text-[#6C7F79] mb-2.5">
                Attached Photographs
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {activity.media.map((photo) => (
                  <div
                    key={photo.id}
                    className="rounded-lg overflow-hidden border border-[#E1E7E4]"
                  >
                    <div className="aspect-[4/3]">
                      <SafeImage
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                        fallbackLabel={photo.album}
                      />
                    </div>
                    <p className="p-2.5 text-xs text-[#4B605A]">{photo.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="px-6 py-4 border-t border-[#E1E7E4] bg-[#FAFBFB] flex items-center justify-between gap-3">
          {onDelete ? (
            <button
              type="button"
              onClick={() => {
                onDelete(activity.id);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A3412] hover:text-[#7C2D12] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove entry
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5">
            {activity.status === 'Requires Attention' && onResolve ? (
              <button
                type="button"
                onClick={() => {
                  onResolve(activity.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F7A63] text-white text-xs font-medium hover:bg-[#186350] transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Mark Resolved
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E1E7E4] bg-white text-xs font-medium text-[#102621] hover:bg-[#F5F7F6] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
