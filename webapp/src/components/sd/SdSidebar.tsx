import { useEffect, useRef, useState, type CSSProperties } from "react";
import { catalogStats, systemCatalog } from "../../content/system-design";
import type { AppMode } from "../../lib/hooks";
import { SD_LLD_COUNT, SD_REPO_COMMIT, SD_REPO_URL, systemCategories, systemCategoryLabels, type SystemCategory } from "../../lib/sd-constants";
import { useSdVisited } from "../../lib/sd-progress";
import { systemCategoryVar } from "../../lib/sd-resolve";
import { sdHash, type SdRoute } from "../../lib/sd-url";
import { Icon } from "../Icon";
import { SdModeSwitch } from "./SdModeSwitch";

interface Props {
  route: SdRoute;
  open: boolean;
  onClose: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
}

/** System Design navigation: explore, learning paths, categories and the system list. */
export function SdSidebar({ route, open, onClose, mode, onMode }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SystemCategory | "all">("all");
  const visited = useSdVisited();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);

  const activeSlug = route.view === "system" ? route.slug : undefined;
  const q = query.trim().toLowerCase();
  const systems = systemCatalog.filter(
    (system) =>
      (category === "all" || system.category === category) &&
      (!q || `${system.name} ${system.tagline} ${system.keywords}`.toLowerCase().includes(q)),
  );

  // Keep the open system visible in the list.
  useEffect(() => {
    const element = activeRef.current;
    const scroller = scrollerRef.current;
    if (!element || !scroller) return;
    const wide = window.matchMedia("(min-width: 1260px)").matches;
    if (!open && !wide) return;
    const elementRect = element.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();
    if (elementRect.top < scrollerRect.top || elementRect.bottom > scrollerRect.bottom) {
      scroller.scrollTop += elementRect.top - scrollerRect.top - 70;
    }
  }, [activeSlug, open]);

  const exploreActive =
    route.view === "hub"
      ? "all"
      : route.view === "components"
        ? "components"
        : route.view === "concepts"
          ? "concepts"
          : route.view === "lld"
            ? "lld"
            : "";

  return (
    <>
      <div className={`scrim ${open ? "is-on" : ""}`} onClick={onClose} />
      <aside className={`sidebar sd-sidebar ${open ? "is-open" : ""}`} aria-label="System Design navigation">
        <SdModeSwitch mode={mode} onMode={onMode} />

        <div className="sidebar__head">
          <h2>System Design</h2>
          <button className="sidebar__close tool-btn tool-btn--icon" onClick={onClose} aria-label="Close navigation">
            <Icon name="left" />
          </button>
        </div>

        <div className="sidebar__filters">
          <label className="side-search">
            <Icon name="search" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter systems…"
              spellCheck={false}
              aria-label="Filter systems"
            />
            {query && (
              <button className="side-search__clear" onClick={() => setQuery("")} aria-label="Clear filter">
                ×
              </button>
            )}
          </label>
        </div>

        <div className="sd-side-scroll" ref={scrollerRef}>
          <nav className="sd-side-group" aria-label="Explore">
            <p className="sd-side-label">Explore</p>
            <a className={`sd-side-link ${exploreActive === "all" ? "is-active" : ""}`} href="#/sd" aria-current={exploreActive === "all" ? "page" : undefined}>
              All systems
              <span className="sd-side-link__count">{systemCatalog.length}</span>
            </a>
            <a
              className={`sd-side-link ${exploreActive === "components" ? "is-active" : ""}`}
              href="#/sd/components"
              aria-current={exploreActive === "components" ? "page" : undefined}
            >
              Components
              <span className="sd-side-link__count">{catalogStats.components}</span>
            </a>
            <a
              className={`sd-side-link ${exploreActive === "concepts" ? "is-active" : ""}`}
              href="#/sd/concepts"
              aria-current={exploreActive === "concepts" ? "page" : undefined}
            >
              Concepts
              <span className="sd-side-link__count">{catalogStats.concepts}</span>
            </a>
            <a
              className={`sd-side-link ${exploreActive === "lld" ? "is-active" : ""}`}
              href="#/sd/lld"
              aria-current={exploreActive === "lld" ? "page" : undefined}
            >
              LLD designs
              <span className="sd-side-link__count">{SD_LLD_COUNT}</span>
            </a>
          </nav>

          <div className="sd-side-group">
            <p className="sd-side-label">Categories</p>
            <div className="sd-side-cats" role="group" aria-label="Filter systems by category">
              <button
                type="button"
                className={`sd-side-cat ${category === "all" ? "is-on" : ""}`}
                aria-pressed={category === "all"}
                onClick={() => setCategory("all")}
              >
                All
              </button>
              {systemCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sd-side-cat ${category === cat ? "is-on" : ""}`}
                  style={{ "--cat": systemCategoryVar(cat) } as CSSProperties}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(category === cat ? "all" : cat)}
                >
                  <span className="sd-dot" aria-hidden />
                  {systemCategoryLabels[cat]}
                  <span className="sd-side-cat__n">{systemCatalog.filter((system) => system.category === cat).length}</span>
                </button>
              ))}
            </div>

            <ul className="sd-side-systems">
              {systems.map((system) => {
                const active = system.slug === activeSlug;
                return (
                  <li key={system.slug}>
                    <a
                      ref={active ? activeRef : undefined}
                      className={`sd-side-system ${active ? "is-active" : ""}`}
                      href={sdHash({ kind: "sd", view: "system", slug: system.slug })}
                      aria-current={active ? "page" : undefined}
                      style={{ "--cat": systemCategoryVar(system.category as SystemCategory) } as CSSProperties}
                    >
                      <span className="sd-dot" aria-hidden />
                      <span className="sd-side-system__name">{system.name}</span>
                      {visited.has(system.slug) && (
                        <span className="sd-visit-mark" role="img" aria-label="Visited">
                          <Icon name="check" />
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
              {systems.length === 0 && <li className="sd-side-empty">No systems match.</li>}
            </ul>
          </div>
        </div>

        <div className="sd-side-source">
          Source: <a href={SD_REPO_URL} target="_blank" rel="noreferrer">System Design Explainer</a> (MIT) · {SD_REPO_COMMIT}
        </div>
      </aside>
    </>
  );
}
