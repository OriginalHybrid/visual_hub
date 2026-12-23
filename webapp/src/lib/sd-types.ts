/**
 * Zod schemas + inferred types for the System Design content.
 *
 * App code must import from this file with `import type` only, so `zod` never
 * enters the browser bundle. Node scripts (`tools/*.mjs`) import the schemas
 * and run the real parsing/validation.
 */
import { z } from "zod";
import {
  componentCategories,
  conceptFamilies,
  conceptVisuals,
  providerIds,
  systemCategories,
} from "./sd-constants.ts";

export { componentCategories, conceptFamilies, conceptVisuals, providerIds, systemCategories };
export type { ComponentCategory, ConceptFamily, ConceptVisual, Provider, ServiceProvider, SystemCategory } from "./sd-constants.ts";

/* Service options ---------------------------------------------------------- */

export const serviceOptionSchema = z.object({
  name: z.string().min(1),
  note: z.string().optional(),
  managed: z.boolean(),
});
export type ServiceOption = z.infer<typeof serviceOptionSchema>;

const serviceOptions = z.array(serviceOptionSchema).min(1);

/* Component catalogue ------------------------------------------------------ */

export const componentKindSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  category: z.enum(componentCategories),
  what: z.string().min(1),
  whenToUse: z.array(z.string()).default([]),
  pitfalls: z.array(z.string()).default([]),
  /** First option per provider is the default shown on the diagram. */
  providers: z
    .object({
      aws: serviceOptions,
      gcp: serviceOptions,
      azure: serviceOptions,
      oss: serviceOptions,
    })
    .partial(),
  /** Third-party SaaS that works with any cloud (Cloudflare, Stripe, Twilio …). */
  thirdParty: z.array(serviceOptionSchema).default([]),
  concepts: z.array(z.string()).default([]),
});
export type ComponentKind = z.infer<typeof componentKindSchema>;
export type ComponentKindInput = z.input<typeof componentKindSchema>;
export type ComponentKindProviders = ComponentKind["providers"];

/* System designs ----------------------------------------------------------- */

export const nodeSchema = z.object({
  id: z.string().min(1),
  kind: z.string().min(1),
  label: z.string().min(1),
  /** What this component does in this particular system. */
  role: z.string().min(1),
  /** Replace the catalogue's default service name for a provider. */
  overrides: z.partialRecord(z.enum(providerIds), z.string()).optional(),
  group: z.string().optional(),
});
export type SystemNode = z.infer<typeof nodeSchema>;

export const edgeSchema = z.object({
  id: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.string().optional(),
  protocol: z.enum(["https", "grpc", "ws", "async", "cdc", "stream"]).optional(),
});
export type SystemEdge = z.infer<typeof edgeSchema>;

/** A named, step-by-step path through a diagram; each step highlights one edge. */
export const flowStepSchema = z.object({
  edge: z.string(),
  text: z.string(),
  /** Related API (exact `METHOD path`), shown in the flow bar and the APIs tab. */
  api: z.string().optional(),
});
export type FlowStep = z.infer<typeof flowStepSchema>;

export const flowSchema = z.object({
  id: z.string(),
  name: z.string(),
  steps: z.array(flowStepSchema).min(1),
});
export type Flow = z.infer<typeof flowSchema>;

export const requirementSchema = z.object({
  functional: z.array(z.string()),
  nonFunctional: z.array(z.string()),
});

export const apiSchema = z.object({
  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE", "WS", "GRPC"]),
  path: z.string(),
  purpose: z.string(),
});
export type SystemApi = z.infer<typeof apiSchema>;

export const estimateSchema = z.object({
  label: z.string(),
  value: z.string(),
  derivation: z.string().optional(),
});
export type SystemEstimate = z.infer<typeof estimateSchema>;

export const dataEntitySchema = z.object({
  entity: z.string(),
  store: z.string(),
  key: z.string(),
  fields: z.array(z.string()),
  why: z.string(),
});
export type DataEntity = z.infer<typeof dataEntitySchema>;

export const bottleneckSchema = z.object({
  problem: z.string(),
  fix: z.string(),
  nodes: z.array(z.string()),
});
export type Bottleneck = z.infer<typeof bottleneckSchema>;

export const systemSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(systemCategories),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  /** Concept slugs this design demonstrates. */
  concepts: z.array(z.string()).default([]),
  requirements: requirementSchema.default({ functional: [], nonFunctional: [] }),
  apis: z.array(apiSchema).default([]),
  estimates: z.array(estimateSchema).default([]),
  dataModel: z.array(dataEntitySchema).default([]),
  nodes: z.array(nodeSchema).min(1),
  edges: z.array(edgeSchema),
  flows: z.array(flowSchema).default([]),
  bottlenecks: z.array(bottleneckSchema).default([]),
  scaling: z.array(z.string()).default([]),
  extensions: z.array(z.string()).default([]),
});
export type SystemDesign = z.infer<typeof systemSchema>;
/** Shape content files are written in (optional sections may be omitted). */
export type SystemDesignInput = z.input<typeof systemSchema>;

/* Concepts ----------------------------------------------------------------- */

export const conceptSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  /** One or two sentences shown on cards and in search. */
  summary: z.string().min(1),
  explanation: z.array(z.string()).min(1),
  howItWorks: z.array(z.string()).default([]),
  tradeoffs: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  /** Colour family used for the concept's identity on cards and pages. */
  family: z.enum(conceptFamilies),
  /** A small architecture showing the concept in action, with step-through flows. */
  diagram: z
    .object({
      nodes: z.array(nodeSchema).min(2),
      edges: z.array(edgeSchema).min(1),
      flows: z.array(flowSchema).default([]),
    })
    .optional(),
  /** A bespoke interactive illustration shown above the diagram. */
  visual: z.enum(conceptVisuals).optional(),
});
export type Concept = z.infer<typeof conceptSchema>;
export type ConceptInput = z.input<typeof conceptSchema>;

/* Low-level designs (LLD) -------------------------------------------------- */

export const lldEntityKinds = ["class", "interface", "enum", "record", "service"] as const;
export const lldRelationKinds = ["uses", "has", "extends", "implements"] as const;

export const lldEntitySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  kind: z.enum(lldEntityKinds).default("class"),
  responsibility: z.string().min(1),
  fields: z.array(z.string()).default([]),
  methods: z.array(z.string()).default([]),
  relationships: z
    .array(
      z.object({
        to: z.string().min(1),
        kind: z.enum(lldRelationKinds).default("uses"),
        label: z.string().optional(),
      }),
    )
    .default([]),
});
export type LldEntity = z.infer<typeof lldEntitySchema>;

export const lldStateSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().optional(),
});

export const lldTransitionSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  on: z.string().min(1),
  guard: z.string().optional(),
});

export const lldSequenceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  steps: z
    .array(
      z.object({
        from: z.string().min(1),
        to: z.string().min(1),
        call: z.string().min(1),
        note: z.string().optional(),
      }),
    )
    .min(1),
});

export const lldPatternSchema = z.object({
  name: z.string().min(1),
  where: z.string().min(1),
  why: z.string().min(1),
});

export const lldSnippetSchema = z.object({
  title: z.string().min(1),
  language: z.enum(["python", "go", "typescript"]).default("python"),
  code: z.string().min(1),
});

export const lldSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  concepts: z.array(z.string()).default([]),
  requirements: requirementSchema.default({ functional: [], nonFunctional: [] }),
  entities: z.array(lldEntitySchema).min(1),
  stateMachine: z
    .object({
      initial: z.string().min(1),
      states: z.array(lldStateSchema).min(1),
      transitions: z.array(lldTransitionSchema).default([]),
    })
    .optional(),
  sequences: z.array(lldSequenceSchema).default([]),
  patterns: z.array(lldPatternSchema).default([]),
  concurrency: z.array(z.string()).default([]),
  snippets: z.array(lldSnippetSchema).default([]),
  extensions: z.array(z.string()).default([]),
});
export type LldDesign = z.infer<typeof lldSchema>;
export type LldInput = z.input<typeof lldSchema>;

/* Generated metadata (catalog.ts) ------------------------------------------ */

export interface Sketch {
  /** Slots: 0 entry · 1 hub · 2 upper branch · 3 lower branch · 4 sink. */
  labels: (string | null)[];
  /** Slot pairs to connect, e.g. "1-2". */
  links: string[];
}

export interface CatalogCounts {
  nodes: number;
  edges: number;
  flows: number;
  steps: number;
  apis: number;
  estimates: number;
  data: number;
  bottlenecks: number;
}

export interface SystemMeta {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  difficulty: 1 | 2 | 3;
  concepts: string[];
  counts: CatalogCounts;
  tabs: string[];
  sketch: Sketch;
  /** Extra search text: description, category, concepts, kinds, node labels, provider & third-party names. */
  keywords: string;
}

export interface ComponentMeta {
  id: string;
  name: string;
  category: string;
  what: string;
  optionCount: number;
  usedIn: number;
}

export interface ConceptMeta {
  slug: string;
  name: string;
  summary: string;
  family: string;
  visual?: string;
  usedIn: number;
  diagramFlows: number;
}

export interface ComponentUsageNode {
  id: string;
  label: string;
  role: string;
}

export interface ComponentUsage {
  slug: string;
  name: string;
  nodes: ComponentUsageNode[];
}

export interface CatalogStats {
  systems: number;
  components: number;
  concepts: number;
  nodes: number;
  edges: number;
  flows: number;
  steps: number;
  conceptVisuals: number;
}

export interface TierBox {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SystemLayout {
  positions: Record<string, [number, number]>;
  tierBoxes: TierBox[];
}
