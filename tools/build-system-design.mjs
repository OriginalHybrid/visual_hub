#!/usr/bin/env node
/**
 * Builds the generated metadata for System Design mode:
 *
 *   webapp/src/content/system-design/generated/catalog.ts   hub/sidebar/search metadata + sketches + usage maps
 *   webapp/src/content/system-design/generated/layouts.ts   precomputed ELK layouts for 36 systems + 27 concept diagrams
 *
 * Content files stay the single source of truth. Run this after any content edit:
 *
 *   node tools/build-system-design.mjs
 *
 * `tools/validate-system-design.mjs` imports `generateSystemDesign` from this file to
 * check that the committed generated files are fresh.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const webapp = path.join(root, "webapp");
const contentDir = path.join(webapp, "src", "content", "system-design");
const generatedDir = path.join(contentDir, "generated");
const libDir = path.join(webapp, "src", "lib");

const requireFromWebapp = createRequire(path.join(webapp, "package.json"));

/* ------------------------------------------------------------------ */
/* Layout constants (mirrors the reference lib/layout.ts)              */
/* ------------------------------------------------------------------ */

const NODE_WIDTH = 200;
const NODE_HEIGHT = 84;
const TIER_PADDING = 16;
const TIER_HEADER = 24;
const LAYER_SPACING = 36;
const BAND_SPACING = 12;
/** Extra vertical room inserted wherever one tier band ends and the next begins. */
const BAND_GAP = 2 * TIER_PADDING + TIER_HEADER + BAND_SPACING - LAYER_SPACING;

const importTs = (file) => import(pathToFileURL(file).href);

/* ------------------------------------------------------------------ */
/* Sketch (mirrors the reference lib/sketch.ts)                        */
/* ------------------------------------------------------------------ */

const MAX_LABEL = 12;

function shortLabel(label) {
  const trimmed = label.replace(/\s+(service|servers?|cluster)$/i, "");
  return trimmed.length > MAX_LABEL ? `${trimmed.slice(0, MAX_LABEL - 1).replace(/[\s/&(,-]+$/, "")}…` : trimmed;
}

/** A five-box thumbnail: entry → hub → two branches → shared or single sink. */
export function buildSketch(system) {
  const labelOf = new Map(system.nodes.map((n) => [n.id, n.label]));
  const out = new Map();
  for (const e of system.edges) {
    if (e.from === e.to || !labelOf.has(e.from) || !labelOf.has(e.to)) continue;
    const targets = out.get(e.from) ?? [];
    if (!targets.includes(e.to)) targets.push(e.to);
    out.set(e.from, targets);
  }
  const connected = (a, b) => out.get(a)?.includes(b) || out.get(b)?.includes(a);

  // Walk edges in walkthrough order first, so the sketch follows the main request path.
  const byId = new Map(system.edges.map((e) => [e.id, e]));
  const ordered = [
    ...system.flows.flatMap((f) => f.steps.flatMap((s) => byId.get(s.edge) ?? [])),
    ...system.edges,
  ];

  let best = null;
  for (const { from, to: hub } of ordered) {
    const branches = (out.get(hub) ?? []).filter((id) => id !== from);
    if (from === hub || branches.length < 2) continue;
    for (let i = 0; i < branches.length && (best?.score ?? 0) < 2; i++) {
      for (let j = i + 1; j < branches.length; j++) {
        const [a, b] = [branches[i], branches[j]];
        const taken = new Set([from, hub, a, b]);
        const sinks = system.nodes.map((n) => n.id).filter((id) => !taken.has(id));
        const shared = sinks.find((id) => connected(a, id) && connected(b, id));
        const single = shared ?? sinks.find((id) => connected(a, id) || connected(b, id));
        const score = shared ? 2 : single ? 1 : 0;
        if (!best || score > best.score) best = { ids: [from, hub, a, b, single ?? null], score };
        if (score === 2) break;
      }
    }
    if (best?.score === 2) break;
  }

  if (!best) {
    // No fan-out anywhere: show the first hops as a straight line.
    const chain = [];
    for (const e of ordered) {
      if (chain.length === 0) chain.push(e.from, e.to);
      else if (e.from === chain[chain.length - 1] && !chain.includes(e.to)) chain.push(e.to);
      if (chain.length === 2) break;
    }
    if (chain.length === 0) chain.push(system.nodes[0].id);
    return {
      labels: [chain[0], chain[1] ?? null, null, null, null].map((id) => (id ? shortLabel(labelOf.get(id)) : null)),
      links: chain.length > 1 ? ["0-1"] : [],
    };
  }

  const [, , a, b, sink] = best.ids;
  const links = ["0-1", "1-2", "1-3"];
  if (sink && connected(a, sink)) links.push("2-4");
  if (sink && connected(b, sink)) links.push("3-4");
  return { labels: best.ids.map((id) => (id ? shortLabel(labelOf.get(id)) : null)), links };
}

/* ------------------------------------------------------------------ */
/* Cross-reference validation (mirrors the reference lib/validate.ts)  */
/* ------------------------------------------------------------------ */

/** Cross-reference checks the schemas can't express. Returns human-readable problems. */
export function validateContent(components, systems, concepts) {
  const problems = [];
  const kindIds = new Set();
  const conceptSlugs = new Set();

  for (const c of concepts) {
    if (conceptSlugs.has(c.slug)) problems.push(`concept "${c.slug}" is defined twice`);
    conceptSlugs.add(c.slug);
  }
  for (const c of concepts) {
    for (const r of c.related) {
      if (!conceptSlugs.has(r)) problems.push(`concept "${c.slug}" links to unknown concept "${r}"`);
    }
  }

  for (const c of components) {
    if (kindIds.has(c.id)) problems.push(`component "${c.id}" is defined twice`);
    kindIds.add(c.id);
    if (c.category !== "client" && Object.keys(c.providers).length === 0 && c.thirdParty.length === 0) {
      problems.push(`component "${c.id}" has no provider or third-party options`);
    }
    for (const r of c.concepts) {
      if (!conceptSlugs.has(r)) problems.push(`component "${c.id}" links to unknown concept "${r}"`);
    }
  }

  const slugs = new Set();
  for (const s of systems) {
    const at = `system "${s.slug}"`;
    if (slugs.has(s.slug)) problems.push(`${at} is defined twice`);
    slugs.add(s.slug);
    for (const r of s.concepts) {
      if (!conceptSlugs.has(r)) problems.push(`${at} links to unknown concept "${r}"`);
    }

    const nodeIds = checkGraph(at, s.nodes, s.edges, s.flows, kindIds, problems);

    const apiIds = new Set(s.apis.map((api) => `${api.method} ${api.path}`));
    for (const flow of s.flows) {
      for (const step of flow.steps) {
        if (step.api && !apiIds.has(step.api)) {
          problems.push(`${at}: flow "${flow.id}" references unknown API "${step.api}"`);
        }
      }
    }

    for (const b of s.bottlenecks) {
      for (const id of b.nodes) {
        if (!nodeIds.has(id)) problems.push(`${at}: bottleneck "${b.problem}" references unknown node "${id}"`);
      }
    }
  }

  for (const c of concepts) {
    if (c.diagram) checkGraph(`concept "${c.slug}" diagram`, c.diagram.nodes, c.diagram.edges, c.diagram.flows, kindIds, problems);
  }

  return { problems, kindIds, conceptSlugs };
}

/** Cross-reference checks for low-level designs. */
function validateLlds(llds, conceptSlugs, problems) {
  const slugs = new Set();
  for (const lld of llds) {
    const at = `lld "${lld.slug}"`;
    if (slugs.has(lld.slug)) problems.push(`${at} is defined twice`);
    slugs.add(lld.slug);

    for (const concept of lld.concepts) {
      if (!conceptSlugs.has(concept)) problems.push(`${at} links to unknown concept "${concept}"`);
    }

    const entityIds = new Set();
    for (const entity of lld.entities) {
      if (entityIds.has(entity.id)) problems.push(`${at}: entity "${entity.id}" is defined twice`);
      entityIds.add(entity.id);
    }
    for (const entity of lld.entities) {
      for (const relationship of entity.relationships) {
        if (!entityIds.has(relationship.to)) {
          problems.push(`${at}: entity "${entity.id}" relates to unknown entity "${relationship.to}"`);
        }
      }
    }

    if (lld.stateMachine) {
      const stateIds = new Set(lld.stateMachine.states.map((state) => state.id));
      if (!stateIds.has(lld.stateMachine.initial)) {
        problems.push(`${at}: initial state "${lld.stateMachine.initial}" is not defined`);
      }
      for (const transition of lld.stateMachine.transitions) {
        if (!stateIds.has(transition.from)) {
          problems.push(`${at}: transition starts at unknown state "${transition.from}"`);
        }
        if (!stateIds.has(transition.to)) {
          problems.push(`${at}: transition ends at unknown state "${transition.to}"`);
        }
      }
    }

    for (const sequence of lld.sequences) {
      for (const step of sequence.steps) {
        if (!entityIds.has(step.from)) {
          problems.push(`${at}: sequence "${sequence.id}" has unknown sender "${step.from}"`);
        }
        if (!entityIds.has(step.to)) {
          problems.push(`${at}: sequence "${sequence.id}" has unknown receiver "${step.to}"`);
        }
      }
    }
  }
}

/** Shared structural checks for any diagram: unique ids, known kinds, edges and flow steps that resolve. */
function checkGraph(at, nodes, edges, flows, kindIds, problems) {
  const nodeIds = new Set();
  for (const n of nodes) {
    if (nodeIds.has(n.id)) problems.push(`${at}: node "${n.id}" is defined twice`);
    nodeIds.add(n.id);
    if (!kindIds.has(n.kind)) problems.push(`${at}: node "${n.id}" uses unknown kind "${n.kind}"`);
  }

  const edgeIds = new Set();
  for (const e of edges) {
    if (edgeIds.has(e.id)) problems.push(`${at}: edge "${e.id}" is defined twice`);
    edgeIds.add(e.id);
    if (!nodeIds.has(e.from)) problems.push(`${at}: edge "${e.id}" starts at unknown node "${e.from}"`);
    if (!nodeIds.has(e.to)) problems.push(`${at}: edge "${e.id}" ends at unknown node "${e.to}"`);
  }

  for (const f of flows) {
    for (const step of f.steps) {
      if (!edgeIds.has(step.edge)) problems.push(`${at}: flow "${f.id}" references unknown edge "${step.edge}"`);
    }
  }
  return nodeIds;
}

/* ------------------------------------------------------------------ */
/* ELK layout (mirrors the reference lib/layout.ts)                    */
/* ------------------------------------------------------------------ */

async function createLayoutEngine({ tiers, tierOf, getComponentKind }) {
  const elkUrl = pathToFileURL(requireFromWebapp.resolve("elkjs/lib/elk.bundled.js")).href;
  const { default: ELK } = await import(elkUrl);
  const elk = new ELK();
  const tierIndex = new Map(tiers.map((t, i) => [t.id, i]));

  return async function layoutSystem(system) {
    const nodeTier = new Map(system.nodes.map((n) => [n.id, tierOf(getComponentKind(n.kind)?.category)]));

    const graph = await elk.layout({
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": "DOWN",
        "elk.partitioning.activate": "true",
        "elk.spacing.nodeNode": "24",
        // Tight spacing inside a tier; band headers are inserted afterwards.
        "elk.layered.spacing.nodeNodeBetweenLayers": String(LAYER_SPACING),
        "elk.layered.nodePlacement.strategy": "BRANDES_KOEPF",
        "elk.layered.crossingMinimization.strategy": "LAYER_SWEEP",
      },
      children: system.nodes.map((n) => ({
        id: n.id,
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        layoutOptions: { "elk.partitioning.partition": String(tierIndex.get(nodeTier.get(n.id))) },
      })),
      edges: system.edges.map((e) => ({ id: e.id, sources: [e.from], targets: [e.to] })),
    });

    // Partitions keep tiers in order, so pushing each tier down by its rank
    // among the tiers present opens a gap for band padding and headers.
    const presentTiers = tiers.filter((t) => system.nodes.some((n) => nodeTier.get(n.id) === t.id));
    const bandRank = new Map(presentTiers.map((t, i) => [t.id, i]));

    const positions = {};
    for (const child of graph.children ?? []) {
      const rank = bandRank.get(nodeTier.get(child.id)) ?? 0;
      positions[child.id] = [Math.round(child.x ?? 0), Math.round((child.y ?? 0) + rank * BAND_GAP)];
    }

    const xs = Object.values(positions).map((p) => p[0]);
    const left = Math.round(Math.min(...xs) - TIER_PADDING);
    const right = Math.round(Math.max(...xs) + NODE_WIDTH + TIER_PADDING);

    const tierBoxes = tiers.flatMap((tier) => {
      const ys = system.nodes
        .filter((n) => nodeTier.get(n.id) === tier.id)
        .map((n) => positions[n.id][1]);
      if (ys.length === 0) return [];
      const top = Math.round(Math.min(...ys) - TIER_PADDING - TIER_HEADER);
      const bottom = Math.round(Math.max(...ys) + NODE_HEIGHT + TIER_PADDING);
      return [{ id: tier.id, label: tier.label, x: left, y: top, width: right - left, height: bottom - top }];
    });

    return { positions, tierBoxes };
  };
}

/* ------------------------------------------------------------------ */
/* Main generator                                                      */
/* ------------------------------------------------------------------ */

/**
 * Loads, parses, validates and lays out everything in memory.
 * Returns the generated file contents plus any problems (never writes).
 */
export async function generateSystemDesign() {
  const constants = await importTs(path.join(libDir, "sd-constants.ts"));
  const schema = await importTs(path.join(libDir, "sd-types.ts"));
  const { providers } = await importTs(path.join(contentDir, "providers.ts"));
  const { componentCatalogue } = await importTs(path.join(contentDir, "components.ts"));
  const { conceptFamilyBySlug, conceptInputs } = await importTs(path.join(contentDir, "concepts.ts"));
  const { conceptDiagrams } = await importTs(path.join(contentDir, "conceptDiagrams.ts"));
  const { systemInputs } = await importTs(path.join(contentDir, "systems", "index.ts"));
  const { lldInputs } = await importTs(path.join(contentDir, "lld", "index.ts"));

  const problems = [];

  const parseAll = (label, schemaObj, inputs) => {
    const out = [];
    inputs.forEach((input, i) => {
      const result = schemaObj.safeParse(input);
      if (result.success) out.push(result.data);
      else {
        const id = input?.slug ?? input?.id ?? `#${i}`;
        for (const issue of result.error.issues) {
          problems.push(`${label} "${id}": ${issue.path.join(".") || "(root)"} — ${issue.message}`);
        }
      }
    });
    return out;
  };

  const components = parseAll("component", schema.componentKindSchema, componentCatalogue);
  const systems = parseAll("system", schema.systemSchema, systemInputs);
  const conceptsRaw = parseAll(
    "concept",
    schema.conceptSchema,
    conceptInputs.map((c) => ({ ...c, family: conceptFamilyBySlug[c.slug], ...conceptDiagrams[c.slug] })),
  );
  const concepts = [...conceptsRaw].sort((a, b) => a.name.localeCompare(b.name));
  const llds = parseAll("lld", schema.lldSchema, lldInputs);

  const cross = validateContent(components, systems, concepts);
  problems.push(...cross.problems);
  validateLlds(llds, cross.conceptSlugs, problems);
  if (llds.length !== constants.SD_LLD_COUNT) {
    problems.push(`SD_LLD_COUNT is ${constants.SD_LLD_COUNT}, but the content has ${llds.length} LLD designs`);
  }

  // Extra project checks (plan §4.7)
  for (const s of systems) {
    if (s.nodes.length === 0) problems.push(`system "${s.slug}" has no nodes`);
  }
  for (const c of conceptsRaw) {
    if (!c.diagram) problems.push(`concept "${c.slug}" has no diagram`);
  }
  const visualIds = new Set(constants.conceptVisuals);
  for (const c of concepts) {
    if (c.visual && !visualIds.has(c.visual)) problems.push(`concept "${c.slug}" uses unknown visual "${c.visual}"`);
  }

  const componentsById = new Map(components.map((c) => [c.id, c]));
  const getComponentKind = (id) => componentsById.get(id);
  const conceptBySlug = new Map(concepts.map((c) => [c.slug, c]));

  if (problems.length > 0) {
    return { problems, catalogText: "", layoutsText: "", summary: null };
  }

  /* ---------------- layouts ---------------- */

  const layoutSystem = await createLayoutEngine({
    tiers: constants.tiers,
    tierOf: constants.tierOf,
    getComponentKind,
  });

  const conceptDiagramSystem = (concept) => ({
    slug: `concept-${concept.slug}`,
    nodes: concept.diagram.nodes,
    edges: concept.diagram.edges,
  });

  const layouts = {};
  for (const s of systems) layouts[s.slug] = await layoutSystem(s);
  for (const c of concepts) layouts[`concept:${c.slug}`] = await layoutSystem(conceptDiagramSystem(c));

  /* ---------------- catalog ---------------- */

  const uiTabs = (s) => {
    const tabs = ["overview"];
    if (s.apis.length > 0) tabs.push("apis");
    if (s.estimates.length > 0) tabs.push("capacity");
    if (s.dataModel.length > 0) tabs.push("data");
    if (s.flows.length > 0) tabs.push("flows");
    if (s.bottlenecks.length + s.scaling.length > 0) tabs.push("reliability");
    return tabs;
  };

  const systemKeywords = (s) => {
    const parts = [
      s.description,
      constants.systemCategoryLabels[s.category],
      constants.difficultyLabels[s.difficulty],
      ...s.concepts.map((slug) => conceptBySlug.get(slug)?.name ?? slug),
      ...[...new Set(s.nodes.map((n) => getComponentKind(n.kind)?.name ?? n.kind))],
      ...s.nodes.map((n) => n.label),
    ];
    for (const n of s.nodes) {
      const kind = getComponentKind(n.kind);
      if (!kind) continue;
      for (const options of Object.values(kind.providers)) {
        for (const option of options ?? []) parts.push(option.name);
      }
      for (const option of kind.thirdParty) parts.push(option.name);
      for (const override of Object.values(n.overrides ?? {})) parts.push(override);
    }
    return [...new Set(parts)].join(" ");
  };

  const systemCatalog = systems.map((s) => ({
    slug: s.slug,
    name: s.name,
    tagline: s.tagline,
    category: s.category,
    difficulty: s.difficulty,
    concepts: s.concepts,
    counts: {
      nodes: s.nodes.length,
      edges: s.edges.length,
      flows: s.flows.length,
      steps: s.flows.reduce((n, f) => n + f.steps.length, 0),
      apis: s.apis.length,
      estimates: s.estimates.length,
      data: s.dataModel.length,
      bottlenecks: s.bottlenecks.length,
    },
    tabs: uiTabs(s),
    sketch: buildSketch(s),
    keywords: systemKeywords(s),
  }));

  const componentUsageMap = new Map();
  for (const s of systems) {
    for (const n of s.nodes) {
      const list = componentUsageMap.get(n.kind) ?? [];
      let entry = list.find((u) => u.slug === s.slug);
      if (!entry) {
        entry = { slug: s.slug, name: s.name, nodes: [] };
        list.push(entry);
      }
      entry.nodes.push({ id: n.id, label: n.label, role: n.role });
      componentUsageMap.set(n.kind, list);
    }
  }

  const componentUsages = {};
  for (const c of components) componentUsages[c.id] = componentUsageMap.get(c.id) ?? [];

  const conceptSystems = {};
  for (const c of concepts) {
    conceptSystems[c.slug] = systems.filter((s) => s.concepts.includes(c.slug)).map((s) => s.slug);
  }

  const optionCount = (c) => {
    const providerOptions = Object.values(c.providers).reduce((n, list) => n + (list?.length ?? 0), 0);
    return providerOptions + c.thirdParty.length;
  };

  const componentCatalog = components.map((c) => ({
    id: c.id,
    name: c.name,
    category: c.category,
    what: c.what,
    optionCount: optionCount(c),
    usedIn: (componentUsages[c.id] ?? []).length,
  }));

  const conceptCatalog = concepts.map((c) => ({
    slug: c.slug,
    name: c.name,
    summary: c.summary,
    family: c.family,
    ...(c.visual ? { visual: c.visual } : {}),
    usedIn: conceptSystems[c.slug].length,
    diagramFlows: c.diagram?.flows.length ?? 0,
  }));

  const stats = {
    systems: systems.length,
    components: components.length,
    concepts: concepts.length,
    nodes: systems.reduce((n, s) => n + s.nodes.length, 0),
    edges: systems.reduce((n, s) => n + s.edges.length, 0),
    flows: systems.reduce((n, s) => n + s.flows.length, 0),
    steps: systems.reduce((n, s) => n + s.flows.reduce((m, f) => m + f.steps.length, 0), 0),
    conceptVisuals: concepts.filter((c) => c.visual).length,
  };

  /* ---------------- serialise ---------------- */

  const banner = [
    "/* AUTO-GENERATED FILE — DO NOT EDIT.",
    " * Built from the content in webapp/src/content/system-design by tools/build-system-design.mjs.",
    " * Regenerate with:  node tools/build-system-design.mjs",
    " */",
  ].join("\n");

  const catalogLines = [
    banner,
    'import type { CatalogStats, ComponentMeta, ComponentUsage, ConceptMeta, SystemMeta } from "../../../lib/sd-types";',
    "",
    `export const systemCatalog: SystemMeta[] = ${JSON.stringify(systemCatalog, null, 2)};`,
    "",
    `export const componentCatalog: ComponentMeta[] = ${JSON.stringify(componentCatalog, null, 2)};`,
    "",
    `export const conceptCatalog: ConceptMeta[] = ${JSON.stringify(conceptCatalog, null, 2)};`,
    "",
    `export const componentUsages: Record<string, ComponentUsage[]> = ${JSON.stringify(componentUsages, null, 2)};`,
    "",
    `export const conceptSystems: Record<string, string[]> = ${JSON.stringify(conceptSystems, null, 2)};`,
    "",
    `export const catalogStats: CatalogStats = ${JSON.stringify(stats, null, 2)};`,
    "",
  ];

  const layoutEntries = Object.entries(layouts).map(([key, layout]) => `  ${JSON.stringify(key)}: ${JSON.stringify(layout)},`);
  const layoutsLines = [
    banner,
    'import type { SystemLayout } from "../../../lib/sd-types";',
    "",
    "export const layouts: Record<string, SystemLayout> = {",
    ...layoutEntries,
    "};",
    "",
  ];

  const systemLoadersLines = [
    banner,
    "export const systemLoaders: Record<string, () => Promise<unknown>> = {",
    ...systems.map((s) => `  ${JSON.stringify(s.slug)}: () => import("../systems/${s.slug}"),`),
    "};",
    "",
  ];

  return {
    problems,
    catalogText: catalogLines.join("\n"),
    layoutsText: layoutsLines.join("\n"),
    systemLoadersText: systemLoadersLines.join("\n"),
    summary: {
      ...stats,
      layouts: Object.keys(layouts).length,
      providers: providers.length,
      llds: llds.length,
    },
  };
}

/* ------------------------------------------------------------------ */
/* CLI                                                                 */
/* ------------------------------------------------------------------ */

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const { problems, catalogText, layoutsText, systemLoadersText, summary } = await generateSystemDesign();
  if (problems.length > 0) {
    console.error(`System Design build failed with ${problems.length} problem(s):`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  if (!existsSync(generatedDir)) mkdirSync(generatedDir, { recursive: true });
  writeFileSync(path.join(generatedDir, "catalog.ts"), catalogText, "utf8");
  writeFileSync(path.join(generatedDir, "layouts.ts"), layoutsText, "utf8");
  writeFileSync(path.join(generatedDir, "system-loaders.ts"), systemLoadersText, "utf8");
  console.log(
    `Built System Design metadata: ${summary.systems} systems · ${summary.nodes} nodes · ${summary.components} components · ` +
      `${summary.concepts} concepts · ${summary.llds} LLD designs · ${summary.layouts} layouts · ${summary.flows} flows.`,
  );
  console.log("Wrote generated/catalog.ts, generated/layouts.ts and generated/system-loaders.ts");
}
