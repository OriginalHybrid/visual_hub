import type { SqlLesson, SqlSection } from "../../lib/sql-types";

/**
 * Every SQLZOO section lives in its own numbered file (`01-select-basics.ts`,
 * ...). Eagerly importing them keeps the sidebar titles instantly available;
 * the whole SQL catalog is tiny compared to the 1,800 LeetCode lessons.
 */
const modules = import.meta.glob<Record<string, unknown>>("./[0-9]*.ts", { eager: true });

const isSection = (value: unknown): value is SqlSection => {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.slug === "string" && typeof v.title === "string" && Array.isArray(v.lessons);
};

const entries = Object.entries(modules).sort(([a], [b]) => a.localeCompare(b));

export const sqlSections: SqlSection[] = entries
  .map(([, mod]) => Object.values(mod).find(isSection))
  .filter((s): s is SqlSection => Boolean(s));

export const sqlLessonCount = sqlSections.reduce((n, s) => n + s.lessons.length, 0);

export function findSqlSection(slug: string | undefined): SqlSection | undefined {
  if (!slug) return undefined;
  return sqlSections.find((s) => s.slug === slug);
}

export function findSqlLesson(slug: string | undefined, num: number | undefined): SqlLesson | undefined {
  const section = findSqlSection(slug);
  if (!section) return undefined;
  return section.lessons.find((l) => l.num === num) ?? undefined;
}

/** The lesson after `lesson` in reading order, crossing section boundaries. */
export function nextSqlTarget(lesson: SqlLesson): { section: SqlSection; lesson: SqlLesson } | undefined {
  for (let s = 0; s < sqlSections.length; s += 1) {
    const section = sqlSections[s];
    const i = section.lessons.findIndex((l) => l.id === lesson.id);
    if (i < 0) continue;
    if (i + 1 < section.lessons.length) return { section, lesson: section.lessons[i + 1] };
    const next = sqlSections[s + 1];
    if (next?.lessons[0]) return { section: next, lesson: next.lessons[0] };
    return undefined;
  }
  return undefined;
}
