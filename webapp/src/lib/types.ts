export type Difficulty = "EASY" | "MEDIUM" | "HARD";

/** One row of the catalog generated from QUESTIONS.md. */
export interface QuestionMeta {
  num: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  /** Whether the reference repo has a Python solution for this problem. */
  hasSolution: boolean;
  time: string | null;
  space: string | null;
}

/* ------------------------------------------------------------------ */
/* Lesson model                                                        */
/* ------------------------------------------------------------------ */

export type CellState = "active" | "found" | "out" | "visited" | "compare" | "muted";

export interface Pointer {
  name: string;
  index: number;
  tone?: "accent" | "mint" | "muted";
}

export interface TreeNodeSpec {
  label: string;
  /** Index of the parent node in the same list (omit for the root). */
  parent?: number;
  side?: "L" | "R";
  state?: CellState;
  /** Small label under the node, e.g. a subtree sum. */
  tag?: string;
}

export type HashState = "active" | "found" | "new" | "muted";

export type Widget =
  | {
      kind: "array";
      label?: string;
      values: (string | number)[];
      states?: Record<number, CellState>;
      pointers?: Pointer[];
      window?: { from: number; to: number };
      /** Curved arrows connecting two indices, drawn above the cells. */
      connectors?: { from: number; to: number; label?: string; tone?: "accent" | "mint" | "amber" | "muted" }[];
      /** Render as character tiles (strings). */
      chars?: boolean;
      /** Override the small index label under each cell. */
      indexLabels?: (string | number)[];
      caption?: string;
    }
  | {
      kind: "hash";
      label?: string;
      entries: { key: string; value: string; state?: HashState }[];
      emptyHint?: string;
    }
  | {
      kind: "vars";
      label?: string;
      items: { name: string; value: string; state?: HashState }[];
    }
  | {
      kind: "stack";
      label?: string;
      items: { value: string; state?: CellState }[];
      topLabel?: string;
    }
  | {
      kind: "list";
      label?: string;
      nodes: (string | number)[];
      states?: Record<number, CellState>;
      pointers?: Pointer[];
      /** Draw a return arrow from the tail to this node index. */
      cycleTo?: number;
      /** Draw connecting arrows between the nodes (on by default). */
      arrows?: boolean;
      /** Show a prev-slot on every node (doubly linked list). */
      doubly?: boolean;
    }
  | {
      kind: "bars";
      label?: string;
      values: number[];
      states?: Record<number, CellState>;
      pointers?: Pointer[];
      /** Curved arrows connecting two bars, drawn above the plot. */
      connectors?: { from: number; to: number; label?: string; tone?: "accent" | "mint" | "amber" | "muted" }[];
      caption?: string;
    }
  | {
      kind: "matrix";
      label?: string;
      rows: (string | number)[][];
      states?: Record<string, CellState>;
      /** Extra text drawn inside a cell, keyed "row,col". */
      labels?: Record<string, string>;
      /** Arrows drawn between cells, e.g. DP dependencies. */
      arrows?: { from: string; to: string }[];
      caption?: string;
    }
  | {
      kind: "tree";
      label?: string;
      nodes: TreeNodeSpec[];
      layout?: "binary" | "tidy";
      pointers?: { name: string; node: number }[];
      caption?: string;
    }
  | {
      kind: "graph";
      label?: string;
      nodes: { id: string; label?: string; state?: CellState }[];
      edges: { from: string; to: string; label?: string; directed?: boolean; state?: CellState }[];
      caption?: string;
    }
  | {
      kind: "queue";
      label?: string;
      items: { value: string; state?: CellState }[];
      frontLabel?: string;
      backLabel?: string;
    }
  | {
      kind: "ring";
      label?: string;
      items: { value: string; state?: CellState }[];
      pointers?: Pointer[];
      caption?: string;
    }
  | {
      kind: "buckets";
      label?: string;
      buckets: { label: string; items: { value: string; state?: HashState }[] }[];
    }
  | {
      kind: "intervals";
      label?: string;
      rows: { label?: string; start: number; end: number; state?: CellState }[];
      markers?: number[];
      caption?: string;
    }
  | {
      kind: "bits";
      label?: string;
      bits: (0 | 1)[];
      /** Draw a wider gap every `group` bits. */
      group?: number;
      states?: Record<number, CellState>;
      caption?: string;
    }
  | {
      /** A live arithmetic line: left op right = result, with an optional verdict. */
      kind: "calc";
      label?: string;
      left: string;
      op: string;
      right: string;
      result: string;
      verdict?: "too-big" | "too-small" | "match";
      verdictText?: string;
    }
  | {
      /** A call stack for recursion: index 0 is the top (current) frame. */
      kind: "frames";
      label?: string;
      frames: { name: string; args?: string; state?: "active" | "returning" | "done" | "waiting" }[];
    }
  | {
      kind: "answer";
      label?: string;
      value: string;
      sub?: string;
    }
  /* ------------------------------------------------------------------ */
  /* SQL widgets                                                         */
  /* ------------------------------------------------------------------ */
  | {
      /** A source table or intermediate result set. */
      kind: "table";
      label?: string;
      columns: string[];
      rows: (string | number | null)[][];
      /** Per-row state (active row, filtered-out row, kept row, ...). */
      rowStates?: Record<number, CellState>;
      /** Per-cell state, keyed "row,col". */
      cellStates?: Record<string, CellState>;
      /** Columns to emphasize (0-based). */
      highlightColumns?: number[];
      caption?: string;
      emptyHint?: string;
    }
  | {
      /** The clause pipeline: FROM -> ... -> ORDER BY, with the current one lit. */
      kind: "clause";
      label?: string;
      clauses: { name: string; detail?: string; state?: "done" | "active" | "pending" | "skipped" }[];
    }
  | {
      /** Two tables and the rows that match across them. */
      kind: "join";
      label?: string;
      left: { title: string; rows: string[] };
      right: { title: string; rows: string[] };
      matches: { left: number; right: number; label?: string }[];
      /** Rows that survive only in a LEFT / RIGHT join. */
      unmatchedLeft?: number[];
      unmatchedRight?: number[];
      caption?: string;
    };

export interface Note {
  kind: "notice" | "tip" | "warn";
  title: string;
  text: string;
}

export interface Step {
  title: string;
  body: string;
  /** 1-based line in the approach pseudocode. */
  pseudoLine?: number;
  /** 1-based line in the approach Python code. */
  codeLine?: number;
  note?: Note;
  visual: Widget[];
}

export interface Approach {
  id: string;
  /** "Brute force", "Greedy", "Hash map", ... */
  name: string;
  tagline: string;
  time: string;
  space: string;
  pseudocode: string[];
  code: string;
  steps: Step[];
}

export interface Lesson {
  question: number;
  statement: string;
  example: { input: string; output: string; explanation?: string };
  tags: string[];
  approaches: Approach[];
}
