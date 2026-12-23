import type { Note, Widget } from "./types";

/**
 * The logical order SQL evaluates a query in - not the order it is written.
 * Steps use this to say which clause they are tracing.
 */
export type SqlClause = "FROM" | "JOIN" | "WHERE" | "GROUP BY" | "HAVING" | "SELECT" | "WINDOW" | "ORDER BY" | "LIMIT";

export const clauseOrder: SqlClause[] = ["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT", "WINDOW", "ORDER BY", "LIMIT"];

/** One sample table shipped with the SQL section. */
export interface SqlTableData {
  name: string;
  columns: string[];
  rows: (string | number | null)[][];
}

/** A cell of a result set: NULL is rendered as a muted badge. */
export type SqlValue = string | number | null;

export interface SqlStep {
  title: string;
  body: string;
  /** Which clause this step is tracing. */
  clause?: SqlClause;
  /** 0-based line in the lesson's query, highlighted in the SQL panel. */
  line?: number;
  note?: Note;
  /**
   * SQL that reproduces the table shown in this step against the sample data.
   * `tools/validate-sql.mjs` executes it and compares the rows - so the
   * visualization can never drift from what the query really returns.
   */
  check?: string;
  visual: Widget[];
}

export interface SqlResult {
  columns: string[];
  rows: SqlValue[][];
}

export interface SqlLesson {
  /** Stable id within the section, e.g. "select-basics-1". */
  id: string;
  /** 1-based number within the section. */
  num: number;
  title: string;
  /** The SQLZOO task, restated. */
  prompt: string;
  /** The solution query, one clause per line where possible. */
  query: string;
  /**
   * SQLite-dialect equivalent used only by the validator when the displayed
   * query uses syntax SQLite lacks (e.g. `> ALL (SELECT ...)`).
   */
  checkQuery?: string;
  /** Sample tables this query reads. */
  tables: string[];
  steps: SqlStep[];
  /** The final answer, checked against the full query by the validator. */
  result: SqlResult;
}

export interface SqlSection {
  slug: string;
  title: string;
  blurb: string;
  /** Link to the matching SQLZOO tutorial page. */
  source: string;
  lessons: SqlLesson[];
}
