import type { Lesson } from "../../lib/types";

export const widestVerticalArea: Lesson = {
  question: 1637,
  statement:
    "Given `n` points `points[i] = [xi, yi]` on a 2D plane, return the widest vertical area between two points such that no points lie inside the area. A vertical area is a strip between two x coordinates - only the x values matter, not the heights.",
  example: {
    input: "points = [[8,7],[9,9],[10,4],[10,3],[8,3]]",
    output: "1",
    explanation: "The x coordinates are 8, 9, 10, 10 and 8. The widest empty strip between neighbouring x values is 9 − 8 = 1 (10 − 9 = 1 ties).",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force: every pair of walls",
      tagline: "Try every two points as the walls, then check that nothing sits between them.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "xs = [x for each point]",
        "best = 0",
        "for every pair i < j:",
        "    lo, hi = sorted(xs[i], xs[j])",
        "    if lo == hi: skip",
        "    if no x strictly between lo and hi:",
        "        best = max(best, hi - lo)",
        "return best",
      ],
      code: `def max_width(points):
    xs = [p[0] for p in points]
    best = 0
    for i in range(len(xs)):
        for j in range(i + 1, len(xs)):
            lo, hi = sorted((xs[i], xs[j]))
            if lo == hi:
                continue
            if all(not (lo < x < hi) for x in xs):
                best = max(best, hi - lo)
    return best`,
      steps: [
        {
          title: "Project every point onto the x-axis",
          body:
            "A vertical strip is bounded by two x coordinates, and a point is inside it exactly when its x lies strictly between them. The y coordinates never matter.\n\nSo keep only the x values: `[8, 9, 10, 10, 8]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [8, 7],
                [9, 9],
                [10, 4],
                [10, 3],
                [8, 3],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active", "3,0": "active", "4,0": "active" },
              caption: "column 0 is the x we keep",
            },
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pair (8, 7) and (9, 9): width 9 − 8",
          body:
            "Take the first pair of points. Their x values are 8 and 9, so `lo = 8` and `hi = 9` - the widest strip these two could wall off is 1 unit.\n\nCompute the width first; the next step checks whether the strip is really empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "8 → 9", tone: "amber" }],
            },
            { kind: "calc", label: "hi - lo", left: "9", op: "−", right: "8", result: "1" },
          ],
        },
        {
          title: "Nothing between 8 and 9 → accept",
          body:
            "Check every x against `8 < x < 9`: the walls themselves are 8 and 9, and the other values are 10, 10, 8 - all outside. The strip is empty.\n\nSo `best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "inside", value: "none" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (8, 7) and (10, 4): width 10 − 8",
          body:
            "Next pair: x = 8 and x = 10. The strip would be 2 units wide - wider than the current best, if it is empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "8 → 10", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "−",
              right: "8",
              result: "2",
              verdictText: "wider than best = 1",
            },
          ],
        },
        {
          title: "x = 9 lies inside → reject",
          body:
            "Now the check fails: `8 < 9 < 10`, and the point at x = 9 sits strictly inside the strip. A strip may not contain points, so the width 2 is discarded and `best` stays 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "active", 1: "out", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "contains 9", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "inside", value: "9", state: "muted" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair (9, 9) and (10, 4): width 10 − 9",
          body:
            "A later pair: x = 9 and x = 10. Compute the width before judging it: `10 - 9 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "9 → 10", tone: "amber" }],
            },
            { kind: "calc", left: "10", op: "−", right: "9", result: "1" },
          ],
        },
        {
          title: "Empty, but best stays 1",
          body:
            "No x lies strictly between 9 and 10, so this strip is valid - yet `max(1, 1) = 1`. Every remaining pair either repeats a width we have seen (equal x values are skipped) or contains 9 and is rejected.\n\nThe answer is the largest valid width: 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [8, 9, 10, 10, 8],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return the widest area",
          body:
            "The widest strip with no points inside is 1 unit wide: between x = 8 and x = 9, or between x = 9 and x = 10.\n\nEvery pair was tried, so this is guaranteed correct - but it costs O(n³) with the interior scan inside the pair loop.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(n³) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-x",
      name: "Sort the x coordinates",
      tagline: "After sorting, only neighbouring x values can bound an empty strip - take the largest gap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "xs = sorted x coordinates",
        "best = 0",
        "for i from 1 to len(xs) - 1:",
        "    gap = xs[i] - xs[i - 1]",
        "    best = max(best, gap)",
        "return best",
      ],
      code: `def max_width(points):
    xs = sorted(x for x, y in points)
    best = 0
    for i in range(1, len(xs)):
        best = max(best, xs[i] - xs[i - 1])
    return best`,
      steps: [
        {
          title: "Sort the x coordinates",
          body:
            "Put every x in order: `[8, 8, 9, 10, 10]`. Duplicates sit next to each other, and so does every possible wall position.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Only neighbouring x values can be walls",
          body:
            "Suppose a strip runs from 8 to 10. Because 9 sits between them in the sorted list, the point at x = 9 would be inside - that strip is invalid.\n\nSo a legal strip is always between neighbours in this list, and the answer is simply the largest adjacent gap.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why this is enough",
            text: "Every wider pair spans at least one intermediate x value, so it always contains a point. Adjacent pairs are the only candidates.",
          },
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "9 inside", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "−",
              right: "8",
              result: "2",
              verdictText: "rejected: 9 lies inside",
            },
          ],
        },
        {
          title: "i = 1: 8 − 8 = 0",
          body:
            "Start with the first adjacent pair, both at x = 8. The gap is 0 - equal walls enclose nothing, and `best` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdictText: "no change" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 9 − 8 = 1",
          body:
            "Next neighbours are 8 and 9. Compute the gap: `9 - 8 = 1`, which beats `best = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "9", op: "−", right: "8", result: "1", verdictText: "beats best = 0" },
          ],
        },
        {
          title: "best becomes 1",
          body: "`max(0, 1) = 1`, so the running best is updated.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 3: 10 − 9 = 1",
          body:
            "The next gap is also 1. It ties the best, so nothing changes.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i-1", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "9", result: "1", verdictText: "ties best = 1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 4: 10 − 10 = 0",
          body:
            "The last pair is the duplicated x = 10. Gap 0 cannot beat 1, and the loop ends.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "i-1", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "10", result: "0", verdictText: "no change" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return the widest area",
          body:
            "The largest adjacent gap is 1, so the widest empty vertical area is 1.\n\nSorting once (O(n log n)) plus a single scan (O(n)) replaces the cubic pair search.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xs (sorted)",
              values: [8, 8, 9, 10, 10],
              states: { 1: "found", 2: "found" },
              caption: "9 − 8 and 10 − 9 both give width 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
