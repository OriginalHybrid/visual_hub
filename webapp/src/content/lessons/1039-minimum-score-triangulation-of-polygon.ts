import type { Lesson } from "../../lib/types";

export const minScoreTriangulation: Lesson = {
  question: 1039,
  statement:
    "You have a convex polygon with `n` vertices, where `values[i]` is the value of the i-th vertex. Triangulate it with non-crossing diagonals. A triangle `(i, j, k)` scores `values[i] * values[j] * values[k]`, and a triangulation scores the sum of its triangles. Return the minimum possible score.",
  example: {
    input: "values = [1,2,3]",
    output: "6",
    explanation: "A triangle has only one triangulation: the single triangle (0, 1, 2) with score 1 * 2 * 3 = 6.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every third vertex k for the edge (i, j), solve both pieces recursively and keep the cheapest.",
      time: "O(2^n) · exponential",
      space: "O(n) call stack",
      pseudocode: [
        "def dfs(i, j):",
        "    if j - i < 2: return 0",
        "    best = infinity",
        "    for k in i+1 .. j-1:",
        "        score = dfs(i, k) + dfs(k, j) + values[i]*values[j]*values[k]",
        "        best = min(best, score)",
        "    return best",
        "return dfs(0, n - 1)",
      ],
      code: `def min_score_triangulation(values):
    def dfs(i, j):
        if j - i < 2:
            return 0
        best = float("inf")
        for k in range(i + 1, j):
            score = dfs(i, k) + dfs(k, j) + values[i] * values[j] * values[k]
            best = min(best, score)
        return best
    return dfs(0, len(values) - 1)`,
      steps: [
        {
          title: "Every triangulation picks a k",
          body:
            "Fix an edge `(i, j)` of the polygon. In any triangulation, some triangle uses that edge together with a third vertex `k` between them. That triangle splits the polygon into two smaller polygons: `(i..k)` and `(k..j)`.\n\nSo `dfs(i, j)` is the best score for the polygon from i to j, and it tries every `k`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "values (polygon vertices)",
              values: [1, 2, 3],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "edge (i, j)", tone: "amber" }],
              caption: "the polygon wraps around: vertex 2 is next to vertex 0",
            },
          ],
        },
        {
          title: "Base case? j − i = 2 − 0",
          body:
            "The recursion stops when fewer than 3 vertices remain - a segment or a point has no triangle and scores 0.\n\nHere `j - i = 2`, which is not < 2, so `(0..2)` is a real triangle and we continue.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "j − i", op: "=", right: "2 − 0", result: "2" },
            { kind: "vars", items: [{ name: "2 < 2", value: "False → keep going" }] },
          ],
        },
        {
          title: "Left piece: dfs(0, 1)",
          body:
            "For `k = 1` the first recursive call is `dfs(0, 1)`. It sees `j - i = 1 - 0 = 1 < 2`, so it returns 0 immediately - two vertices cannot form a triangle.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1 − 0", op: "=", right: "1", result: "1", verdict: "too-small", verdictText: "1 < 2 → return 0" },
            { kind: "vars", items: [{ name: "dfs(0, 1)", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Right piece: dfs(1, 2)",
          body:
            "The second call is `dfs(1, 2)`: again `j - i = 2 - 1 = 1 < 2`, so it also returns 0.\n\nBoth sub-polygons contain no triangle - the only triangle is the whole polygon.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "k", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2 − 1", op: "=", right: "1", result: "1", verdict: "too-small", verdictText: "1 < 2 → return 0" },
            { kind: "vars", items: [{ name: "dfs(1, 2)", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Triangle score: 1 × 2 × 3",
          body:
            "The triangle `(i, j, k)` = `(0, 2, 1)` contributes `values[0] * values[2] * values[1] = 1 * 2 * 3 = 6`.\n\nCompute it before comparing anything.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "triangle (0, 2, 1)", tone: "amber" }],
            },
            { kind: "calc", label: "triangle score", left: "1 × 2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "Total for k = 1: 0 + 0 + 6",
          body:
            "Add the pieces to the triangle: `score = dfs(0, 1) + dfs(1, 2) + 6 = 0 + 0 + 6 = 6`. Then `best = min(∞, 6) = 6`.\n\nThere is no other k for a triangle, so 6 is final.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "candidate", left: "score", op: "=", right: "0 + 0 + 6", result: "6" },
            { kind: "calc", label: "keep the best", left: "best", op: "=", right: "min(∞, 6)", result: "6", verdict: "match", verdictText: "only split" },
          ],
        },
        {
          title: "Why this is the easy approach",
          body:
            "`dfs(0, 2)` returns 6. On a bigger polygon the same interval is solved again and again from different splits - the recursion re-explores every triangulation, which is exponential (Catalan many).\n\nRemembering finished intervals would fix that, and that is the next approach.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · j=2 → k=1 → 6", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "6" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "The top-level call `dfs(0, n - 1)` returns 6 - the score of the only triangle of `[1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "1 × 2 × 3" }],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but each interval (i, j) is solved once and stored in a dictionary.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, j):",
        "    if j - i < 2: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    best = infinity",
        "    for k in i+1 .. j-1:",
        "        best = min(best, dfs(i, k) + dfs(k, j) + values[i]*values[j]*values[k])",
        "    memo[(i, j)] = best",
        "    return best",
        "return dfs(0, n - 1)",
      ],
      code: `def min_score_triangulation(values):
    memo = {}
    def dfs(i, j):
        if j - i < 2:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        best = float("inf")
        for k in range(i + 1, j):
            score = dfs(i, k) + dfs(k, j) + values[i] * values[j] * values[k]
            best = min(best, score)
        memo[(i, j)] = best
        return best
    return dfs(0, len(values) - 1)`,
      steps: [
        {
          title: "Add a memo",
          body:
            "The recursion solves the same interval many times. Remember each result in a dict keyed by `(i, j)`.\n\nThe memo starts empty and `dfs(0, 2)` is about to run.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no intervals stored yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · j=2", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(0, 2): not a base case",
          body:
            "`j - i = 2 - 0 = 2`, so the polygon has 3 vertices and can form a triangle - the base case does not fire.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "j − i", op: "=", right: "2 − 0", result: "2" },
          ],
        },
        {
          title: "Memo miss for (0, 2)",
          body:
            "Look up `(0, 2)` in the memo: nothing there yet, so the work is done normally. Only completed intervals are stored.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "miss - (0, 2) is not stored" },
            { kind: "vars", items: [{ name: "(0, 2) in memo", value: "False" }] },
          ],
        },
        {
          title: "Solve the pieces: 0 and 0",
          body:
            "For `k = 1`, `dfs(0, 1)` and `dfs(1, 2)` both hit the `< 2` base case and return 0.\n\nThey are not stored in the memo - the base case returns before the cache line.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dfs(0, 1)", value: "0", state: "found" },
                { name: "dfs(1, 2)", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Triangle: 1 × 2 × 3 = 6",
          body: "The triangle spanning `(0, 2)` with `k = 1` scores `1 * 2 * 3 = 6`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "triangle score", left: "1 × 2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "best = min(∞, 6) = 6",
          body:
            "Combine: `0 + 0 + 6 = 6`, and `best` starts at infinity so it becomes 6. There is no other k.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "candidate", left: "score", op: "=", right: "0 + 0 + 6", result: "6" },
            { kind: "calc", label: "keep the best", left: "best", op: "=", right: "min(∞, 6)", result: "6" },
          ],
        },
        {
          title: "Store memo[(0, 2)] = 6",
          body:
            "After the loop the finished interval is cached: `memo[(0, 2)] = 6`. Any future call with the same bounds returns instantly.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 2)", value: "6", state: "new" }] },
            { kind: "calc", left: "memo[(0, 2)]", op: "=", right: "best", result: "6" },
          ],
        },
        {
          title: "Why caching wins",
          body:
            "In a larger polygon, interval `(i, j)` is requested by every triangle that contains it as a side piece. The first call pays the full price; every later call is one dict lookup.\n\nEach of the O(n²) intervals is solved once, with O(n) splits each: O(n³) time.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 2)", value: "6", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · j=2 → return 6", state: "returning" }],
            },
          ],
        },
        {
          title: "Return 6",
          body: "The top-level call returns the cached answer: 6.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n³) time · O(n²) space" }],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill the table by interval length: every polygon i..j is built from shorter ones it already contains.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "n = len(values)",
        "dp = n × n table of zeros      # dp[i][j] = best score for polygon i..j",
        "for length in 3 .. n:",
        "    for i in 0 .. n-length:",
        "        j = i + length - 1",
        "        dp[i][j] = infinity",
        "        for k in i+1 .. j-1:",
        "            score = dp[i][k] + dp[k][j] + values[i]*values[j]*values[k]",
        "            dp[i][j] = min(dp[i][j], score)",
        "return dp[0][n - 1]",
      ],
      code: `def min_score_triangulation(values):
    n = len(values)
    dp = [[0] * n for _ in range(n)]
    for length in range(3, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float("inf")
            for k in range(i + 1, j):
                dp[i][j] = min(dp[i][j],
                               dp[i][k] + dp[k][j] + values[i] * values[j] * values[k])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table of polygons",
          body:
            "`dp[i][j]` = the minimum score for the polygon using vertices `i..j`. Every entry starts at 0.\n\nShort intervals sit near the diagonal and fill first; the answer will be the top-right cell `dp[0][n-1]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "·", "·"],
                ["1", "·", "0", "·"],
                ["2", "·", "·", "0"],
              ],
              caption: "dp[0][2] (top right) will hold the final answer",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Base cases stay 0",
          body:
            "Intervals with one or two vertices (`j - i < 2`) never enter the loop - they keep their initial 0. For n = 3 those are `dp[0][1]` and `dp[1][2]`.\n\nThey are the leaf values the recurrence adds in.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "·"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,2": "found", "2,3": "found" },
              caption: "dp[0][1] = 0 and dp[1][2] = 0: no triangle fits in 2 vertices",
            },
          ],
        },
        {
          title: "length = 3: the only interval",
          body:
            "The outer loop goes by interval length, shortest first, so sub-polygons are ready before they are used. With n = 3 only `length = 3` runs, and `i = 0` is its only start.\n\nCompute the right end: `j = i + length - 1 = 0 + 3 - 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "·"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,3": "active" },
              caption: "the cell for the polygon (0..2)",
            },
            { kind: "calc", left: "j", op: "=", right: "0 + 3 − 1", result: "2" },
          ],
        },
        {
          title: "Start dp[0][2] at infinity",
          body:
            "The cell is filled with a `min` over splits, so it begins at infinity: any real score beats it.\n\nNow every `k` between 0 and 2 is tried - here only `k = 1` exists.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "∞"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,3": "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Triangle score: 1 × 2 × 3",
          body:
            "For `k = 1` the triangle uses vertices 0, 2 and 1: `values[0] * values[2] * values[1] = 1 * 2 * 3 = 6`.\n\nCompute the triangle first, before adding anything.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "triangle (0, 2, 1)", tone: "amber" }],
            },
            { kind: "calc", label: "triangle score", left: "1 × 2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "Add the two pieces: 0 + 0 + 6",
          body:
            "The candidate is `dp[i][k] + dp[k][j] + triangle = dp[0][1] + dp[1][2] + 6 = 0 + 0 + 6 = 6`.\n\nBoth pieces were already solved - that is guaranteed by filling by length.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "∞"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,2": "compare", "2,3": "compare", "1,3": "active" },
              caption: "dp[0][1] and dp[1][2] feed dp[0][2]",
            },
            { kind: "calc", label: "candidate", left: "score", op: "=", right: "0 + 0 + 6", result: "6" },
          ],
        },
        {
          title: "dp[0][2] = min(∞, 6) = 6",
          body:
            "The best split wins: `min(∞, 6) = 6`, and the cell is written into the table.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "6"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,3": "found" },
            },
            { kind: "calc", left: "dp[0][2]", op: "=", right: "min(∞, 6)", result: "6", verdict: "match", verdictText: "table complete" },
          ],
        },
        {
          title: "Return dp[0][2] = 6",
          body:
            "The answer sits in the cell spanning the whole polygon: 6.\n\nTime O(n³) - O(n²) intervals × O(n) splits - and O(n²) memory.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "0", "0", "6"],
                ["1", "·", "0", "0"],
                ["2", "·", "·", "0"],
              ],
              states: { "1,3": "found" },
              caption: "top-right cell = dp[0][n-1]",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
