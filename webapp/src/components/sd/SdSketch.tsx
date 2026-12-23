import type { Sketch } from "../../lib/sd-types";

const W = 66;
const H = 22;
/** Top-left corner of each slot in a 320×100 drawing. */
const slots = [
  [4, 39],
  [88, 39],
  [172, 10],
  [172, 68],
  [250, 39],
] as const;

const paths: Record<string, string> = {
  "0-1": "M70 50H88",
  "1-2": "M154 50H163V21H172",
  "1-3": "M154 50H163V79H172",
  "2-4": "M238 21H244V45H250",
  "3-4": "M238 79H244V55H250",
};

/** Blueprint thumbnail for a system card. Decorative: the card text carries the meaning. */
export function SdSketch({ sketch, animated = false }: { sketch: Sketch; animated?: boolean }) {
  return (
    <svg viewBox="0 0 320 100" className="sd-sketch" aria-hidden>
      {sketch.links.map((link) => (
        <path
          key={link}
          d={paths[link]}
          fill="none"
          stroke="var(--ink-4)"
          strokeWidth="1.3"
          strokeDasharray="3 3"
          className={`sd-sketch__link ${animated ? "is-live" : ""}`}
        />
      ))}
      {sketch.labels.map((label, i) => {
        if (!label) return null;
        const [x, y] = slots[i];
        const hub = i === 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={W}
              height={H}
              rx="2"
              fill={hub ? "var(--accent-100)" : "var(--paper)"}
              stroke={hub ? "var(--accent-300)" : "var(--line-strong)"}
              strokeWidth="1.4"
            />
            <text
              x={x + W / 2}
              y={y + 14}
              textAnchor="middle"
              fill={hub ? "var(--accent-deep)" : "var(--ink-3)"}
              fontWeight={hub ? 600 : 400}
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
