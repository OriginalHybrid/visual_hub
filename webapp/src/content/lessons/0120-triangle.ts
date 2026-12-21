import type { Lesson } from "../../lib/types";

const BASE: (string | number)[][] = [
  [2, "", "", ""],
  [3, 4, "", ""],
  [6, 5, 7, ""],
  [4, 1, 8, 3],
];

export const triangle: Lesson = {
  question: 120,
  statement:
    "Given a `triangle` array, return the minimum path sum from top to bottom. From index `j` of a row you may move to index `j` or `j + 1` of the row below.",
  example: {
    input: "triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]",
    output: "11",
    explanation: "The path 2 → 3 → 5 → 1 sums to 11, the smallest possible.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force-dfs",
      name: "Brute force DFS",
      tagline: "Try every top-to-bottom path by recursion and keep the cheapest.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "dfs(r, c):",
        "    if r == last row: return triangle[r][c]",
        "    down = dfs(r + 1, c)        # straight down",
        "    diag = dfs(r + 1, c + 1)    # down-right",
        "    return triangle[r][c] + min(down, diag)",
        "return dfs(0, 0)",
      ],
      code: `def minimum_total(triangle):
    def dfs(r, c):
        if r == len(triangle) - 1:
            return triangle[r][c]
        down = dfs(r + 1, c)
        diag = dfs(r + 1, c + 1)
        return triangle[r][c] + min(down, diag)
    return dfs(0, 0)`,
      steps: [
        {
          title: "Start at the apex: dfs(0, 0)",
          body:
            "Every top-to-bottom path is a sequence of choices: from a cell, step straight down or down-right. `dfs(r, c)` returns the cheapest total from (r, c) to the bottom.\n\nThe call stack begins with a single frame at the apex.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "0,0": "active" },
              caption: "row = depth · column = position in the row",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "r=0 · c=0", state: "active" }] },
          ],
        },
        {
          title: "Not the bottom → go down first",
          body:
            "`r = 0` is not the last row, so (0,0) needs answers from both children. It asks the left one first: `down = dfs(1, 0)`.\n\nThe new frame is pushed on top and the parent waits. No arithmetic has happened yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "last row", value: "3" },
                { name: "r == last?", value: "no" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "r=1 · c=0", state: "active" },
                { name: "dfs(0, 0)", args: "waiting on down", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Bore down to the first leaf",
          body:
            "The left branch keeps descending: (1,0) calls (2,0), which calls (3,0). At `r = 3` the base case fires - the bottom row has no children.\n\nFour frames are stacked, one per row.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "3,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 0)", args: "r=3 · c=0 · bottom", state: "active" },
                { name: "dfs(2, 0)", args: "waiting on down", state: "waiting" },
                { name: "dfs(1, 0)", args: "waiting on down", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting on down", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The leaf returns 4",
          body:
            "`triangle[3][0] = 4` and there is nothing below it, so 4 is the cheapest path from this cell. It travels back to (2,0) as `down`.\n\nNow (2,0) can request its down-right child.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "triangle", rows: BASE, states: { "3,0": "found" } },
            { kind: "vars", items: [{ name: "down", value: "4", state: "new" }, { name: "diag", value: "?" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "down = 4", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right child: dfs(3, 1) = 1",
          body:
            "The down-right branch from (2,0) is the leaf (3,1): `triangle[3][1] = 1`.\n\nBoth children of (2,0) are known now - `down = 4`, `diag = 1` - so the comparison can finally happen.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "triangle", rows: BASE, states: { "3,0": "found", "3,1": "found" } },
            { kind: "vars", items: [{ name: "down", value: "4" }, { name: "diag", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "diag = 1 · both children ready", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "min(4, 1) = 1 → (2,0) returns 7",
          body:
            "First compare the two children - only the cheaper one can be on the best path: `min(4, 1) = 1`.\n\nThen add the cell's own value: `6 + 1 = 7`. That is the cheapest path from (2,0) to the bottom.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "2,0": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "4", op: "vs", right: "1", result: "1" },
            { kind: "calc", label: "add the cell", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "returns 7", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(1,0) explores its diagonal child",
          body:
            "Back at (1,0): `down = 7`. It now calls `diag = dfs(2, 1)`, whose left child is (3,1) - the leaf we already solved.\n\nNothing is remembered between calls, so that leaf is visited and summed all over again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "2,1": "active", "3,1": "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "r=2 · c=1", state: "active" },
                { name: "dfs(1, 0)", args: "waiting on diag", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2,1): min(1, 8) = 1 → returns 6",
          body:
            "At (2,1) the children are `triangle[3][1] = 1` (recomputed!) and `triangle[3][2] = 8`. Compare: `min(1, 8) = 1`, then add: `5 + 1 = 6`.\n\nOne leaf has already been summed twice, and the waste compounds at every level above.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "2,1": "active", "3,1": "compare", "3,2": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "1", op: "vs", right: "8", result: "1" },
            { kind: "calc", label: "add the cell", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "returns 6", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(1,0) returns 3 + min(7, 6) = 9",
          body:
            "Both children of (1,0) are in: `down = 7` and `diag = 6`. The cheaper is `min(7, 6) = 6`, so the best path from (1,0) costs `3 + 6 = 9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "1,0": "active", "2,0": "compare", "2,1": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "7", op: "vs", right: "6", result: "6" },
            { kind: "calc", label: "add the cell", left: "3", op: "+", right: "6", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "returns 9", state: "active" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All paths tried → 11",
          body:
            "The right half repeats the same story: `dfs(1, 1)` returns `4 + min(6, 10) = 10`, and the apex finally takes `2 + min(9, 10) = 11`.\n\nEvery root-to-leaf path is summed at least once - 8 paths for 4 rows, about `2^(rows-1)` in general.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "triangle", rows: BASE, states: { "0,0": "found" } },
            { kind: "answer", label: "return", value: "11", sub: "path 2 → 3 → 5 → 1" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but cache each cell's answer so shared sub-triangles are solved once.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "dfs(r, c):",
        "    if r == last row: return triangle[r][c]",
        "    if (r, c) in memo: return memo[(r, c)]",
        "    best = triangle[r][c] + min(dfs(r+1, c), dfs(r+1, c+1))",
        "    memo[(r, c)] = best",
        "    return best",
        "return dfs(0, 0)",
      ],
      code: `def minimum_total(triangle):
    memo = {}
    def dfs(r, c):
        if r == len(triangle) - 1:
            return triangle[r][c]
        if (r, c) in memo:
            return memo[(r, c)]
        best = triangle[r][c] + min(dfs(r + 1, c), dfs(r + 1, c + 1))
        memo[(r, c)] = best
        return best
    return dfs(0, 0)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "The brute force re-solved (3,1) for every path that reached it. `memo[(r, c)]` will store each cell's answer the first time it is computed, and every later call returns it instantly.\n\nThe cache starts empty and the descent begins at the apex.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "triangle", rows: BASE, states: { "0,0": "active" } },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "r=0 · c=0", state: "active" }] },
          ],
        },
        {
          title: "(2,0): min(4, 1) = 1 → 6 + 1 = 7",
          body:
            "The first path reaches (2,0), whose children are the leaves 4 and 1. Compare first: `min(4, 1) = 1`. Then add the cell: `6 + 1 = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "2,0": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "4", op: "vs", right: "1", result: "1" },
            { kind: "calc", label: "add the cell", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "r=2 · c=0", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cache it: memo[(2, 0)] = 7",
          body:
            "Before returning, the result is stored. Any later path that reaches (2,0) will read this 7 instead of recursing again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "triangle", rows: BASE, states: { "2,0": "found" } },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 0)", value: "7", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "returns 7", state: "active" },
                { name: "dfs(1, 0)", args: "", state: "waiting" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Fill the rest of row 2",
          body:
            "(2,1): `min(1, 8) = 1` → `5 + 1 = 6`.\n\n(2,2): `min(8, 3) = 3` → `7 + 3 = 10`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "2,1": "active", "2,2": "active", "3,1": "compare", "3,2": "compare", "3,3": "compare" },
            },
            { kind: "calc", label: "5 + min(1, 8)", left: "5", op: "+", right: "min(1, 8)", result: "6" },
            { kind: "calc", label: "7 + min(8, 3)", left: "7", op: "+", right: "min(8, 3)", result: "10" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 0)", value: "7" }] },
          ],
        },
        {
          title: "Row 2 is fully cached",
          body:
            "Store both: `memo[(2, 1)] = 6` and `memo[(2, 2)] = 10`. The whole bottom of the triangle now answers in O(1) - no leaf will ever be summed twice again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0)", value: "7" },
                { key: "(2, 1)", value: "6", state: "new" },
                { key: "(2, 2)", value: "10", state: "new" },
              ],
            },
            { kind: "matrix", label: "triangle", rows: BASE, states: { "2,0": "found", "2,1": "found", "2,2": "found" } },
          ],
        },
        {
          title: "(1,0): min(7, 6) = 6 → 3 + 6 = 9",
          body:
            "Climbing back, (1,0) gets `down = 7` and `diag = 6` from its children. Compare: `min(7, 6) = 6`, then add: `3 + 6 = 9`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "1,0": "active", "2,0": "compare", "2,1": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "7", op: "vs", right: "6", result: "6" },
            { kind: "calc", label: "add the cell", left: "3", op: "+", right: "6", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "r=1 · c=0", state: "active" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cache (1, 0) = 9",
          body:
            "One more entry. From now on the left half of the triangle costs a single dictionary lookup.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0)", value: "7" },
                { key: "(2, 1)", value: "6" },
                { key: "(2, 2)", value: "10" },
                { key: "(1, 0)", value: "9", state: "new" },
              ],
            },
            { kind: "matrix", label: "triangle", rows: BASE, states: { "1,0": "found" } },
          ],
        },
        {
          title: "(1,1) hits the cache twice",
          body:
            "(1,1) needs `dfs(2, 1)` and `dfs(2, 2)` - both already in `memo`. Each call returns immediately, so the recursion never leaves row 1.\n\nWithout the cache this subtree would be re-explored from scratch.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "1,1": "active", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0)", value: "7" },
                { key: "(2, 1)", value: "6", state: "found" },
                { key: "(2, 2)", value: "10", state: "found" },
                { key: "(1, 0)", value: "9" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "r=1 · c=1", state: "active" },
                { name: "dfs(0, 0)", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "calls saved", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(1,1): min(6, 10) = 6 → 4 + 6 = 10",
          body:
            "With cached children 6 and 10 the comparison is instant: `min(6, 10) = 6`, then `4 + 6 = 10`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "1,1": "active", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "6", op: "vs", right: "10", result: "6" },
            { kind: "calc", label: "add the cell", left: "4", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "Cache (1, 1) = 10",
          body:
            "The last interior cell is stored. Row 1 now mirrors row 2: every entry is a finished answer.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0)", value: "7" },
                { key: "(2, 1)", value: "6" },
                { key: "(2, 2)", value: "10" },
                { key: "(1, 0)", value: "9" },
                { key: "(1, 1)", value: "10", state: "new" },
              ],
            },
            { kind: "matrix", label: "triangle", rows: BASE, states: { "1,1": "found" } },
          ],
        },
        {
          title: "Apex: min(9, 10) = 9 → 2 + 9 = 11",
          body:
            "The apex reads both cached children: `min(9, 10) = 9`, then `2 + 9 = 11`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: { "0,0": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "cheaper child", left: "9", op: "vs", right: "10", result: "9" },
            { kind: "calc", label: "add the cell", left: "2", op: "+", right: "9", result: "11" },
          ],
        },
        {
          title: "Return 11",
          body:
            "Each interior cell is computed exactly once instead of once per path: about `rows²/2` cells versus `2^(rows-1)` path sums - at 20 rows that is 210 cells against 524,288 paths. The cache turns an exponential recursion into a quadratic one.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "11", sub: "memoized · O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP (in place)",
      tagline: "Start from the bottom row and fold the triangle upward: every cell becomes its own cheapest path.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "for r from len(triangle)-2 down to 0:",
        "    for j from 0 to r:",
        "        best_below = min(triangle[r+1][j], triangle[r+1][j+1])",
        "        triangle[r][j] += best_below",
        "return triangle[0][0]",
      ],
      code: `def minimum_total(triangle):
    for r in range(len(triangle) - 2, -1, -1):
        for j in range(r + 1):
            best_below = min(triangle[r + 1][j], triangle[r + 1][j + 1])
            triangle[r][j] += best_below
    return triangle[0][0]`,
      steps: [
        {
          title: "Flip the direction: solve from the bottom",
          body:
            "A cell's cheapest path is its value plus the cheaper of its two children. If the row below is already solved, each cell above costs one comparison and one addition.\n\nSo start at the second-to-last row and walk upward - no recursion at all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              caption: "each cell will be overwritten with its cheapest path to the bottom",
            },
            { kind: "vars", items: [{ name: "rows", value: "4" }, { name: "r starts at", value: "2" }] },
          ],
        },
        {
          title: "Row 2: compare with the two children",
          body:
            "Row 2 is the second-to-last, so its children are the raw bottom row. For each cell work out the cheaper child first: `min(4, 1) = 1`, `min(1, 8) = 1`, `min(8, 3) = 3`.\n\nNothing is written yet - these are only the right-hand sides.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: BASE,
              states: {
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
                "3,3": "compare",
              },
            },
            { kind: "calc", label: "r=2 · j=0", left: "6", op: "+", right: "min(4, 1)", result: "7" },
            { kind: "calc", label: "r=2 · j=1", left: "5", op: "+", right: "min(1, 8)", result: "6" },
            { kind: "calc", label: "r=2 · j=2", left: "7", op: "+", right: "min(8, 3)", result: "10" },
          ],
        },
        {
          title: "Write row 2: [7, 6, 10]",
          body:
            "`triangle[2]` becomes `[7, 6, 10]`. The bottom row is no longer needed - row 2 is now the solved frontier for the row above.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [2, "", "", ""],
                [3, 4, "", ""],
                [7, 6, 10, ""],
                [4, 1, 8, 3],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "in place: the old values of row 2 are gone",
            },
          ],
        },
        {
          title: "Row 1: min(7, 6) and min(6, 10)",
          body:
            "The children of row 1 are the freshly solved row 2. `3 + min(7, 6) = 3 + 6 = 9` and `4 + min(6, 10) = 4 + 6 = 10`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [2, "", "", ""],
                [3, 4, "", ""],
                [7, 6, 10, ""],
                [4, 1, 8, 3],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "r=1 · j=0", left: "3", op: "+", right: "min(7, 6)", result: "9" },
            { kind: "calc", label: "r=1 · j=1", left: "4", op: "+", right: "min(6, 10)", result: "10" },
          ],
        },
        {
          title: "Write row 1: [9, 10]",
          body:
            "Only two numbers remain in the middle: `[9, 10]`. Each already contains the best path from that cell down.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [2, "", "", ""],
                [9, 10, "", ""],
                [7, 6, 10, ""],
                [4, 1, 8, 3],
              ],
              states: { "1,0": "found", "1,1": "found", "2,0": "visited", "2,1": "visited", "2,2": "visited" },
            },
          ],
        },
        {
          title: "Apex: min(9, 10) = 9",
          body:
            "The last cell compares its two children: `min(9, 10) = 9`, so its best total is `2 + 9 = 11`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [2, "", "", ""],
                [9, 10, "", ""],
                [7, 6, 10, ""],
                [4, 1, 8, 3],
              ],
              states: { "0,0": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "r=0 · j=0", left: "2", op: "+", right: "min(9, 10)", result: "11" },
          ],
        },
        {
          title: "Write the apex: 11",
          body:
            "`triangle[0][0]` becomes 11 - the minimum path sum now sits in the very first cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triangle",
              rows: [
                [11, "", "", ""],
                [9, 10, "", ""],
                [7, 6, 10, ""],
                [4, 1, 8, 3],
              ],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "Return triangle[0][0] = 11",
          body:
            "Every cell is touched once: `rows·(rows−1)/2` additions in total, so O(rows²) time. Only the input triangle was modified - O(1) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "O(n²) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
