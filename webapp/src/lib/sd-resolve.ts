/**
 * Service-label resolution and identity hues for System Design mode.
 *
 * All colours are CSS custom properties defined in `styles/system-design.css`
 * so they follow the light/dark themes. Accent (`--accent*`) is reserved for
 * interaction and the active walkthrough hop; hues describe identity.
 */
import type {
  ComponentCategory,
  ConceptFamily,
  Provider,
  SystemCategory,
  TierId,
} from "./sd-constants";
import { tierOf } from "./sd-constants";
import type { ComponentKind, SystemNode } from "./sd-types";

export interface ResolvedService {
  /** Text shown on the diagram node. */
  label: string;
  /** True when the label came from the catalogue or an override rather than the node's own label. */
  mapped: boolean;
}

/** Generic → override → provider's first catalogue option → generic label. */
export function resolveService(
  node: SystemNode,
  kind: ComponentKind | undefined,
  provider: Provider,
): ResolvedService {
  if (provider === "generic") return { label: node.label, mapped: false };

  const override = node.overrides?.[provider];
  if (override) return { label: override, mapped: true };

  const service = kind?.providers[provider]?.[0];
  if (service) return { label: service.name, mapped: true };

  return { label: node.label, mapped: false };
}

/* Hues --------------------------------------------------------------------- */

/** The six diagram hues plus a danger hue (security family / destructive accents). */
export type SdHue = "client" | "edge" | "compute" | "async" | "data" | "platform" | "danger";

export function hueVar(hue: SdHue): string {
  return `var(--sd-${hue})`;
}

/** Tier → hue, one to one. */
export const tierHues: Record<TierId, SdHue> = {
  clients: "client",
  edge: "edge",
  services: "compute",
  async: "async",
  data: "data",
  platform: "platform",
};

export function tierHue(tier: TierId): SdHue {
  return tierHues[tier];
}

export function tierHueVar(tier: TierId): string {
  return hueVar(tierHues[tier]);
}

/** Component category → tier → hue (matches the diagram lane the category sits in). */
export function categoryHue(category: ComponentCategory | undefined): SdHue {
  return tierHues[tierOf(category)];
}

export function categoryVar(category: ComponentCategory | undefined): string {
  return hueVar(categoryHue(category));
}

export function categoryTint(category: ComponentCategory | undefined): string {
  return `color-mix(in srgb, ${categoryVar(category)} 14%, var(--paper))`;
}

/** System category → hue. */
export const systemCategoryHues: Record<SystemCategory, SdHue> = {
  "media-social": "async",
  mobility: "edge",
  "commerce-fintech": "compute",
  bookings: "data",
  infrastructure: "platform",
};

export function systemCategoryVar(category: SystemCategory | string | undefined): string {
  const hue = category ? systemCategoryHues[category as SystemCategory] : undefined;
  return hueVar(hue ?? "client");
}

/** Concept family → hue. */
export const conceptFamilyHues: Record<ConceptFamily, SdHue> = {
  data: "data",
  scale: "edge",
  messaging: "async",
  reliability: "compute",
  security: "danger",
};

export function conceptFamilyVar(family: ConceptFamily | string | undefined): string {
  const hue = family ? conceptFamilyHues[family as ConceptFamily] : undefined;
  return hueVar(hue ?? "client");
}

/** Difficulty → score colour (uses the existing VisualHub easy/medium/hard tokens). */
export function difficultyColor(difficulty: 1 | 2 | 3): string {
  return difficulty === 1 ? "var(--easy)" : difficulty === 2 ? "var(--medium)" : "var(--hard)";
}

/** Provider token, e.g. `var(--provider-aws)` (solid background). */
export function providerVar(provider: Provider): string {
  return `var(--provider-${provider})`;
}

/** Provider ink token for text on paper, e.g. `var(--provider-aws-ink)`. */
export function providerInkVar(provider: Provider): string {
  return `var(--provider-${provider}-ink)`;
}
