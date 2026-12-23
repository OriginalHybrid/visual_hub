import type { CSSProperties } from "react";
import { tiers, tierOf, type Provider } from "../../lib/sd-constants";
import { categoryVar, resolveService } from "../../lib/sd-resolve";
import { getComponentKind } from "../../content/system-design";
import type { SystemDesign } from "../../lib/sd-types";
import { KindGlyph } from "./sd-icons";

/**
 * Accessible alternative to the canvas: the same components grouped by tier,
 * top to bottom, with walkthrough endpoints highlighted.
 */
export function SdTierList({
  system,
  provider,
  selectedNodeId,
  activeNodeIds,
  onNodeSelect,
}: {
  system: SystemDesign;
  provider: Provider;
  selectedNodeId: string | null;
  activeNodeIds: Set<string>;
  onNodeSelect: (nodeId: string) => void;
}) {
  const groups = tiers
    .map((tier) => ({
      tier,
      nodes: system.nodes.filter((n) => tierOf(getComponentKind(n.kind)?.category) === tier.id),
    }))
    .filter((group) => group.nodes.length > 0);

  return (
    <div className="sd-tierlist">
      {groups.map(({ tier, nodes }) => (
        <section key={tier.id} className="sd-tiergroup">
          <h3>{tier.label}</h3>
          <ul>
            {nodes.map((node) => {
              const kind = getComponentKind(node.kind);
              const resolved = resolveService(node, kind, provider);
              const inStep = activeNodeIds.has(node.id);
              return (
                <li key={node.id}>
                  <button
                    type="button"
                    className={`sd-tierrow ${inStep ? "is-step" : ""} ${node.id === selectedNodeId ? "is-selected" : ""}`}
                    onClick={() => onNodeSelect(node.id)}
                  >
                    <span className="sd-hue-tile" style={{ "--cat": categoryVar(kind?.category) } as CSSProperties} aria-hidden>
                      <KindGlyph kindId={node.kind} size={14} />
                    </span>
                    <span className="sd-tierrow__text">
                      <b>{resolved.label}</b>
                      <small>
                        {resolved.mapped ? `${node.label} · ` : ""}
                        {node.role}
                      </small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
