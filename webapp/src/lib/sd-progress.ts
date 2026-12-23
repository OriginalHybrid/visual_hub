/**
 * Learning progress for System Design mode: slugs of systems this browser has
 * opened, stored in `localStorage` under `visualhub:sd-visited`.
 */
import { useMemo, useSyncExternalStore } from "react";
import { SD_VISITED_EVENT, SD_VISITED_KEY } from "./sd-constants";

const EMPTY = "[]";

function readRaw(): string {
  try {
    return localStorage.getItem(SD_VISITED_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(SD_VISITED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SD_VISITED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): string {
  return readRaw();
}

function getServerSnapshot(): string {
  return EMPTY;
}

/** Slugs of visited systems, one-off read. */
export function loadSdVisited(): string[] {
  return parse(readRaw());
}

/** Records a visit and notifies every `useSdVisited` subscriber. */
export function markSdVisited(slug: string) {
  const current = loadSdVisited();
  if (current.includes(slug)) return;
  try {
    localStorage.setItem(SD_VISITED_KEY, JSON.stringify([...current, slug]));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(SD_VISITED_EVENT));
}

/** Reactive set of visited system slugs. */
export function useSdVisited(): Set<string> {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => new Set(parse(raw)), [raw]);
}
