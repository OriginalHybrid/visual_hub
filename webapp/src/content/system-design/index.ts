/**
 * App-side content accessors for System Design mode.
 *
 * Eager: components, concepts, providers and generated catalogue metadata.
 * Lazy: the system files (through the generated loader map) and the precomputed
 * layouts (only the diagram chunk needs them), so opening the hub downloads
 * neither.
 *
 * Defaults from the Zod schemas are re-applied here by hand; the generator and
 * validator (`tools/*.mjs`) run the real schemas in Node.
 */
import type {
  ComponentKind,
  ComponentKindInput,
  Concept,
  ConceptInput,
  SystemDesign,
  SystemDesignInput,
  SystemMeta,
  ComponentUsage,
} from "../../lib/sd-types";
import { componentCatalogue } from "./components";
import { conceptFamilyBySlug, conceptInputs } from "./concepts";
import { conceptDiagrams } from "./conceptDiagrams";
import { providers, getProvider } from "./providers";
import {
  systemCatalog,
  componentCatalog,
  conceptCatalog,
  componentUsages,
  conceptSystems,
  catalogStats,
} from "./generated/catalog";
import { systemLoaders } from "./generated/system-loaders";

export { providers, getProvider };
export { systemCatalog, componentCatalog, conceptCatalog, componentUsages, conceptSystems, catalogStats };
export type { SystemMeta };

/* Components --------------------------------------------------------------- */

export const components: ComponentKind[] = componentCatalogue.map((c: ComponentKindInput) => ({
  ...c,
  whenToUse: c.whenToUse ?? [],
  pitfalls: c.pitfalls ?? [],
  providers: c.providers ?? {},
  thirdParty: c.thirdParty ?? [],
  concepts: c.concepts ?? [],
}));

const componentsById = new Map(components.map((c) => [c.id, c]));

export function getComponentKind(id: string): ComponentKind | undefined {
  return componentsById.get(id);
}

/* Concepts ----------------------------------------------------------------- */

export const concepts: Concept[] = conceptInputs
  .map((c: Omit<ConceptInput, "family">) => {
    const merged: ConceptInput = {
      ...c,
      family: conceptFamilyBySlug[c.slug],
      ...conceptDiagrams[c.slug],
    };
    const raw = merged as ConceptInput;
    return {
      ...raw,
      family: raw.family!,
      howItWorks: raw.howItWorks ?? [],
      tradeoffs: raw.tradeoffs ?? [],
      related: raw.related ?? [],
      diagram: raw.diagram
        ? {
            nodes: raw.diagram.nodes,
            edges: raw.diagram.edges,
            flows: (raw.diagram.flows ?? []).map((f) => ({ ...f, steps: f.steps ?? [] })),
          }
        : undefined,
    } as Concept;
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const conceptsBySlug = new Map(concepts.map((c) => [c.slug, c]));

export function getConcept(slug: string): Concept | undefined {
  return conceptsBySlug.get(slug);
}

/* Catalogue helpers -------------------------------------------------------- */

export function systemMeta(slug: string): SystemMeta | undefined {
  return systemCatalog.find((s) => s.slug === slug);
}

/** Every place a component kind appears, for "Used in" lists (from generated metadata). */
export function usagesOfComponent(kindId: string): ComponentUsage[] {
  return componentUsages[kindId] ?? [];
}

/** Slugs of systems that list a concept, in catalogue order. */
export function systemsUsingConcept(slug: string): string[] {
  return conceptSystems[slug] ?? [];
}

export function componentsUsingConcept(slug: string): ComponentKind[] {
  return components.filter((c) => c.concepts.includes(slug));
}

/* Systems (lazy) ----------------------------------------------------------- */

export function normalizeSystem(raw: SystemDesignInput): SystemDesign {
  return {
    ...raw,
    concepts: raw.concepts ?? [],
    requirements: raw.requirements ?? { functional: [], nonFunctional: [] },
    apis: raw.apis ?? [],
    estimates: raw.estimates ?? [],
    dataModel: raw.dataModel ?? [],
    flows: (raw.flows ?? []).map((f) => ({ ...f, steps: f.steps ?? [] })),
    bottlenecks: raw.bottlenecks ?? [],
    scaling: raw.scaling ?? [],
    extensions: raw.extensions ?? [],
  };
}

const systemCache = new Map<string, Promise<SystemDesign>>();

export function hasSystem(slug: string): boolean {
  return slug in systemLoaders;
}

/** Loads, applies defaults to and caches one system design. Resolves to undefined for unknown slugs. */
export function loadSystem(slug: string): Promise<SystemDesign | undefined> {
  const cached = systemCache.get(slug);
  if (cached) return cached;
  const loader = systemLoaders[slug];
  if (!loader) return Promise.resolve(undefined);

  const promise = loader().then((mod) => {
    const record = mod as Record<string, unknown>;
    const raw = Object.values(record).find(
      (value): value is SystemDesignInput =>
        !!value && typeof value === "object" && (value as { slug?: unknown }).slug === slug && "nodes" in value,
    );
    if (!raw) throw new Error(`System module "${slug}" does not export a system with that slug`);
    return normalizeSystem(raw);
  });
  systemCache.set(slug, promise);
  return promise;
}

/** Wraps a concept's diagram as a minimal SystemDesign so the shared diagram engine can render it. */
export function conceptDiagramSystem(concept: Concept): SystemDesign | null {
  if (!concept.diagram) return null;
  return {
    slug: `concept-${concept.slug}`,
    name: concept.name,
    tagline: concept.summary,
    description: concept.summary,
    category: "infrastructure",
    difficulty: 1,
    concepts: [],
    requirements: { functional: [], nonFunctional: [] },
    apis: [],
    estimates: [],
    dataModel: [],
    nodes: concept.diagram.nodes,
    edges: concept.diagram.edges,
    flows: concept.diagram.flows,
    bottlenecks: [],
    scaling: [],
    extensions: [],
  };
}
