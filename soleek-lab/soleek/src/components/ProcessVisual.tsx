import { Check, CheckCircle2 } from 'lucide-react';
import { ProcessStep } from '@/types';

interface ProcessVisualProps {
  type: ProcessStep['visualType'];
}

export function ProcessVisual({ type }: ProcessVisualProps) {
  switch (type) {
    case 'discovery':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#536078]">
              Discovery Checklist
            </div>
            <div className="mt-2 space-y-1.5 text-[11px] text-[#101B38]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#159568]" aria-hidden="true" />
                <span>Business goals mapped</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#159568]" aria-hidden="true" />
                <span>Core user workflows</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#536078]">
                <span className="h-3 w-3 rounded-full border border-[#DCE2EC]" aria-hidden="true" />
                <span>Technical requirements</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'planning':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#536078]">
              <span>ROADMAP &amp; SCOPE</span>
              <span className="text-[#1557E8]">Milestones</span>
            </div>
            <div className="mt-2.5 space-y-2">
              <div className="h-2 w-4/5 rounded bg-[#1557E8]/20">
                <div className="h-full w-3/4 rounded bg-[#1557E8]" />
              </div>
              <div className="h-2 w-full rounded bg-[#DCE2EC]">
                <div className="h-full w-1/2 rounded bg-[#101B38]" />
              </div>
              <div className="h-2 w-3/4 rounded bg-[#DCE2EC]" />
            </div>
          </div>
        </div>
      );

    case 'design':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="flex items-center gap-2 border-b border-[#DCE2EC] pb-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1557E8]" />
              <span className="h-2 w-20 rounded bg-[#101B38]/20" />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              <div className="h-9 rounded border border-[#DCE2EC] bg-[#F3F6FC]" />
              <div className="h-9 rounded border border-[#1557E8]/40 bg-[#1557E8]/10" />
              <div className="h-9 rounded border border-[#DCE2EC] bg-[#F3F6FC]" />
            </div>
          </div>
        </div>
      );

    case 'development':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#101B38]">
              <span>API &amp; Frontend Build</span>
              <span className="rounded bg-[#1557E8]/10 px-1.5 py-0.5 text-[#1557E8]">
                Active
              </span>
            </div>
            <div className="mt-2 space-y-1.5 text-[10.5px] text-[#536078]">
              <div className="flex items-center justify-between rounded bg-[#F3F6FC] px-2 py-1">
                <span>Auth &amp; Roles Module</span>
                <Check className="h-3 w-3 text-[#159568]" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between rounded bg-[#F3F6FC] px-2 py-1">
                <span>Core Database Schema</span>
                <Check className="h-3 w-3 text-[#159568]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'testing':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#536078]">
              <span>VERIFICATION SUITE</span>
              <span className="text-[#159568]">Passed</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10.5px]">
              <div className="rounded border border-[#DCE2EC] px-2 py-1 text-[#101B38]">
                Responsive UI
              </div>
              <div className="rounded border border-[#DCE2EC] px-2 py-1 text-[#101B38]">
                API Contracts
              </div>
            </div>
          </div>
        </div>
      );

    case 'launch':
      return (
        <div className="rounded-lg border border-[#DCE2EC] bg-[#F3F6FC] p-3">
          <div className="rounded border border-[#DCE2EC] bg-white p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#536078]">
                Production Release
              </span>
              <span className="rounded bg-[#159568]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[#159568]">
                Ready
              </span>
            </div>
            <div className="mt-2 text-[11px] font-semibold text-[#101B38]">
              Deployment &amp; Ongoing Support
            </div>
            <div className="mt-1 text-[10.5px] text-[#536078]">
              Backups, monitoring &amp; iterations
            </div>
          </div>
        </div>
      );
  }
}
