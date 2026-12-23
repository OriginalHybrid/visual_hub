/**
 * Search index for System Design mode. Built once inside the lazy SD chunk
 * from catalogue metadata plus the eager component and concept catalogues.
 */
import { components, concepts, systemCatalog } from "../content/system-design";
import { llds } from "../content/system-design/lld";
import {
  componentCategoryLabels,
  conceptFamilyLabels,
  difficultyLabels,
  type ComponentCategory,
  type ConceptFamily,
  type Difficulty,
} from "./sd-constants";
import { sdHash } from "./sd-url";

export type SdSearchKind = "system" | "component" | "concept" | "lld" | "link";
export type SdSearchGroup = "Systems" | "Components" | "Concepts" | "LLD" | "Quick links";

export interface SdSearchItem {
  id: string;
  kind: SdSearchKind;
  group: SdSearchGroup;
  title: string;
  subtitle: string;
  /** Extra text that should match but isn't shown (service names, concept names …). */
  keywords: string;
  /** Hash route to open. */
  href: string;
  /** Slug or component id, used to pick the glyph and identity hue. */
  refId: string;
  /** Small right-side label, e.g. difficulty. */
  badge?: string;
}

let cached: SdSearchItem[] | null = null;

export function getSdSearchItems(): SdSearchItem[] {
  if (cached) return cached;

  const systems: SdSearchItem[] = systemCatalog.map((s) => ({
    id: `system:${s.slug}`,
    kind: "system",
    group: "Systems",
    title: s.name,
    subtitle: s.tagline,
    keywords: [
      s.keywords,
      s.name,
      s.tagline,
      difficultyLabels[s.difficulty as Difficulty] ?? "",
    ].join(" "),
    href: sdHash({ kind: "sd", view: "system", slug: s.slug }),
    refId: s.slug,
    badge: difficultyLabels[s.difficulty as Difficulty],
  }));

  const componentItems: SdSearchItem[] = components.map((c) => ({
    id: `component:${c.id}`,
    kind: "component",
    group: "Components",
    title: c.name,
    subtitle: c.what,
    keywords: [
      componentCategoryLabels[c.category as ComponentCategory] ?? c.category,
      ...Object.values(c.providers).flatMap((options) => options?.map((o) => o.name) ?? []),
      ...c.thirdParty.map((o) => o.name),
      ...c.concepts.map((slug) => concepts.find((x) => x.slug === slug)?.name ?? slug),
      ...c.whenToUse,
    ].join(" "),
    href: sdHash({ kind: "sd", view: "components", id: c.id }),
    refId: c.id,
  }));

  const conceptItems: SdSearchItem[] = concepts.map((c) => ({
    id: `concept:${c.slug}`,
    kind: "concept",
    group: "Concepts",
    title: c.name,
    subtitle: c.summary,
    keywords: [
      conceptFamilyLabels[c.family as ConceptFamily] ?? c.family,
      ...c.explanation,
      ...c.howItWorks,
      ...c.related,
    ].join(" "),
    href: sdHash({ kind: "sd", view: "concepts", slug: c.slug }),
    refId: c.slug,
  }));

  const lldItems: SdSearchItem[] = llds.map((design) => ({
    id: `lld:${design.slug}`,
    kind: "lld",
    group: "LLD",
    title: design.name,
    subtitle: design.tagline,
    keywords: [
      ...design.concepts.map((slug) => concepts.find((concept) => concept.slug === slug)?.name ?? slug),
      ...design.entities.map((entity) => `${entity.name} ${entity.responsibility}`),
      ...design.patterns.map((pattern) => `${pattern.name} ${pattern.where}`),
      ...(design.stateMachine?.states.map((state) => state.label) ?? []),
      difficultyLabels[design.difficulty],
    ].join(" "),
    href: sdHash({ kind: "sd", view: "lld", slug: design.slug }),
    refId: design.slug,
    badge: difficultyLabels[design.difficulty],
  }));

  const links: SdSearchItem[] = [
    {
      id: "link:hub",
      kind: "link",
      group: "Quick links",
      title: "All systems",
      subtitle: "Browse the system design catalogue",
      keywords: "hub home catalogue all systems designs index",
      href: "#/sd",
      refId: "hub",
    },
    {
      id: "link:components",
      kind: "link",
      group: "Quick links",
      title: "Components",
      subtitle: "Every building block, mapped to AWS, GCP, Azure and open source",
      keywords: "components building blocks catalogue services providers",
      href: "#/sd/components",
      refId: "components",
    },
    {
      id: "link:concepts",
      kind: "link",
      group: "Quick links",
      title: "Concepts",
      subtitle: "The recurring ideas behind large systems",
      keywords: "concepts patterns catalogue ideas",
      href: "#/sd/concepts",
      refId: "concepts",
    },
  ];

  cached = [...systems, ...componentItems, ...conceptItems, ...lldItems, ...links];
  return cached;
}

/* Matching ----------------------------------------------------------------- */

const toWords = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const hasWordStartingWith = (words: string[], prefix: string) => words.some((w) => w.startsWith(prefix));

/** Every query word must start some word in the item; title matches rank highest. */
export function searchSdItems(items: SdSearchItem[], query: string, limit = 12): SdSearchItem[] {
  const terms = toWords(query);
  if (terms.length === 0) return [];

  const scored: { item: SdSearchItem; score: number }[] = [];
  for (const item of items) {
    const titleWords = toWords(item.title);
    const subtitleWords = toWords(item.subtitle);
    const keywordWords = toWords(item.keywords);
    const allWords = [...titleWords, ...subtitleWords, ...keywordWords];
    if (!terms.every((t) => hasWordStartingWith(allWords, t))) continue;

    let score = 0;
    for (const t of terms) {
      if (titleWords[0]?.startsWith(t)) score += 4;
      else if (hasWordStartingWith(titleWords, t)) score += 2;
      else if (hasWordStartingWith(subtitleWords, t)) score += 1;
      else if (hasWordStartingWith(keywordWords, t)) score += 1;
    }
    if (item.kind === "system") score += 0.5;
    if (item.kind === "link") score -= 0.25;
    scored.push({ item, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, limit)
    .map((s) => s.item);
}

export interface SdSearchSection {
  key: string;
  title: string;
  hint?: string;
  items: SdSearchItem[];
}

const GROUP_ORDER: SdSearchGroup[] = ["Systems", "Components", "Concepts", "LLD", "Quick links"];

/** Grouped results for the finder. Empty query shows visited systems and quick links. */
export function sdSearchSections(
  items: SdSearchItem[],
  query: string,
  visited: Set<string>,
): SdSearchSection[] {
  const q = query.trim();
  if (!q) {
    const sections: SdSearchSection[] = [];
    const recent = items.filter((i) => i.kind === "system" && visited.has(i.refId)).slice(0, 6);
    if (recent.length > 0) sections.push({ key: "recent", title: "Jump back in", items: recent });
    sections.push({ key: "links", title: "Quick links", items: items.filter((i) => i.kind === "link") });
    const suggestions = items.filter((i) => i.kind === "system" && !visited.has(i.refId)).slice(0, 6);
    if (suggestions.length > 0) sections.push({ key: "systems", title: "Systems", items: suggestions });
    return sections;
  }

  const hits = searchSdItems(items, q, 18);
  return GROUP_ORDER.map((group) => ({
    key: group.toLowerCase().replace(/\s+/g, "-"),
    title: group,
    items: hits.filter((i) => i.group === group),
  })).filter((s) => s.items.length > 0);
}

/** Number of SD items (excluding quick links) — used in footer copy. */
export const sdSearchableCount = systemCatalog.length + components.length + concepts.length + llds.length;
