import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { catalogStats, concepts, systemCatalog } from "../../content/system-design";
import { SD_REPO_COMMIT, SD_REPO_URL } from "../../lib/sd-constants";
import {
  difficultyLabels,
  systemCategories,
  systemCategoryLabels,
  tiers,
  type Difficulty,
} from "../../lib/sd-constants";
import { useSdVisited } from "../../lib/sd-progress";
import { difficultyColor, systemCategoryVar, tierHueVar } from "../../lib/sd-resolve";
import { edgeStyles, type ProtocolKey } from "../../lib/sd-protocols";
import { sdHash, type SdRoute } from "../../lib/sd-url";
import { Icon } from "../Icon";
import { SdEmptyIllustration } from "./SdEmptyIllustration";
import { SdSystemCard } from "./SdSystemCard";

type HubRoute = Extract<SdRoute, { view: "hub" }>;

const legendProtocols: ProtocolKey[] = ["default", "grpc", "ws", "async", "stream", "cdc"];

/** Hub: hero, lenses, learning paths, filterable catalogue and the guide rail. */
export function SdHub({ route, replace }: { route: HubRoute; replace: (route: SdRoute) => void }) {
  const visited = useSdVisited();
  const nextSystem = systemCatalog.find((system) => !visited.has(system.slug));
  const cta =
    visited.size > 0 && nextSystem
      ? { href: sdHash({ kind: "sd", view: "system", slug: nextSystem.slug }), label: `Continue: ${nextSystem.name}` }
      : { href: sdHash({ kind: "sd", view: "system", slug: "url-shortener" }), label: "Start with URL shortener" };

  const query = (route.q ?? "").trim().toLowerCase();
  const visible = systemCatalog.filter(
    (system) =>
      (!route.cat || system.category === route.cat) &&
      (!route.level || system.difficulty === route.level) &&
      (!route.concept || system.concepts.includes(route.concept)) &&
      (!query || `${system.name} ${system.tagline} ${system.keywords}`.toLowerCase().includes(query)),
  );

  const patch = (changes: Partial<HubRoute>) => replace({ ...route, ...changes });
  const filtered = Boolean(route.cat || route.level || route.concept || route.q);
  const scrollToCatalogue = () =>
    document.getElementById("sd-catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <main className="sd-main sd-hub">
        <section className="sd-hero">
          <p className="sd-eyebrow">
            SYSTEM DESIGN · {catalogStats.systems} SYSTEMS · {catalogStats.components} COMPONENTS ·{" "}
            {catalogStats.concepts} CONCEPTS
          </p>
          <h1>
            How are large systems <span className="sd-hero__mark">built?</span>
          </h1>
          <p className="sd-hero__intro">
            Interactive architectures for YouTube, Uber, Amazon and more. Switch between AWS, Google Cloud, Azure and
            open-source tools, follow every request hop by hop, and learn the patterns behind them.
          </p>
          <div className="sd-hero__cta">
            <a className="btn btn--primary" href={cta.href}>
              {cta.label}
              <ArrowRight size={14} aria-hidden />
            </a>
            <button type="button" className="btn" onClick={scrollToCatalogue}>
              Browse all systems
              <Icon name="chevron" />
            </button>
          </div>
        </section>

        <section id="sd-catalogue" className="sd-catalogue" aria-labelledby="sd-catalogue-title">
          <div className="sd-section-head">
            <h2 id="sd-catalogue-title">All systems</h2>
          </div>

          <div className="sd-cat-toolbar">
            <label className="sd-cat-search">
              <Icon name="search" />
              <input
                value={route.q ?? ""}
                onChange={(event) => patch({ q: event.target.value.trim() ? event.target.value : undefined })}
                placeholder="Filter systems…"
                aria-label="Filter systems"
                spellCheck={false}
              />
              {route.q && (
                <button type="button" className="side-search__clear" onClick={() => patch({ q: undefined })} aria-label="Clear text filter">
                  ×
                </button>
              )}
            </label>

            <div className="sd-chipgroup" role="group" aria-label="Category">
              <button
                type="button"
                className={`sd-chip-btn ${!route.cat ? "is-on" : ""}`}
                aria-pressed={!route.cat}
                onClick={() => patch({ cat: undefined })}
              >
                All
              </button>
              {systemCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`sd-chip-btn ${route.cat === category ? "is-on" : ""}`}
                  style={{ "--cat": systemCategoryVar(category) } as CSSProperties}
                  aria-pressed={route.cat === category}
                  onClick={() => patch({ cat: route.cat === category ? undefined : category })}
                >
                  <span className="sd-dot" aria-hidden />
                  {systemCategoryLabels[category]}
                </button>
              ))}
            </div>

            <div className="sd-chipgroup" role="group" aria-label="Difficulty">
              {([1, 2, 3] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  data-level={level}
                  className={`sd-chip-btn sd-chip-btn--level ${route.level === level ? "is-on" : ""}`}
                  aria-pressed={route.level === level}
                  onClick={() => patch({ level: route.level === level ? undefined : level })}
                >
                  {difficultyLabels[level]}
                </button>
              ))}
            </div>

            <select
              className="sd-select"
              value={route.concept ?? ""}
              onChange={(event) => patch({ concept: event.target.value || undefined })}
              aria-label="Filter by concept"
            >
              <option value="">Any concept</option>
              {concepts.map((concept) => (
                <option key={concept.slug} value={concept.slug}>
                  {concept.name}
                </option>
              ))}
            </select>

            {filtered && (
              <button type="button" className="sd-clear" onClick={() => replace({ kind: "sd", view: "hub" })}>
                Clear filters
              </button>
            )}
          </div>

          <p className="sd-cat-count" aria-live="polite">
            {visible.length} of {systemCatalog.length} systems
          </p>

          {visible.length > 0 ? (
            <ul className="sd-cards">
              {visible.map((meta) => (
                <li key={meta.slug}>
                  <SdSystemCard meta={meta} visited={visited.has(meta.slug)} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="sd-empty">
              <SdEmptyIllustration />
              <p>No systems match these filters.</p>
              <button type="button" className="sd-mini-btn" onClick={() => replace({ kind: "sd", view: "hub" })}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      <aside className="sd-rail sd-hub-rail" aria-label="System design guide">
        <div className="card sd-rail-card">
          <h3>How this works</h3>
          <ol className="sd-how">
            <li>
              <span>1</span>
              <div>
                <b>Open a design</b>
                <p>Each system is a real architecture with its write-up beside it.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <b>Switch clouds</b>
                <p>AWS, GCP, Azure or open source relabels every component.</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <b>Play a walkthrough</b>
                <p>Step through a request hop by hop, or jump to any hop.</p>
              </div>
            </li>
            <li>
              <span>4</span>
              <div>
                <b>Learn the pattern</b>
                <p>Concept pages explain the idea and link back to real designs.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="card sd-rail-card">
          <h3>Catalogue</h3>
          <dl className="sd-stats">
            <div>
              <dt>Designs</dt>
              <dd>{catalogStats.systems}</dd>
            </div>
            <div>
              <dt>Components mapped</dt>
              <dd>{catalogStats.nodes}</dd>
            </div>
            <div>
              <dt>Walkthroughs</dt>
              <dd>{catalogStats.flows}</dd>
            </div>
            <div>
              <dt>Concept toys</dt>
              <dd>{catalogStats.conceptVisuals}</dd>
            </div>
          </dl>
        </div>

        <div className="card sd-rail-card">
          <h3>Legend</h3>
          <p className="sd-rail-sub">Lanes</p>
          <ul className="sd-legend-list">
            {tiers.map((tier) => (
              <li key={tier.id}>
                <span className="sd-swatch" style={{ background: tierHueVar(tier.id) }} aria-hidden />
                {tier.label}
              </li>
            ))}
          </ul>
          <p className="sd-rail-sub">Protocols</p>
          <ul className="sd-legend-list">
            {legendProtocols.map((protocol) => {
              const style = edgeStyles[protocol];
              return (
                <li key={protocol}>
                  <svg width="26" height="6" aria-hidden>
                    <line x1="0" y1="3" x2="26" y2="3" stroke={style.color} strokeWidth="2" strokeDasharray={style.dash} />
                  </svg>
                  {style.label}
                </li>
              );
            })}
          </ul>
          <p className="sd-rail-sub">Levels</p>
          <ul className="sd-legend-list">
            {([1, 2, 3] as Difficulty[]).map((level) => (
              <li key={level}>
                <span className="sd-level__dot" style={{ background: difficultyColor(level) }} aria-hidden />
                {difficultyLabels[level]}
              </li>
            ))}
          </ul>
        </div>

        <div className="card sd-rail-card">
          <h3>Source</h3>
          <p className="sd-rail-text">
            Content from{" "}
            <a href={SD_REPO_URL} target="_blank" rel="noreferrer">
              System Design Explainer
            </a>{" "}
            (MIT), commit <code>{SD_REPO_COMMIT}</code>. UI restyled for VisualHub.
          </p>
        </div>
      </aside>
    </>
  );
}
