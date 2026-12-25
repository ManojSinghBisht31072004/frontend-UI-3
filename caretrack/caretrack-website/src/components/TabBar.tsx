export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface TabBarProps<T extends string> {
  tabs: TabOption<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel: string;
}

export function TabBar<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: TabBarProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex items-center gap-6 border-b border-[#E1E7E4] overflow-x-auto no-scrollbar"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative pb-3 pt-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F7A63] focus-visible:ring-offset-2 rounded-t ${
              isActive
                ? 'text-[#10322B] font-semibold'
                : 'text-[#6C7F79] hover:text-[#102621]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' ? (
              <span
                className={`ml-2 font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#1F7A63]' : 'text-[#8C9C97]'
                }`}
              >
                {tab.count}
              </span>
            ) : null}
            {isActive ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1F7A63] rounded-full"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
