import type { Lesson } from "../../lib/types";

/**
 * The union of the two example rectangles drawn as a grid:
 * rows are y = 0, -1, -2; columns are x = -2 .. 3.
 */
const space: (string | number)[][] = [
  [".", ".", ".", 1, 1, 1],
  [0, 0, ".", ".", ".", "."],
  [0, 0, ".", ".", ".", "."],
];

const SPACE_CAPTION =
  "rows: y = 0, −1, −2 · columns: x = −2 … 3 · a cell shows which rect owns it";

/** Every integer point of [[-2,-2,-1,-1],[1,0,3,0]], in enumeration order. */
const allPoints = ["(-2,-2)", "(-2,-1)", "(-1,-2)", "(-1,-1)", "(1,0)", "(2,0)", "(3,0)"];

export const randomPointInNonOverlappingRectangles: Lesson = {
  question: 497,
  statement:
    "You are given non-overlapping axis-aligned rectangles `rects`, where `rects[i] = [x1, y1, x2, y2]`: `(x1, y1)` is the bottom-left corner and `(x2, y2)` the top-right corner, both included. Implement `Solution(rects)` and `pick()`, which returns a uniformly random integer point covered by the rectangles - a point on a perimeter counts. Larger rectangles must be picked proportionally more often.",
  example: {
    input: "rects = [[-2,-2,-1,-1],[1,0,3,0]]",
    output: "one possible pick: [2, 0]",
    explanation:
      "Rect 0 holds 2·2 = 4 integer points and rect 1 holds 3·1 = 3, so rect 0 is chosen with probability 4/7 and rect 1 with 3/7; inside the chosen rectangle every point is equally likely.",
  },
  tags: ["Array", "Math", "Binary Search", "Prefix Sum", "Randomized"],
  approaches: [
    {
      id: "materialize-points",
      name: "Materialize every point",
      tagline: "The most literal answer: list all integer points, then pick one at random.",
      time: "O(A) build · O(1) pick",
      space: "O(A)",
      pseudocode: [
        "points = []",
        "for each rect (x1, y1, x2, y2):",
        "    for x in x1..x2:",
        "        for y in y1..y2:",
        "            points.append((x, y))",
        "pick():",
        "    return random.choice(points)",
      ],
      code: `import random
class Solution:
    def __init__(self, rects):
        self.points = []
        for x1, y1, x2, y2 in rects:
            for x in range(x1, x2 + 1):
                for y in range(y1, y2 + 1):
                    self.points.append((x, y))
    def pick(self):
        return list(random.choice(self.points))`,
      steps: [
        {
          title: "A rectangle is a grid of points",
          body:
            "The rectangle spans `x2 − x1` units of width, but its integer points are `x2 − x1 + 1` columns wide - **both corners are included**. The same holds for rows.\n\nRect 0 goes from (−2,−2) to (−1,−1): 2 columns × 2 rows = 4 points, not 1·1 = 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "the space", rows: space, states: { "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" }, caption: SPACE_CAPTION },
            { kind: "hash", label: "rect 0", entries: [{ key: "x", value: "−2 … −1 → 2 values" }, { key: "y", value: "−2 … −1 → 2 values" }] },
            { kind: "calc", label: "rect 0 points", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Rect 0 → four points",
          body:
            "The nested loops walk x outer, y inner, so rect 0 appends `(-2,-2)`, `(-2,-1)`, `(-1,-2)`, `(-1,-1)`.\n\nEvery appended point is one entry in the pool - the pool is the answer to “what can I pick?”.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "points", values: allPoints.slice(0, 4), states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "len(points)", value: "4" }] },
          ],
        },
        {
          title: "Rect 1 is 3 × 1 = 3",
          body:
            "Rect 1 spans x = 1..3 (3 columns) and only y = 0 (1 row), so it contributes 3 points.\n\nWidth and height are computed the same way: `x2 − x1 + 1` and `y2 − y1 + 1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "the space", rows: space, states: { "0,3": "active", "0,4": "active", "0,5": "active" }, caption: SPACE_CAPTION },
            { kind: "calc", label: "rect 1 points", left: "3", op: "×", right: "1", result: "3" },
          ],
        },
        {
          title: "The pool holds all 7 points",
          body:
            "After both rectangles the pool is `[(-2,-2), (-2,-1), (-1,-2), (-1,-1), (1,0), (2,0), (3,0)]` - 4 entries from rect 0 and 3 from rect 1.\n\nNothing records which rectangle a point came from: the list itself is the weighting.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "points", values: allPoints, states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" }, indexLabels: [0, 1, 2, 3, 4, 5, 6] },
            { kind: "vars", items: [{ name: "len(points)", value: "7", state: "found" }] },
          ],
        },
        {
          title: "One uniform draw is area-weighted",
          body:
            "`random.choice(points)` gives every index 0..6 probability 1/7. Rect 0 owns 4 of the 7 indices, so it is picked with probability 4/7 - exactly its share of the area, for free.\n\nSuppose the draw is index 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "points", values: allPoints, pointers: [{ name: "draw", index: 5, tone: "mint" }], states: { 5: "found" } },
            { kind: "hash", label: "probability per rectangle", entries: [{ key: "rect 0", value: "4/7" }, { key: "rect 1", value: "3/7" }] },
          ],
        },
        {
          title: "Return the drawn point",
          body:
            "Index 5 is `(2, 0)`, so `pick()` returns `[2, 0]`. Picking itself is O(1) - but the pool took O(A) memory for A total points, and A = 10¹⁸ for large coordinates. That is what the next approaches fix.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "points", values: allPoints, states: { 5: "found" }, pointers: [{ name: "draw", index: 5, tone: "mint" }] },
            { kind: "answer", label: "return", value: "[2, 0]", sub: "O(1) pick · O(A) memory" },
          ],
        },
      ],
    },
    {
      id: "linear-scan",
      name: "Weights + linear scan",
      tagline: "Keep only the point counts, then walk the rectangles until the running total passes the target.",
      time: "O(n) build · O(n) pick",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for each rect (x1, y1, x2, y2):",
        "    total += (x2-x1+1) * (y2-y1+1)",
        "pick():",
        "    target = randint(0, total - 1)",
        "    acc = 0",
        "    for each rect (x1, y1, x2, y2):",
        "        area = (x2-x1+1) * (y2-y1+1)",
        "        if target < acc + area:",
        "            offset = target - acc",
        "            return decode offset in this rect",
        "        acc += area",
      ],
      code: `import random
class Solution:
    def __init__(self, rects):
        self.rects = rects
        self.total = 0
        for x1, y1, x2, y2 in rects:
            self.total += (x2 - x1 + 1) * (y2 - y1 + 1)
    def pick(self):
        target = random.randint(0, self.total - 1)
        acc = 0
        for x1, y1, x2, y2 in self.rects:
            width, height = x2 - x1 + 1, y2 - y1 + 1
            if target < acc + width * height:
                offset = target - acc
                return [x1 + offset % width, y1 + offset // width]
            acc += width * height`,
      steps: [
        {
          title: "Count all points once",
          body:
            "Instead of storing points, store only how many there are: rect 0 contributes 2·2 = 4, rect 1 contributes 3·1 = 3.\n\n`total = 4 + 3 = 7` is computed in the constructor, so each pick afterwards is cheap.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "total", left: "4", op: "+", right: "3", result: "7" },
            { kind: "hash", label: "area per rect", entries: [{ key: "rect 0", value: "2·2 = 4" }, { key: "rect 1", value: "3·1 = 3" }] },
          ],
        },
        {
          title: "Draw target = 5",
          body:
            "`randint(0, total − 1)` draws any integer 0..6 with probability 1/7. Think of the number line split into `[0..3]` for rect 0 and `[4..6]` for rect 1.\n\nSuppose `target = 5` - it must land inside rect 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "target", value: "5", state: "active" }, { name: "total", value: "7" }] },
            { kind: "bars", label: "points per rect", values: [4, 3], pointers: [{ name: "start", index: 0 }], caption: "rect 0 covers targets 0..3 · rect 1 covers 4..6" },
          ],
        },
        {
          title: "Rect 0: is 5 < 0 + 4?",
          body:
            "The scan keeps `acc`, the number of points of all rectangles already passed. For rect 0, compute the boundary first: `acc + area = 0 + 4 = 4`.\n\n`5 < 4` is false - the target is not in rect 0.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "boundary of rect 0", left: "0", op: "+", right: "4", result: "4", verdict: "too-small", verdictText: "5 < 4 is false → not here" },
            { kind: "bars", label: "points per rect", values: [4, 3], pointers: [{ name: "i", index: 0 }], states: { 0: "compare" } },
          ],
        },
        {
          title: "Skip rect 0 → acc = 4",
          body:
            "Failing the test means all 4 points of rect 0 are behind us: `acc += 4` makes `acc = 4`.\n\nThe next rectangle starts exactly where rect 0 ended.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "bars", label: "points per rect", values: [4, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "muted", 1: "compare" } },
            { kind: "vars", items: [{ name: "acc", value: "4", state: "active" }, { name: "target", value: "5" }] },
          ],
        },
        {
          title: "Rect 1: 4 + 3 = 7 > 5 → found",
          body:
            "Now compute the next boundary: `acc + area = 4 + 3 = 7`. `5 < 7` is true, so target 5 belongs to rect 1.\n\nEquivalently: 5 lies in `[acc, acc + area) = [4, 7)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "boundary of rect 1", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "5 < 7 → target is inside rect 1" },
            { kind: "bars", label: "points per rect", values: [4, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "muted", 1: "found" } },
          ],
        },
        {
          title: "Decode the offset: 5 − 4 = 1",
          body:
            "Inside its rectangle the target is the point with `offset = target − acc = 5 − 4 = 1` - the second point of rect 1.\n\nRect 1 is 3 wide, so rows are blocks of 3: `x = x1 + offset % 3`, `y = y1 + offset // 3`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "offset", left: "5", op: "−", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "offset", value: "1", state: "active" }, { name: "width", value: "3" }] },
          ],
        },
        {
          title: "Return [2, 0]",
          body:
            "`x = 1 + 1 % 3 = 2` and `y = 0 + 1 // 3 = 0`, so `pick()` returns `[2, 0]`.\n\nThe scan is O(n) per pick - fine for a few rectangles, wasteful when there are thousands.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "x", left: "1", op: "+", right: "1 % 3", result: "2" },
            { kind: "calc", label: "y", left: "0", op: "+", right: "1 // 3", result: "0" },
            { kind: "answer", label: "return", value: "[2, 0]", sub: "offset 1 in rect 1 · O(n) pick" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums-bisect",
      name: "Prefix sums + binary search",
      tagline: "Stack the areas into prefix sums, then bisect them: the first boundary above the target names the rectangle.",
      time: "O(n) build · O(log n) pick",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for each rect (x1, y1, x2, y2):",
        "    total += (x2-x1+1) * (y2-y1+1)",
        "    prefix.append(total)",
        "pick():",
        "    target = randint(0, prefix[-1] - 1)",
        "    i = bisect_right(prefix, target)   # first prefix > target",
        "    base = prefix[i] - area(i)",
        "    offset = target - base",
        "    return decode offset inside rect i",
      ],
      code: `import random, bisect
class Solution:
    def __init__(self, rects):
        self.rects = rects
        self.prefix = []
        total = 0
        for x1, y1, x2, y2 in rects:
            total += (x2 - x1 + 1) * (y2 - y1 + 1)
            self.prefix.append(total)
    def pick(self):
        target = random.randint(0, self.prefix[-1] - 1)
        i = bisect.bisect_right(self.prefix, target)
        x1, y1, x2, y2 = self.rects[i]
        width, height = x2 - x1 + 1, y2 - y1 + 1
        base = self.prefix[i] - width * height
        offset = target - base
        return [x1 + offset % width, y1 + offset // width]`,
      steps: [
        {
          title: "Rect 0: 2 × 2 = 4",
          body:
            "The linear scan recomputed areas on every pick. Here we compute them once and store a **prefix sum**: the number of points in rect 0 and everything before it.\n\nRect 0 has `(x2−x1+1)·(y2−y1+1) = 2·2 = 4` points, so `total = 4`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "rect 0", left: "2", op: "×", right: "2", result: "4" },
            { kind: "hash", label: "rect → points", entries: [{ key: "rect 0", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Rect 1: 3 × 1 = 3",
          body:
            "Rect 1 adds 3 more: `total = 4 + 3 = 7`. The area of each rectangle is computed exactly once, at construction time.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "rect 1", left: "3", op: "×", right: "1", result: "3" },
            { kind: "hash", label: "rect → points", entries: [{ key: "rect 0", value: "4" }, { key: "rect 1", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Prefix sums: 4, then 4 + 3 = 7",
          body:
            "Append the running total after each rectangle: `prefix = [4, 7]`. It is strictly increasing, and each entry is the **exclusive upper bound** of that rectangle's target range.\n\nRect 0 owns targets `[0, 4)`, rect 1 owns `[4, 7)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "second entry", left: "4", op: "+", right: "3", result: "7" },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], states: { 0: "visited", 1: "found" }, caption: "prefix[i] = points in rects 0..i" },
          ],
        },
        {
          title: "Draw target = 5",
          body:
            "`randint(0, prefix[-1] − 1)` draws uniformly from 0..6 - the same draw as before. Suppose `target = 5`.\n\nWe now need the first prefix entry **strictly greater** than 5; that rectangle contains the target.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "target", value: "5", state: "active" }, { name: "prefix[-1]", value: "7" }] },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"] },
          ],
        },
        {
          title: "Bisect: mid = (0 + 1) // 2 = 0",
          body:
            "Binary search keeps a window `lo..hi`, initially 0..1. First compute the middle index: `(0 + 1) // 2 = 0`.\n\nNothing is decided yet - we only know which entry to inspect.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 1)", op: "//", right: "2", result: "0" },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 1 }, { name: "mid", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "prefix[0] = 4 ≤ 5 → go right",
          body:
            "Compare the entry at mid with the target: `4 ≤ 5`. Everything up to and including mid is useless - the target is larger - so the left half is discarded.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "compare", left: "4", op: "≤", right: "5", result: "true", verdict: "too-small", verdictText: "4 < target → the point is in a later rect" },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 1 }, { name: "mid", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "lo = mid + 1 = 1",
          body:
            "The window shrinks to `lo = 1, hi = 1`. Only rect 1 is still a candidate.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "lo", value: "1", state: "active" }, { name: "hi", value: "1" }] },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], states: { 0: "out" }, pointers: [{ name: "lo", index: 1 }, { name: "hi", index: 1 }] },
          ],
        },
        {
          title: "mid = 1: prefix[1] = 7 > 5",
          body:
            "Next middle: `(1 + 1) // 2 = 1`. Compare `7 > 5` - true, so the answer is at or before mid.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 1)", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "compare", left: "7", op: ">", right: "5", result: "true", verdict: "too-big", verdictText: "first prefix above target could be here" },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], states: { 0: "out" }, pointers: [{ name: "lo", index: 1 }, { name: "hi", index: 1 }, { name: "mid", index: 1, tone: "mint" }] },
          ],
        },
        {
          title: "hi = 0 < lo → stop, i = 1",
          body:
            "`hi = mid − 1 = 0` is now left of `lo = 1`, so the loop ends and `i = lo = 1` - the first prefix greater than 5.\n\n`bisect_right` performs exactly this loop for us.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "0", state: "muted" }, { name: "i = lo", value: "1", state: "found" }] },
            { kind: "array", label: "prefix", values: [4, 7], indexLabels: ["rect 0", "rect 1"], pointers: [{ name: "i", index: 1, tone: "mint" }] },
          ],
        },
        {
          title: "Base = 7 − 3 = 4",
          body:
            "Rect 1 starts at target 4. Its prefix entry is 7 and its own area is 3, so `base = prefix[i] − width·height = 7 − 3 = 4`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "base", left: "7", op: "−", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "width", value: "3" }, { name: "height", value: "1" }] },
          ],
        },
        {
          title: "Offset 1 → return [2, 0]",
          body:
            "`offset = target − base = 5 − 4 = 1`, then `x = 1 + 1 % 3 = 2`, `y = 0 + 1 // 3 = 0`.\n\nBuild is O(n), each pick is a binary search O(log n) plus O(1) decoding - the expected interview solution.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "offset", left: "5", op: "−", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "x", value: "1 + 1 % 3 = 2", state: "found" }, { name: "y", value: "0 + 1 // 3 = 0", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 0]", sub: "O(n) build · O(log n) pick · O(n) space" },
          ],
        },
      ],
    },
  ],
};
