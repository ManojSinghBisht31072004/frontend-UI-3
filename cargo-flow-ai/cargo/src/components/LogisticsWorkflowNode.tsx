import React from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import {
  Bell,
  Check,
  Database,
  FileSearch,
  GitBranch,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Webhook,
} from 'lucide-react';
import type { WorkflowNodeCategory, WorkflowNodeData } from '@/types/logistics';

const CATEGORY_STYLE: Record<
  WorkflowNodeCategory,
  { icon: React.ComponentType<{ className?: string }>; badge: string }
> = {
  trigger: { icon: Webhook, badge: 'bg-sky-500 text-white' },
  classifier: { icon: FileSearch, badge: 'bg-indigo-500 text-white' },
  ai: { icon: Sparkles, badge: 'bg-violet-600 text-white' },
  validation: { icon: ShieldCheck, badge: 'bg-emerald-500 text-white' },
  condition: { icon: GitBranch, badge: 'bg-amber-500 text-white' },
  approval: { icon: UserCheck, badge: 'bg-orange-500 text-white' },
  database: { icon: Database, badge: 'bg-blue-600 text-white' },
  notification: { icon: Bell, badge: 'bg-teal-500 text-white' },
};

export const LogisticsWorkflowNode: React.FC<NodeProps<Node<WorkflowNodeData>>> = ({
  data,
  selected,
}) => {
  const execState = data.executionState || 'idle';
  const style = CATEGORY_STYLE[data.category] || CATEGORY_STYLE.ai;
  const Icon = style.icon;

  const borderClass =
    execState === 'running'
      ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/25'
      : execState === 'completed'
      ? 'border-emerald-500 ring-2 ring-emerald-500/20'
      : selected
      ? 'border-[#3B82F6] ring-1 ring-[#3B82F6]/30'
      : 'border-[#E8EAF0] hover:border-slate-300';

  return (
    <div
      className={`w-[224px] rounded-lg border bg-white shadow-xs transition-all ${borderClass} ${
        !data.enabled ? 'opacity-55' : ''
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !bg-slate-400 !border-2 !border-white"
      />

      <div className="px-3.5 py-2.5 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-md shrink-0 ${style.badge}`}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#172033] truncate">{data.label}</p>
              <p className="text-[11px] text-[#64748B] truncate">{data.subtitle}</p>
            </div>
          </div>
          {execState === 'running' && (
            <Loader2 className="h-3.5 w-3.5 text-[#3B82F6] animate-spin shrink-0 mt-0.5" />
          )}
          {execState === 'completed' && (
            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
          )}
        </div>

        <div className="pt-1.5 border-t border-[#E8EAF0] flex items-center justify-between gap-2 text-[10px] text-[#64748B]">
          <span className="font-mono truncate">{data.endpointOrModel || 'configured'}</span>
          <span className="shrink-0 font-medium">{data.enabled ? 'Active' : 'Off'}</span>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !bg-[#3B82F6] !border-2 !border-white"
      />
    </div>
  );
};
