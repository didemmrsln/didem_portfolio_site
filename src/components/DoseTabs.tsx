import React, { useRef } from 'react';

export type DoseTabId = 'analysis' | 'rag' | 'chatbot' | 'roadmap';

export const DOSE_TABS: { id: DoseTabId; label: string }[] = [
  { id: 'analysis', label: 'Analysis' },
  { id: 'rag', label: 'RAG' },
  { id: 'chatbot', label: 'Chatbot' },
  { id: 'roadmap', label: 'Roadmap' },
];

interface DoseTabsProps {
  activeTab: DoseTabId;
  onChange: (tab: DoseTabId) => void;
}

export const DoseTabs: React.FC<DoseTabsProps> = ({ activeTab, onChange }) => {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % DOSE_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + DOSE_TABS.length) % DOSE_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = DOSE_TABS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = DOSE_TABS[nextIndex];
      onChange(nextTab.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="border-b border-[#262220]">
      <div
        role="tablist"
        aria-label="Dose of Reality sections"
        className="flex items-center gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {DOSE_TABS.map((tab, index) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`dose-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`dose-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`shrink-0 pb-3 pt-1 font-mono-code text-xs uppercase tracking-[0.14em] border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8442C] focus-visible:text-[#EDE8E1] ${
                isActive
                  ? 'text-[#EDE8E1] border-[#C8442C]'
                  : 'text-[#8E867E] border-transparent hover:text-[#EDE8E1]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
