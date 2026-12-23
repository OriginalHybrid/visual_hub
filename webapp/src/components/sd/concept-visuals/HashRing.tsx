import { useMemo, useState } from "react";
import { VisualButton, VisualFrame, fnv1a, palette } from "./shared";

const KEYS = Array.from({ length: 16 }, (_, i) => `user:${i + 1}`);
const ALL_NODES = ["A", "B", "C", "D"];
const BASELINE = ["A", "B", "C"];

// Servers sit at fixed, spread-out positions so the picture is easy to read.
const NODE_ANGLES: Record<string, number> = { A: 20, B: 140, C: 260, D: 200 };
const keyAngle = (key: string) => fnv1a(key) % 360;
const round = (value: number) => Math.round(value * 100) / 100;

/** Owner = first node clockwise from the key's position. */
function owners(nodes: string[]) {
  const ring = nodes.map((node) => ({ node, angle: NODE_ANGLES[node] })).sort((a, b) => a.angle - b.angle);
  return Object.fromEntries(
    KEYS.map((key) => {
      const angle = keyAngle(key);
      return [key, (ring.find((entry) => entry.angle >= angle) ?? ring[0]).node];
    }),
  );
}

export default function HashRing() {
  const [nodes, setNodes] = useState(BASELINE);
  const baseline = useMemo(() => owners(BASELINE), []);
  const current = useMemo(() => owners(nodes), [nodes]);
  const moved = KEYS.filter((key) => baseline[key] !== current[key]);

  const R = 110;
  const point = (degrees: number, radius = R) => {
    const radians = ((degrees - 90) * Math.PI) / 180;
    return { x: round(140 + radius * Math.cos(radians)), y: round(140 + radius * Math.sin(radians)) };
  };
  const colour = (node: string) => palette[ALL_NODES.indexOf(node)];

  return (
    <VisualFrame
      title="Try it: change the cluster"
      hint="Keys (small dots) belong to the next server clockwise. Add or remove a server and see how few keys move."
    >
      <div className="sd-visual__split">
        <svg viewBox="0 0 280 280" className="sd-hashring" role="img" aria-label="Hash ring">
          <circle cx="140" cy="140" r={R} fill="none" stroke="var(--line-strong)" strokeWidth="2" />
          {KEYS.map((key) => {
            const p = point(keyAngle(key));
            const isMoved = moved.includes(key);
            return (
              <circle
                key={key}
                cx={p.x}
                cy={p.y}
                r={isMoved ? 6 : 4.5}
                fill={colour(current[key])}
                stroke={isMoved ? "var(--ink)" : "none"}
                strokeWidth="2"
              >
                <title>{`${key} → node ${current[key]}`}</title>
              </circle>
            );
          })}
          {nodes.map((node) => {
            const p = point(NODE_ANGLES[node]);
            const label = point(NODE_ANGLES[node], R + 22);
            return (
              <g key={node}>
                <rect x={p.x - 9} y={p.y - 9} width="18" height="18" rx="4" fill={colour(node)} />
                <text x={label.x} y={label.y + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--ink)">
                  {node}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="sd-visual__side">
          <div className="sd-visual__actions">
            <VisualButton
              primary={!nodes.includes("D")}
              onClick={() => setNodes(nodes.includes("D") ? nodes.filter((node) => node !== "D") : [...nodes, "D"])}
            >
              {nodes.includes("D") ? "Remove server D" : "Add server D"}
            </VisualButton>
            <VisualButton
              onClick={() => setNodes(nodes.includes("B") ? nodes.filter((node) => node !== "B") : [...nodes, "B"].sort())}
            >
              {nodes.includes("B") ? "Fail server B" : "Restore server B"}
            </VisualButton>
          </div>
          <p className="sd-visual__stat">
            <span>{moved.length}</span> of {KEYS.length} keys moved (outlined dots).
          </p>
          <p className="sd-visual__note">
            {nodes.length === BASELINE.length && nodes.every((node) => BASELINE.includes(node)) ? (
              <>Change the cluster to compare with plain <code>hash mod N</code>.</>
            ) : (
              <>
                With plain <code>hash mod N</code>, going from 3 to {nodes.length} servers would remap roughly{" "}
                {Math.round((1 - 1 / Math.max(nodes.length, BASELINE.length)) * 100)}% of keys — every cache would go
                cold at once.
              </>
            )}
          </p>
        </div>
      </div>
    </VisualFrame>
  );
}
