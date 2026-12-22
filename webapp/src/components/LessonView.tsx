import { useEffect, useState } from "react";
import type { Lesson, QuestionMeta } from "../lib/types";
import { RichText } from "../lib/RichText";
import { ApproachTabs, LessonStepper } from "./Controls";
import { CodePanel, FactsCard, PseudoPanel, StepCard } from "./Panels";
import { ProblemHeader } from "./ProblemHeader";
import { Stage } from "./Stage";

interface Props {
  meta: QuestionMeta;
  lesson: Lesson;
  done: boolean;
  onDone: (num: number) => void;
}

export function LessonView({ meta, lesson, done, onDone }: Props) {
  const [approachIndex, setApproachIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const approach = lesson.approaches[approachIndex];
  const step = approach.steps[stepIndex];
  const total = approach.steps.length;

  useEffect(() => {
    setApproachIndex(0);
    setStepIndex(0);
  }, [meta.num]);

  const go = (delta: number) => {
    setStepIndex((s) => Math.min(total - 1, Math.max(0, s + delta)));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector(".finder")) return;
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

  const selectApproach = (i: number) => {
    setApproachIndex(i);
    setStepIndex(0);
  };

  return (
    <>
      <section className="lesson">
        <ProblemHeader meta={meta} />

        <div className="problem-brief">
          <p className="problem-brief__statement">
            <RichText text={lesson.statement} />
          </p>
          <div className="problem-brief__example">
            <span className="example__row">
              <span className="example__key">Input</span>
              <code>{lesson.example.input}</code>
            </span>
            <span className="example__row">
              <span className="example__key">Output</span>
              <code>{lesson.example.output}</code>
            </span>
            {lesson.example.explanation && (
              <span className="example__row example__row--note">
                <span className="example__key">Why</span>
                <span>
                  <RichText text={lesson.example.explanation} />
                </span>
              </span>
            )}
          </div>
        </div>

        <ApproachTabs approaches={lesson.approaches} active={approachIndex} onChange={selectApproach} />

        <div className="stage-col">
          <Stage widgets={step.visual} sceneKey={`${meta.num}-${approach.id}`} hint="Trace it: use ← → or the step list" />
          <LessonStepper steps={approach.steps} index={stepIndex} onSelect={setStepIndex} />
        </div>
      </section>

      <aside className="rail" aria-label="Explanation">
        <StepCard
          step={step}
          index={stepIndex}
          total={total}
          approach={approach}
          nextTitle={approach.steps[stepIndex + 1]?.title}
          isDone={done}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onFinish={() => onDone(meta.num)}
        />
        <FactsCard approach={approach} />
        <PseudoPanel approach={approach} activeLine={step.pseudoLine} />
        <CodePanel code={approach.code} activeLine={step.codeLine} example={lesson.example.input} />
      </aside>
    </>
  );
}
