import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from "lucide-react";
import type { Flow, SystemDesign } from "../../lib/sd-types";

interface Props {
  flow: Flow;
  step: number;
  playing: boolean;
  system: Pick<SystemDesign, "nodes" | "edges">;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onRestart: () => void;
  onStep: (index: number) => void;
  onClose?: () => void;
  /** Hide the flow name in the label (concept player already shows chips). */
  showLabel?: boolean;
}

/**
 * Presentational walkthrough transport: prev / play / next / restart, the
 * current step text (live region) and a clickable hop trail.
 */
export function SdFlowPlayer({
  flow,
  step,
  playing,
  system,
  onPrev,
  onNext,
  onTogglePlay,
  onRestart,
  onStep,
  onClose,
  showLabel = true,
}: Props) {
  const last = flow.steps.length - 1;

  const hopLabel = (edgeId: string) => {
    const edge = system.edges.find((e) => e.id === edgeId);
    if (!edge) return "Unknown hop";
    const from = system.nodes.find((n) => n.id === edge.from)?.label ?? edge.from;
    const to = system.nodes.find((n) => n.id === edge.to)?.label ?? edge.to;
    return `${from} → ${to}`;
  };

  return (
    <div className="sd-flowbar" role="region" aria-label={`Walkthrough: ${flow.name}`}>
      <div className="sd-flowbar__main">
        <div className="sd-flowbar__transport">
          <button type="button" aria-label="Previous step" title="Previous step" disabled={step === 0} onClick={onPrev}>
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
            title={playing ? "Pause" : "Play"}
            onClick={onTogglePlay}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button type="button" aria-label="Next step" title="Next step" disabled={step === last} onClick={onNext}>
            <ChevronRight size={15} />
          </button>
          <button type="button" aria-label="Restart walkthrough" title="Restart" onClick={onRestart}>
            <RotateCcw size={13} />
          </button>
        </div>

        <div className="sd-flowbar__text">
          <span className="sd-flowbar__label">
            {showLabel && `${flow.name} · `}
            {step + 1}/{flow.steps.length}
          </span>
          {flow.steps[step]?.api && <span className="sd-flowbar__api">{flow.steps[step].api}</span>}
          <p aria-live="polite">{flow.steps[step]?.text}</p>
        </div>

        {onClose && (
          <button type="button" className="sd-flowbar__close" aria-label="Close walkthrough" title="Close walkthrough" onClick={onClose}>
            <X size={15} />
          </button>
        )}
      </div>

      <div className="sd-hop-trail" role="group" aria-label="Hops in this walkthrough">
        {flow.steps.map((flowStep, index) => {
          const current = index === step;
          const visited = index < step;
          return (
            <button
              key={`${flowStep.edge}-${index}`}
              type="button"
              className={`sd-hop ${current ? "is-current" : visited ? "is-visited" : ""}`}
              aria-current={current ? "step" : undefined}
              aria-label={`Step ${index + 1}: ${hopLabel(flowStep.edge)}`}
              title={hopLabel(flowStep.edge)}
              onClick={() => onStep(index)}
            >
              <span className="sd-hop__n">{index + 1}</span>
              <span className="sd-hop__path">{hopLabel(flowStep.edge)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
