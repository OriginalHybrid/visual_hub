import { useCallback, useEffect, useState } from "react";
import { parseSdHash, sdHash, type SdRoute } from "./sd-url";

/**
 * Minimal hash router:
 *   #/q/<num>                        LeetCode walkthroughs (Coding)
 *   #/sql[/<section>[/<n>]]          SQLZOO (SQL)
 *   #/sd…                            System Design (see sd-url.ts)
 */
export type Route =
  | { kind: "home" }
  | { kind: "learn"; num: number }
  | { kind: "sql"; section?: string; num?: number }
  | SdRoute;

export type AppMode = "home" | "learn" | "sql" | "sd";

/** Fired after `history.replaceState` so the router (and listeners) re-parse the hash. */
export const HASH_REPLACE_EVENT = "visualhub:hash";

export function routeHash(route: Route): string {
  if (route.kind === "home") return "#/";
  if (route.kind === "learn") return `#/q/${route.num}`;
  if (route.kind === "sql") {
    if (!route.section) return "#/sql";
    return `#/sql/${route.section}${route.num ? `/${route.num}` : ""}`;
  }
  return sdHash(route);
}

function parseHash(hash: string, fallback: number): Route {
  const sd = parseSdHash(hash);
  if (sd) return sd;
  if (hash === "" || hash === "#" || hash === "#/" || hash === "#/home") return { kind: "home" };
  const sql = hash.match(/#\/sql(?:\/([^/?]+)(?:\/(\d+))?)?/);
  if (sql) return { kind: "sql", section: sql[1], num: sql[2] ? Number(sql[2]) : undefined };
  const q = hash.match(/#\/q\/(\d+)/);
  return { kind: "learn", num: q ? Number(q[1]) : fallback };
}

export function useHashRoute(fallback: number) {
  const parse = useCallback((): Route => parseHash(window.location.hash, fallback), [fallback]);

  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    setRoute(parse());
    const onHash = () => setRoute(parse());
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    window.addEventListener(HASH_REPLACE_EVENT, onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      window.removeEventListener(HASH_REPLACE_EVENT, onHash);
    };
  }, [parse]);

  /** Major navigation: pushes a history entry (Back/Forward restore it). */
  const navigate = useCallback((next: Route) => {
    const hash = routeHash(next);
    if (window.location.hash === hash) {
      setRoute(next);
      return;
    }
    window.location.hash = hash;
  }, []);

  /** In-view state change: rewrites the current history entry without firing `hashchange`. */
  const replace = useCallback((next: Route) => {
    const hash = routeHash(next);
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
    window.dispatchEvent(new Event(HASH_REPLACE_EVENT));
    setRoute(next);
  }, []);

  return [route, navigate, replace] as const;
}

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) || "dark"
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("visualhub:theme", theme);
    } catch {
      /* ignore */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0d0e11" : "#f5f3ec");
  }, [theme]);
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return [theme, toggle] as const;
}

export const accents = [
  { id: "amber", label: "Amber", swatch: "#d79a21" },
  { id: "indigo", label: "Indigo", swatch: "#4f5bd5" },
  { id: "blue", label: "Blue", swatch: "#2f7fd8" },
  { id: "green", label: "Green", swatch: "#12a06f" },
  { id: "rose", label: "Rose", swatch: "#d9534f" },
  { id: "violet", label: "Violet", swatch: "#8a5cd6" },
] as const;

export type Accent = (typeof accents)[number]["id"];

export function useAccent() {
  const [accent, setAccent] = useState<Accent>(
    () => (document.documentElement.dataset.accent as Accent) || "amber"
  );
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      localStorage.setItem("visualhub:accent", accent);
    } catch {
      /* ignore */
    }
  }, [accent]);
  return [accent, setAccent] as const;
}
