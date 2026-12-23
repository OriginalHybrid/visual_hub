import { useCallback, useMemo, useSyncExternalStore } from "react";

/** Subscribes to a CSS media query (client-only app, so no hydration concerns). */
export function useMediaQuery(query: string): boolean {
  const mql = useMemo(() => (typeof window === "undefined" ? null : window.matchMedia(query)), [query]);

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!mql) return () => {};
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [mql],
  );

  return useSyncExternalStore(
    subscribe,
    () => mql?.matches ?? false,
    () => false,
  );
}
