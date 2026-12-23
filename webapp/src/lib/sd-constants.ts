/**
 * Plain constants for the System Design mode (no runtime dependencies, safe for
 * the browser bundle and for the Node build scripts).
 */

/* Providers ---------------------------------------------------------------- */

export const providerIds = ["generic", "aws", "gcp", "azure", "oss"] as const;
export type Provider = (typeof providerIds)[number];
/** Providers that map a component kind to concrete services. */
export type ServiceProvider = Exclude<Provider, "generic">;
export const serviceProviderIds = ["aws", "gcp", "azure", "oss"] as const;

/* Component catalogue ------------------------------------------------------ */

export const componentCategories = [
  "client",
  "edge",
  "compute",
  "storage",
  "database",
  "cache",
  "messaging",
  "analytics",
  "ml",
  "security",
  "ops",
  "external",
] as const;
export type ComponentCategory = (typeof componentCategories)[number];

export const componentCategoryLabels: Record<ComponentCategory, string> = {
  client: "Clients",
  edge: "Edge & networking",
  security: "Security & identity",
  compute: "Compute",
  messaging: "Messaging",
  storage: "Storage",
  database: "Databases & search",
  cache: "Caching",
  analytics: "Analytics & processing",
  ml: "Machine learning",
  ops: "Operations",
  external: "External services",
};

/* System designs ----------------------------------------------------------- */

export const systemCategories = [
  "media-social",
  "mobility",
  "commerce-fintech",
  "bookings",
  "infrastructure",
] as const;
export type SystemCategory = (typeof systemCategories)[number];

export const systemCategoryLabels: Record<SystemCategory, string> = {
  "media-social": "Media & Social",
  mobility: "Mobility & Logistics",
  "commerce-fintech": "Commerce & Fintech",
  bookings: "Bookings & Marketplaces",
  infrastructure: "Building Blocks",
};

export type Difficulty = 1 | 2 | 3;

export const difficultyLabels: Record<Difficulty, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
};

export const protocolIds = ["https", "grpc", "ws", "async", "cdc", "stream"] as const;
export type Protocol = (typeof protocolIds)[number];

export const httpMethods = ["GET", "POST", "PUT", "PATCH", "DELETE", "WS", "GRPC"] as const;

export const systemTabIds = ["overview", "apis", "capacity", "data", "flows", "reliability"] as const;
export type SystemTabId = (typeof systemTabIds)[number];

/* Concepts ----------------------------------------------------------------- */

export const conceptFamilies = ["data", "scale", "messaging", "reliability", "security"] as const;
export type ConceptFamily = (typeof conceptFamilies)[number];

export const conceptFamilyLabels: Record<ConceptFamily, string> = {
  data: "Data & storage",
  scale: "Scale & distribution",
  messaging: "Messaging & flow",
  reliability: "Reliability & correctness",
  security: "Security",
};

export const conceptVisuals = [
  "hash-ring",
  "bloom-filter",
  "token-bucket",
  "prefix-trie",
  "snowflake-id",
  "geo-grid",
  "ledger-table",
] as const;
export type ConceptVisual = (typeof conceptVisuals)[number];

/* Diagram tiers ------------------------------------------------------------ */

/** Horizontal bands of the diagram, top to bottom. Every component category lands in one tier. */
export const tiers = [
  { id: "clients", label: "Clients" },
  { id: "edge", label: "Edge & security" },
  { id: "services", label: "Services" },
  { id: "async", label: "Async & streaming" },
  { id: "data", label: "Data" },
  { id: "platform", label: "Analytics & platform" },
] as const;
export type TierId = (typeof tiers)[number]["id"];

export const tierByCategory: Record<ComponentCategory, TierId> = {
  client: "clients",
  edge: "edge",
  security: "edge",
  compute: "services",
  messaging: "async",
  storage: "data",
  database: "data",
  cache: "data",
  analytics: "platform",
  ml: "platform",
  ops: "platform",
  external: "platform",
};

export function tierOf(category: ComponentCategory | undefined): TierId {
  return category ? tierByCategory[category] : "services";
}

/** Node card size in diagram coordinates; baked into the generated layouts. */
export const NODE_WIDTH = 200;
export const NODE_HEIGHT = 84;

/* Routing and storage ------------------------------------------------------ */

export const SD_VISITED_KEY = "visualhub:sd-visited";
export const SD_VISITED_EVENT = "visualhub:sd-visited-change";

export const SD_REPO_URL = "https://github.com/amananandrai/system-design-explainer";
export const SD_REPO_COMMIT = "b94027c";

/** LLD designs currently in content/system-design/lld (checked by the validator). */
export const SD_LLD_COUNT = 10;
