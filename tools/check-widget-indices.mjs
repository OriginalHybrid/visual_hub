/**
 * Fast widget-index checker: reports every pointer/state/matrix key that
 * references an index outside its widget's data. Complements validate-lessons.mjs.
 *
 *   node tools/check-widget-indices.mjs [file-substring ...]
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "webapp", "src", "content", "lessons");
const filters = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts" && (!filters.length || filters.some((x) => f.includes(x))));

let issues = 0;
for (const file of files) {
  let mod;
  try {
    mod = await import(pathToFileURL(join(dir, file)).href);
  } catch (error) {
    console.log(`${file}: import failed (${String(error.message).split("\n")[0]})`);
    issues++;
    continue;
  }
  for (const lesson of Object.values(mod)) {
    if (!lesson || !Array.isArray(lesson.approaches)) continue;
    for (const approach of lesson.approaches) {
      approach.steps?.forEach((step, si) => {
        step.visual?.forEach((w, wi) => {
          const bad = [];
          if (w.kind === "array" || w.kind === "bars") {
            for (const p of w.pointers ?? [])
              if (p.index < 0 || p.index >= w.values.length) bad.push(`pointer ${p.name} @ ${p.index} (n=${w.values.length})`);
            for (const k of Object.keys(w.states ?? {}))
              if (Number(k) < 0 || Number(k) >= w.values.length) bad.push(`state ${k} (n=${w.values.length})`);
            for (const c of w.connectors ?? [])
              if (c.from < 0 || c.from >= w.values.length || c.to < 0 || c.to >= w.values.length)
                bad.push(`connector ${c.from}->${c.to} (n=${w.values.length})`);
            if (w.window && (w.window.from < 0 || w.window.to >= w.values.length)) bad.push(`window ${w.window.from}..${w.window.to}`);
          }
          if (w.kind === "list") {
            for (const p of w.pointers ?? [])
              if (p.index < 0 || p.index >= w.nodes.length) bad.push(`pointer ${p.name} @ ${p.index} (n=${w.nodes.length})`);
            for (const k of Object.keys(w.states ?? {}))
              if (Number(k) < 0 || Number(k) >= w.nodes.length) bad.push(`state ${k} (n=${w.nodes.length})`);
          }
          if (w.kind === "tree") {
            w.nodes.forEach((node, i) => {
              if (node.parent != null && (node.parent < 0 || node.parent >= w.nodes.length)) bad.push(`node ${i} parent ${node.parent}`);
            });
            for (const p of w.pointers ?? [])
              if (p.node < 0 || p.node >= w.nodes.length) bad.push(`pointer ${p.name} @ node ${p.node}`);
          }
          if (w.kind === "graph") {
            const ids = new Set(w.nodes.map((node) => node.id));
            if (ids.size !== w.nodes.length) bad.push("duplicate node ids");
            for (const e of w.edges)
              if (!ids.has(e.from) || !ids.has(e.to)) bad.push(`edge ${e.from}->${e.to} has an unknown node`);
          }
          if (w.kind === "ring") {
            for (const p of w.pointers ?? [])
              if (p.index < 0 || p.index >= w.items.length) bad.push(`pointer ${p.name} @ ${p.index} (n=${w.items.length})`);
            for (const k of Object.keys(w.states ?? {}))
              if (Number(k) < 0 || Number(k) >= w.items.length) bad.push(`state ${k} (n=${w.items.length})`);
          }
          if (w.kind === "bits") {
            for (const k of Object.keys(w.states ?? {}))
              if (Number(k) < 0 || Number(k) >= w.bits.length) bad.push(`state ${k} (n=${w.bits.length})`);
          }
          if (w.kind === "matrix") {
            for (const k of Object.keys(w.states ?? {})) {
              const [r, c] = k.split(",").map(Number);
              if (!w.rows[r] || c < 0 || c >= w.rows[r].length) bad.push(`matrix state ${k}`);
            }
          }
          if (w.kind === "stack") {
            // stacks have no indices - nothing to check
          }
          if (bad.length) {
            issues += bad.length;
            console.log(`${file} [${approach.id}] step ${si + 1} "${step.title}" widget ${wi + 1} (${w.kind}): ${bad.join(", ")}`);
          }
        });
      });
    }
  }
}
console.log(issues ? `\n${issues} index issue(s)` : `no index issues in ${files.length} file(s)`);
