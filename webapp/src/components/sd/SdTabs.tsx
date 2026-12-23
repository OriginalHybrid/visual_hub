import { useRef, type KeyboardEvent } from "react";
import type { SystemTabId } from "../../lib/sd-constants";

export const sdTabLabels: Record<SystemTabId, string> = {
  overview: "Overview",
  apis: "APIs",
  capacity: "Capacity",
  data: "Data",
  flows: "Flows",
  reliability: "Reliability",
};

export interface SdTab {
  id: SystemTabId;
  label: string;
}

/** Underline tabs with roving tab index and arrow-key navigation. */
export function SdTabs({ tabs, active, onChange }: { tabs: SdTab[]; active: SystemTabId; onChange: (id: SystemTabId) => void }) {
  const refs = useRef<Partial<Record<SystemTabId, HTMLButtonElement | null>>>({});

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    // Keep the workspace's flow shortcuts from also handling the arrow.
    e.stopPropagation();
    const id = tabs[next].id;
    onChange(id);
    refs.current[id]?.focus();
  };

  return (
    <div className="sd-tabs" role="tablist" aria-label="System write-up" onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={(el) => {
            refs.current[tab.id] = el;
          }}
          type="button"
          role="tab"
          id={`sd-tab-${tab.id}`}
          aria-selected={active === tab.id}
          aria-controls={`sd-tabpanel-${tab.id}`}
          tabIndex={active === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
