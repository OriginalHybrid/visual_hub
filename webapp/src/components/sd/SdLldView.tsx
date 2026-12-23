import type { CSSProperties } from "react";
import { getConcept } from "../../content/system-design";
import { getLld, llds } from "../../content/system-design/lld";
import { difficultyLabels } from "../../lib/sd-constants";
import { conceptFamilyVar } from "../../lib/sd-resolve";
import { sdHash } from "../../lib/sd-url";
import { SdEmptyIllustration } from "./SdEmptyIllustration";

/** LLD index and detail pages (entities, state machine, sequences, patterns, code sketches). */
export function SdLldView({ slug }: { slug?: string }) {
  return slug ? <LldDetail slug={slug} /> : <LldIndex />;
}

function LldIndex() {
  return (
    <>
      <main className="sd-main sd-page">
        <header className="sd-page-head">
          <p className="sd-eyebrow">SYSTEM DESIGN · LOW-LEVEL DESIGNS</p>
          <h1>LLD designs</h1>
          <p>
            Object models for classic interview problems: entities and their responsibilities, the state machine
            they follow, message sequences, design patterns and the concurrency traps.
          </p>
        </header>

        <ul className="sd-lld-grid">
          {llds.map((design, index) => (
            <li key={design.slug}>
              <a className="sd-lld-card" href={sdHash({ kind: "sd", view: "lld", slug: design.slug })}>
                <span className="sd-lld-card__head">
                  <span className="sd-lld-card__num" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="sd-lld-card__name">{design.name}</span>
                  <span className={`sd-level sd-level--${design.difficulty}`}>
                    <span className="sd-level__dot" aria-hidden />
                    {difficultyLabels[design.difficulty]}
                  </span>
                </span>
                <span className="sd-lld-card__tagline">{design.tagline}</span>
                <span className="sd-lld-card__stats">
                  <span>{design.entities.length} entities</span>
                  {design.stateMachine && <span>{design.stateMachine.states.length} states</span>}
                  {design.sequences.length > 0 && <span>{design.sequences.length} sequences</span>}
                  {design.patterns.length > 0 && <span>{design.patterns.length} patterns</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>

      <aside className="sd-rail" aria-label="LLD guide">
        <div className="card sd-rail-card">
          <h3>How to read an LLD</h3>
          <ol className="sd-how">
            <li>
              <span>1</span>
              <div>
                <b>Entities</b>
                <p>Each class, interface or service with its single responsibility.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <b>State machine</b>
                <p>The legal lifecycle; transitions only happen through named events.</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <b>Sequences</b>
                <p>Who calls whom for the main use cases.</p>
              </div>
            </li>
            <li>
              <span>4</span>
              <div>
                <b>Patterns & concurrency</b>
                <p>Why the model is shaped this way, and what breaks under races.</p>
              </div>
            </li>
          </ol>
        </div>
        <div className="card sd-rail-card">
          <h3>At a glance</h3>
          <dl className="sd-stats">
            <div>
              <dt>LLD designs</dt>
              <dd>{llds.length}</dd>
            </div>
            <div>
              <dt>Entities</dt>
              <dd>{llds.reduce((sum, design) => sum + design.entities.length, 0)}</dd>
            </div>
            <div>
              <dt>Sequences</dt>
              <dd>{llds.reduce((sum, design) => sum + design.sequences.length, 0)}</dd>
            </div>
            <div>
              <dt>Code sketches</dt>
              <dd>{llds.reduce((sum, design) => sum + design.snippets.length, 0)}</dd>
            </div>
          </dl>
        </div>
        <div className="card sd-rail-card">
          <h3>HLD catalogue</h3>
          <p className="sd-rail-text">
            These LLDs pair with the high-level designs.{" "}
            <a href="#/sd">Browse all systems →</a>
          </p>
        </div>
      </aside>
    </>
  );
}

function LldDetail({ slug }: { slug: string }) {
  const design = getLld(slug);

  if (!design) {
    return (
      <main className="sd-main sd-main--wide">
        <div className="sd-notfound card">
          <SdEmptyIllustration />
          <h1>LLD “{slug}” not found</h1>
          <p>Browse the low-level design index or jump back to the systems.</p>
          <div className="sd-notfound__links">
            <a href="#/sd/lld">All LLD designs</a>
            <a href="#/sd">All systems</a>
            <a href="#/sd/concepts">Concepts</a>
          </div>
        </div>
      </main>
    );
  }

  const entityName = (id: string) => design.entities.find((entity) => entity.id === id)?.name ?? id;
  const jumpToEntity = (id: string) =>
    document.getElementById(`sd-entity-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <main className="sd-main sd-page sd-lld-detail">
        <a className="sd-backlink" href="#/sd/lld">
          ← All LLD designs
        </a>

        <header className="sd-lld-hero">
          <p className="sd-eyebrow">LOW-LEVEL DESIGN</p>
          <h1>{design.name}</h1>
          <p className="sd-lead">{design.tagline}</p>
          <div className="sd-tagrow">
            <span className={`sd-level sd-level--${design.difficulty}`}>
              <span className="sd-level__dot" aria-hidden />
              {difficultyLabels[design.difficulty]}
            </span>
            {design.concepts.map((conceptSlug) => {
              const concept = getConcept(conceptSlug);
              return (
                <a
                  key={conceptSlug}
                  className="tag-chip"
                  href={sdHash({ kind: "sd", view: "concepts", slug: conceptSlug })}
                  style={{ "--cat": conceptFamilyVar(concept?.family) } as CSSProperties}
                >
                  {concept?.name ?? conceptSlug}
                </a>
              );
            })}
          </div>
        </header>

        <p className="sd-lead">{design.description}</p>

        {(design.requirements.functional.length > 0 || design.requirements.nonFunctional.length > 0) && (
          <div className="sd-two">
            <RequirementCard title="Functional requirements" items={design.requirements.functional} />
            <RequirementCard title="Non-functional requirements" items={design.requirements.nonFunctional} />
          </div>
        )}

        <section className="sd-block">
          <h2>Entities</h2>
          <div className="sd-lld-entities">
            {design.entities.map((entity) => (
              <article key={entity.id} id={`sd-entity-${entity.id}`} className="sd-lld-entity">
                <header>
                  <span className="sd-lld-kind">{entity.kind}</span>
                  <h3>{entity.name}</h3>
                </header>
                <p className="sd-why">{entity.responsibility}</p>

                {entity.fields.length > 0 && (
                  <div className="sd-lld-block">
                    <p className="sd-lld-label">Fields</p>
                    <ul className="sd-lld-code-list">
                      {entity.fields.map((field) => (
                        <li key={field}>
                          <code>{field}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {entity.methods.length > 0 && (
                  <div className="sd-lld-block">
                    <p className="sd-lld-label">Methods</p>
                    <ul className="sd-lld-code-list">
                      {entity.methods.map((method) => (
                        <li key={method}>
                          <code>{method}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {entity.relationships.length > 0 && (
                  <div className="sd-lld-block">
                    <p className="sd-lld-label">Relationships</p>
                    <div className="sd-lld-rels">
                      {entity.relationships.map((relationship) => (
                        <button
                          key={`${relationship.kind}-${relationship.to}`}
                          type="button"
                          className="sd-lld-rel"
                          onClick={() => jumpToEntity(relationship.to)}
                        >
                          <span>{relationship.kind}</span>
                          {entityName(relationship.to)}
                          {relationship.label && <small>{relationship.label}</small>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {design.stateMachine && (
          <section className="sd-block">
            <h2>State machine</h2>
            <div className="sd-lld-states">
              {design.stateMachine.states.map((state) => (
                <span key={state.id} className={`sd-lld-state ${state.id === design.stateMachine?.initial ? "is-initial" : ""}`}>
                  {state.label}
                  {state.id === design.stateMachine?.initial && <em>initial</em>}
                  {state.description && <small>{state.description}</small>}
                </span>
              ))}
            </div>
            <div className="sd-lld-table-wrap">
              <table className="sd-lld-table">
                <thead>
                  <tr>
                    <th>From</th>
                    <th>To</th>
                    <th>On</th>
                    <th>Guard</th>
                  </tr>
                </thead>
                <tbody>
                  {design.stateMachine.transitions.map((transition, index) => (
                    <tr key={`${transition.from}-${transition.to}-${index}`}>
                      <td>{transition.from}</td>
                      <td>{transition.to}</td>
                      <td>{transition.on}</td>
                      <td>{transition.guard ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {design.sequences.length > 0 && (
          <section className="sd-block">
            <h2>Sequences</h2>
            {design.sequences.map((sequence) => (
              <article key={sequence.id} className="sd-lld-seq">
                <h3>{sequence.name}</h3>
                <ol>
                  {sequence.steps.map((step, index) => (
                    <li key={`${step.from}-${step.to}-${index}`}>
                      <span className="sd-lld-seq__n" aria-hidden>
                        {index + 1}
                      </span>
                      <span className="sd-lld-seq__call">
                        <span className="sd-lld-seq__who">
                          <b>{entityName(step.from)}</b>
                          <span aria-hidden>→</span>
                          <b>{entityName(step.to)}</b>
                        </span>
                        <code>{step.call}</code>
                        {step.note && <small>{step.note}</small>}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </section>
        )}

        {design.patterns.length > 0 && (
          <section className="sd-block">
            <h2>Patterns</h2>
            <div className="sd-lld-patterns">
              {design.patterns.map((pattern) => (
                <article key={`${pattern.name}-${pattern.where}`} className="sd-lld-pattern">
                  <h3>{pattern.name}</h3>
                  <p className="sd-lld-pattern__where">{pattern.where}</p>
                  <p className="sd-why">{pattern.why}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {design.concurrency.length > 0 && (
          <section className="sd-block">
            <h2>Concurrency & failure</h2>
            <ul className="sd-bullets sd-bullets--plain">
              {design.concurrency.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        )}

        {design.snippets.length > 0 && (
          <section className="sd-block">
            <h2>Code sketches</h2>
            {design.snippets.map((snippet) => (
              <figure key={snippet.title} className="sd-lld-snippet">
                <figcaption>
                  {snippet.title}
                  <span>{snippet.language}</span>
                </figcaption>
                <pre>
                  <code>{snippet.code}</code>
                </pre>
              </figure>
            ))}
          </section>
        )}

        {design.extensions.length > 0 && (
          <section className="sd-block">
            <h2>Extensions</h2>
            <ul className="sd-bullets sd-bullets--plain">
              {design.extensions.map((extension) => (
                <li key={extension}>{extension}</li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <aside className="sd-rail" aria-label="LLD facts">
        <div className="card sd-rail-card">
          <h3>At a glance</h3>
          <dl className="sd-facts">
            <div>
              <dt>Entities</dt>
              <dd>{design.entities.length}</dd>
            </div>
            <div>
              <dt>States</dt>
              <dd>{design.stateMachine?.states.length ?? "—"}</dd>
            </div>
            <div>
              <dt>Sequences</dt>
              <dd>{design.sequences.length}</dd>
            </div>
            <div>
              <dt>Patterns</dt>
              <dd>{design.patterns.length}</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>{difficultyLabels[design.difficulty]}</dd>
            </div>
          </dl>
        </div>

        <div className="card sd-rail-card">
          <h3>More LLD</h3>
          <ul className="sd-family-list">
            {llds
              .filter((candidate) => candidate.slug !== design.slug)
              .map((candidate) => (
                <li key={candidate.slug}>
                  <a href={sdHash({ kind: "sd", view: "lld", slug: candidate.slug })}>{candidate.name}</a>
                </li>
              ))}
          </ul>
        </div>

        {design.concepts.length > 0 && (
          <div className="card sd-rail-card">
            <h3>Related concepts</h3>
            <div className="sd-tagrow">
              {design.concepts.map((conceptSlug) => {
                const concept = getConcept(conceptSlug);
                return (
                  <a
                    key={conceptSlug}
                    className="tag-chip"
                    href={sdHash({ kind: "sd", view: "concepts", slug: conceptSlug })}
                    style={{ "--cat": conceptFamilyVar(concept?.family) } as CSSProperties}
                  >
                    {concept?.name ?? conceptSlug}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function RequirementCard({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="sd-listcard">
      <h2>{title}</h2>
      <ul className="sd-bullets sd-bullets--plain">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
