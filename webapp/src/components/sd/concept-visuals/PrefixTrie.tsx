import { useState } from "react";
import { VisualFrame } from "./shared";

const QUERIES: [string, number][] = [
  ["system design", 120],
  ["sync", 70],
  ["system", 90],
  ["syntax", 60],
  ["symbol", 30],
  ["sys admin", 40],
  ["car", 80],
  ["cart", 45],
  ["cat", 50],
  ["cache", 95],
];

/** Children letters reachable from a prefix, and the top-3 completions stored at that node. */
function lookup(prefix: string) {
  const matches = QUERIES.filter(([query]) => query.startsWith(prefix));
  const next = [...new Set(matches.map(([query]) => query[prefix.length]).filter(Boolean))];
  const top = [...matches].sort((a, b) => b[1] - a[1]).slice(0, 3);
  return { next, top, count: matches.length };
}

export default function PrefixTrie() {
  const [prefix, setPrefix] = useState("sy");
  const p = prefix.toLowerCase();
  const { next, top, count } = lookup(p);

  return (
    <VisualFrame
      title="Try it: type a prefix"
      hint="Each letter is one step down the trie. The node you land on already stores its top completions."
    >
      <input
        value={prefix}
        onChange={(event) => setPrefix(event.target.value.slice(0, 16))}
        aria-label="Prefix"
        className="sd-input sd-input--mono sd-input--narrow"
      />

      <div className="sd-trie-path" aria-label="Path through the trie">
        <span className="sd-trie-node sd-trie-node--root">root</span>
        {[...p].map((character, index) => (
          <span key={index} className="sd-trie-hop">
            <span className="sd-trie-arrow" aria-hidden>
              →
            </span>
            <span className="sd-trie-node is-active">{character === " " ? "␣" : character}</span>
          </span>
        ))}
        {next.length > 0 && (
          <span className="sd-trie-children">
            children:{" "}
            {next.map((character) => (
              <code key={character}>{character === " " ? "␣" : character}</code>
            ))}
          </span>
        )}
      </div>

      <div className="sd-trie-card">
        <p className="sd-trie-card__title">
          Top completions stored at “{p || "root"}” ({count} queries below this node)
        </p>
        {top.length > 0 ? (
          <ol className="sd-trie-top">
            {top.map(([query, searches]) => (
              <li key={query}>
                <span className="sd-trie-q">
                  <span className="is-match">{query.slice(0, p.length)}</span>
                  {query.slice(p.length)}
                </span>
                <span className="sd-trie-n">{searches} searches</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="sd-visual__note">No node for this prefix — nothing to suggest.</p>
        )}
      </div>
    </VisualFrame>
  );
}
