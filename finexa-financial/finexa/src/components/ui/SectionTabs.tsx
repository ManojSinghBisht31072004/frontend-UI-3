export interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface SectionTabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
}

export function SectionTabs({ tabs, activeTab, onChange }: SectionTabsProps) {
  return (
    <div
      className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-white px-4 sm:px-6"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative flex items-center gap-2 whitespace-nowrap shrink-0 px-3.5 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
              isActive
                ? 'text-brand-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-brand-600' : 'text-slate-400'
                }`}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-600"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
