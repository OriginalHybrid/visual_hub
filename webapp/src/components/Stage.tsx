import type { CSSProperties, ReactNode } from "react";
import type { CellState, HashState, Pointer, TreeNodeSpec, Widget } from "../lib/types";

const stateClass = (s?: CellState | HashState) => (s ? `is-${s}` : "");

function Label({ children }: { children: ReactNode }) {
  return <div className="widget__label">{children}</div>;
}

function Caption({ children }: { children: ReactNode }) {
  return <div className="widget__caption">{children}</div>;
}

function PointerRow({ pointers, count }: { pointers: Pointer[]; count: number }) {
  const lanes = Math.min(pointers.length, 3);
  return (
    <div className="ptr-row" style={{ height: lanes * 24 }}>
      {pointers.map((p, i) => (
        <span
          key={`${p.name}-${i}`}
          className={`ptr ptr--${p.tone ?? "accent"}`}
          style={{ left: `${((p.index + 0.5) / count) * 100}%`, top: (i % 3) * 24 }}
        >
          <span className="ptr__name">{p.name}</span>
          <span className="ptr__stem" />
        </span>
      ))}
    </div>
  );
}

function ConnectorLinks({
  connectors,
  count,
}: {
  connectors: { from: number; to: number; label?: string; tone?: "accent" | "mint" | "amber" | "muted" }[];
  count: number;
}) {
  if (!connectors.length || count <= 0) return null;
  return (
    <div className="arr__links">
      {connectors.map((c, k) => {
        const a = Math.min(c.from, c.to);
        const b = Math.max(c.from, c.to);
        return (
          <div
            key={k}
            className={`link link--${c.tone ?? "accent"} ${c.to < c.from ? "is-back" : ""}`}
            style={{ left: `${((a + 0.5) / count) * 100}%`, width: `${((b - a) / count) * 100}%` }}
          >
            <span className="link__curve" />
            <span className="link__head" />
            {c.label && <span className="link__label">{c.label}</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tree                                                                */
/* ------------------------------------------------------------------ */

function layoutTree(nodes: TreeNodeSpec[]) {
  const children: number[][] = nodes.map(() => []);
  const roots: number[] = [];
  nodes.forEach((n, i) => {
    if (n.parent == null) roots.push(i);
    else children[n.parent]?.push(i);
  });
  const depth: number[] = [];
  const x: number[] = [];
  let leaf = 0;
  const walk = (i: number, d: number): number => {
    depth[i] = d;
    let px: number;
    if (!children[i].length) {
      px = leaf;
      leaf += 1;
    } else if (children[i].length === 1) {
      // A lone child should still lean to its side of the parent.
      const c = children[i][0];
      const cx = walk(c, d + 1);
      px = nodes[c].side === "L" ? cx + 0.55 : nodes[c].side === "R" ? cx - 0.55 : cx;
    } else {
      const xs = children[i].map((c) => walk(c, d + 1));
      px = (xs[0] + xs[xs.length - 1]) / 2;
    }
    x[i] = px;
    return px;
  };
  roots.forEach((r) => walk(r, 0));
  return { x, depth, maxDepth: Math.max(0, ...depth), leaves: Math.max(leaf, 1) };
}

function TreeWidget({ widget }: { widget: Extract<Widget, { kind: "tree" }> }) {
  const { x, depth, leaves, maxDepth } = layoutTree(widget.nodes);
  const gap = 62;
  const level = 66;
  const pad = 30;
  const width = Math.max(260, (leaves - 1) * gap + pad * 2);
  const height = maxDepth * level + pad * 2 + 14;
  const pos = (i: number) => ({ cx: pad + x[i] * gap, cy: pad + depth[i] * level });
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="tree-widget">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="tree diagram">
          {widget.nodes.map((n, i) =>
            n.parent == null ? null : (
              <line
                key={`e${i}`}
                className="tnode-edge"
                x1={pos(n.parent).cx}
                y1={pos(n.parent).cy + 17}
                x2={pos(i).cx}
                y2={pos(i).cy - 17}
              />
            )
          )}
          {widget.nodes.map((n, i) => (
            <g key={i} className={`tnode is-${n.state ?? "plain"}`} transform={`translate(${pos(i).cx} ${pos(i).cy})`}>
              <circle r="17" />
              <text y="1">{n.label}</text>
              {n.tag && (
                <text className="tnode-tag" y="32">
                  {n.tag}
                </text>
              )}
              {widget.pointers?.filter((p) => p.node === i).map((p, k) => (
                <text key={k} className="tnode-ptr" y="-24" x={(k - 0.5) * 20}>
                  {p.name}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Graph                                                               */
/* ------------------------------------------------------------------ */

function GraphWidget({ widget }: { widget: Extract<Widget, { kind: "graph" }> }) {
  const n = widget.nodes.length;
  const W = Math.max(300, n * 64);
  const H = 250;
  const cx = W / 2;
  const cy = H / 2;
  const R = Math.min(W, H) / 2 - 44;
  const at = (i: number) => ({
    x: cx + R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / Math.max(n, 1)),
    y: cy + R * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / Math.max(n, 1)),
  });
  const index = new Map(widget.nodes.map((node, i) => [node.id, i]));
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="graph-widget">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="graph diagram">
          <defs>
            <marker id="vw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="gedge-head" />
            </marker>
          </defs>
          {widget.edges.map((e, i) => {
            const a = at(index.get(e.from) ?? 0);
            const b = at(index.get(e.to) ?? 0);
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const len = Math.hypot(dx, dy) || 1;
            const r = 18;
            const x1 = a.x + (dx / len) * r;
            const y1 = a.y + (dy / len) * r;
            const x2 = b.x - (dx / len) * r;
            const y2 = b.y - (dy / len) * r;
            return (
              <g key={i} className={`gedge is-${e.state ?? "plain"}`}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={e.directed ? "url(#vw-arrow)" : undefined} />
                {e.label && (
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5}>
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}
          {widget.nodes.map((node, i) => {
            const p = at(i);
            return (
              <g key={node.id} className={`gnode is-${node.state ?? "plain"}`} transform={`translate(${p.x} ${p.y})`}>
                <circle r="18" />
                <text y="1">{node.label ?? node.id}</text>
              </g>
            );
          })}
        </svg>
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Queue                                                               */
/* ------------------------------------------------------------------ */

function QueueWidget({ widget }: { widget: Extract<Widget, { kind: "queue" }> }) {
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="queue">
        <div className="queue__row">
          {widget.items.map((item, i) => (
            <div key={i} className={`queue__item ${stateClass(item.state)}`}>
              {item.value}
            </div>
          ))}
          {!widget.items.length && <div className="queue__empty">empty</div>}
        </div>
        <div className="queue__marks">
          {widget.items.length > 0 && <span className="queue__mark queue__mark--front">{widget.frontLabel ?? "front"} ↑</span>}
          {widget.items.length > 0 && <span className="queue__mark queue__mark--back">↑ {widget.backLabel ?? "back"}</span>}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ring (circular structures)                                          */
/* ------------------------------------------------------------------ */

function RingWidget({ widget }: { widget: Extract<Widget, { kind: "ring" }> }) {
  const n = Math.max(widget.items.length, 1);
  const R = Math.max(70, n * 13);
  const size = R * 2 + 76;
  const c = size / 2;
  const at = (i: number) => ({ x: c + R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / n), y: c + R * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / n) });
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="ring-widget">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="circular structure">
          <circle className="ring-guide" cx={c} cy={c} r={R} />
          {widget.items.map((item, i) => {
            const p = at(i);
            return (
              <g key={i} className={`rnode ${stateClass(item.state)}`} transform={`translate(${p.x} ${p.y})`}>
                <circle r="15" />
                <text y="1">{item.value}</text>
              </g>
            );
          })}
          {widget.pointers?.map((p, i) => {
            const pt = at(Math.min(p.index, n - 1));
            const dx = pt.x - c;
            const dy = pt.y - c;
            const len = Math.hypot(dx, dy) || 1;
            return (
              <text key={i} className={`rptr rptr--${p.tone ?? "accent"}`} x={pt.x + (dx / len) * 30} y={pt.y + (dy / len) * 30 + 4}>
                {p.name}
              </text>
            );
          })}
        </svg>
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buckets                                                             */
/* ------------------------------------------------------------------ */

function BucketsWidget({ widget }: { widget: Extract<Widget, { kind: "buckets" }> }) {
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="buckets">
        {widget.buckets.map((b, i) => (
          <div key={i} className="bucket">
            <span className="bucket__label">{b.label}</span>
            <div className="bucket__items">
              {b.items.map((item, k) => (
                <span key={k} className={`bucket__chip ${stateClass(item.state)}`}>
                  {item.value}
                </span>
              ))}
              {!b.items.length && <span className="bucket__empty">empty</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Intervals (timeline)                                                */
/* ------------------------------------------------------------------ */

function IntervalsWidget({ widget }: { widget: Extract<Widget, { kind: "intervals" }> }) {
  const lo = Math.min(...widget.rows.map((r) => r.start), ...(widget.markers ?? [Infinity]));
  const hi = Math.max(...widget.rows.map((r) => r.end), ...(widget.markers ?? [-Infinity]));
  const span = Math.max(hi - lo, 1);
  const W = 420;
  const left = 8;
  const usable = W - left - 8;
  const x = (v: number) => left + ((v - lo) / span) * usable;
  const rowH = 26;
  const H = widget.rows.length * rowH + 26;
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="intervals-widget">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="interval timeline">
          {widget.markers?.map((m, i) => (
            <g key={i} className="imark">
              <line x1={x(m)} y1={4} x2={x(m)} y2={H - 16} />
              <text x={x(m)} y={H - 4} textAnchor="middle">
                {m}
              </text>
            </g>
          ))}
          {widget.rows.map((row, i) => (
            <g key={i} className={`irow ${stateClass(row.state)}`}>
              <rect x={x(row.start)} y={8 + i * rowH} width={Math.max(3, x(row.end) - x(row.start))} height={15} rx={5} />
              <text className="irow-label" x={x(row.start) + 5} y={19 + i * rowH}>
                {row.label ?? `${row.start}–${row.end}`}
              </text>
            </g>
          ))}
          <line className="iaxis" x1={left} y1={H - 16} x2={W - 8} y2={H - 16} />
        </svg>
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bits                                                                */
/* ------------------------------------------------------------------ */

function BitsWidget({ widget }: { widget: Extract<Widget, { kind: "bits" }> }) {
  const group = widget.group ?? 0;
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="bits">
        {widget.bits.map((bit, i) => (
          <span key={i} className={`bit-wrap ${group && i > 0 && i % group === 0 ? "has-gap" : ""}`}>
            <span className={`bit is-${bit} ${stateClass(widget.states?.[i])}`}>{bit}</span>
            <span className="bit__index">{i}</span>
          </span>
        ))}
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SQL widgets                                                         */
/* ------------------------------------------------------------------ */

function TableWidget({ widget }: { widget: Extract<Widget, { kind: "table" }> }) {
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="sqltable">
        <table>
          <thead>
            <tr>
              <th className="sqltable__rownum" aria-hidden="true">
                #
              </th>
              {widget.columns.map((c, i) => (
                <th key={i} className={widget.highlightColumns?.includes(i) ? "is-col" : ""}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {widget.rows.map((row, r) => (
              <tr key={r} className={stateClass(widget.rowStates?.[r])}>
                <td className="sqltable__rownum">{r + 1}</td>
                {row.map((v, c) => (
                  <td
                    key={c}
                    className={`${stateClass(widget.cellStates?.[`${r},${c}`])} ${
                      widget.highlightColumns?.includes(c) ? "is-col" : ""
                    }`}
                  >
                    {v === null ? <span className="sqltable__null">NULL</span> : String(v)}
                  </td>
                ))}
              </tr>
            ))}
            {!widget.rows.length && (
              <tr>
                <td className="sqltable__empty" colSpan={widget.columns.length + 1}>
                  {widget.emptyHint ?? "no rows"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

function ClauseWidget({ widget }: { widget: Extract<Widget, { kind: "clause" }> }) {
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="clauses">
        {widget.clauses.map((c, i) => (
          <div key={i} className={`clause is-${c.state ?? "pending"}`}>
            <span className="clause__name">{c.name}</span>
            {c.detail && <span className="clause__detail">{c.detail}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function JoinWidget({ widget }: { widget: Extract<Widget, { kind: "join" }> }) {
  const matchedLeft = new Set(widget.matches.map((m) => m.left));
  const matchedRight = new Set(widget.matches.map((m) => m.right));
  return (
    <div className="widget">
      {widget.label && <Label>{widget.label}</Label>}
      <div className="joindiag">
        <div className="joindiag__side">
          <div className="joindiag__title">{widget.left.title}</div>
          {widget.left.rows.map((row, i) => (
            <div
              key={i}
              className={`joindiag__row ${matchedLeft.has(i) ? "is-match" : ""} ${
                widget.unmatchedLeft?.includes(i) ? "is-unmatched" : ""
              }`}
            >
              <span className="joindiag__idx">{i + 1}</span>
              <span>{row}</span>
            </div>
          ))}
        </div>
        <div className="joindiag__side">
          <div className="joindiag__title">{widget.right.title}</div>
          {widget.right.rows.map((row, i) => (
            <div
              key={i}
              className={`joindiag__row ${matchedRight.has(i) ? "is-match" : ""} ${
                widget.unmatchedRight?.includes(i) ? "is-unmatched" : ""
              }`}
            >
              <span className="joindiag__idx">{i + 1}</span>
              <span>{row}</span>
            </div>
          ))}
        </div>
      </div>
      {widget.matches.length > 0 && (
        <div className="joindiag__pairs">
          {widget.matches.map((m, k) => (
            <span key={k} className="joindiag__pair">
              {widget.left.rows[m.left]} <span className="joindiag__eq">=</span> {widget.right.rows[m.right]}
              {m.label && <em>{m.label}</em>}
            </span>
          ))}
        </div>
      )}
      {widget.caption && <Caption>{widget.caption}</Caption>}
    </div>
  );
}

export function WidgetView({ widget }: { widget: Widget }) {
  switch (widget.kind) {
    case "array": {
      const n = widget.values.length;
      const dense = n > 10;
      const pointed = new Set(widget.pointers?.map((p) => p.index));
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className={`arr ${dense ? "arr--dense" : ""} ${widget.chars ? "arr--chars" : ""}`}>
            <ConnectorLinks connectors={widget.connectors ?? []} count={n} />
            <div className="arr__cells">
              {widget.window && (
                <div
                  className="arr__window"
                  style={{
                    left: `${(widget.window.from / n) * 100}%`,
                    width: `${((widget.window.to - widget.window.from + 1) / n) * 100}%`,
                  }}
                />
              )}
              {widget.values.map((v, i) => (
                <div key={i} className={`cell ${stateClass(widget.states?.[i])} ${pointed.has(i) ? "is-pointed" : ""}`}>
                  <span className="cell__value">{v === "" ? "␣" : v}</span>
                  <span className="cell__index">{widget.indexLabels?.[i] ?? i}</span>
                </div>
              ))}
            </div>
            {widget.pointers?.length ? <PointerRow pointers={widget.pointers} count={n} /> : null}
          </div>
          {widget.caption && <Caption>{widget.caption}</Caption>}
        </div>
      );
    }

    case "hash":
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="hash">
            {widget.entries.map((e) => (
              <div key={e.key} className={`hash__row ${stateClass(e.state)}`}>
                <span className="hash__key">{e.key}</span>
                <span className="hash__arrow">→</span>
                <span className="hash__val">{e.value}</span>
              </div>
            ))}
            {!widget.entries.length && <div className="hash__empty">{widget.emptyHint ?? "empty"}</div>}
          </div>
        </div>
      );

    case "vars":
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="vars">
            {widget.items.map((item) => (
              <span key={item.name} className={`var ${stateClass(item.state)}`}>
                <span className="var__name">{item.name}</span>
                <span className="var__eq">=</span>
                <span className="var__value">{item.value}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case "stack":
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="stack">
            <div className="stack__list">
              {[...widget.items].reverse().map((item, i) => (
                <div key={`${widget.items.length - i}-${item.value}`} className={`stack__item ${stateClass(item.state)}`}>
                  {i === 0 && widget.topLabel && <span className="stack__top">{widget.topLabel}</span>}
                  <span>{item.value}</span>
                </div>
              ))}
              {!widget.items.length && <div className="stack__empty">empty</div>}
            </div>
          </div>
        </div>
      );

    case "list": {
      const n = widget.nodes.length;
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="ll">
            <div className="ll__row">
              {widget.nodes.map((v, i) => (
                <div key={i} className="ll__slot">
                  <div className={`ll__node ${stateClass(widget.states?.[i])}`}>
                    <span className="ll__val">{v}</span>
                    <span className="ll__next" aria-hidden="true" />
                  </div>
                  <div className="ll__ptrs">
                    {widget.pointers
                      ?.filter((p) => p.index === i)
                      .map((p, k) => (
                        <span key={k} className={`ptr-chip ptr-chip--${p.tone ?? "accent"}`}>
                          {p.name}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
              {n === 0 && <span className="ll__none">null</span>}
            </div>
            {widget.cycleTo != null && n > 0 && (
              <div className="ll__cycle">
                <span>↩ tail points back to node {widget.cycleTo}</span>
              </div>
            )}
          </div>
        </div>
      );
    }

    case "bars": {
      const n = widget.values.length;
      const max = Math.max(...widget.values, 1);
      const ptrs = widget.pointers ?? [];
      const water =
        ptrs.length >= 2
          ? (() => {
              const idx = ptrs.map((p) => p.index);
              const left = Math.min(...idx);
              const right = Math.max(...idx);
              return { left, right, h: Math.min(widget.values[left] ?? 0, widget.values[right] ?? 0) };
            })()
          : null;
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="bars">
            <ConnectorLinks connectors={widget.connectors ?? []} count={n} />
            <div className="bars__plot">
              {water && (
                <div
                  className="bars__water"
                  style={{
                    left: `${(water.left / n) * 100}%`,
                    width: `${((water.right - water.left + 1) / n) * 100}%`,
                    height: `${(water.h / max) * 100}%`,
                  }}
                />
              )}
              {widget.values.map((v, i) => (
                <div key={i} className="bar-slot">
                  <div className={`bar ${stateClass(widget.states?.[i])}`} style={{ height: `${Math.max(6, (v / max) * 100)}%` }}>
                    <span className="bar__value">{v}</span>
                  </div>
                </div>
              ))}
            </div>
            {ptrs.length ? <PointerRow pointers={ptrs} count={n} /> : null}
          </div>
          {widget.caption && <Caption>{widget.caption}</Caption>}
        </div>
      );
    }

    case "matrix": {
      const cols = widget.rows[0]?.length ?? 1;
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="matrix" style={{ "--cols": cols } as CSSProperties}>
            {widget.rows.map((row, r) =>
              row.map((v, c) => {
                const key = `${r},${c}`;
                const extra = widget.labels?.[key];
                return (
                  <div key={key} className={`matrix__cell ${stateClass(widget.states?.[key])}`}>
                    {v}
                    {extra && <span className="matrix__extra">{extra}</span>}
                  </div>
                );
              })
            )}
          </div>
          {widget.caption && <Caption>{widget.caption}</Caption>}
        </div>
      );
    }

    case "tree":
      return <TreeWidget widget={widget} />;

    case "graph":
      return <GraphWidget widget={widget} />;

    case "queue":
      return <QueueWidget widget={widget} />;

    case "ring":
      return <RingWidget widget={widget} />;

    case "buckets":
      return <BucketsWidget widget={widget} />;

    case "intervals":
      return <IntervalsWidget widget={widget} />;

    case "bits":
      return <BitsWidget widget={widget} />;

    case "table":
      return <TableWidget widget={widget} />;

    case "clause":
      return <ClauseWidget widget={widget} />;

    case "join":
      return <JoinWidget widget={widget} />;

    case "answer":
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="answer-widget">
            <span className="answer-widget__value">{widget.value}</span>
            {widget.sub && <span className="answer-widget__sub">{widget.sub}</span>}
          </div>
        </div>
      );

    case "calc":
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className={`calc ${widget.verdict ? `is-${widget.verdict}` : ""}`}>
            <div className="calc__expr">
              <span className="calc__operand calc__operand--left">{widget.left}</span>
              <span className="calc__sym">{widget.op}</span>
              <span className="calc__operand calc__operand--right">{widget.right}</span>
              <span className="calc__sym">=</span>
              <span key={widget.result} className="calc__result">
                {widget.result}
              </span>
            </div>
            {widget.verdictText && (
              <div key={widget.verdictText} className={`calc__verdict is-${widget.verdict ?? "none"}`}>
                {widget.verdict === "too-big" && <span aria-hidden="true">↑</span>}
                {widget.verdict === "too-small" && <span aria-hidden="true">↓</span>}
                {widget.verdict === "match" && <span aria-hidden="true">✓</span>}
                {widget.verdictText}
              </div>
            )}
          </div>
        </div>
      );

    case "frames": {
      const deepest = Math.max(1, widget.frames.length - 1);
      return (
        <div className="widget">
          {widget.label && <Label>{widget.label}</Label>}
          <div className="frames">
            {widget.frames.map((f, i) => (
              <div
                key={i}
                className={`frame is-${f.state ?? "waiting"}`}
                title={`${f.name}${f.args ? ` ${f.args}` : ""}${i === 0 ? " (running)" : ""}`}
              >
                <span
                  className="frame__bar"
                  style={{ height: 18 + (i / deepest) * 84 }}
                  aria-hidden="true"
                />
                <span className="frame__label">{f.args ?? f.name}</span>
              </div>
            ))}
            {!widget.frames.length && <div className="frame is-waiting">stack empty</div>}
          </div>
        </div>
      );
    }
  }
}

export function Stage({ widgets, sceneKey, hint }: { widgets: Widget[]; sceneKey: string; hint?: string }) {
  return (
    <div className="stage">
      <div className="stage__grid" aria-hidden="true" />
      <div className="stage__scene" key={sceneKey}>
        {widgets.map((w, i) => (
          <WidgetView key={`${i}-${w.kind}`} widget={w} />
        ))}
      </div>
      {hint && <div className="stage__hint">{hint}</div>}
    </div>
  );
}
