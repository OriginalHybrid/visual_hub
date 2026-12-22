import type { Lesson } from "../../lib/types";

export const detectSquares: Lesson = {
  question: 2013,
  statement:
    "Design a data structure that stores points on a 2D plane. `add(point)` records one more point, and `count(point)` returns how many axis-aligned squares have one corner exactly at `point` and the other three corners among the stored points.",
  example: {
    input:
      "DetectSquares(); add([3, 10]); add([11, 2]); add([3, 2]); count([11, 10]); count([14, 8]); add([11, 2]); count([11, 10])",
    output: "[null, null, null, null, 1, 0, null, 2]",
    explanation:
      "After the first three adds, (3, 10), (11, 2) and (3, 2) form one square together with (11, 10). The query (14, 8) has no square at all, and adding (11, 2) a second time doubles the first square to 2.",
  },
  tags: ["Hash Table", "Design", "Counting"],
  approaches: [
    {
      id: "point-list",
      name: "Point list + counts",
      tagline:
        "Store every point in a dict, then try each stored point as the square's opposite corner.",
      time: "O(n) per count",
      space: "O(n)",
      pseudocode: [
        "add(point):",
        "    cnt[point] += 1",
        "count(point):",
        "    total = 0",
        "    for each stored point (x, y):",
        "        skip if x == px or y == py",
        "        skip if |x - px| != |y - py|",
        "        total += cnt[(x, y)] * cnt[(px, y)] * cnt[(x, py)]",
        "    return total",
      ],
      code: `class DetectSquares:
    def __init__(self):
        self.cnt = {}

    def add(self, point):
        p = tuple(point)
        self.cnt[p] = self.cnt.get(p, 0) + 1

    def count(self, point):
        px, py = point
        total = 0
        for x, y in self.cnt:
            if x == px or y == py:
                continue
            if abs(x - px) != abs(y - py):
                continue
            total += self.cnt[(x, y)] * self.cnt.get((px, y), 0) * self.cnt.get((x, py), 0)
        return total`,
      steps: [
        {
          title: "Empty structure, first point",
          body:
            "`DetectSquares()` starts with an empty `cnt` dictionary: `(x, y) → how many times that point was added`.\n\nThe first call is `add([3, 10])`, so `cnt[(3, 10)]` becomes 1. `count` will later read these multiplicities.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [{ key: "(3, 10)", value: "1", state: "new" }],
            },
            { kind: "vars", items: [{ name: "operation", value: "add([3, 10])" }] },
          ],
        },
        {
          title: "Add (11, 2)",
          body:
            "Second add: a brand-new key, so its count starts at 1.\n\n`cnt` now holds `{(3, 10): 1, (11, 2): 1}` - two distinct points, one copy each.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "operation", value: "add([11, 2])" }] },
          ],
        },
        {
          title: "Add (3, 2)",
          body:
            "Third add, third key. All three stored points now have count 1.\n\nNote that (3, 10) and (3, 2) share `x = 3`, while (11, 2) and (3, 2) share `y = 2` - those relationships are exactly what a square needs.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "1" },
                { key: "(3, 2)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "operation", value: "add([3, 2])" }] },
          ],
        },
        {
          title: "count([11, 10]): total = 0",
          body:
            "A square has four corners: the query `(px, py) = (11, 10)`, a horizontal neighbour `(px, y)`, a vertical neighbour `(x, py)`, and the opposite corner `(x, y)`.\n\nIf we guess the opposite corner, the other two are forced. So iterate over every stored point and start `total = 0`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "1" },
                { key: "(3, 2)", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "px", value: "11" },
                { name: "py", value: "10" },
                { name: "total", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Same row / same column → skip",
          body:
            "First stored point (3, 10): `y == py = 10`, so it lies on the same row as the query - it can never be the opposite corner of a square, only an edge neighbour. Skip it.\n\nNext (11, 2): `x == px = 11`, same column - skip it too. Only points that differ in **both** coordinates are diagonal candidates.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1", state: "muted" },
                { key: "(11, 2)", value: "1", state: "muted" },
                { key: "(3, 2)", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "(3, 10)", value: "same row → skip", state: "muted" },
                { name: "(11, 2)", value: "same column → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check the diagonal: (3, 2)",
          body:
            "For (3, 2) the horizontal gap is `|11 - 3| = 8` and the vertical gap is `|10 - 2| = 8`. Equal gaps mean the point sits on a perfect diagonal of the query - it is a valid opposite corner.\n\nCompute both gaps before deciding; the two calcs show them.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1", state: "muted" },
                { key: "(11, 2)", value: "1", state: "muted" },
                { key: "(3, 2)", value: "1", state: "active" },
              ],
            },
            { kind: "calc", label: "horizontal gap", left: "11", op: "−", right: "3", result: "8" },
            { kind: "calc", label: "vertical gap", left: "10", op: "−", right: "2", result: "8" },
          ],
        },
        {
          title: "The other corners exist → add 1",
          body:
            "With (3, 2) as the opposite corner, the square is forced to use (11, 2) and (3, 10). Look both up in `cnt`: each is 1. The opposite corner is used once per iteration because we loop over distinct dict keys, so this corner contributes `1 × 1 × 1 = 1` square.\n\n`total` becomes 1, and the loop is over.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1", state: "found" },
                { key: "(11, 2)", value: "1", state: "found" },
                { key: "(3, 2)", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cnt[(3, 2)]", value: "1" },
                { name: "cnt[(11, 2)]", value: "1" },
                { name: "cnt[(3, 10)]", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count([14, 8]) → 0",
          body:
            "New query point. Check each stored point as the opposite corner: (3, 10) gives gaps 11 and 2, (11, 2) gives 3 and 6, (3, 2) gives 11 and 6.\n\nNo pair of gaps is equal, so nothing is ever added and `total` stays 0.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1", state: "muted" },
                { key: "(11, 2)", value: "1", state: "muted" },
                { key: "(3, 2)", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "(3, 10) dx", left: "14", op: "−", right: "3", result: "11" },
            { kind: "calc", label: "(3, 10) dy", left: "8", op: "−", right: "10", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "|dx|", value: "11" },
                { name: "|dy|", value: "2" },
                { name: "|dx| = |dy|?", value: "no", state: "muted" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add (11, 2) again",
          body:
            "The same point is added a second time. It is already a key, so its count grows to 2: `cnt[(11, 2)] = 2`.\n\nThis is why `count` multiplies multiplicities instead of only testing presence - duplicate points create duplicate squares.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "2", state: "new" },
                { key: "(3, 2)", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "operation", value: "add([11, 2])" }] },
          ],
        },
        {
          title: "count([11, 10]) → 2",
          body:
            "Same query, same opposite corner (3, 2), same equal gaps of 8. But now the product is `cnt[(3, 2)] × cnt[(11, 2)] × cnt[(3, 10)] = 1 × 2 × 1 = 2`.\n\nTwo squares, because there are two copies of (11, 2) to pair with the other corners.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1", state: "found" },
                { key: "(11, 2)", value: "2", state: "found" },
                { key: "(3, 2)", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 × 2 × 1", value: "2" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All operations done",
          body:
            "Collecting every return value in order: adds return `null`, the two counts returned 1 and 0, and the final count returned 2.\n\nThe structure is correct but each `count` scans all stored points - O(n) per query.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[null, null, null, null, 1, 0, null, 2]",
              sub: "adds return null; counts return 1, 0, 2",
            },
          ],
        },
      ],
    },
    {
      id: "column-index",
      name: "Column index + counts",
      tagline:
        "Group stored points by x, so count only inspects points in the query's own column.",
      time: "O(k) per count (k = points in one column)",
      space: "O(n)",
      pseudocode: [
        "add(point):",
        "    cols[x].add(y)",
        "    cnt[point] += 1",
        "count(point):",
        "    total = 0",
        "    for y in cols[px]:",
        "        if y == py: continue",
        "        d = y - py",
        "        total += cnt[(px, y)] * cnt[(px+d, py)] * cnt[(px+d, y)]",
        "        total += cnt[(px, y)] * cnt[(px-d, py)] * cnt[(px-d, y)]",
        "    return total",
      ],
      code: `class DetectSquares:
    def __init__(self):
        self.cols = {}
        self.cnt = {}

    def add(self, point):
        x, y = point
        self.cols.setdefault(x, set()).add(y)
        self.cnt[(x, y)] = self.cnt.get((x, y), 0) + 1

    def count(self, point):
        px, py = point
        total = 0
        for y in self.cols.get(px, ()):
            if y == py:
                continue
            d = y - py
            total += self.cnt[(px, y)] * self.cnt.get((px + d, py), 0) * self.cnt.get((px + d, y), 0)
            total += self.cnt[(px, y)] * self.cnt.get((px - d, py), 0) * self.cnt.get((px - d, y), 0)
        return total`,
      steps: [
        {
          title: "Index the first point by column",
          body:
            "`cols` maps an x-coordinate to the set of y-values seen at that x; `cnt` keeps the multiplicity of each point.\n\nAdding (3, 10) puts 10 into the column set for x = 3 and sets `cnt[(3, 10)] = 1`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "cols: x → ys", entries: [{ key: "3", value: "{10}", state: "new" }] },
            { kind: "hash", label: "cnt", entries: [{ key: "(3, 10)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Add (11, 2): a new column",
          body:
            "x = 11 has never been seen, so a fresh set is created for it and 2 is inserted. `cnt` gains the point with count 1.\n\n`cols = {3: {10}, 11: {2}}`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cols: x → ys",
              entries: [
                { key: "3", value: "{10}" },
                { key: "11", value: "{2}", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add (3, 2): same column grows",
          body:
            "x = 3 already exists, so its set simply gains 2: `cols[3] = {10, 2}`. The point count is stored separately.\n\nNow column 3 knows both of its points, and column 11 knows one.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "cols: x → ys",
              entries: [
                { key: "3", value: "{10, 2}", state: "new" },
                { key: "11", value: "{2}" },
              ],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "1" },
                { key: "(3, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count([11, 10]): scan column 11",
          body:
            "The query point is `(11, 10)`. Any square using it must have its vertical edge in column `x = 11`, so only `cols[11] = {2}` matters - no need to look at (3, 10) or (3, 2) yet.\n\nFor `y = 2` the side length is `d = y - py = 2 - 10 = -8`. Compute it before looking anything up.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "cols: x → ys",
              entries: [
                { key: "3", value: "{10, 2}", state: "muted" },
                { key: "11", value: "{2}", state: "active" },
              ],
            },
            { kind: "calc", label: "side length", left: "2", op: "−", right: "10", result: "−8" },
            {
              kind: "vars",
              items: [
                { name: "px", value: "11" },
                { name: "py", value: "10" },
                { name: "d", value: "−8" },
              ],
            },
          ],
        },
        {
          title: "Check the right side: 1 × 1 × 1",
          body:
            "The square on the `+d` side uses the corners `(11, 2)`, `(11 + d, 10) = (3, 10)` and `(11 + d, 2) = (3, 2)`. All three are stored with count 1, so this side contributes `1 × 1 × 1 = 1`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(11, 2)", value: "1", state: "found" },
                { key: "(3, 10)", value: "1", state: "found" },
                { key: "(3, 2)", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cnt[(11, 2)]", value: "1" },
                { name: "cnt[(3, 10)]", value: "1" },
                { name: "cnt[(3, 2)]", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check the left side: all missing",
          body:
            "The square on the `-d` side would need `(19, 10)` and `(19, 2)` (since `11 - d = 19`). Neither exists - their counts are 0 - so the product is `1 × 0 × 0 = 0`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cnt lookups",
              entries: [
                { key: "(11, 2)", value: "1" },
                { key: "(19, 10)", value: "0", state: "muted" },
                { key: "(19, 2)", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "left side", value: "1 × 0 × 0 = 0" }] },
          ],
        },
        {
          title: "Return total = 1",
          body:
            "The loop over column 11 is finished: `total = 1 + 0 = 1`. That is exactly the square with corners (11, 10), (11, 2), (3, 10), (3, 2).",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "right side", value: "1" },
                { name: "left side", value: "0" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count([14, 8]) → 0",
          body:
            "Column x = 14 does not exist, so `cols.get(14, ())` is empty and the loop body never runs.\n\nNo points in the column means no square can have a corner at (14, 8): return 0 immediately.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "cols: x → ys",
              entries: [
                { key: "3", value: "{10, 2}" },
                { key: "11", value: "{2}" },
              ],
              emptyHint: "no entry for x = 14 → empty loop",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Add (11, 2) again",
          body:
            "The column set for x = 11 already contains 2, so `cols` does not change. But `cnt[(11, 2)]` becomes 2 - the multiplicity is what makes duplicate squares countable.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cols: x → ys",
              entries: [
                { key: "3", value: "{10, 2}" },
                { key: "11", value: "{2}", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(3, 10)", value: "1" },
                { key: "(11, 2)", value: "2", state: "new" },
                { key: "(3, 2)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "count([11, 10]) → 2",
          body:
            "Same column scan, same `d = -8`, but the right side now multiplies `cnt[(11, 2)] = 2` by the two corners: `2 × 1 × 1 = 2`.\n\nBy grouping on x we only ever inspect points that can actually share a vertical edge with the query.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "(11, 2)", value: "2", state: "found" },
                { key: "(3, 10)", value: "1", state: "found" },
                { key: "(3, 2)", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right side", value: "2 × 1 × 1 = 2" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All operations done",
          body:
            "Returns in order: `[null, null, null, null, 1, 0, null, 2]`.\n\nEach count only walks the y-values in one column, and each add is O(1) on average - this is the optimal design.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[null, null, null, null, 1, 0, null, 2]",
              sub: "O(1) add · O(column size) count",
            },
          ],
        },
      ],
    },
  ],
};
