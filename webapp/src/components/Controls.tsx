import { useEffect, useRef } from "react";
import type { Approach } from "../lib/types";
import { Icon } from "./Icon";

export function ApproachTabs({
  approaches,
  active,
  onChange,
}: {
  approaches: Approach[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="approaches" role="tablist" aria-label="Approaches">
      {approaches.map((a, i) => (
        <button
          key={a.id}
          role="tab"
          aria-selected={i === active}
          className={`approach ${i === active ? "is-active" : ""}`}
          onClick={() => onChange(i)}
        >
          <span className="approach__num">{i + 1}</span>
          <span className="approach__text">
            <span className="approach__name">{a.name}</span>
            <span className="approach__meta">
              {a.time} time · {a.space} space
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function LessonStepper({
  steps,
  index,
  onSelect,
}: {
  steps: { title: string }[];
  index: number;
  onSelect: (i: number) => void;
}) {
  const railRef = useRef<HTMLOListElement>(null);
  const activeRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const el = activeRef.current;
    if (!rail || !el) return;
    const left = el.offsetLeft - rail.clientWidth / 2 + el.offsetWidth / 2;
    rail.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  return (
    <div className="steps card">
      <div className="steps__head">
        <span className="eyebrow">In this approach</span>
        <span className="steps__keys">
          <kbd>←</kbd>
          <kbd>→</kbd> to step
        </span>
        <span className="steps__count">
          {index + 1} / {steps.length}
        </span>
      </div>
      <div className="steps__track">
        <button
          className="steps__arrow"
          onClick={() => onSelect(Math.max(0, index - 1))}
          disabled={index === 0}
          aria-label="Previous step"
        >
          <Icon name="left" />
        </button>
        <ol className="steps__rail" ref={railRef}>
          {steps.map((s, i) => (
            <li
              key={i}
              ref={i === index ? activeRef : undefined}
              className={`steps__item ${i === index ? "is-active" : ""} ${i < index ? "is-done" : ""}`}
            >
              <button onClick={() => onSelect(i)} title={s.title}>
                <span className="steps__num">{i < index ? <Icon name="check" /> : i + 1}</span>
                <span className="steps__label">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <button
          className="steps__arrow"
          onClick={() => onSelect(Math.min(steps.length - 1, index + 1))}
          disabled={index === steps.length - 1}
          aria-label="Next step"
        >
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
