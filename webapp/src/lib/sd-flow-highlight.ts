/**
 * Flow-step highlighting for the System Design diagram.
 *
 * Kept free of `@xyflow/react` so the workspace can compute the active hop
 * without loading the diagram chunk.
 */
import type { SystemDesign } from "./sd-types";

/** A request-flow walkthrough in progress: the current step's edge and the ones already shown. */
export interface FlowHighlight {
  activeEdgeId: string;
  visitedEdgeIds: Set<string>;
  /** 1-based hop number rendered on each visited/active edge. */
  hopByEdgeId?: Record<string, number>;
  /** 1-based hop number of the active step. */
  activeHop?: number;
}

/** Builds the flow highlight for a given step (0-based). */
export function flowHighlightAt(
  system: Pick<SystemDesign, "edges" | "flows">,
  flowId: string,
  step: number,
): FlowHighlight | null {
  const flow = system.flows.find((f) => f.id === flowId);
  if (!flow || flow.steps.length === 0) return null;
  const current = Math.min(Math.max(step, 0), flow.steps.length - 1);
  const visitedEdgeIds = new Set<string>();
  const hopByEdgeId: Record<string, number> = {};
  for (let i = 0; i < current; i++) {
    const edgeId = flow.steps[i].edge;
    visitedEdgeIds.add(edgeId);
    hopByEdgeId[edgeId] = i + 1;
  }
  // If the active edge already appeared as a visited hop, the active badge wins.
  return {
    activeEdgeId: flow.steps[current].edge,
    visitedEdgeIds,
    hopByEdgeId,
    activeHop: current + 1,
  };
}
