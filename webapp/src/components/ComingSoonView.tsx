import { useEffect, useState } from "react";
import type { QuestionMeta } from "../lib/types";
import { lessonNumbers } from "../content/lessons";
import { catalog } from "../content/catalog";
import { CodePanel } from "./Panels";
import { ProblemHeader } from "./ProblemHeader";
import { Icon } from "./Icon";

interface Props {
  meta: QuestionMeta;
  onOpen: (num: number) => void;
}

const titleByNum = new Map(catalog.map((q) => [q.num, q.title]));

export function ComingSoonView({ meta, onOpen }: Props) {
  const [code, setCode] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setCode(null);
    if (!meta.hasSolution) {
      setCode("");
      return;
    }
    fetch(`${import.meta.env.BASE_URL}solutions/${meta.slug}.py`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error("missing"))))
      .then((text) => {
        if (alive) setCode(text);
      })
      .catch(() => {
        if (alive) setCode("");
      });
    return () => {
      alive = false;
    };
  }, [meta.slug, meta.hasSolution]);

  const nearby = lessonNumbers.slice(0, 8);

  return (
    <>
      <section className="lesson">
        <ProblemHeader meta={meta} />

        <div className="soon-banner card">
          <div className="soon-banner__icon">
            <Icon name="spark" />
          </div>
          <div className="soon-banner__text">
            <h2>Visual walkthrough in progress</h2>
            <p>
              This problem is in the catalog, but its step-by-step lesson hasn’t been authored yet. The Python
              solution from the reference repo is below.
            </p>
          </div>
          <div className="soon-banner__chips">
            {meta.time && <span className="chip chip--mono">time {meta.time}</span>}
            {meta.space && <span className="chip chip--mono">space {meta.space}</span>}
          </div>
        </div>

        {meta.hasSolution && code !== null && code !== "" && <CodePanel code={code} />}
        {meta.hasSolution && code === null && (
          <div className="card soon-loading">
            <span className="skeleton" /> Loading Python solution…
          </div>
        )}
        {!meta.hasSolution && (
          <div className="card soon-missing">
            <Icon name="info" />
            <div>
              <b>No Python solution in the reference repo.</b>
              <p>The reference repo doesn’t include a Python file for this problem yet.</p>
            </div>
          </div>
        )}
      </section>

      <aside className="rail" aria-label="Problem info">
        <div className="card facts-card">
          <h3 className="card__title">About this problem</h3>
          <dl>
            <div>
              <dt>Number</dt>
              <dd>
                <span className="chip chip--mono">#{meta.num}</span>
              </dd>
            </div>
            <div>
              <dt>Difficulty</dt>
              <dd>
                <span className={`chip chip--diff chip--${meta.difficulty.toLowerCase()}`}>
                  {meta.difficulty.toLowerCase()}
                </span>
              </dd>
            </div>
            <div>
              <dt>Slug</dt>
              <dd>
                <span className="chip chip--mono chip--wrap">{meta.slug}</span>
              </dd>
            </div>
            <div>
              <dt>Python file</dt>
              <dd>
                <span className="chip chip--mono">{meta.hasSolution ? "in repo" : "missing"}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="card panel-card">
          <div className="panel-card__head">
            <Icon name="book" className="panel-card__icon" />
            <h3 className="card__title">Try a finished walkthrough</h3>
          </div>
          <ul className="link-list">
            {nearby.map((n) => (
              <li key={n}>
                <button onClick={() => onOpen(n)}>
                  <span className="link-list__num">{n}</span>
                  <span>{titleByNum.get(n) ?? `Problem ${n}`}</span>
                  <Icon name="right" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card panel-card">
          <div className="panel-card__head">
            <Icon name="bulb" className="panel-card__icon" />
            <h3 className="card__title">How walkthroughs work</h3>
          </div>
          <ul className="bullet-list">
            <li>Each problem gets up to three approaches: brute force, better, optimal.</li>
            <li>Every step highlights the exact pseudocode and Python line it runs.</li>
            <li>The diagram animates the data structures so you can trace the algorithm yourself.</li>
          </ul>
        </div>
      </aside>
    </>
  );
}
