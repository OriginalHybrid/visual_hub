import { memo, type CSSProperties } from "react";
import type { NodeProps } from "@xyflow/react";
import type { SdTierNodeData } from "../../lib/sd-transform";
import { hueVar } from "../../lib/sd-resolve";

/** Dashed lane behind a row of components. Non-interactive and behind everything. */
function SdTierBandComponent({ data }: NodeProps) {
  const d = data as SdTierNodeData;
  return (
    <div className="sd-tier" style={{ "--cat": hueVar(d.hue) } as CSSProperties}>
      <span className="sd-tier__label">
        <span className="sd-tier__dot" aria-hidden />
        {d.label}
      </span>
    </div>
  );
}

export const SdTierBand = memo(SdTierBandComponent);
