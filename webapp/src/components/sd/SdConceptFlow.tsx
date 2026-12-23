import { useEffect, useState } from "react";
import { flowHighlightAt } from "../../lib/sd-flow-highlight";
import type { SystemDesign } from "../../lib/sd-types";
import type { SdRoute } from "../../lib/sd-url";
import { SdDiagramLazy } from "./SdDiagramLazy";
import { SdFlowPlayer } from "./SdFlowPlayer";

/**
 * The concept mini-architecture with its own step-through player. Flow and
 * step live in the URL (`#/sd/concepts/<slug>?flow=&step=`).
 */
export function SdConceptFlow({
  slug,
  system,
  flow,
  step,
  replace,
}: {
  slug: string;
  system: SystemDesign;
  flow?: string;
  step?: number;
  replace: (route: SdRoute) => void;
}) {
  const [playing, setPlaying] = useState(false);

  const activeFlow = system.flows.find((candidate) => candidate.id === flow) ?? system.flows[0] ?? null;
  const index = activeFlow ? Math.min(Math.max(step ?? 0, 0), activeFlow.steps.length - 1) : 0;
  const last = activeFlow ? activeFlow.steps.length - 1 : 0;

  const setFlowStep = (flowId: string, next: number) => {
    const first = system.flows[0]?.id === flowId;
    // A step only survives sdHash when a flow is present, so keep the first flow
    // in the URL once we move past step 0 (defaults stay omitted).
    const omitFlow = first && next === 0;
    replace({ kind: "sd", view: "concepts", slug, flow: omitFlow ? undefined : flowId, step: next > 0 ? next : undefined });
  };

  // A new flow starts paused.
  useEffect(() => {
    setPlaying(false);
  }, [activeFlow?.id]);

  // Auto-advance while playing; stop at the end.
  useEffect(() => {
    if (!playing || !activeFlow) return;
    if (index >= last) {
      const timer = window.setTimeout(() => setPlaying(false), 2600);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => setFlowStep(activeFlow.id, index + 1), 2600);
    return () => window.clearTimeout(timer);
    // setFlowStep closes over the current route values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, activeFlow, index, last]);

  const highlight = activeFlow ? flowHighlightAt(system, activeFlow.id, index) : null;

  return (
    <div className="sd-concept-flow">
      <div className="sd-concept-canvas">
        <SdDiagramLazy system={system} provider="generic" selectedNodeId={null} flowHighlight={highlight} />
      </div>

      {activeFlow && (
        <>
          {system.flows.length > 1 && (
            <div className="sd-flow-chips sd-flow-chips--concept">
              {system.flows.map((candidate) => (
                <button
                  key={candidate.id}
                  type="button"
                  aria-pressed={activeFlow.id === candidate.id}
                  onClick={() => setFlowStep(candidate.id, 0)}
                >
                  {candidate.name}
                </button>
              ))}
            </div>
          )}
          <SdFlowPlayer
            flow={activeFlow}
            step={index}
            playing={playing}
            system={system}
            onPrev={() => {
              setPlaying(false);
              setFlowStep(activeFlow.id, Math.max(index - 1, 0));
            }}
            onNext={() => {
              setPlaying(false);
              setFlowStep(activeFlow.id, Math.min(index + 1, last));
            }}
            onTogglePlay={() => {
              if (!playing && index >= last) {
                setFlowStep(activeFlow.id, 0);
                setPlaying(true);
              } else {
                setPlaying((value) => !value);
              }
            }}
            onRestart={() => {
              setPlaying(false);
              setFlowStep(activeFlow.id, 0);
            }}
            onStep={(next) => {
              setPlaying(false);
              setFlowStep(activeFlow.id, next);
            }}
          />
        </>
      )}
    </div>
  );
}
