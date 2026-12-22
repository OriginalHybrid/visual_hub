import type { Lesson } from "../../lib/types";

/**
 * Lessons are loaded lazily: the glob below only records a loader per file,
 * so the initial page load never parses the whole 1,800-lesson catalog.
 * Filenames follow `NNNN-slug.ts`, which gives the question number for free.
 */
const modules = import.meta.glob<Record<string, unknown>>(["./*.ts", "!./index.ts"]);

const loaders = new Map<number, () => Promise<Record<string, unknown>>>();
for (const [path, load] of Object.entries(modules)) {
  const match = path.match(/^\.\/(\d+)-/);
  if (match) loaders.set(Number(match[1]), load);
}

const isLesson = (value: unknown): value is Lesson => {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.question === "number" && Array.isArray(v.approaches) && typeof v.statement === "string";
};

/** Every question number that has an authored lesson, ascending. */
export const lessonNumbers: number[] = [...loaders.keys()].sort((a, b) => a - b);

/** Load one lesson on demand (the module is cached by the bundler after the first import). */
export async function loadLesson(num: number): Promise<Lesson | undefined> {
  const load = loaders.get(num);
  if (!load) return undefined;
  const mod = await load();
  return Object.values(mod).find(isLesson);
}
