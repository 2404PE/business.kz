import { createContext, useContext, useId, useState, type KeyboardEvent, type ReactNode } from "react";

interface TabsState {
  active: string;
  select: (value: string) => void;
  baseId: string;
}

const TabsContext = createContext<TabsState | null>(null);

function useTabs(): TabsState {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error("Tabs parts must be used inside <Tabs>");
  return tabs;
}

/**
 * Compound component: the parts share state through context, so the page decides
 * which tabs exist and where they go without passing the active tab around.
 */
function TabsRoot({ defaultValue, children }: { defaultValue: string; children: ReactNode }) {
  const [active, select] = useState(defaultValue);
  const baseId = useId();
  return <TabsContext value={{ active, select, baseId }}>{children}</TabsContext>;
}

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")];
  const current = tabs.findIndex((tab) => tab === document.activeElement);
  const targets: Record<string, number> = {
    ArrowRight: (current + 1) % tabs.length,
    ArrowLeft: (current - 1 + tabs.length) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  const target = targets[event.key];
  if (target === undefined) return;
  event.preventDefault();
  tabs[target].focus();
  tabs[target].click();
}

function TabList({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="tablist" tabIndex={-1} aria-label={label} className="tabs" onKeyDown={moveFocus}>
      {children}
    </div>
  );
}

function Tab({ value, children }: { value: string; children: ReactNode }) {
  const { active, select, baseId } = useTabs();
  const isActive = active === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-controls={isActive ? `${baseId}-panel-${value}` : undefined}
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      onClick={() => select(value)}
    >
      {children}
    </button>
  );
}

function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const { active, baseId } = useTabs();
  if (active !== value) return null;
  return (
    <div role="tabpanel" id={`${baseId}-panel-${value}`} aria-labelledby={`${baseId}-tab-${value}`}>
      {children}
    </div>
  );
}

export const Tabs = Object.assign(TabsRoot, { List: TabList, Tab, Panel: TabPanel });
