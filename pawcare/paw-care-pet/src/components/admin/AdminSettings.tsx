import { useState, type FormEvent } from 'react';
import { Download, Info, RotateCcw } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { exportAppointmentsCsv } from '@/utils/format';

interface AdminSettingsProps {
  activeTab: string;
}

export function AdminSettings({ activeTab }: AdminSettingsProps) {
  const { appointments, siteContent, updateSiteContent, resetDemoData, showToast } =
    usePawcareStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmationNote, setConfirmationNote] = useState(siteContent.confirmationNote);

  const handleSavePrefs = (e: FormEvent) => {
    e.preventDefault();
    updateSiteContent({ confirmationNote });
  };

  if (activeTab === 'preferences') {
    return (
      <form
        onSubmit={handleSavePrefs}
        className="max-w-2xl space-y-5 rounded-[1.25rem] border border-line bg-white p-6"
      >
        <div>
          <h2 className="font-display text-lg font-semibold text-forest">
            Appointment Confirmation Notice
          </h2>
          <p className="text-xs text-muted">
            Customize the reassurance message displayed after a visitor submits an appointment request.
          </p>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Success Screen Message
          </label>
          <textarea
            rows={4}
            value={confirmationNote}
            onChange={(e) => setConfirmationNote(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover"
        >
          Save Preference
        </button>
      </form>
    );
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-start gap-3 rounded-[1.25rem] border border-sage/60 bg-sage-soft/75 p-5 text-sm text-forest">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <h2 className="font-display font-semibold">Frontend-Only Demo Mode</h2>
          <p className="mt-1 text-xs leading-relaxed text-forest/85">
            All appointments, team profiles, service changes, and content edits are stored
            locally in your browser via <code className="font-mono">localStorage</code>.
            This prototype is not connected to a production database and does not send real
            emails or SMS confirmations.
          </p>
        </div>
      </div>

      <div className="rounded-[1.25rem] border border-line bg-white p-6 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-forest">
              Export Appointment Requests
            </h3>
            <p className="text-xs text-muted">
              Download all {appointments.length} current demo requests as a CSV file.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              exportAppointmentsCsv(appointments);
              showToast('Appointments CSV downloaded.');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs font-semibold text-forest hover:bg-sage-soft"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>

        <div className="border-t border-line pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-forest">
              Reset Demo Data
            </h3>
            <p className="text-xs text-muted">
              Clear local changes and restore the original Pawcare sample dataset.
            </p>
          </div>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-line px-3 py-2 text-xs font-semibold text-charcoal"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <RotateCcw className="h-4 w-4" />
              Restore Defaults
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
