import { lazy, Suspense, useEffect, useState } from "react";
import { getComponentKind, getConcept, systemMeta } from "../../content/system-design";
import type { AppMode, Route } from "../../lib/hooks";
import type { SdRoute } from "../../lib/sd-url";
import "../../styles/system-design.css";
import { SdHub } from "./SdHub";
import { SdSidebar } from "./SdSidebar";

/**
 * Route-level split inside the SD chunk. The hub only needs the hub, sidebar
 * and catalogue; the workspace, catalogues, LLD pages, concept toys and the
 * finder load when their route actually opens.
 */
const SdSystemView = lazy(() => import("./SdSystemView").then((module) => ({ default: module.SdSystemView })));
const SdComponentsView = lazy(() =>
  import("./SdComponentsView").then((module) => ({ default: module.SdComponentsView })),
);
const SdConceptsView = lazy(() => import("./SdConceptsView").then((module) => ({ default: module.SdConceptsView })));
const SdLldView = lazy(() => import("./SdLldView").then((module) => ({ default: module.SdLldView })));
const SdSearch = lazy(() => import("./SdSearch").then((module) => ({ default: module.SdSearch })));

interface Props {
  route: SdRoute;
  navigate: (route: Route) => void;
  replace: (route: Route) => void;
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  onMode: (mode: AppMode) => void;
  searchOpen: boolean;
  onCloseSearch: () => void;
}

function ViewFallback({ label }: { label: string }) {
  return (
    <main className="sd-main">
      <div className="sd-loading card" role="status">
        <span className="skeleton" /> {label}
      </div>
    </main>
  );
}

/**
 * Lazy entry for System Design mode: the SD shell, sidebar, view switch and the
 * SD finder. Styles are imported here so Vite attaches them to this chunk.
 */
export default function SdApp({
  route,
  navigate,
  replace,
  menuOpen,
  onCloseMenu,
  onMode,
  searchOpen,
  onCloseSearch,
}: Props) {
  const [focus, setFocus] = useState(false);

  const viewKey =
    route.view === "system"
      ? `system:${route.slug}`
      : route.view === "components"
        ? `components:${route.id ?? ""}`
        : route.view === "concepts"
          ? `concepts:${route.slug ?? ""}`
          : route.view === "lld"
            ? `lld:${route.slug ?? ""}`
            : "hub";

  // Focus mode is per view; leaving the workspace restores the rail.
  useEffect(() => {
    setFocus(false);
  }, [viewKey]);

  // Close the drawer when the view changes.
  useEffect(() => {
    if (menuOpen) onCloseMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewKey]);

  // Per-view title, like Coding/SQL but owned by the SD mode.
  useEffect(() => {
    let title = "System Design · VisualHub";
    if (route.view === "system") {
      const meta = systemMeta(route.slug);
      title = meta ? `${meta.name} · System Design · VisualHub` : `${route.slug} · Not found · System Design · VisualHub`;
    } else if (route.view === "components") {
      if (!route.id) title = "Components · System Design · VisualHub";
      else {
        const kind = getComponentKind(route.id);
        title = kind
          ? `${kind.name} · Components · System Design · VisualHub`
          : `${route.id} · Not found · System Design · VisualHub`;
      }
    } else if (route.view === "concepts") {
      if (!route.slug) title = "Concepts · System Design · VisualHub";
      else {
        const concept = getConcept(route.slug);
        title = concept
          ? `${concept.name} · Concepts · System Design · VisualHub`
          : `${route.slug} · Not found · System Design · VisualHub`;
      }
    } else if (route.view === "lld") {
      title = route.slug
        ? `${route.slug} · LLD · System Design · VisualHub`
        : "LLD designs · System Design · VisualHub";
    }
    document.title = title;
  }, [route]);

  // New view: reset the independent column scrollers.
  useEffect(() => {
    document.querySelector<HTMLElement>(".sd-main")?.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>(".sd-rail")?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [viewKey]);

  return (
    <>
      <div className={"workspace sd-workspace" + (focus ? " is-focus" : "")}>
        <SdSidebar route={route} open={menuOpen} onClose={onCloseMenu} mode="sd" onMode={onMode} />

        {route.view === "hub" && <SdHub route={route} replace={replace} />}

        {route.view === "system" && (
          <Suspense fallback={<ViewFallback label="Loading system…" />}>
            <SdSystemView
              route={route}
              replace={replace}
              focus={focus}
              onToggleFocus={() => setFocus((value) => !value)}
            />
          </Suspense>
        )}

        {route.view === "components" && (
          <Suspense fallback={<ViewFallback label="Loading components…" />}>
            <SdComponentsView id={route.id} />
          </Suspense>
        )}

        {route.view === "concepts" && (
          <Suspense fallback={<ViewFallback label="Loading concepts…" />}>
            <SdConceptsView slug={route.slug} flow={route.flow} step={route.step} replace={replace} />
          </Suspense>
        )}

        {route.view === "lld" && (
          <Suspense fallback={<ViewFallback label="Loading LLD designs…" />}>
            <SdLldView slug={route.slug} />
          </Suspense>
        )}
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <SdSearch open onClose={onCloseSearch} navigate={navigate} />
        </Suspense>
      )}
    </>
  );
}
