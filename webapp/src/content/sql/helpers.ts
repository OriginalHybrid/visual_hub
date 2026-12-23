import type { CellState } from "../../lib/types.ts";
import type { SqlClause, SqlTableData, SqlValue } from "../../lib/sql-types.ts";

/** The order the SQL engine evaluates clauses in. */
const order: SqlClause[] = ["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT", "WINDOW", "ORDER BY", "LIMIT"];

/**
 * Authoring helpers shared by every SQL section file.
 *
 * They keep lessons honest by construction: source tables come straight from
 * data.ts, and row highlighting is computed from the real rows with a
 * predicate instead of hand-copied indexes.
 */

/** A table widget built from one of the sample tables. */
export function sourceTable(
  t: SqlTableData,
  opts: { label?: string; rowStates?: Record<number, CellState>; highlightColumns?: number[]; caption?: string } = {}
) {
  return {
    kind: "table" as const,
    label: opts.label ?? t.name,
    columns: t.columns,
    rows: t.rows,
    rowStates: opts.rowStates,
    highlightColumns: opts.highlightColumns,
    caption: opts.caption,
  };
}

/**
 * Row states for a `sourceTable`: rows accepted by `keep` stay lit,
 * everything else is dimmed and struck through.
 */
export function keepStates(
  t: SqlTableData,
  keep: (row: SqlValue[]) => boolean,
  state: CellState = "active"
): Record<number, CellState> {
  const states: Record<number, CellState> = {};
  t.rows.forEach((row, i) => {
    states[i] = keep(row) ? state : "out";
  });
  return states;
}

/** Column indexes by name, e.g. cols(world, "name", "population") -> [0, 3]. */
export function cols(t: SqlTableData, ...names: string[]): number[] {
  return names.map((n) => {
    const i = t.columns.indexOf(n);
    if (i < 0) throw new Error(`column ${n} missing from ${t.name}`);
    return i;
  });
}

/** Project a sample table down to a few columns (the FROM step's honest subset). */
export function project(t: SqlTableData, ...names: string[]) {
  const idx = cols(t, ...names);
  return {
    columns: names,
    rows: t.rows.map((r) => idx.map((i) => r[i])) as SqlValue[][],
  };
}

/** A result-set table widget. */
export function table(
  columns: string[],
  rows: SqlValue[][],
  opts: { label?: string; rowStates?: Record<number, CellState>; highlightColumns?: number[]; caption?: string } = {}
) {
  return {
    kind: "table" as const,
    label: opts.label,
    columns,
    rows,
    rowStates: opts.rowStates,
    highlightColumns: opts.highlightColumns,
    caption: opts.caption,
  };
}

/** The clause pipeline widget with `active` lit and earlier clauses marked done. */
export function pipeline(present: SqlClause[], active: SqlClause, details: Partial<Record<SqlClause, string>> = {}) {
  const list = order.filter((c) => present.includes(c));
  const ai = list.indexOf(active);
  return {
    kind: "clause" as const,
    clauses: list.map((c, i) => ({
      name: c,
      detail: details[c],
      state: i < ai ? ("done" as const) : i === ai ? ("active" as const) : ("pending" as const),
    })),
  };
}

/** A join diagram widget. */
export function joinDiagram(
  left: { title: string; rows: string[] },
  right: { title: string; rows: string[] },
  matches: { left: number; right: number; label?: string }[],
  opts: { label?: string; unmatchedLeft?: number[]; unmatchedRight?: number[]; caption?: string } = {}
) {
  return {
    kind: "join" as const,
    label: opts.label,
    left,
    right,
    matches,
    unmatchedLeft: opts.unmatchedLeft,
    unmatchedRight: opts.unmatchedRight,
    caption: opts.caption,
  };
}

/** Render a cell the way the table widget does, for compact expected values. */
export function nulls(n: number): SqlValue[] {
  return Array.from({ length: n }, () => null);
}
