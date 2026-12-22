import type { Lesson } from "../../lib/types";

export const removeInterval: Lesson = {
  question: 1272,
  statement:
    "Given a sorted list of disjoint intervals and one interval `toBeRemoved`, delete every point covered by `toBeRemoved` and return the remaining intervals.",
  example: {
    input: "intervals = [[0,2],[3,4],[5,7]], toBeRemoved = [1,6]",
    output: "[[0,1],[6,7]]",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "case-analysis",
      name: "Per-interval cases",
      tagline: "For each interval: keep it, drop it, or cut one or both ends.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for (a, b) in intervals:",
        "    if b <= r0 or a >= r1: keep (a, b)",
        "    else:",
        "        if a < r0: keep (a, r0)",
        "        if b > r1: keep (r1, b)",
        "return result",
      ],
      code: `def remove_interval(intervals, to_be_removed):
    r0, r1 = to_be_removed
    result = []
    for a, b in intervals:
        if b <= r0 or a >= r1:
            result.append([a, b])
        else:
            if a < r0:
                result.append([a, r0])
            if b > r1:
                result.append([r1, b])
    return result`,
      steps: [
        {
          title: "[0,2] vs removal [1,6]",
          body:
            "The interval starts before the removal (0 < 1) and ends inside it (2 ≤ 6). So keep only the left piece `[0,1]` - one end is cut.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "timeline", values: [2, 1, 1, 1, 1, 2], states: { 0: "compare", 1: "active", 2: "active", 3: "active", 4: "active", 5: "compare" }, pointers: [{ name: "keep", index: 0 }, { name: "remove", index: 5, tone: "mint" }], caption: "removal spans 1..6" },
            { kind: "calc", left: "[0,2] ∩ [1,6]", op: "→", right: "", result: "[1,2] removed", verdictText: "keep [0,1]" },
          ],
        },
        {
          title: "[3,4] is fully inside → dropped",
          body: "Both ends lie inside the removal, so nothing of `[3,4]` survives.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "[3,4] ∩ [1,6]", op: "→", right: "", result: "[3,4] removed" },
            { kind: "array", label: "result so far", values: ["[0,1]"], states: { 0: "found" } },
          ],
        },
        {
          title: "[5,7] → keep [6,7]",
          body: "Starts inside the removal but ends after it: keep the right piece `[6,7]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "[5,7] ∩ [1,6]", op: "→", right: "", result: "[5,6] removed", verdictText: "keep [6,7]" },
            { kind: "array", label: "result so far", values: ["[0,1]", "[6,7]"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Answer: [[0,1],[6,7]]",
          body: "Every interval is examined once and at most two pieces are emitted - O(n) time.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[[0,1],[6,7]]" }],
        },
      ],
    },
    {
      id: "sweep",
      name: "Sweep the gap",
      tagline: "Walk the sorted intervals and cut at the removal boundaries.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for (a, b) in intervals:",
        "    result.append([a, min(b, r0)]) if a < r0",
        "    result.append([max(a, r1), b]) if b > r1",
        "return non-empty pieces",
      ],
      code: `def remove_interval(intervals, to_be_removed):
    r0, r1 = to_be_removed
    result = []
    for a, b in intervals:
        if a < r0:
            result.append([a, min(b, r0)])
        if b > r1:
            result.append([max(a, r1), b])
    return result`,
      steps: [
        {
          title: "Left piece: [a, min(b, r0)]",
          body: "If an interval starts before the removal, its part up to `r0 = 1` survives. For `[0,2]`: `min(2, 1) = 1` → `[0,1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "min(2,1)", op: "=", right: "", result: "1", verdictText: "[0,1]" },
          ],
        },
        {
          title: "Right piece: [max(a, r1), b]",
          body: "If an interval ends after the removal, its part from `r1 = 6` survives. For `[5,7]`: `max(5, 6) = 6` → `[6,7]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "max(5,6)", op: "=", right: "", result: "6", verdictText: "[6,7]" },
          ],
        },
        {
          title: "Middle interval emits nothing",
          body: "`[3,4]` neither starts before 1 nor ends after 6 - both conditions fail, so it disappears.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "pieces per interval", entries: [{ key: "[0,2]", value: "[0,1]" }, { key: "[3,4]", value: "none", state: "muted" }, { key: "[5,7]", value: "[6,7]" }] },
          ],
        },
        {
          title: "Same answer, fewer branches",
          body: "The two `if`s cover every case without a nested else - each interval contributes at most two pieces.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[[0,1],[6,7]]" }],
        },
      ],
    },
  ],
};
