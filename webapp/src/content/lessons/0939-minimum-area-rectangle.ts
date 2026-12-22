import type { Lesson } from "../../lib/types";

const GRID: (string | number)[][] = [
  ["y↓ x→", 1, 2, 3],
  [3, "●", "", "●"],
  [2, "", "●", ""],
  [1, "●", "", "●"],
];

const GRID_CAPTION =
  "A=(1,1) · B=(1,3) · C=(3,1) · D=(3,3) · E=(2,2) · rows = y, columns = x";

export const minimumAreaRectangle: Lesson = {
  question: 939,
  statement:
    "Given distinct points on the XY plane, return the minimum area of an axis-aligned rectangle formed by four of the points, or 0 if no rectangle exists. The sides must be parallel to the axes and each corner must be one of the given points.",
  example: {
    input: "points = [[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]",
    output: "4",
    explanation:
      "(1,1), (1,3), (3,3), (3,1) form a 2 × 2 rectangle with area 4. The point (2,2) lies inside it but is not a corner.",
  },
  tags: ["Array", "Hash Table", "Geometry", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every group of four points and keep the smallest group that is exactly a rectangle's corners.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "best = ∞",
        "for every 4 points i < j < k < l:",
        "    xs = sorted distinct x of the 4",
        "    ys = sorted distinct y of the 4",
        "    if len(xs) == 2 and len(ys) == 2:",
        "        corners = all (x, y) for x in xs, y in ys",
        "        if corners == the 4 points:",
        "            best = min(best, (xs[1]-xs[0]) * (ys[1]-ys[0]))",
        "return 0 if best == ∞ else best",
      ],
      code: `def min_area_rect(points):
    best = float("inf")
    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            for k in range(j + 1, len(points)):
                for l in range(k + 1, len(points)):
                    quad = [points[i], points[j], points[k], points[l]]
                    xs = sorted({x for x, y in quad})
                    ys = sorted({y for x, y in quad})
                    if len(xs) == 2 and len(ys) == 2:
                        corners = {(x, y) for x in xs for y in ys}
                        if corners == {tuple(p) for p in quad}:
                            best = min(best, (xs[1]-xs[0]) * (ys[1]-ys[0]))
    return 0 if best == float("inf") else best`,
      steps: [
        {
          title: "Try every group of four points",
          body:
            "A rectangle is four points, one per corner. The literal solution enumerates every 4-point group - C(5, 4) = 5 groups here - and asks whether the group is exactly the corners of a rectangle.\n\n`best` starts at ∞ because nothing has been found yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "plane", rows: GRID, caption: GRID_CAPTION },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "groups", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Group 1: A, B, C, D · x-values",
          body:
            "The first group is (1,1), (1,3), (3,1), (3,3). Collect the distinct x-values first: 1 and 3, so `xs = [1, 3]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "vars", items: [{ name: "xs", value: "[1, 3]" }] },
          ],
        },
        {
          title: "Collect y → [1, 3]",
          body:
            "The distinct y-values are also 1 and 3: `ys = [1, 3]`. Two x's and two y's - a rectangle is possible.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "xs", value: "[1, 3]" },
                { name: "ys", value: "[1, 3]" },
              ],
            },
          ],
        },
        {
          title: "Exactly the four corners?",
          body:
            "All combinations of the two x's and two y's give `{(1,1), (1,3), (3,1), (3,3)}` - and that is exactly the group. It is a real rectangle.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "vars", items: [{ name: "corners", value: "4 of 4 match", state: "found" }] },
          ],
        },
        {
          title: "Width 2, height 2",
          body:
            "Width is `3 - 1 = 2` and height is `3 - 1 = 2`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "width", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "height", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Area = 2 × 2 = 4 → best = 4",
          body:
            "`(xs[1]-xs[0]) * (ys[1]-ys[0]) = 2 * 2 = 4`. Since 4 < ∞, `best` becomes 4.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Group 2: A, B, C, E · three x-values",
          body:
            "The next group is (1,1), (1,3), (3,1), (2,2). Its x-values are {1, 3, 2} - three distinct values, so `len(xs) == 2` already fails and the group is rejected.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "2,2": "compare" },
              caption: GRID_CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "xs", value: "[1, 2, 3]" },
                { name: "len(xs)", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The remaining groups all fail",
          body:
            "Every other group contains E as well, so its x-values are {1, 2, 3} again - never exactly 2. No area beats 4.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "2,2": "active", "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
            { kind: "answer", label: "return", value: "4", sub: "the 2 × 2 rectangle" },
          ],
        },
      ],
    },
    {
      id: "group-by-x",
      name: "Group by x + remember y-pairs",
      tagline: "A vertical side is a pair of y-values in one column. Remember where each pair was last seen and multiply.",
      time: "O(n²) worst · O(n^1.5) average",
      space: "O(n)",
      pseudocode: [
        "by_x = group points by their x",
        "last_x = {}          # (y1, y2) -> last x having both",
        "best = ∞",
        "for x in sorted(by_x):",
        "    ys = sorted(by_x[x])",
        "    for each pair y1 < y2 in ys:",
        "        if (y1, y2) in last_x:",
        "            width = x - last_x[(y1, y2)]",
        "            height = y2 - y1",
        "            best = min(best, width * height)",
        "        last_x[(y1, y2)] = x",
        "return 0 if best == ∞ else best",
      ],
      code: `def min_area_rect(points):
    by_x = {}
    for x, y in points:
        by_x.setdefault(x, []).append(y)
    last_x = {}
    best = float("inf")
    for x in sorted(by_x):
        ys = sorted(by_x[x])
        for i in range(len(ys)):
            for j in range(i + 1, len(ys)):
                y1, y2 = ys[i], ys[j]
                if (y1, y2) in last_x:
                    width = x - last_x[(y1, y2)]
                    height = y2 - y1
                    best = min(best, width * height)
                last_x[(y1, y2)] = x
    return 0 if best == float("inf") else best`,
      steps: [
        {
          title: "Group the points by x",
          body:
            "A rectangle has two vertical sides at the same two y-values. So group points by x: x=1 → [1, 3], x=2 → [2], x=3 → [1, 3].\n\n`last_x[(y1, y2)]` will remember the most recent x where the pair y1, y2 both appeared.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              caption: GRID_CAPTION,
            },
            {
              kind: "hash",
              label: "by_x",
              entries: [
                { key: "1", value: "[1, 3]" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[1, 3]" },
              ],
            },
          ],
        },
        {
          title: "x = 1 · sort ys → [1, 3]",
          body:
            "Process columns left to right. At x = 1 the y-values are [1, 3], giving exactly one pair: (1, 3).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "active", "1,1": "active" },
              caption: GRID_CAPTION,
            },
            {
              kind: "hash",
              label: "by_x",
              entries: [
                { key: "1", value: "[1, 3]", state: "active" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[1, 3]" },
              ],
            },
            { kind: "vars", items: [{ name: "pair", value: "(1, 3)" }] },
          ],
        },
        {
          title: "Pair (1, 3): not seen yet",
          body:
            "Look `(1, 3)` up in `last_x` - it is empty, so this is a miss. No rectangle can end here yet.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "last_x", entries: [], emptyHint: "(1, 3) → not found" },
          ],
        },
        {
          title: "Remember x = 1 for (1, 3)",
          body:
            "Store `last_x[(1, 3)] = 1`: this column can serve as the left side of a rectangle if the same y-pair appears at a later x.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "last_x",
              entries: [{ key: "(1, 3)", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "x = 2 · a single y → no pair",
          body:
            "At x = 2 there is only y = 2. A vertical side needs two points in the same column, so nothing happens here.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "2,2": "active" },
              caption: GRID_CAPTION,
            },
            {
              kind: "hash",
              label: "by_x",
              entries: [
                { key: "1", value: "[1, 3]" },
                { key: "2", value: "[2]", state: "active" },
                { key: "3", value: "[1, 3]" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "none" }] },
          ],
        },
        {
          title: "x = 3 · pair (1, 3) is found",
          body:
            "At x = 3 the ys are [1, 3] again - the same pair. Look it up: `last_x[(1, 3)] = 1`, a hit! The points (1,1), (1,3), (3,1), (3,3) all exist.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            {
              kind: "hash",
              label: "last_x",
              entries: [{ key: "(1, 3)", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "width = 3 − 1 = 2 · height = 3 − 1 = 2",
          body:
            "The horizontal distance between the columns is `x - last_x[(1, 3)] = 3 - 1 = 2`, and the vertical side is `y2 - y1 = 3 - 1 = 2`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "width", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "height", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Area = 2 × 2 = 4 → best = 4",
          body:
            "`width * height = 4`, and `best = min(∞, 4) = 4`. Then `last_x[(1, 3)]` is updated to 3.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
            {
              kind: "hash",
              label: "last_x",
              entries: [{ key: "(1, 3)", value: "3", state: "new" }],
            },
          ],
        },
        {
          title: "No more columns → return 4",
          body:
            "The loop over x is finished and `best` is 4, not ∞, so return it. On wide inputs, grouping by the axis with fewer distinct coordinates keeps the pairs small - that is where the average O(n^1.5) comes from.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "answer", label: "return", value: "4", sub: "2 × 2 rectangle" },
          ],
        },
      ],
    },
    {
      id: "diagonal-pairs",
      name: "Diagonal pairs + hash",
      tagline: "A rectangle is fixed by one diagonal: if the two other corners exist, the area follows instantly.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "s = set of all points",
        "best = ∞",
        "for each pair p1, p2 with p1 before p2:",
        "    if p1.x == p2.x or p1.y == p2.y: continue",
        "    if (p1.x, p2.y) in s and (p2.x, p1.y) in s:",
        "        area = |p1.x - p2.x| * |p1.y - p2.y|",
        "        best = min(best, area)",
        "return 0 if best == ∞ else best",
      ],
      code: `def min_area_rect(points):
    s = set(map(tuple, points))
    best = float("inf")
    for i in range(len(points)):
        x1, y1 = points[i]
        for j in range(i + 1, len(points)):
            x2, y2 = points[j]
            if x1 == x2 or y1 == y2:
                continue
            if (x1, y2) in s and (x2, y1) in s:
                area = abs(x1 - x2) * abs(y1 - y2)
                best = min(best, area)
    return 0 if best == float("inf") else best`,
      steps: [
        {
          title: "Put every point in a set",
          body:
            "For a diagonal pair `(x1,y1)`, `(x2,y2)`, the other two corners must be `(x1,y2)` and `(x2,y1)`. A set answers 'does this point exist?' in O(1).\n\nAll five points go in first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "plane", rows: GRID, caption: GRID_CAPTION },
            {
              kind: "hash",
              label: "s",
              entries: [
                { key: "(1, 1)", value: "✓" },
                { key: "(1, 3)", value: "✓" },
                { key: "(3, 1)", value: "✓" },
                { key: "(3, 3)", value: "✓" },
                { key: "(2, 2)", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "A-B and A-C are sides, not diagonals",
          body:
            "A = (1,1) with B = (1,3): the x-values are equal → vertical side. A with C = (3,1): the y-values are equal → horizontal side.\n\nBoth are skipped: only a true diagonal can define a rectangle.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "active", "1,1": "active", "3,3": "active" },
              caption: GRID_CAPTION,
            },
            { kind: "calc", label: "A vs B", left: "1", op: "==", right: "1", result: "True", verdictText: "same x → skip" },
            { kind: "calc", label: "A vs C", left: "1", op: "==", right: "1", result: "True", verdictText: "same y → skip" },
          ],
        },
        {
          title: "Pair A-D: check the other corners",
          body:
            "A = (1,1), D = (3,3): different x and y, so it is a diagonal. The other corners would be `(1,3)` and `(3,1)` - look both up in the set.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "active", "1,3": "active" },
              caption: GRID_CAPTION,
            },
            {
              kind: "hash",
              label: "s",
              entries: [
                { key: "(1, 1)", value: "✓", state: "muted" },
                { key: "(1, 3)", value: "✓", state: "found" },
                { key: "(3, 1)", value: "✓", state: "found" },
                { key: "(3, 3)", value: "✓", state: "muted" },
                { key: "(2, 2)", value: "✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both corners exist → width 2, height 2",
          body:
            "`(1,3)` and `(3,1)` are both in the set, so this diagonal really is a rectangle. Its width is `|3 - 1| = 2` and its height is `|3 - 1| = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "calc", label: "width", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "height", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Area = 2 × 2 = 4 → best = 4",
          body:
            "`area = 2 * 2 = 4`, and `best = min(∞, 4) = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Pair B-C: the same rectangle again",
          body:
            "B = (1,3), C = (3,1): the other corners are (1,1) and (3,3) - both exist. Width and height are again 2, so the area is 4 and `min(4, 4)` stays 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "1,1": "active", "3,3": "active", "3,1": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdictText: "4 < 4 is False → best stays 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Every pair with E misses a corner",
          body:
            "E = (2,2) paired with each of A, B, C, D: for A-E the corners would be (1,2) and (2,1) - neither is in the set. The other three pairs fail the same way.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "2,2": "active", "3,1": "found" },
              caption: GRID_CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "(1, 2) in s", value: "False", state: "muted" },
                { name: "(2, 1) in s", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "No pair produced an area smaller than 4, so return it. Each pair is checked once - O(n²) pairs with O(1) set lookups each.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: GRID,
              states: { "3,1": "found", "1,1": "found", "3,3": "found", "1,3": "found" },
              caption: GRID_CAPTION,
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
