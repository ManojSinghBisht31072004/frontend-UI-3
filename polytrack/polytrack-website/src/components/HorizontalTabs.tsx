import React from 'react';

export interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface HorizontalTabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
}

export const HorizontalTabs: React.FC<HorizontalTabsProps> = ({
  tabs,
  activeTab,
  onChange,
}) => {
  return (
    <div
      className="scrollbar-thin mb-6 flex items-center gap-1.5 overflow-x-auto border-b border-[#E5EAE3] pb-0"
      role="tablist"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors ${
              active
                ? 'text-[#123C32]'
                : 'text-[#78847D] hover:text-[#252D29]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`ml-2 font-mono text-xs tabular-nums ${
                  active ? 'text-[#15966B]' : 'text-[#9AA59F]'
                }`}
              >
                {tab.count}
              </span>
            )}
            {active && (
              <span className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-t-full bg-[#15966B]" />
            )}
          </button>
        );
      })}
    </div>
  );
};
