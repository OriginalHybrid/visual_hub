import type { CSSProperties } from "react";
import { catalogStats, getProvider, components, getComponentKind, getConcept, providers, usagesOfComponent } from "../../content/system-design";
import {
  componentCategories,
  componentCategoryLabels,
  serviceProviderIds,
  type ComponentCategory,
  type ServiceProvider,
} from "../../lib/sd-constants";
import { categoryVar, conceptFamilyVar, providerVar } from "../../lib/sd-resolve";
import type { ServiceOption } from "../../lib/sd-types";
import { sdHash } from "../../lib/sd-url";
import { SdEmptyIllustration } from "./SdEmptyIllustration";
import { KindGlyph } from "./sd-icons";

const serviceProviders = serviceProviderIds.map((id) => getProvider(id));

function scrollTo(id: string) {
  document.getElementById(`sd-cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Components index and detail pages. */
export function SdComponentsView({ id }: { id?: string }) {
  return id ? <ComponentDetail id={id} /> : <ComponentIndex />;
}

function ComponentIndex() {
  const groups = componentCategories
    .map((category) => ({ category, items: components.filter((c) => c.category === category) }))
    .filter((group) => group.items.length > 0 && group.category !== "client");

  return (
    <>
      <main className="sd-main sd-page">
        <header className="sd-page-head">
          <p className="sd-eyebrow">SYSTEM DESIGN · CATALOGUE</p>
          <h1>Components</h1>
          <p>
            The building blocks behind every design, with the default service on each cloud and open-source
            alternatives. Open one for all the options, when to use it and where it appears.
          </p>
        </header>

        {groups.map(({ category, items }) => (
          <section key={category} id={`sd-cat-${category}`} className="sd-cat-section" style={{ "--cat": categoryVar(category) } as CSSProperties}>
            <h2>
              <span className="sd-dot" aria-hidden />
              {componentCategoryLabels[category]}
              <span className="sd-count-slash">/ {items.length}</span>
            </h2>
            <div className="sd-table-wrap">
              <table className="sd-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    {serviceProviders.map((provider) => (
                      <th key={provider.id} style={{ color: providerVar(provider.id) }}>
                        {provider.shortName}
                      </th>
                    ))}
                    <th>Used in</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((component) => {
                    const used = usagesOfComponent(component.id).length;
                    return (
                      <tr key={component.id}>
                        <td>
                          <div className="sd-comp-cell" style={{ "--cat": categoryVar(component.category) } as CSSProperties}>
                            <span className="sd-hue-tile" aria-hidden>
                              <KindGlyph kindId={component.id} size={14} />
                            </span>
                            <span>
                              <a href={sdHash({ kind: "sd", view: "components", id: component.id })}>{component.name}</a>
                              <small>{component.what}</small>
                            </span>
                          </div>
                        </td>
                        {serviceProviders.map((provider) => {
                          const options = component.providers[provider.id as ServiceProvider];
                          return (
                            <td key={provider.id} className="sd-prov-cell">
                              {options ? (
                                <>
                                  {options[0].name}
                                  {options.length > 1 && <span className="sd-plus">+{options.length - 1}</span>}
                                </>
                              ) : component.thirdParty.length > 0 ? (
                                <span className="sd-muted-cell">Third-party</span>
                              ) : (
                                <span className="sd-muted-cell">—</span>
                              )}
                            </td>
                          );
                        })}
                        <td className="sd-used-cell">{used > 0 ? `${used} system${used === 1 ? "" : "s"}` : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </main>

      <aside className="sd-rail" aria-label="Components guide">
        <div className="card sd-rail-card">
          <h3>Jump to</h3>
          <div className="sd-jump">
            {groups.map(({ category, items }) => (
              <button
                key={category}
                type="button"
                style={{ "--cat": categoryVar(category) } as CSSProperties}
                onClick={() => scrollTo(category)}
              >
                <span className="sd-dot" aria-hidden />
                {componentCategoryLabels[category]}
                <span>{items.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="card sd-rail-card">
          <h3>Providers</h3>
          <ul className="sd-legend-list">
            {providers.map((provider) => (
              <li key={provider.id}>
                <span className="sd-swatch" style={{ background: providerVar(provider.id) }} aria-hidden />
                {provider.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="card sd-rail-card">
          <h3>Catalogue</h3>
          <dl className="sd-stats">
            <div>
              <dt>Components</dt>
              <dd>{components.length}</dd>
            </div>
            <div>
              <dt>Systems</dt>
              <dd>{catalogStats.systems}</dd>
            </div>
            <div>
              <dt>Concepts</dt>
              <dd>{catalogStats.concepts}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </>
  );
}

function ComponentDetail({ id }: { id: string }) {
  const kind = getComponentKind(id);
  if (!kind) {
    return (
      <main className="sd-main sd-main--wide">
        <div className="sd-notfound card">
          <SdEmptyIllustration />
          <h1>Component “{id}” not found</h1>
          <p>Browse the component catalogue or jump to a related index.</p>
          <div className="sd-notfound__links">
            <a href="#/sd/components">All components</a>
            <a href="#/sd">All systems</a>
            <a href="#/sd/concepts">Concepts</a>
          </div>
        </div>
      </main>
    );
  }

  const usages = usagesOfComponent(kind.id);
  const sameCategory = components.filter((component) => component.category === kind.category);
  const position = sameCategory.findIndex((component) => component.id === kind.id);
  const prev = position > 0 ? sameCategory[position - 1] : undefined;
  const next = position >= 0 && position < sameCategory.length - 1 ? sameCategory[position + 1] : undefined;

  return (
    <>
      <main className="sd-main sd-page" style={{ "--cat": categoryVar(kind.category) } as CSSProperties}>
        <a className="sd-backlink" href="#/sd/components">
          ← All components
        </a>

        <header className="sd-detail-head">
          <span className="sd-hue-tile sd-hue-tile--lg" aria-hidden>
            <KindGlyph kindId={kind.id} size={22} />
          </span>
          <div>
            <p className="sd-cat-label">{componentCategoryLabels[kind.category as ComponentCategory]}</p>
            <h1>{kind.name}</h1>
            <p className="sd-lead">{kind.what}</p>
          </div>
        </header>

        {(kind.whenToUse.length > 0 || kind.pitfalls.length > 0) && (
          <div className="sd-two">
            {kind.whenToUse.length > 0 && (
              <section className="sd-listcard">
                <h2>When to use</h2>
                <ul className="sd-bullets sd-bullets--plain">
                  {kind.whenToUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
            {kind.pitfalls.length > 0 && (
              <section className="sd-listcard">
                <h2>Pitfalls</h2>
                <ul className="sd-bullets sd-bullets--plain">
                  {kind.pitfalls.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {(Object.keys(kind.providers).length > 0 || kind.thirdParty.length > 0) && (
          <section className="sd-block">
            <h2>Options by provider</h2>
            <p className="sd-cat-note">The first option is what diagrams show for that provider.</p>
            <div className="sd-options-grid">
              {serviceProviders.map((provider) => {
                const options = kind.providers[provider.id as ServiceProvider];
                if (!options) return null;
                return (
                  <div key={provider.id} className="sd-prov-card" style={{ "--p": providerVar(provider.id) } as CSSProperties}>
                    <h3>
                      <span className="sd-dot" style={{ background: providerVar(provider.id) }} aria-hidden />
                      {provider.name}
                    </h3>
                    <OptionRows options={options} />
                  </div>
                );
              })}
              {kind.thirdParty.length > 0 && (
                <div className="sd-prov-card" style={{ "--p": "var(--ink-3)" } as CSSProperties}>
                  <h3>Third-party (works with any cloud)</h3>
                  <OptionRows options={kind.thirdParty} />
                </div>
              )}
            </div>
          </section>
        )}

        {kind.concepts.length > 0 && (
          <section className="sd-block">
            <h2>Related concepts</h2>
            <div className="sd-tagrow">
              {kind.concepts.map((slug) => {
                const concept = getConcept(slug);
                return (
                  <a
                    key={slug}
                    className="tag-chip"
                    href={sdHash({ kind: "sd", view: "concepts", slug })}
                    style={{ "--cat": conceptFamilyVar(concept?.family) } as CSSProperties}
                  >
                    {concept?.name ?? slug}
                  </a>
                );
              })}
            </div>
          </section>
        )}

        <section className="sd-block">
          <h2>Used in</h2>
          {usages.length === 0 ? (
            <p className="sd-cat-note">Not used in any system yet.</p>
          ) : (
            <ul className="sd-usages">
              {usages.map((usage) => (
                <li key={usage.slug} className="sd-usage">
                  <a href={sdHash({ kind: "sd", view: "system", slug: usage.slug })}>{usage.name}</a>
                  <ul>
                    {usage.nodes.map((node) => (
                      <li key={node.id}>
                        <a href={sdHash({ kind: "sd", view: "system", slug: usage.slug, node: node.id })}>{node.label}</a>
                        <span> — {node.role}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <aside className="sd-rail" aria-label="Component facts">
        <div className="card sd-rail-card">
          <h3>Quick facts</h3>
          <dl className="sd-facts">
            <div>
              <dt>Category</dt>
              <dd>{componentCategoryLabels[kind.category as ComponentCategory]}</dd>
            </div>
            <div>
              <dt>Used in</dt>
              <dd>{usages.length} system{usages.length === 1 ? "" : "s"}</dd>
            </div>
            {serviceProviders.map((provider) => {
              const count = kind.providers[provider.id as ServiceProvider]?.length ?? 0;
              if (count === 0) return null;
              return (
                <div key={provider.id}>
                  <dt>{provider.shortName}</dt>
                  <dd>{count} option{count === 1 ? "" : "s"}</dd>
                </div>
              );
            })}
            {kind.thirdParty.length > 0 && (
              <div>
                <dt>Third-party</dt>
                <dd>{kind.thirdParty.length} option{kind.thirdParty.length === 1 ? "" : "s"}</dd>
              </div>
            )}
          </dl>
        </div>

        {(prev || next) && (
          <div className="card sd-rail-card">
            <h3>More in {componentCategoryLabels[kind.category as ComponentCategory]}</h3>
            <div className="sd-neighbours">
              {prev && (
                <a href={sdHash({ kind: "sd", view: "components", id: prev.id })}>← {prev.name}</a>
              )}
              {next && <a href={sdHash({ kind: "sd", view: "components", id: next.id })}>{next.name} →</a>}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function OptionRows({ options }: { options: ServiceOption[] }) {
  return (
    <ul className="sd-opt-list">
      {options.map((option, index) => (
        <li key={option.name} className="sd-opt-row">
          <span className="sd-opt-row__name">
            {option.name}
            {index === 0 && <span className="sd-opt-row__default">default</span>}
            {option.note && <span className="sd-opt-row__note"> — {option.note}</span>}
          </span>
          <span className={`sd-badge ${option.managed ? "sd-badge--blue" : "sd-badge--amber"}`}>
            {option.managed ? "Managed" : "Self-hosted"}
          </span>
        </li>
      ))}
    </ul>
  );
}
