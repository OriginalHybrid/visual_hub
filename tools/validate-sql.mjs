#!/usr/bin/env node
/**
 * Validates the SQL section:
 *
 *   - every step's `check` query is executed against the sample data and its
 *     rows must equal the table drawn in that step's visualization;
 *   - every lesson's full query must return exactly the rows stored in
 *     `lesson.result`.
 *
 * Usage:
 *   node tools/validate-sql.mjs                 validate everything
 *   node tools/validate-sql.mjs --dump <id>     print actual rows for a lesson
 */
import { readdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sqlDir = path.join(root, "webapp", "src", "content", "sql");

const args = process.argv.slice(2);
const dumpId = args[0] === "--dump" ? args[1] : undefined;

/* ------------------------------------------------------------------ */
/* Load the sample data and every section file                         */
/* ------------------------------------------------------------------ */

const { sampleTables } = await import(pathToFileURL(path.join(sqlDir, "data.ts")).href);

const sectionFiles = readdirSync(sqlDir)
  .filter((f) => /^\d+.*\.ts$/.test(f))
  .sort();

const sections = [];
for (const file of sectionFiles) {
  const mod = await import(pathToFileURL(path.join(sqlDir, file)).href);
  for (const value of Object.values(mod)) {
    if (value && typeof value === "object" && Array.isArray(value.lessons)) sections.push(value);
  }
}

/* ------------------------------------------------------------------ */
/* Build an in-memory SQLite database from the sample tables           */
/* ------------------------------------------------------------------ */

const db = new DatabaseSync(":memory:");

// MySQL-compatible helpers used by some SQLZOO solutions.
db.function("CONCAT", { varargs: true }, (...parts) => (parts.some((p) => p == null) ? null : parts.join("")));
db.function("LEFT", (s, n) => (s == null ? null : String(s).slice(0, Number(n))));
db.function("LEN", (s) => (s == null ? null : String(s).length));

// MySQL's `/` is decimal division; SQLite's is integer division when both
// operands are integers. Declaring these columns REAL restores MySQL behavior.
const realColumns = {
  world: new Set(["area", "population", "gdp"]),
};

for (const t of sampleTables) {
  const types = realColumns[t.name] ?? new Set();
  // Give every column a sensible affinity, like a real schema would: numeric
  // columns become NUMERIC (so `id = '1012'` coerces like MySQL), text stays TEXT.
  const affinity = (c) => {
    if (types.has(c)) return "REAL";
    const values = t.rows.map((r) => r[t.columns.indexOf(c)]).filter((v) => v !== null);
    return values.length && values.every((v) => typeof v === "number") ? "NUMERIC" : "TEXT";
  };
  const defs = t.columns.map((c) => `"${c}" ${affinity(c)}`).join(", ");
  db.exec(`CREATE TABLE ${t.name} (${defs})`);
  const insert = db.prepare(`INSERT INTO ${t.name} VALUES (${t.columns.map(() => "?").join(", ")})`);
  for (const row of t.rows) insert.run(...row);
}

/* ------------------------------------------------------------------ */
/* Compare                                                             */
/* ------------------------------------------------------------------ */

const norm = (v) => {
  if (v === null || v === undefined) return null;
  if (typeof v === "number") return Number.isInteger(v) ? v : Math.round(v * 1e6) / 1e6;
  return v;
};

const normRows = (rows) => rows.map((r) => r.map(norm));

const sameRows = (a, b) => JSON.stringify(normRows(a)) === JSON.stringify(normRows(b));

const run = (sql) => db.prepare(sql).all().map((row) => Object.values(row));

const show = (rows) => {
  const text = JSON.stringify(normRows(rows));
  return text.length > 400 ? text.slice(0, 400) + "…" : text;
};

const tableWidgets = (visual) => visual.filter((w) => w && w.kind === "table");

/* ------------------------------------------------------------------ */
/* Validate                                                            */
/* ------------------------------------------------------------------ */

let lessons = 0;
let steps = 0;
let failures = 0;

for (const section of sections) {
  for (const lesson of section.lessons) {
    lessons += 1;
    const problems = [];

    const finalSql = lesson.checkQuery ?? lesson.query;
    try {
      const actual = run(finalSql);
      if (!sameRows(actual, lesson.result.rows)) {
        problems.push(`  final result\n    expected ${show(lesson.result.rows)}\n    actual   ${show(actual)}`);
      }
    } catch (error) {
      problems.push(`  final result: ${error.message}`);
    }

    lesson.steps.forEach((step, si) => {
      if (!step.check) return;
      steps += 1;
      const shown = tableWidgets(step.visual)[0];
      if (!shown) {
        problems.push(`  step ${si + 1} (${step.title}): check query but no table widget`);
        return;
      }
      try {
        const actual = run(step.check);
        if (dumpId === lesson.id) {
          console.log(`[${lesson.id}] step ${si + 1} ${step.title}`);
          console.log("  ", JSON.stringify(normRows(actual)));
        }
        if (!sameRows(actual, shown.rows)) {
          problems.push(
            `  step ${si + 1} (${step.title})\n    check    ${step.check}\n    expected ${show(shown.rows)}\n    actual   ${show(actual)}`
          );
        }
      } catch (error) {
        problems.push(`  step ${si + 1} (${step.title}): ${error.message}`);
      }
    });

    if (problems.length) {
      failures += 1;
      console.error(`✗ ${lesson.id} - ${lesson.title}`);
      for (const p of problems) console.error(p);
    }
  }
}

console.log(`\nSQL validation: ${lessons} lessons, ${steps} step checks, ${failures} failing lesson${failures === 1 ? "" : "s"}.`);
if (failures) process.exit(1);
