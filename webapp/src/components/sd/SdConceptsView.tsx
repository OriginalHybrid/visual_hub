import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import {
  componentsUsingConcept,
  conceptDiagramSystem,
  concepts,
  getConcept,
  systemMeta,
  systemsUsingConcept,
} from "../../content/system-design";
import { conceptFamilies, conceptFamilyLabels, type ConceptFamily } from "../../lib/sd-constants";
import { conceptFamilyVar, categoryVar } from "../../lib/sd-resolve";
import type { SystemMeta } from "../../lib/sd-types";
import { sdHash, type SdRoute } from "../../lib/sd-url";
import ConceptVisual from "./concept-visuals";
import { SdConceptFlow } from "./SdConceptFlow";
import { SdEmptyIllustration } from "./SdEmptyIllustration";
import { FamilyGlyph, KindGlyph } from "./sd-icons";

function scrollToFamily(family: ConceptFamily) {
  document.getElementById(`sd-family-${family}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Concepts index and detail pages (with the interactive visual and mini diagram). */
export function SdConceptsView({
  slug,
  flow,
  step,
  replace,
}: {
  slug?: string;
  flow?: string;
  step?: number;
  replace: (route: SdRoute) => void;
}) {
  return slug ? (
    <ConceptDetail slug={slug} flow={flow} step={step} replace={replace} />
  ) : (
    <ConceptIndex />
  );
}

function ConceptIndex() {
  const groups = conceptFamilies
    .map((family) => ({ family, items: concepts.filter((concept) => concept.family === family) }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <main className="sd-main sd-page">
        <header className="sd-page-head">
          <p className="sd-eyebrow">SYSTEM DESIGN · CONCEPTS</p>
          <h1>Concepts</h1>
          <p>
            The same handful of ideas appear again and again across the designs. Each page explains one with a
            diagram you can step through — and links to the systems that rely on it.
          </p>
        </header>

        <nav className="sd-family-nav" aria-label="Concept families">
          {groups.map(({ family, items }) => (
            <button
              key={family}
              type="button"
              className="sd-family-chip"
              style={{ "--cat": conceptFamilyVar(family) } as CSSProperties}
              onClick={() => scrollToFamily(family)}
            >
              <span className="sd-family-chip__icon" aria-hidden>
                <FamilyGlyph family={family} size={13} />
              </span>
              {conceptFamilyLabels[family]}
              <span className="sd-count-n">{items.length}</span>
            </button>
          ))}
        </nav>

        <div className="sd-family-sections">
          {groups.map(({ family, items }) => (
            <section
              key={family}
              id={`sd-family-${family}`}
              className="sd-family-section"
              style={{ "--cat": conceptFamilyVar(family) } as CSSProperties}
            >
              <h2>
                <span className="sd-hue-tile sd-hue-tile--solid" aria-hidden>
                  <FamilyGlyph family={family} size={15} />
                </span>
                {conceptFamilyLabels[family]}
              </h2>
              <ul className="sd-conc-grid">
                {items.map((concept) => {
                  const usedIn = systemsUsingConcept(concept.slug);
                  return (
                    <li key={concept.slug}>
                      <a
                        className="sd-conc-card"
                        href={sdHash({ kind: "sd", view: "concepts", slug: concept.slug })}
                        style={{ "--cat": conceptFamilyVar(concept.family) } as CSSProperties}
                      >
                        <span className="sd-conc-card__head">
                          <span className="sd-conc-card__tile" aria-hidden>
                            <FamilyGlyph family={concept.family} size={14} />
                          </span>
                          <span className="sd-conc-card__name">{concept.name}</span>
                          {concept.visual && <span className="sd-conc-card__flag">Interactive</span>}
                        </span>
                        <span className="sd-conc-card__body">
                          <span className="sd-conc-card__summary">{concept.summary}</span>
                          {usedIn.length > 0 && (
                            <span className="sd-seen-block">
                              <span className="sd-seen-label">Seen in</span>
                              <span className="sd-seen">
                                {usedIn.slice(0, 3).map((usedSlug) => (
                                  <span key={usedSlug}>{systemMeta(usedSlug)?.name ?? usedSlug}</span>
                                ))}
                                {usedIn.length > 3 && <span>+{usedIn.length - 3}</span>}
                              </span>
                            </span>
                          )}
                        </span>
                        <span className="sd-conc-card__foot">
                          <span>{usedIn.length > 0 ? `${usedIn.length} system${usedIn.length === 1 ? "" : "s"}` : "reference"}</span>
                          <span className="sd-conc-card__read">
                            read <ArrowRight size={12} aria-hidden />
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>

      <aside className="sd-rail" aria-label="Concepts guide">
        <div className="card sd-rail-card">
          <h3>Interactive toys</h3>
          <ul className="sd-toy-list">
            {concepts
              .filter((concept) => concept.visual)
              .map((concept) => (
                <li key={concept.slug}>
                  <a
                    href={sdHash({ kind: "sd", view: "concepts", slug: concept.slug })}
                    style={{ "--cat": conceptFamilyVar(concept.family) } as CSSProperties}
                  >
                    <FamilyGlyph family={concept.family} size={13} />
                    {concept.name}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <div className="card sd-rail-card">
          <h3>Families</h3>
          <dl className="sd-stats">
            {conceptFamilies.map((family) => (
              <div key={family}>
                <dt>{conceptFamilyLabels[family]}</dt>
                <dd>{concepts.filter((concept) => concept.family === family).length}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </>
  );
}

function ConceptDetail({
  slug,
  flow,
  step,
  replace,
}: {
  slug: string;
  flow?: string;
  step?: number;
  replace: (route: SdRoute) => void;
}) {
  const concept = getConcept(slug);

  if (!concept) {
    return (
      <main className="sd-main sd-main--wide">
        <div className="sd-notfound card">
          <SdEmptyIllustration />
          <h1>Concept “{slug}” not found</h1>
          <p>Browse the concept index or jump to a related page.</p>
          <div className="sd-notfound__links">
            <a href="#/sd/concepts">All concepts</a>
            <a href="#/sd">All systems</a>
            <a href="#/sd/components">Components</a>
          </div>
        </div>
      </main>
    );
  }

  const usedBySystems = systemsUsingConcept(concept.slug)
    .map((systemSlug) => systemMeta(systemSlug))
    .filter((meta): meta is SystemMeta => Boolean(meta));
  const usedByComponents = componentsUsingConcept(concept.slug);
  const diagram = conceptDiagramSystem(concept);
  const familyConcepts = concepts.filter((candidate) => candidate.family === concept.family);
  const cat = conceptFamilyVar(concept.family);

  return (
    <>
      <main className="sd-main sd-page" style={{ "--cat": cat } as CSSProperties}>
        <a className="sd-backlink" href="#/sd/concepts">
          ← All concepts
        </a>

        <header className="sd-concept-hero">
          <span className="sd-family-pill">
            <span aria-hidden>
              <FamilyGlyph family={concept.family} size={11} />
            </span>
            {conceptFamilyLabels[concept.family]}
          </span>
          <h1>{concept.name}</h1>
          <p className="sd-lead">{concept.summary}</p>
        </header>

        <div className="sd-prose">
          {concept.explanation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {(concept.visual || diagram) && (
          <section className="sd-block" aria-labelledby="sd-in-action">
            <h2 id="sd-in-action" className="sd-section-title">
              See it in action
            </h2>
            <p className="sd-cat-note">
              {concept.visual
                ? "Play with the idea, then follow it through a real architecture."
                : "Step through the scenarios on the diagram."}
            </p>
            {concept.visual && <ConceptVisual visual={concept.visual} />}
            {diagram && (
              <SdConceptFlow slug={concept.slug} system={diagram} flow={flow} step={step} replace={replace} />
            )}
          </section>
        )}

        <div className="sd-two">
          {concept.howItWorks.length > 0 && (
            <section className="sd-listcard">
              <h2>How it works</h2>
              <ul className="sd-bullets sd-bullets--plain">
                {concept.howItWorks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          {concept.tradeoffs.length > 0 && (
            <section className="sd-listcard">
              <h2>Trade-offs</h2>
              <ul className="sd-bullets sd-bullets--plain">
                {concept.tradeoffs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {usedBySystems.length > 0 && (
          <section className="sd-block">
            <h2>Seen in</h2>
            <ul className="sd-systemlinks">
              {usedBySystems.map((meta) => (
                <li key={meta.slug}>
                  <a href={sdHash({ kind: "sd", view: "system", slug: meta.slug })}>
                    <b>{meta.name}</b>
                    <span>{meta.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {usedByComponents.length > 0 && (
          <section className="sd-block">
            <h2>Components involved</h2>
            <div className="sd-compchips">
              {usedByComponents.map((kind) => (
                <a
                  key={kind.id}
                  href={sdHash({ kind: "sd", view: "components", id: kind.id })}
                  className="sd-compchip"
                >
                  <span style={{ color: categoryVar(kind.category) }} aria-hidden>
                    <KindGlyph kindId={kind.id} size={13} />
                  </span>
                  {kind.name}
                </a>
              ))}
            </div>
          </section>
        )}

        {concept.related.length > 0 && (
          <section className="sd-block">
            <h2>Related concepts</h2>
            <div className="sd-tagrow">
              {concept.related.map((related) => {
                const meta = getConcept(related);
                return (
                  <a
                    key={related}
                    className="tag-chip"
                    href={sdHash({ kind: "sd", view: "concepts", slug: related })}
                    style={{ "--cat": conceptFamilyVar(meta?.family) } as CSSProperties}
                  >
                    {meta?.name ?? related}
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <aside className="sd-rail" aria-label="Concept family" style={{ "--cat": cat } as CSSProperties}>
        <div className="card sd-rail-card">
          <h3>{conceptFamilyLabels[concept.family]}</h3>
          <ul className="sd-family-list">
            {familyConcepts.map((candidate) => {
              const active = candidate.slug === concept.slug;
              return (
                <li key={candidate.slug}>
                  <a
                    href={sdHash({ kind: "sd", view: "concepts", slug: candidate.slug })}
                    className={active ? "is-active" : ""}
                    aria-current={active ? "page" : undefined}
                  >
                    {candidate.name}
                    {candidate.visual && <span className="sd-family-list__flag">Visual</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card sd-rail-card">
          <h3>At a glance</h3>
          <dl className="sd-facts">
            <div>
              <dt>Systems</dt>
              <dd>{usedBySystems.length}</dd>
            </div>
            <div>
              <dt>Components</dt>
              <dd>{usedByComponents.length}</dd>
            </div>
            <div>
              <dt>Interactive</dt>
              <dd>{concept.visual ? "Yes" : "No"}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </>
  );
}
