import { useEffect, useState } from "react";
import { VisualButton, VisualFrame } from "./shared";

const CAPACITY = 5;
const REFILL_MS = 1000;

type LogEntry = { id: number; ok: boolean };

export default function TokenBucket() {
  const [tokens, setTokens] = useState(CAPACITY);
  const [log, setLog] = useState<LogEntry[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => setTokens((value) => Math.min(CAPACITY, value + 1)), REFILL_MS);
    return () => window.clearInterval(id);
  }, []);

  const send = (count: number) => {
    let left = tokens;
    const results: LogEntry[] = [];
    for (let i = 0; i < count; i++) {
      const ok = left >= 1;
      if (ok) left -= 1;
      results.push({ id: Date.now() + i, ok });
    }
    setTokens(left);
    setLog((prev) => [...results.reverse(), ...prev].slice(0, 8));
  };

  return (
    <VisualFrame
      title="Try it: send requests"
      hint={`The bucket holds ${CAPACITY} tokens and refills one per second. Each request takes a token; an empty bucket means 429.`}
    >
      <div className="sd-visual__split sd-visual__split--center">
        <div className="sd-tokens" role="img" aria-label={`${tokens} of ${CAPACITY} tokens`}>
          {Array.from({ length: CAPACITY }, (_, i) => (
            <div key={i} className={`sd-token ${i < tokens ? "is-filled" : ""}`} />
          ))}
          <span className="sd-tokens__count">
            {tokens}
            <span> / {CAPACITY}</span>
          </span>
        </div>
        <div className="sd-visual__actions">
          <VisualButton primary onClick={() => send(1)}>
            Send 1 request
          </VisualButton>
          <VisualButton onClick={() => send(8)}>Burst of 8</VisualButton>
        </div>
      </div>

      <ul className="sd-log" aria-live="polite">
        {log.map((entry) => (
          <li key={entry.id} className={`sd-log__item ${entry.ok ? "is-ok" : "is-bad"}`}>
            {entry.ok ? "200 OK" : "429 Too Many"}
          </li>
        ))}
        {log.length === 0 && <li className="sd-log__empty">Responses appear here.</li>}
      </ul>

      <p className="sd-visual__note">
        Bursts up to the bucket size are allowed; after that the client is held to the refill rate.
      </p>
    </VisualFrame>
  );
}
