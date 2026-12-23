import { useEffect, useState } from "react";
import type { SqlLesson, SqlSection, SqlStep } from "../lib/sql-types";
import { RichText } from "../lib/RichText";
import { Icon } from "./Icon";
import { LessonStepper } from "./Controls";
import { Stage, WidgetView } from "./Stage";

interface Props {
  lesson: SqlLesson;
  section: SqlSection;
  next?: { section: SqlSection; lesson: SqlLesson };
  onOpen: (section: string, num: number) => void;
}

export function SqlLessonView({ lesson, section, next, onOpen }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = lesson.steps[stepIndex];
  const total = lesson.steps.length;

  const go = (delta: number) => setStepIndex((s) => Math.min(total - 1, Math.max(0, s + delta)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setStepIndex((s) => Math.min(total - 1, s + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setStepIndex((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  return (
    <>
      <section className="lesson">
        <header className="problem-head">
          <div className="problem-head__title">
            <span className="problem-head__num">SQL</span>
            <h1>{lesson.title}</h1>
            <span className="chip chip--tag">{section.title}</span>
            <span className="chip chip--mono">
              query {lesson.num}/{section.lessons.length}
            </span>
          </div>
          <a className="btn btn--ghost" href={section.source} target="_blank" rel="noreferrer">
            Tutorial <Icon name="external" />
          </a>
        </header>

        <div className="problem-brief">
          <p className="problem-brief__statement">
            <RichText text={lesson.prompt} />
          </p>
          <div className="problem-brief__example">
            <span className="example__row">
              <span className="example__key">Tables</span>
              <code>{lesson.tables.join(", ")}</code>
            </span>
            <span className="example__row">
              <span className="example__key">Returns</span>
              <code>
                {lesson.result.rows.length} row{lesson.result.rows.length === 1 ? "" : "s"} · {lesson.result.columns.length} column
                {lesson.result.columns.length === 1 ? "" : "s"}
              </code>
            </span>
          </div>
        </div>

        <div className="stage-col">
          <Stage
            widgets={step.visual}
            sceneKey={`${lesson.id}-${stepIndex}`}
            hint="Trace the clauses: use ← → or the step list"
          />
          <LessonStepper steps={lesson.steps} index={stepIndex} onSelect={setStepIndex} />
        </div>
      </section>

      <aside className="rail" aria-label="Explanation">
        <SqlStepCard
          step={step}
          index={stepIndex}
          total={total}
          lesson={lesson}
          nextTitle={lesson.steps[stepIndex + 1]?.title}
          next={next}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onOpen={onOpen}
        />
        <SqlFactsCard lesson={lesson} step={step} />
        <SqlCodePanel query={lesson.query} activeLine={step.line} />
      </aside>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Panels                                                              */
/* ------------------------------------------------------------------ */

function SqlStepCard({
  step,
  index,
  total,
  lesson,
  nextTitle,
  next,
  onPrev,
  onNext,
  onOpen,
}: {
  step: SqlStep;
  index: number;
  total: number;
  lesson: SqlLesson;
  nextTitle?: string;
  next?: { section: SqlSection; lesson: SqlLesson };
  onPrev: () => void;
  onNext: () => void;
  onOpen: (section: string, num: number) => void;
}) {
  const isLast = index === total - 1;
  const noteIcon = step.note?.kind === "warn" ? "alert" : step.note?.kind === "tip" ? "bulb" : "info";
  return (
    <div className="card step-card">
      <div className="step-card__head">
        <span className="step-card__at">
          Step {index + 1} <span className="step-card__of">/ {total}</span>
        </span>
        {step.clause && <span className="chip chip--tag">{step.clause}</span>}
        <span className="chip chip--tag sql-chip--query">query {lesson.num}</span>
      </div>
      <h2 className="step-card__title">{step.title}</h2>
      <div className="step-card__body">
        {step.body.split("\n\n").map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      {step.note && (
        <div className={`note note--${step.note.kind}`}>
          <span className="note__icon">
            <Icon name={noteIcon} />
          </span>
          <div>
            <div className="eyebrow">{step.note.title}</div>
            <p>{step.note.text}</p>
          </div>
        </div>
      )}
      <div className="step-card__nav">
        <button className="btn" onClick={onPrev} disabled={index === 0}>
          <Icon name="left" /> Back
        </button>
        {isLast ? (
          next ? (
            <button className="btn btn--primary btn--next" onClick={() => onOpen(next.section.slug, next.lesson.num)}>
              <span>Next: {next.lesson.title}</span> <Icon name="right" />
            </button>
          ) : (
            <button className="btn btn--primary is-complete" disabled>
              Section complete <Icon name="check" />
            </button>
          )
        ) : (
          <button className="btn btn--primary btn--next" onClick={onNext}>
            <span>Next: {nextTitle ?? "continue"}</span> <Icon name="right" />
          </button>
        )}
      </div>
    </div>
  );
}

function SqlFactsCard({ lesson, step }: { lesson: SqlLesson; step: SqlStep }) {
  const clauses = ["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY", "LIMIT"];
  const active = step.clause;
  const activeIndex = active ? clauses.indexOf(active) : -1;
  const pipeline = clauses
    .filter((c) => c === "FROM" || lesson.query.toUpperCase().includes(c))
    .map((c) => {
      const i = clauses.indexOf(c);
      return {
        name: c,
        state: activeIndex < 0 ? "pending" : i < activeIndex ? "done" : i === activeIndex ? "active" : "pending",
      } as const;
    });
  return (
    <div className="card facts-card">
      <div className="facts-card__head">
        <Icon name="spark" className="panel-card__icon" />
        <h3 className="card__title">Clause pipeline</h3>
      </div>
      <p className="facts-card__tagline">SQL runs the clauses in this order, not the order they are written.</p>
      <WidgetView widget={{ kind: "clause", clauses: pipeline }} />
      <dl>
        <div>
          <dt>Tables</dt>
          <dd>
            <span className="chip chip--mono">{lesson.tables.join(", ")}</span>
          </dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>
            <span className="chip chip--mono">
              {lesson.result.rows.length} rows × {lesson.result.columns.length} cols
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

function SqlCodePanel({ query, activeLine }: { query: string; activeLine?: number }) {
  const [copied, setCopied] = useState(false);
  const lines = query.split("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(query);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="card panel-card">
      <div className="panel-card__head">
        <Icon name="database" className="panel-card__icon" />
        <h3 className="card__title">SQL</h3>
        <button className="mini-btn" onClick={copy}>
          <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <ol className="pseudo">
        {lines.map((line, i) => (
          <li key={i} className={`pseudo__line ${activeLine === i ? "is-active" : ""}`}>
            <span className="pseudo__num">{i + 1}</span>
            <span className="pseudo__text">{line || " "}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
