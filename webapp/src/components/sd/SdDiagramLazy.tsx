import { lazy, Suspense } from "react";
import type { SdDiagramProps } from "./SdDiagram";

/**
 * Lazy boundary for the React Flow canvas. The hub, sidebar and catalogues
 * never import it, so React Flow stays out of the initial SD chunk.
 */
const Diagram = lazy(() => import("./SdDiagram").then((module) => ({ default: module.SdDiagram })));

export function SdDiagramLazy(props: SdDiagramProps) {
  return (
    <Suspense
      fallback={
        <div className="sd-diagram__skeleton" role="status">
          <span className="skeleton" /> Laying out diagram…
        </div>
      }
    >
      <Diagram {...props} />
    </Suspense>
  );
}
