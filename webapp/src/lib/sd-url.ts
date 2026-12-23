/**
 * Pure hash-route helpers for System Design mode.
 *
 *   #/sd                                         hub (query: cat, level, concept, q)
 *   #/sd/systems/<slug>                          system workspace
 *     query: cloud, tab, flow, step, node
 *   #/sd/components[?]                           not used — see below
 *   #/sd/components/<id>                         component detail
 *   #/sd/concepts                                concepts index
 *   #/sd/concepts/<slug>                         concept detail (query: flow, step)
 *
 * Query parameters are validated and serialised in a canonical order with
 * defaults omitted, so equal views always produce equal hashes.
 */
import {
  providerIds,
  systemCategories,
  systemTabIds,
  type Provider,
  type SystemCategory,
  type SystemTabId,
} from "./sd-constants";

export type SdRoute =
  | {
      kind: "sd";
      view: "hub";
      cat?: SystemCategory;
      level?: 1 | 2 | 3;
      concept?: string;
      q?: string;
    }
  | {
      kind: "sd";
      view: "system";
      slug: string;
      cloud?: Provider;
      tab?: SystemTabId;
      flow?: string;
      step?: number;
      node?: string;
    }
  | { kind: "sd"; view: "components"; id?: string }
  | {
      kind: "sd";
      view: "concepts";
      slug?: string;
      flow?: string;
      step?: number;
    }
  | { kind: "sd"; view: "lld"; slug?: string };

const SLUG_RE = /^[a-z0-9-]+$/;

function pick<T extends string>(values: readonly T[], value: string | null): T | undefined {
  if (!value) return undefined;
  return (values as readonly string[]).includes(value) ? (value as T) : undefined;
}

function clean(value: string | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function slugParam(value: string | null): string | undefined {
  const v = clean(value);
  return v && SLUG_RE.test(v) ? v : undefined;
}

function stepParam(value: string | null): number | undefined {
  if (!value || !/^\d+$/.test(value)) return undefined;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : undefined;
}

function levelParam(value: string | null): 1 | 2 | 3 | undefined {
  if (value === "1") return 1;
  if (value === "2") return 2;
  if (value === "3") return 3;
  return undefined;
}

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * Parses `location.hash`. Returns `null` when the hash is not a System Design
 * route (so the caller can fall through to Coding / SQL). Any hash that starts
 * with `#/sd` parses to a route; unknown sub-paths fall back to the hub.
 */
export function parseSdHash(hash: string): SdRoute | null {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const qIndex = raw.indexOf("?");
  const pathPart = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const queryPart = qIndex >= 0 ? raw.slice(qIndex + 1) : "";

  const segments = pathPart.split("/").filter(Boolean).map(safeDecode);
  if (segments[0] !== "sd") return null;

  const params = new URLSearchParams(queryPart);
  const section = segments[1];

  if (!section) {
    const route: SdRoute = { kind: "sd", view: "hub" };
    const cat = pick(systemCategories, params.get("cat"));
    const level = levelParam(params.get("level"));
    const concept = slugParam(params.get("concept"));
    // Keep the raw query (including spaces) so typing in the filter box never drops characters.
    const rawQ = params.get("q");
    if (cat) route.cat = cat;
    if (level) route.level = level;
    if (concept) route.concept = concept;
    if (rawQ && rawQ.trim()) route.q = rawQ.length > 120 ? rawQ.slice(0, 120) : rawQ;
    return route;
  }

  if (section === "systems" && segments[2]) {
    const route: Extract<SdRoute, { view: "system" }> = {
      kind: "sd",
      view: "system",
      slug: segments[2],
    };
    const cloud = pick(providerIds, params.get("cloud"));
    const tab = pick(systemTabIds, params.get("tab"));
    const flow = clean(params.get("flow"));
    const node = clean(params.get("node"));
    if (cloud && cloud !== "generic") route.cloud = cloud;
    if (tab && tab !== "overview") route.tab = tab;
    if (flow) {
      route.flow = flow;
      const step = stepParam(params.get("step"));
      if (step) route.step = step;
    }
    if (node) route.node = node;
    return route;
  }

  if (section === "components") {
    return segments[2]
      ? { kind: "sd", view: "components", id: segments[2] }
      : { kind: "sd", view: "components" };
  }

  if (section === "concepts") {
    if (!segments[2]) return { kind: "sd", view: "concepts" };
    const route: Extract<SdRoute, { view: "concepts" }> = {
      kind: "sd",
      view: "concepts",
      slug: segments[2],
    };
    const flow = clean(params.get("flow"));
    if (flow) {
      route.flow = flow;
      const step = stepParam(params.get("step"));
      if (step) route.step = step;
    }
    return route;
  }

  if (section === "lld") {
    return segments[2]
      ? { kind: "sd", view: "lld", slug: segments[2] }
      : { kind: "sd", view: "lld" };
  }

  return { kind: "sd", view: "hub" };
}

function withQuery(path: string, pairs: [string, string | number | undefined][]): string {
  const search = new URLSearchParams();
  for (const [key, value] of pairs) {
    if (value === undefined || value === "") continue;
    search.set(key, String(value));
  }
  const query = search.toString();
  return `#${path}${query ? `?${query}` : ""}`;
}

/** Canonical hash for a System Design route (defaults omitted, fixed query order). */
export function sdHash(route: SdRoute): string {
  if (route.view === "hub") {
    return withQuery("/sd", [
      ["cat", route.cat],
      ["level", route.level],
      ["concept", route.concept],
      ["q", route.q && route.q.trim() ? route.q : undefined],
    ]);
  }

  if (route.view === "system") {
    const cloud = route.cloud && route.cloud !== "generic" ? route.cloud : undefined;
    const tab = route.tab && route.tab !== "overview" ? route.tab : undefined;
    const flow = route.flow?.trim() || undefined;
    const step = flow && route.step && route.step > 0 ? route.step : undefined;
    const node = route.node?.trim() || undefined;
    return withQuery(`/sd/systems/${route.slug}`, [
      ["cloud", cloud],
      ["tab", tab],
      ["flow", flow],
      ["step", step],
      ["node", node],
    ]);
  }

  if (route.view === "components") {
    return route.id ? `#/sd/components/${route.id}` : "#/sd/components";
  }

  if (route.view === "lld") {
    return route.slug ? `#/sd/lld/${route.slug}` : "#/sd/lld";
  }

  if (!route.slug) return "#/sd/concepts";
  const flow = route.flow?.trim() || undefined;
  const step = flow && route.step && route.step > 0 ? route.step : undefined;
  return withQuery(`/sd/concepts/${route.slug}`, [
    ["flow", flow],
    ["step", step],
  ]);
}

/** Hash for a system workspace opened with a specific node selected. */
export function sdSystemNodeHash(slug: string, nodeId?: string): string {
  return sdHash({ kind: "sd", view: "system", slug, node: nodeId });
}

/** Hash for a system workspace opened straight on a flow step. */
export function sdSystemFlowHash(slug: string, flowId: string, step = 0): string {
  return sdHash({ kind: "sd", view: "system", slug, flow: flowId, step: step > 0 ? step : undefined });
}
