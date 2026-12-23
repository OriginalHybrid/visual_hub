import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { SdNodeData } from "../../lib/sd-transform";
import { hueVar, providerVar } from "../../lib/sd-resolve";
import { KindGlyph } from "./sd-icons";

/** One component on the canvas: 200×84 to match the precomputed layout. */
function SdNodeComponent({ data, selected }: NodeProps) {
  const d = data as SdNodeData;
  const prevProvider = useRef(d.provider);
  const [flashKey, setFlashKey] = useState(0);

  // Flash only when the provider actually changes (never on first render).
  useEffect(() => {
    if (prevProvider.current === d.provider) return;
    prevProvider.current = d.provider;
    setFlashKey((key) => key + 1);
  }, [d.provider]);

  return (
    <div
      className={`sd-node ${selected ? "is-selected" : ""} ${d.inStep ? "is-step" : ""} ${d.dimmed ? "is-dimmed" : ""}`}
      style={{ "--cat": hueVar(d.hue) } as CSSProperties}
    >
      <Handle type="target" position={Position.Top} className="sd-handle" isConnectable={false} />
      <span className="sd-node__ribbon" aria-hidden />
      <span className="sd-node__icon" aria-hidden>
        <KindGlyph kindId={d.kindId} size={15} />
      </span>
      <span className="sd-node__body">
        <span className="sd-node__kind">{d.kindName}</span>
        <span className="sd-node__label">{d.label}</span>
        {d.mapped && (
          <span className="sd-node__mapped">
            <span className="sd-provider-dot" style={{ background: providerVar(d.provider) }} aria-hidden />
            {d.genericLabel}
          </span>
        )}
      </span>
      {flashKey > 0 && <span key={flashKey} className="sd-node__flash" aria-hidden />}
      <Handle type="source" position={Position.Bottom} className="sd-handle" isConnectable={false} />
    </div>
  );
}

export const SdNode = memo(SdNodeComponent);
