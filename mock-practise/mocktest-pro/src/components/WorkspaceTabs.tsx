import React from 'react';

export interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface WorkspaceTabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (tabId: string) => void;
}

export const WorkspaceTabs: React.FC<WorkspaceTabsProps> = ({
  tabs,
  activeTab,
  onChange,
}) => {
  return (
    <div
      className="flex items-center gap-1 border-b border-[#E5E7EB] overflow-x-auto"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isActive
                ? 'text-[#4F46E5]'
                : 'text-slate-600 hover:text-[#172033]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`ml-2 font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#4F46E5]' : 'text-slate-400'
                }`}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#4F46E5]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
