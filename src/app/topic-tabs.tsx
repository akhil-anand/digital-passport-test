"use client";

import { useEffect, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import styles from "./topic-tabs.module.css";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export function TopicTabs({ tabs, panels, label, className }: {
  tabs: readonly { id: string; label: string; anchors?: readonly string[] }[];
  panels: readonly ReactNode[];
  label: string;
  className?: string;
}) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const active = tabs.findIndex(({ id, anchors }) => id === hash || anchors?.includes(hash));
  const selected = active === -1 ? 0 : active;

  useEffect(() => {
    if (active === -1 || document.activeElement?.id === `topic-tab-${tabs[active].id}`) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash);
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [active, hash, tabs]);

  function select(index: number) {
    const hash = `#${tabs[index].id}`;
    if (window.location.hash === hash) return;
    window.history.pushState(null, "", hash);
    window.dispatchEvent(new Event("hashchange"));
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Partial<Record<string, number>> = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    document.getElementById(`topic-tab-${tabs[next].id}`)?.focus();
  }

  return (
    <div className={className}>
      <div className={styles.tabList} role="tablist" aria-label={label}>
        {tabs.map(({ id, label }, index) => (
          <button key={id} id={`topic-tab-${id}`} type="button" role="tab" aria-selected={selected === index}
            aria-controls={`topic-panel-${id}`} tabIndex={selected === index ? 0 : -1}
            onClick={() => select(index)} onKeyDown={(event) => moveFocus(event, index)}>{label}</button>
        ))}
      </div>
      {tabs.map(({ id }, index) => (
        <div key={id} id={`topic-panel-${id}`} role="tabpanel" aria-labelledby={`topic-tab-${id}`}
          hidden={selected !== index} tabIndex={0}>{panels[index]}</div>
      ))}
    </div>
  );
}
