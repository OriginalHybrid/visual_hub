#!/usr/bin/env node
/**
 * Validates the System Design mode:
 *
 *   - every content file parses against the Zod schema and passes the
 *     cross-reference checks (unknown kinds, dangling edges, unknown concepts …);
 *   - every system has nodes, every concept has a diagram and allowed visual;
 *   - generated/catalog.ts and generated/layouts.ts exist and are byte-for-byte
 *     what `tools/build-system-design.mjs` produces right now (freshness);
 *   - every system and concept diagram has a precomputed layout containing a
 *     position for each node, and the generated counts match the content;
 *   - the MIT licence and provenance README are present.
 *
 * Usage:
 *   node tools/validate-system-design.mjs
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { generateSystemDesign } from "./build-system-design.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const webapp = path.join(root, "webapp");
const contentDir = path.join(webapp, "src", "content", "system-design");
const generatedDir = path.join(contentDir, "generated");

const failures = [];
const fail = (message) => failures.push(message);

const rel = (file) => path.relative(root, file).replace(/\\/g, "/");

/* ------------------------------------------------------------------ */
/* 1. Parse, cross-reference and regenerate in memory                  */
/* ------------------------------------------------------------------ */

const generated = await generateSystemDesign();
for (const problem of generated.problems) fail(problem);

const summary = generated.summary;

/* ------------------------------------------------------------------ */
/* 2. Freshness of generated files                                     */
/* ------------------------------------------------------------------ */

const generatedFiles = [
  { name: "catalog.ts", expected: generated.catalogText, file: path.join(generatedDir, "catalog.ts") },
  { name: "layouts.ts", expected: generated.layoutsText, file: path.join(generatedDir, "layouts.ts") },
  {
    name: "system-loaders.ts",
    expected: generated.systemLoadersText,
    file: path.join(generatedDir, "system-loaders.ts"),
  },
];

for (const { name, expected, file } of generatedFiles) {
  if (!existsSync(file)) {
    fail(`${rel(file)} is missing — run \`node tools/build-system-design.mjs\``);
    continue;
  }
  if (expected && readFileSync(file, "utf8") !== expected) {
    fail(`${rel(file)} is stale — run \`node tools/build-system-design.mjs\``);
  }
}

/* ------------------------------------------------------------------ */
/* 3. Provenance files                                                 */
/* ------------------------------------------------------------------ */

const licenseFile = path.join(contentDir, "LICENSE");
if (!existsSync(licenseFile)) {
  fail(`${rel(licenseFile)} is missing (MIT notice must be retained)`);
} else {
  const text = readFileSync(licenseFile, "utf8");
  if (!/MIT License/i.test(text) || !/Permission is hereby granted/i.test(text)) {
    fail(`${rel(licenseFile)} does not look like the MIT licence text`);
  }
}

const readmeFile = path.join(contentDir, "README.md");
if (!existsSync(readmeFile)) {
  fail(`${rel(readmeFile)} is missing (provenance note)`);
} else {
  const text = readFileSync(readmeFile, "utf8");
  if (!text.includes("system-design-explainer")) fail(`${rel(readmeFile)} does not name the upstream repository`);
  if (!text.includes("b94027c")) fail(`${rel(readmeFile)} does not record the upstream commit`);
}

/* ------------------------------------------------------------------ */
/* 4. Layout coverage + generated counts consistency                   */
/* ------------------------------------------------------------------ */

if (summary) {
  const byUri = (file) => import(pathToFileURL(file).href);
  const { systemInputs } = await byUri(path.join(contentDir, "systems", "index.ts"));
  const { conceptInputs } = await byUri(path.join(contentDir, "concepts.ts"));
  const { conceptDiagrams } = await byUri(path.join(contentDir, "conceptDiagrams.ts"));

  const catalogFile = path.join(generatedDir, "catalog.ts");
  const layoutsFile = path.join(generatedDir, "layouts.ts");

  if (existsSync(catalogFile) && existsSync(layoutsFile)) {
    const catalog = await byUri(catalogFile);
    const { layouts } = await byUri(layoutsFile);

    const expect = (label, actual, wanted) => {
      if (actual !== wanted) fail(`generated metadata mismatch: ${label} is ${actual}, content has ${wanted}`);
    };

    expect("systemCatalog.length", catalog.systemCatalog?.length, summary.systems);
    expect("componentCatalog.length", catalog.componentCatalog?.length, summary.components);
    expect("conceptCatalog.length", catalog.conceptCatalog?.length, summary.concepts);
    const counts = catalog.systemCatalog ?? [];
    expect("nodes total", counts.reduce((n, s) => n + s.counts.nodes, 0), summary.nodes);
    expect("edges total", counts.reduce((n, s) => n + s.counts.edges, 0), summary.edges);
    expect("flows total", counts.reduce((n, s) => n + s.counts.flows, 0), summary.flows);
    expect("steps total", counts.reduce((n, s) => n + s.counts.steps, 0), summary.steps);
    expect("layouts total", Object.keys(layouts ?? {}).length, summary.layouts);
    expect("catalogStats.systems", catalog.catalogStats?.systems, summary.systems);
    expect("catalogStats.nodes", catalog.catalogStats?.nodes, summary.nodes);

    // Every system has a layout with a position for each node.
    for (const system of systemInputs) {
      const layout = layouts?.[system.slug];
      if (!layout) {
        fail(`layout missing for system "${system.slug}"`);
        continue;
      }
      for (const node of system.nodes ?? []) {
        const position = layout.positions?.[node.id];
        if (!position || typeof position[0] !== "number" || typeof position[1] !== "number") {
          fail(`layout for system "${system.slug}" has no position for node "${node.id}"`);
        }
      }
      if (!Array.isArray(layout.tierBoxes) || layout.tierBoxes.length === 0) {
        fail(`layout for system "${system.slug}" has no tier bands`);
      }
    }

    // Every concept has a diagram layout with a position for each node.
    for (const concept of conceptInputs) {
      const diagram = conceptDiagrams[concept.slug]?.diagram;
      if (!diagram) {
        fail(`concept "${concept.slug}" has no diagram in conceptDiagrams.ts`);
        continue;
      }
      const layout = layouts?.[`concept:${concept.slug}`];
      if (!layout) {
        fail(`layout missing for concept diagram "concept:${concept.slug}"`);
        continue;
      }
      for (const node of diagram.nodes ?? []) {
        if (!layout.positions?.[node.id]) {
          fail(`layout for concept "${concept.slug}" has no position for node "${node.id}"`);
        }
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

if (failures.length > 0) {
  console.error(`System Design validation failed with ${failures.length} problem(s):`);
  for (const problem of failures) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(
  `System Design content is valid: ${summary.systems} systems · ${summary.nodes} nodes · ` +
    `${summary.components} components · ${summary.concepts} concepts · ${summary.llds} LLD designs · ` +
    `${summary.layouts} layouts · ${summary.flows} flows · ${summary.conceptVisuals} interactive visuals.`,
);
console.log("Generated files are up to date; licence and provenance notes are present.");
