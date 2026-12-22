/**
 * Validates every authored lesson against the Lesson schema invariants.
 * Node 24 can import the .ts lesson files directly (type stripping).
 *
 *   node tools/validate-lessons.mjs
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "webapp", "src", "content", "lessons");

const VALID_WIDGETS = new Set(["array", "hash", "vars", "stack", "list", "bars", "matrix", "calc", "frames", "answer", "tree", "graph", "queue", "ring", "buckets", "intervals", "bits"]);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts");
const issues = [];
const slugWarnings = [];
const seen = new Map();

// Optional catalog cross-check: the slug in the filename should match the
// catalog entry for that question number (warns only - some files differ on purpose).
let metaByNum = new Map();
try {
  const { catalog } = await import(pathToFileURL(join(root, "webapp", "src", "content", "catalog.ts")).href);
  metaByNum = new Map(catalog.map((q) => [q.num, q]));
} catch {
  /* catalog not importable - skip the check */
}

let lessonCount = 0;
let approachCount = 0;
let stepCount = 0;

for (const file of files.sort()) {
  let mod;
  try {
    mod = await import(pathToFileURL(join(dir, file)).href);
  } catch (error) {
    issues.push(`${file}: failed to import (${error.message.split("\n")[0]})`);
    continue;
  }
  const lessons = Object.values(mod).filter(
    (v) => v && typeof v === "object" && typeof v.question === "number" && Array.isArray(v.approaches)
  );
  if (!lessons.length) {
    issues.push(`${file}: no Lesson export`);
    continue;
  }
  const prefix = Number(file.slice(0, 4));
  for (const lesson of lessons) {
    lessonCount++;
    if (lesson.question !== prefix) issues.push(`${file}: question ${lesson.question} != filename prefix ${prefix}`);
    const meta = metaByNum.get(lesson.question);
    const fileSlug = file.replace(/^\d+-/, "").replace(/\.ts$/, "");
    if (meta && meta.slug !== fileSlug) slugWarnings.push(`${file}: catalog slug for #${lesson.question} is "${meta.slug}"`);
    if (seen.has(lesson.question)) issues.push(`${file}: duplicate question ${lesson.question} (also ${seen.get(lesson.question)})`);
    seen.set(lesson.question, file);
    if (!lesson.statement?.trim()) issues.push(`${file}: empty statement`);
    if (!lesson.example?.input || !lesson.example?.output) issues.push(`${file}: missing example input/output`);
    if (lesson.approaches.length < 2) issues.push(`${file}: only ${lesson.approaches.length} approach(es)`);
    lesson.approaches.forEach((a, ai) => {
      approachCount++;
      const tag = `${file} [${a.id ?? ai}]`;
      if (!a.name || !a.time || !a.space) issues.push(`${tag}: missing name/time/space`);
      if (!Array.isArray(a.pseudocode) || !a.pseudocode.length) issues.push(`${tag}: empty pseudocode`);
      if (!a.code) issues.push(`${tag}: empty code`);
      const codeLines = (a.code ?? "").replace(/\n$/, "").split("\n").length;
      if ((a.steps?.length ?? 0) < 3) issues.push(`${tag}: only ${a.steps?.length ?? 0} steps`);
      a.steps?.forEach((s, si) => {
        stepCount++;
        const st = `${tag} step ${si + 1}`;
        if (!s.title?.trim()) issues.push(`${st}: empty title`);
        if (!s.body?.trim()) issues.push(`${st}: empty body`);
        if (s.pseudoLine != null && (s.pseudoLine < 1 || s.pseudoLine > a.pseudocode.length))
          issues.push(`${st}: pseudoLine ${s.pseudoLine} outside 1..${a.pseudocode.length}`);
        if (s.codeLine != null && (s.codeLine < 1 || s.codeLine > codeLines))
          issues.push(`${st}: codeLine ${s.codeLine} outside 1..${codeLines}`);
        if (!s.visual?.length) issues.push(`${st}: no visual widgets`);
        s.visual?.forEach((w, wi) => {
          const wt = `${st} widget ${wi + 1} (${w?.kind})`;
          if (!VALID_WIDGETS.has(w?.kind)) {
            issues.push(`${wt}: unknown kind`);
            return;
          }
          if ((w.kind === "array" || w.kind === "bars") && w.pointers) {
            for (const p of w.pointers)
              if (p.index < 0 || p.index >= w.values.length) issues.push(`${wt}: pointer ${p.name} index ${p.index} out of range`);
          }
          if (w.kind === "array") {
            for (const c of w.connectors ?? [])
              if (c.from < 0 || c.from >= w.values.length || c.to < 0 || c.to >= w.values.length)
                issues.push(`${wt}: connector ${c.from}->${c.to} out of range`);
            for (const k of Object.keys(w.states ?? {}))
              if (Number(k) < 0 || Number(k) >= w.values.length) issues.push(`${wt}: state index ${k} out of range`);
          }
          if (w.kind === "list" && w.pointers) {
            for (const p of w.pointers)
              if (p.index < 0 || p.index >= w.nodes.length) issues.push(`${wt}: pointer ${p.name} index ${p.index} out of range`);
          }
        });
      });
    });
  }
}

console.log(`checked ${files.length} files · ${lessonCount} lessons · ${approachCount} approaches · ${stepCount} steps`);
if (slugWarnings.length) {
  console.log(`\n${slugWarnings.length} slug warning(s) (filename slug differs from catalog - review):`);
  for (const warning of slugWarnings.slice(0, 40)) console.log(" ~ " + warning);
}
if (issues.length) {
  console.log(`\n${issues.length} issue(s):`);
  for (const issue of issues.slice(0, 80)) console.log(" - " + issue);
  if (issues.length > 80) console.log(` ... and ${issues.length - 80} more`);
  process.exitCode = 1;
} else {
  console.log("all lessons valid");
}
