import { CheckCircle2, Clock, Monitor, Smartphone, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { LogUpdateForm } from '../components/LogUpdateForm';
import { TabBar } from '../components/TabBar';
import { NewActivityInput } from '../hooks/useCareStore';
import { ActivityRecord, Resident, WorkspaceTab } from '../types/care';

interface DailyWorkspacePageProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  residents: Resident[];
  defaultResidentId: string;
  publishedCount: number;
  drafts: ActivityRecord[];
  onAddActivity: (input: NewActivityInput) => void;
  onPublishDraft: (id: string) => void;
  onDeleteDraft: (id: string) => void;
}

export function DailyWorkspacePage({
  activeTab,
  onTabChange,
  residents,
  defaultResidentId,
  publishedCount,
  drafts,
  onAddActivity,
  onPublishDraft,
  onDeleteDraft,
}: DailyWorkspacePageProps) {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102621]">
            Daily Workspace
          </h1>
          <p className="text-sm text-[#6C7F79] mt-1">
            Fast bedside activity logging and shift drafts synced directly to the timeline
          </p>
        </div>

        {/* Interactive Desktop vs Mobile Bedside View Switcher */}
        <div
          className="inline-flex items-center p-1 bg-[#EDF1EF] rounded-lg self-start sm:self-auto"
          role="group"
          aria-label="Workspace layout preview"
        >
          <button
            type="button"
            onClick={() => setViewMode('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              viewMode === 'desktop'
                ? 'bg-white text-[#10322B] shadow-xs'
                : 'text-[#5A6D67] hover:text-[#102621]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Desktop Form
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              viewMode === 'mobile'
                ? 'bg-white text-[#10322B] shadow-xs'
                : 'text-[#5A6D67] hover:text-[#102621]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile View
          </button>
        </div>
      </div>

      {/* Horizontal Tabs */}
      <TabBar
        ariaLabel="Daily workspace sections"
        activeTab={activeTab}
        onChange={onTabChange}
        tabs={[
          { id: 'log', label: 'Log Update' },
          { id: 'drafts', label: 'Drafts & Pending', count: drafts.length },
        ]}
      />

      {activeTab === 'log' ? (
        viewMode === 'desktop' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <LogUpdateForm
                residents={residents}
                defaultResidentId={defaultResidentId}
                onSubmit={onAddActivity}
              />
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
                  <div>
                    <p className="text-xs text-[#6C7F79]">Completed Updates</p>
                    <p className="font-mono text-2xl font-semibold text-[#102621] tabular-nums">
                      {publishedCount}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#B45309]" />
                  <div>
                    <p className="text-xs text-[#6C7F79]">Pending Drafts</p>
                    <p className="font-mono text-2xl font-semibold text-[#102621] tabular-nums">
                      {drafts.length}
                    </p>
                  </div>
                </div>
                {drafts.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => onTabChange('drafts')}
                    className="text-xs font-semibold text-[#1F7A63] hover:text-[#10322B] cursor-pointer"
                  >
                    Review
                  </button>
                ) : null}
              </div>

              <div className="bg-[#F2F7F5] border border-[#DDE7E2] rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-semibold text-[#10322B]">
                  Quick Handoff Tip
                </h3>
                <p className="text-xs text-[#435B54] leading-relaxed">
                  Flagging an entry as “Requires Attention” highlights it at the
                  top of the Activity Timeline so incoming nurses and physical
                  therapists see it immediately at shift change.
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* Authentic Phone-Proportion Bedside Preview */
          <div className="flex justify-center py-2">
            <div className="w-full max-w-[400px] bg-[#FAFBFB] border-2 border-[#10322B]/15 rounded-[2rem] shadow-[0_24px_56px_rgba(16,50,43,0.12)] overflow-hidden">
              <div className="px-5 pt-5 pb-4 bg-white border-b border-[#E8EEEC]">
                <p className="text-xs font-semibold text-[#1F7A63]">
                  Your daily workspace
                </p>
                <div className="grid grid-cols-2 gap-2.5 mt-3">
                  <div className="bg-[#F2F7F5] rounded-xl px-3 py-2 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#354B45]">
                      Completed
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#10322B] tabular-nums">
                      {publishedCount}
                    </span>
                  </div>
                  <div className="bg-[#F7F5EE] rounded-xl px-3 py-2 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#5C4927]">
                      Drafts
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#5C4927] tabular-nums">
                      {drafts.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <LogUpdateForm
                  residents={residents}
                  defaultResidentId={defaultResidentId}
                  compact
                  onSubmit={onAddActivity}
                />
              </div>
            </div>
          </div>
        )
      ) : (
        /* Drafts & Pending Tab */
        <div className="space-y-4">
          {drafts.length === 0 ? (
            <div className="bg-white border border-[#E1E7E4] rounded-xl p-10 text-center">
              <p className="text-sm font-semibold text-[#102621]">
                No pending drafts
              </p>
              <p className="text-xs text-[#6C7F79] mt-1">
                Everything saved from the daily workspace has been published to the timeline.
              </p>
              <button
                type="button"
                onClick={() => onTabChange('log')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#1F7A63] text-white text-xs font-medium hover:bg-[#186350] cursor-pointer"
              >
                Create new update
              </button>
            </div>
          ) : (
            drafts.map((draft) => (
              <article
                key={draft.id}
                className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-mono text-[#9A4B08] tabular-nums">
                    {draft.timestamp} · {draft.category} · {draft.room}
                  </p>
                  <h3 className="text-sm font-semibold text-[#102621]">
                    {draft.residentName}
                  </h3>
                  <p className="text-sm text-[#4B605A] max-w-[66ch]">
                    {draft.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onPublishDraft(draft.id)}
                    className="px-4 py-2 rounded-lg bg-[#1F7A63] text-white text-xs font-medium hover:bg-[#186350] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Publish Update
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteDraft(draft.id)}
                    className="p-2 rounded-lg border border-[#E1E7E4] text-[#6C7F79] hover:text-[#B42318] hover:border-[#F5C2C0] transition-colors cursor-pointer"
                    aria-label="Delete draft"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
