import { memo } from "react";
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from "@xyflow/react";
import type { SdPacketEdgeData } from "../../lib/sd-transform";

/**
 * Right-angled edge with an optional travelling packet (active hop) and a
 * numbered hop pill (active + visited hops).
 */
function SdPacketEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  style,
  data,
  label,
}: EdgeProps) {
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    // Right-angled corners, like a drafted line.
    borderRadius: 0,
  });
  const d = (data ?? {}) as SdPacketEdgeData;

  return (
    <>
      <BaseEdge id={id} path={path} markerEnd={markerEnd} style={style} />
      {d.packet && (
        <g className="flow-packet" aria-hidden>
          <circle r="6" fill={d.packetColor} opacity="0.2">
            <animateMotion dur="1.6s" repeatCount="indefinite" path={path} />
          </circle>
          <circle r="2.8" fill={d.packetColor}>
            <animateMotion dur="1.6s" repeatCount="indefinite" path={path} />
          </circle>
        </g>
      )}
      {d.hop !== undefined && (
        <EdgeLabelRenderer>
          <div
            className={`sd-edgelabel sd-edgelabel--${d.state}`}
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
          >
            <span className="sd-edgelabel__hop">{d.hop}</span>
            {label != null && <span className="sd-edgelabel__proto">{label}</span>}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export const SdPacketEdge = memo(SdPacketEdgeComponent);
