import { sqlLessonCount, sqlSections } from "../content/sql";
import { clauseOrder } from "../lib/sql-types";
import { Icon } from "./Icon";
import { WidgetView } from "./Stage";

export function SqlHub({ onOpen }: { onOpen: (section: string, num: number) => void }) {
  return (
    <>
      <section className="lesson">
        <header className="problem-head">
          <div className="problem-head__title">
            <span className="problem-head__num">SQL</span>
            <h1>SQL, visualized</h1>
            <span className="chip chip--tag">{sqlSections.length} sections</span>
            <span className="chip chip--mono">{sqlLessonCount} queries</span>
          </div>
          <a className="btn btn--ghost" href="https://sqlzoo.net/wiki/SQL_Tutorial" target="_blank" rel="noreferrer">
            SQL tutorial <Icon name="external" />
          </a>
        </header>

        <div className="problem-brief">
          <p className="problem-brief__statement">
            Every query from the classic SQL tutorial, traced step by step against sample rows: watch the clauses run in
            evaluation order, see the intermediate tables, and read what each one keeps or drops.
          </p>
        </div>

        <div className="sql-hub">
          {sqlSections.map((section) => (
            <article key={section.slug} className="card sql-hub__card">
              <header className="sql-hub__head">
                <span className="sql-hub__icon">
                  <Icon name="database" />
                </span>
                <h2>{section.title}</h2>
                <span className="chip chip--mono">{section.lessons.length}</span>
              </header>
              <p className="sql-hub__blurb">{section.blurb}</p>
              {section.lessons.length ? (
                <div className="sql-hub__links">
                  {section.lessons.map((lesson) => (
                    <button key={lesson.id} onClick={() => onOpen(section.slug, lesson.num)}>
                      <span className="sql-hub__num">{lesson.num}</span>
                      <span>{lesson.title}</span>
                      <Icon name="right" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="sql-hub__soon">Coming soon.</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <aside className="rail" aria-label="SQL primer">
        <div className="card facts-card">
          <div className="facts-card__head">
            <Icon name="spark" className="panel-card__icon" />
            <h3 className="card__title">Clause order</h3>
          </div>
          <p className="facts-card__tagline">
            A query is written SELECT first, but the engine runs the clauses like this:
          </p>
          <WidgetView
            widget={{
              kind: "clause",
              clauses: clauseOrder.map((name, i) => ({
                name,
                detail:
                  name === "FROM"
                    ? "pick the tables"
                    : name === "WHERE"
                      ? "filter rows"
                      : name === "GROUP BY"
                        ? "collapse into groups"
                        : name === "HAVING"
                          ? "filter groups"
                          : name === "SELECT"
                            ? "compute the output"
                            : name === "ORDER BY"
                              ? "sort the output"
                              : name === "LIMIT"
                                ? "keep the top rows"
                                : undefined,
                state: i === 0 ? "active" : "pending",
              })),
            }}
          />
        </div>

        <div className="card panel-card">
          <div className="panel-card__head">
            <Icon name="bulb" className="panel-card__icon" />
            <h3 className="card__title">Reading the diagrams</h3>
          </div>
          <ul className="bullet-list">
            <li>Each stage shows the table as it looks after one clause runs.</li>
            <li>Highlighted rows are the ones the clause keeps; faded rows are dropped.</li>
            <li>NULL is shown as a badge - it is not the same as 0 or an empty string.</li>
            <li>Step through with ← → or click a step in the list under the stage.</li>
          </ul>
        </div>

        <div className="card panel-card">
          <div className="panel-card__head">
            <Icon name="info" className="panel-card__icon" />
            <h3 className="card__title">About the data</h3>
          </div>
          <ul className="bullet-list">
            <li>The tables are small sample extracts of the tutorial databases.</li>
            <li>Every table and result shown is checked by a script against the real query output.</li>
            <li>The queries come from a public reference solutions repo, with corrected typos where needed.</li>
          </ul>
        </div>
      </aside>
    </>
  );
}
