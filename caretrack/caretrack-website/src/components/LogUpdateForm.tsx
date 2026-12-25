import { Camera, Check, CheckCircle2, Dumbbell, HeartPulse, Pill, Star, Utensils } from 'lucide-react';
import React, { useState } from 'react';
import { GALLERY_MEDIA } from '../data/activities';
import { NewActivityInput } from '../hooks/useCareStore';
import {
  ActivityCategory,
  ActivityMedia,
  ActivityStatus,
  Resident,
} from '../types/care';
import { SafeImage } from './SafeImage';

interface LogUpdateFormProps {
  residents: Resident[];
  defaultResidentId: string;
  compact?: boolean;
  onSubmit: (input: NewActivityInput) => void;
}

const CATEGORIES: Array<{ id: ActivityCategory; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'Daily Activities', label: 'Daily Activities', icon: Star },
  { id: 'Meals', label: 'Meals', icon: Utensils },
  { id: 'Health', label: 'Health', icon: HeartPulse },
  { id: 'Exercise', label: 'Exercise', icon: Dumbbell },
  { id: 'Medication', label: 'Medication', icon: Pill },
];

const STATUSES: ActivityStatus[] = ['Completed', 'In Progress', 'Requires Attention'];

export function LogUpdateForm({
  residents,
  defaultResidentId,
  compact = false,
  onSubmit,
}: LogUpdateFormProps) {
  const [residentId, setResidentId] = useState(defaultResidentId);
  const [category, setCategory] = useState<ActivityCategory>('Daily Activities');
  const [status, setStatus] = useState<ActivityStatus>('Completed');
  const [summary, setSummary] = useState('');
  const [detailedNotes, setDetailedNotes] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');
  const [spO2, setSpO2] = useState('');
  const [selectedMediaIds, setSelectedMediaIds] = useState<string[]>([]);
  const [uploadedPhoto, setUploadedPhoto] = useState<ActivityMedia | null>(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const toggleMedia = (id: string) => {
    setSelectedMediaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedPhoto({
      id: `upload-${Date.now()}`,
      src: objectUrl,
      caption: file.name.replace(/\.[^/.]+$/, ''),
      album: 'Clinical',
      date: 'Today',
      residentId,
    });
  };

  const handleSave = (isDraft: boolean) => {
    if (!summary.trim()) {
      setError('Please enter a brief observation note before saving.');
      return;
    }
    setError('');

    const attached: ActivityMedia[] = GALLERY_MEDIA.filter((m) =>
      selectedMediaIds.includes(m.id)
    );
    if (uploadedPhoto) {
      attached.push(uploadedPhoto);
    }

    onSubmit({
      residentId,
      category,
      status,
      summary,
      detailedNotes: compact ? undefined : detailedNotes,
      heartRate: heartRate ? Number(heartRate) : undefined,
      bloodPressure: bloodPressure || undefined,
      spO2: spO2 ? Number(spO2) : undefined,
      media: attached,
      isDraft,
    });

    setSummary('');
    setDetailedNotes('');
    setHeartRate('');
    setBloodPressure('');
    setSpO2('');
    setSelectedMediaIds([]);
    setUploadedPhoto(null);
    setFeedback(isDraft ? 'Saved to drafts.' : 'Activity update logged to timeline.');
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const selectedResident = residents.find((r) => r.id === residentId) ?? residents[0];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSave(false);
      }}
      className={`bg-white border border-[#E1E7E4] rounded-2xl ${
        compact ? 'p-4 space-y-4' : 'p-6 space-y-6'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#102621]">
          New Activity Update
        </h3>
        {feedback ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {feedback}
          </span>
        ) : null}
      </div>

      {/* Resident selector */}
      <div className="space-y-1.5">
        <label
          htmlFor={compact ? 'compact-resident' : 'form-resident'}
          className="block text-xs font-medium text-[#4B605A]"
        >
          Assigned Individual
        </label>
        <div className="flex items-center gap-2.5 border border-[#DCE3DF] rounded-xl px-3 py-2 bg-[#FAFBFB] focus-within:border-[#1F7A63] focus-within:ring-2 focus-within:ring-[#1F7A63]/15 transition-all">
          {selectedResident.avatar ? (
            <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
              <SafeImage
                src={selectedResident.avatar}
                alt={selectedResident.name}
                className="w-full h-full object-cover"
                fallbackLabel={selectedResident.initials}
              />
            </div>
          ) : (
            <div
              className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold ${selectedResident.accentBg}`}
            >
              {selectedResident.initials}
            </div>
          )}
          <select
            id={compact ? 'compact-resident' : 'form-resident'}
            value={residentId}
            onChange={(e) => setResidentId(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-[#102621] focus:outline-none cursor-pointer"
          >
            {residents.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} · {r.room}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category buttons */}
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#4B605A]">
          Activity Category
        </span>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const Icon = item.icon;
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F7A63] text-white'
                    : 'bg-[#F2F5F3] text-[#354B45] hover:bg-[#E6ECE9]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status selector */}
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#4B605A]">Status</span>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => {
            const active = status === s;
            const activeStyle =
              s === 'Requires Attention'
                ? 'bg-[#FDF2E2] text-[#9A4B08] ring-1 ring-[#E9BC78]'
                : s === 'In Progress'
                  ? 'bg-[#E8F3F5] text-[#0F5D6B] ring-1 ring-[#A4D0D8]'
                  : 'bg-[#1F7A63] text-white';
            return (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? activeStyle
                    : 'bg-[#F2F5F3] text-[#354B45] hover:bg-[#E6ECE9]'
                }`}
              >
                {active && s === 'Completed' ? <Check className="w-3.5 h-3.5" /> : null}
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Observations */}
      <div className="space-y-1.5">
        <label
          htmlFor={compact ? 'compact-notes' : 'form-notes'}
          className="block text-xs font-medium text-[#4B605A]"
        >
          Observations & Notes
        </label>
        <textarea
          id={compact ? 'compact-notes' : 'form-notes'}
          rows={compact ? 3 : 4}
          value={summary}
          onChange={(e) => {
            setSummary(e.target.value);
            if (error) setError('');
          }}
          placeholder="Example: Arthur had breakfast well, joined morning reading group, and reported steady balance during courtyard walk."
          className="w-full rounded-xl border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2.5 text-sm text-[#102621] placeholder:text-[#8A9994] focus:outline-none focus:border-[#1F7A63] focus:ring-2 focus:ring-[#1F7A63]/15 transition-all resize-none"
        />
        {error ? (
          <p className="text-xs font-medium text-[#B42318]">{error}</p>
        ) : null}
      </div>

      {/* Optional vitals & detailed clinical notes on desktop view */}
      {!compact ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#4B605A] mb-1">
              Heart Rate (bpm)
            </label>
            <input
              type="number"
              min={35}
              max={200}
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value)}
              placeholder="72"
              className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#4B605A] mb-1">
              Blood Pressure
            </label>
            <input
              type="text"
              value={bloodPressure}
              onChange={(e) => setBloodPressure(e.target.value)}
              placeholder="122/78"
              className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#4B605A] mb-1">
              SpO2 (%)
            </label>
            <input
              type="number"
              min={70}
              max={100}
              value={spO2}
              onChange={(e) => setSpO2(e.target.value)}
              placeholder="98"
              className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3 py-2 text-sm font-mono tabular-nums text-[#102621] focus:outline-none focus:border-[#1F7A63]"
            />
          </div>
        </div>
      ) : null}

      {!compact ? (
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[#4B605A]">
            Shift Follow-Up Details (optional)
          </label>
          <input
            type="text"
            value={detailedNotes}
            onChange={(e) => setDetailedNotes(e.target.value)}
            placeholder="Additional guidance for evening shift or PT evaluation"
            className="w-full rounded-lg border border-[#DCE3DF] bg-[#FAFBFB] px-3.5 py-2 text-sm text-[#102621] placeholder:text-[#8A9994] focus:outline-none focus:border-[#1F7A63]"
          />
        </div>
      ) : null}

      {/* Media attachment */}
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#4B605A]">
          Attachments & Media
        </span>
        <label className="flex items-center justify-center gap-2.5 w-full rounded-xl border border-dashed border-[#B7C9C1] bg-[#F2F7F5] px-4 py-3.5 text-sm text-[#2F4E45] hover:bg-[#E7F2EE] transition-colors cursor-pointer">
          <Camera className="w-4 h-4 text-[#1F7A63]" />
          <div className="text-left">
            <p className="text-xs font-semibold text-[#10322B]">
              {uploadedPhoto ? `Attached: ${uploadedPhoto.caption}` : 'Add photograph or document'}
            </p>
            <p className="text-[11px] text-[#6C7F79]">
              Upload from device (PNG/JPG) or pick a recent capture below
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        <div className="grid grid-cols-4 gap-2 pt-1">
          {GALLERY_MEDIA.map((media) => {
            const selected = selectedMediaIds.includes(media.id);
            return (
              <button
                key={media.id}
                type="button"
                onClick={() => toggleMedia(media.id)}
                className={`relative aspect-[4/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                  selected
                    ? 'ring-2 ring-[#1F7A63] border-[#1F7A63]'
                    : 'border-[#E1E7E4] opacity-80 hover:opacity-100'
                }`}
                aria-pressed={selected}
                aria-label={`Attach ${media.album} photo`}
              >
                <SafeImage
                  src={media.src}
                  alt={media.caption}
                  className="w-full h-full object-cover"
                  fallbackLabel={media.album}
                />
                {selected ? (
                  <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#1F7A63] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="submit"
          className="flex-1 py-2.5 px-5 rounded-xl bg-[#1F7A63] text-white text-sm font-medium hover:bg-[#186350] transition-colors cursor-pointer"
        >
          Save & Log Update
        </button>
        <button
          type="button"
          onClick={() => handleSave(true)}
          className="sm:w-auto py-2.5 px-5 rounded-xl border border-[#DCE3DF] bg-white text-sm font-medium text-[#102621] hover:bg-[#F5F7F6] transition-colors cursor-pointer"
        >
          Save as Draft
        </button>
      </div>
    </form>
  );
}
