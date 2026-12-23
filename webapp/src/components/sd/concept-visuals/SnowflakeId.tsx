import { useState } from "react";
import { VisualButton, VisualFrame } from "./shared";

const EPOCH = BigInt(1288834974657); // Twitter's custom epoch (Nov 2010)
const WORKER = BigInt(7);
const segments = [
  { label: "Sign", bits: 1, colour: "var(--ink-4)", start: 0 },
  { label: "Timestamp (ms since epoch)", bits: 41, colour: "var(--sd-data)", start: 1 },
  { label: "Worker id", bits: 10, colour: "var(--sd-compute)", start: 42 },
  { label: "Sequence", bits: 12, colour: "var(--sd-client)", start: 52 },
];

// Fixed starting example so the first render is deterministic.
const START = { ms: BigInt(1793500000000), seq: BigInt(0) };

const build = (ms: bigint, seq: bigint) => ((ms - EPOCH) << BigInt(22)) | (WORKER << BigInt(12)) | seq;

export default function SnowflakeId() {
  const [state, setState] = useState(START);
  const id = build(state.ms, state.seq);
  const binary = id.toString(2).padStart(64, "0");

  const generate = () => {
    const now = BigInt(Date.now());
    setState((prev) => ({ ms: now, seq: now === prev.ms ? (prev.seq + BigInt(1)) & BigInt(4095) : BigInt(0) }));
  };

  return (
    <VisualFrame
      title="Try it: generate IDs"
      hint="64 bits: time first (so IDs sort by creation), then which machine made it, then a per-millisecond counter."
    >
      <div className="sd-sf" role="img" aria-label="64-bit ID layout">
        {segments.map((segment) => {
          const bits = binary.slice(segment.start, segment.start + segment.bits);
          return (
            <div
              key={segment.label}
              className="sd-sf__seg"
              style={{ flexGrow: segment.bits, borderTopColor: segment.colour }}
            >
              <p className="sd-sf__label">
                {segment.label} · {segment.bits}
              </p>
              <p className="sd-sf__bits">{bits}</p>
            </div>
          );
        })}
      </div>

      <div className="sd-visual__actions">
        <VisualButton primary onClick={generate}>
          Generate ID
        </VisualButton>
        <code className="sd-code">{id.toString()}</code>
      </div>

      <dl className="sd-sf__facts">
        <div>
          <dt>Created</dt>
          <dd>{new Date(Number(state.ms)).toISOString().replace("T", " ").slice(0, 23)}</dd>
        </div>
        <div>
          <dt>Worker</dt>
          <dd>{WORKER.toString()}</dd>
        </div>
        <div>
          <dt>Sequence</dt>
          <dd>{state.seq.toString()}</dd>
        </div>
      </dl>

      <p className="sd-visual__note">
        Click quickly: within the same millisecond only the sequence changes, so one worker can mint 4,096 IDs per
        millisecond without asking anyone.
      </p>
    </VisualFrame>
  );
}
