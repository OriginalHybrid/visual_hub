const KEY = "visualleet:done";

export function loadDone(): number[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === "number") : [];
  } catch {
    return [];
  }
}

export function saveDone(nums: number[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(nums));
  } catch {
    /* ignore */
  }
}
