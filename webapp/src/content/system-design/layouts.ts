/**
 * Precomputed ELK layouts (systems + concept diagrams).
 *
 * Separate from `index.ts` so only the diagram chunk downloads them: the hub,
 * sidebar, catalogues and search never need layout positions.
 */
import type { SystemLayout } from "../../lib/sd-types";
import { layouts } from "./generated/layouts";

export function loadSystemLayout(slug: string): SystemLayout | undefined {
  return layouts[slug];
}

export function loadConceptLayout(slug: string): SystemLayout | undefined {
  return layouts[`concept:${slug}`];
}
