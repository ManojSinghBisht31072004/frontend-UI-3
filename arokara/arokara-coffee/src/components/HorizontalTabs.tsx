export interface TabOption {
  id: string;
  label: string;
}

interface HorizontalTabsProps {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
}

export function HorizontalTabs({
  tabs,
  activeId,
  onChange,
  ariaLabel,
}: HorizontalTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap gap-x-8 gap-y-2 border-b border-rule"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 whitespace-nowrap pb-4 pt-2 text-sm font-medium transition-colors duration-150 ${
              isActive
                ? 'text-forest after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-forest'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
