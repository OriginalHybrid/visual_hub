import { useState } from "react";
import { VisualButton, VisualFrame, fnv1a } from "./shared";

const BITS = 32;
const SEEDS = [0x811c9dc5, 0x01000193, 0x9e3779b9];
const positions = (item: string) => [...new Set(SEEDS.map((seed) => fnv1a(item, seed) % BITS))];

const START = ["example.com/a", "example.com/b", "news.site/today"];

export default function BloomFilter() {
  const [items, setItems] = useState(START);
  const [input, setInput] = useState("example.com/c");
  const [checked, setChecked] = useState<string | null>(null);

  const bits = new Set(items.flatMap(positions));
  const probe = positions(input.trim());
  const maybe = probe.every((position) => bits.has(position));

  return (
    <VisualFrame
      title="Try it: add and check URLs"
      hint="Each URL sets 3 bits. A lookup is 'definitely new' if any of its bits is 0, otherwise 'probably seen'."
    >
      <div className="sd-bits" role="img" aria-label="Bit array">
        {Array.from({ length: BITS }, (_, i) => {
          const set = bits.has(i);
          const probed = probe.includes(i);
          return (
            <div key={i} className={`sd-bit ${set ? "is-set" : ""} ${probed ? "is-probed" : ""}`} title={`bit ${i}`}>
              {set ? 1 : 0}
            </div>
          );
        })}
      </div>

      <div className="sd-visual__actions sd-visual__actions--grow">
        <input
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setChecked(null);
          }}
          aria-label="URL"
          className="sd-input sd-input--mono"
        />
        <VisualButton onClick={() => setChecked(input.trim())} disabled={!input.trim()}>
          Check
        </VisualButton>
        <VisualButton
          primary
          disabled={!input.trim() || items.includes(input.trim())}
          onClick={() => {
            setItems([...items, input.trim()]);
            setChecked(null);
          }}
        >
          Add
        </VisualButton>
      </div>

      <p className="sd-visual__note" aria-live="polite">
        Bits for this URL (amber): {probe.join(", ")}.{" "}
        {checked !== null &&
          (maybe ? (
            <span className="sd-ink--amber">
              Probably seen{items.includes(checked) ? "" : " — a false positive: it was never added!"}
            </span>
          ) : (
            <span className="sd-ink--mint">Definitely not seen — skip the database.</span>
          ))}
      </p>
      <p className="sd-visual__note sd-visual__note--dim">Added so far: {items.join(" · ")}</p>
    </VisualFrame>
  );
}
