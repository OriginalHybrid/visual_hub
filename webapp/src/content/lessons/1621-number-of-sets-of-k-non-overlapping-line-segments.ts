import type { Lesson } from "../../lib/types";

export const numberOfSetsOfKNonOverlappingLineSegments: Lesson = {
  question: 1621,
  statement:
    "Given `n` points at x = 0, 1, ..., n-1 on a 1-D plane, count the ways to draw exactly `k` non-overlapping line segments, each covering two or more points with integer endpoints. Segments may share endpoints, and the answer is returned modulo 10⁹ + 7.",
  example: {
    input: "n = 4, k = 2",
    output: "5",
    explanation:
      "The five sets are [0,1]+[1,2], [0,1]+[1,3], [0,1]+[2,3], [0,2]+[2,3] and [1,2]+[2,3].",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "brute-force-recursion",
      name: "Brute force recursion",
      tagline: "Pick a segment, then recursively pick the next one starting at or after its right end.",
      time: "O(n^(2k))",
      space: "O(k)",
      pseudocode: [
        "def ways(start, left):",
        "    if left == 0:",
        "        return 1",
        "    total = 0",
        "    for a in range(start, n):",
        "        for b in range(a + 1, n):",
        "            total += ways(b, left - 1)",
        "    return total",
        "return ways(0, k) % MOD",
      ],
      code: `def number_of_sets(n, k):
    MOD = 10**9 + 7

    def ways(start, left):
        if left == 0:
            return 1
        total = 0
        for a in range(start, n):
            for b in range(a + 1, n):
                total += ways(b, left - 1)
        return total

    return ways(0, k) % MOD`,
      steps: [
        {
          title: "Top call: ways(0, 2)",
          body:
            "We count sets of segments from left to right: choose a segment `[a, b]`, then the next one must start at `b` or later - `b` itself is allowed, because segments may share endpoints.\n\nNothing is chosen yet: `start = 0` and `left = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
                { name: "left", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "ways(0, 2)", args: "start = 0 · left = 2", state: "active" }],
            },
          ],
        },
        {
          title: "First segment: a = 0",
          body:
            "The outer loop tries every possible left endpoint, starting at `a = 0`.\n\nFor each `a`, the inner loop will try every right endpoint `b > a`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Try b = 1: segment [0, 1]",
          body:
            "The smallest legal segment covers two points, so `b` starts at `a + 1 = 1`. That is the segment `[0, 1]`.\n\nChoosing it leaves `left - 1 = 1` more segment to place, starting no earlier than `b = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "[0, 1]", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "b", value: "1" },
                { name: "next left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Recurse: ways(1, 1)",
          body:
            "After fixing `[0, 1]`, the remaining segment may start at 1 - sharing the endpoint is allowed. So we call `ways(b, left - 1) = ways(1, 1)`.\n\nThe call stack now has two frames.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "start", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "[0, 1]", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1, 1)", args: "start = 1 · left = 1", state: "active" },
                { name: "ways(0, 2)", args: "waiting for the sum", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: left = 0 returns 1",
          body:
            "Choosing the segment `[1, 2]` leaves `ways(2, 0)`. In that call `left` is 0 - nothing more to place - so it returns 1.\n\nThat is one complete set: `[0, 1] + [1, 2]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 1, to: 2, label: "[1, 2]", tone: "amber" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 0)", args: "left = 0 → return 1", state: "active" },
                { name: "ways(1, 1)", args: "waiting", state: "waiting" },
                { name: "ways(0, 2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1, 1) = 3",
          body:
            "Back in `ways(1, 1)`, the loop keeps going: `[1, 3]` and `[2, 3]` are also legal single segments, each returning 1.\n\nSo `ways(1, 1) = 1 + 1 + 1 = 3` - all sets whose first segment is `[0, 1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited" },
              connectors: [
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "ways(0, 2)", args: "adds 3 to total", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ways(1, 1)", value: "3", state: "found" },
                { name: "total so far", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Back at top: b = 2",
          body:
            "The top call continues with the next first segment: `[0, 2]`. The second segment can only start at 2 or later, and the only option is `[2, 3]` - that adds 1.\n\nRunning total: `3 + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 0: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, label: "[0, 2]", tone: "amber" },
                { from: 2, to: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 1)", args: "only [2, 3] → 1", state: "active" },
                { name: "ways(0, 2)", args: "total = 3 + 1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "The last set: [1, 2] + [2, 3]",
          body:
            "`b = 3` gives `ways(3, 1) = 0` - no room left for a second segment. Then `a` moves to 1: `[1, 2]` leaves `ways(2, 1) = 1`, the set `[1, 2] + [2, 3]`.\n\nEvery later choice is 0, so the total is `3 + 1 + 0 + 1 = 5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              states: { 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 1, to: 2, label: "[1, 2]", tone: "amber" },
                { from: 2, to: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Return 5",
          body:
            "`ways(0, 2)` returns 5, and the modulo leaves it unchanged. Every set was counted exactly once, but the recursion re-explores the same suffixes over and over - that is what the next approach fixes.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "2 segments on 4 points" },
          ],
        },
      ],
    },
    {
      id: "dp-prefix-sum",
      name: "DP with prefix sums",
      tagline: "dp[i][j] counts ways on the first i points; a running prefix folds the inner sum into O(1).",
      time: "O(nk)",
      space: "O(nk)",
      pseudocode: [
        "dp[i][j] = ways using points 0..i-1 and j segments",
        "dp[i][0] = 1 for every i",
        "for j in 1..k:",
        "    prefix = 0            # sum of dp[u][j-1] for u < i",
        "    for i in 1..n:",
        "        dp[i][j] = dp[i-1][j] + prefix",
        "        prefix += dp[i][j-1]",
        "return dp[n][k]",
      ],
      code: `def number_of_sets(n, k):
    MOD = 10**9 + 7
    dp = [[0] * (k + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = 1
    for j in range(1, k + 1):
        prefix = 0
        for i in range(1, n + 1):
            dp[i][j] = (dp[i - 1][j] + prefix) % MOD
            prefix = (prefix + dp[i][j - 1]) % MOD
    return dp[n][k]`,
      steps: [
        {
          title: "A table instead of a tree",
          body:
            "`dp[i][j]` counts ways using only the first `i` points (`0 .. i-1`) with `j` segments. With zero segments there is exactly one way - draw nothing - so the whole first column is 1.\n\nThe rows will be filled left to right, one segment count at a time.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp · rows = points used, cols = segments",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found" },
              caption: "dp[i][0] = 1",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "j = 1: prefix starts empty",
          body:
            "Fix the number of segments `j = 1`. For a new point `i-1` there are two cases: leave it unused (`dp[i-1][j]`), or end a segment at it, starting from any `u <= i-2` (`dp[u][j-1]` summed).\n\nThe running `prefix` holds that sum, so it starts at 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "prefix", value: "0", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              caption: "segments may share endpoints, so a segment ending at i-1 may start at any u <= i-2",
            },
          ],
        },
        {
          title: "i = 1: dp[1][1] = 0",
          body:
            "`dp[1][1] = dp[0][1] + prefix = 0 + 0 = 0` - a single point cannot hold a segment.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "0,1": "compare", "1,1": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "prefix picks up dp[1][0] = 1",
          body:
            "After writing the cell, `prefix += dp[i][j-1]` = `0 + dp[1][0] = 1`.\n\nFor the next `i`, the prefix is exactly the sum of the previous column above it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "1,0": "active", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 0 + 1 = 1",
          body:
            "`dp[2][1] = dp[1][1] + prefix = 0 + 1 = 1` - the single segment `[0, 1]`. Then the prefix becomes `1 + dp[2][0] = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 1, 0],
                [1, 0, 0],
                [1, 0, 0],
              ],
              states: { "1,1": "compare", "2,1": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 3: 1 + 2 = 3",
          body:
            "`dp[3][1] = dp[2][1] + 2 = 3`: the segments `[0,1]`, `[0,2]` and `[1,2]` inside three points. The prefix grows to 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 1, 0],
                [1, 3, 0],
                [1, 0, 0],
              ],
              states: { "2,1": "compare", "3,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "i = 4: 3 + 3 = 6",
          body:
            "`dp[4][1] = 3 + 3 = 6` - all six segments that fit in four points. Column `j = 1` is complete.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 1, 0],
                [1, 3, 0],
                [1, 6, 0],
              ],
              states: { "3,1": "compare", "4,1": "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "j = 2: the first real cell",
          body:
            "Reset `prefix = 0` and fill column 2 the same way. Rows 1 and 2 stay 0; at `i = 3`, `dp[3][2] = dp[2][2] + prefix`, where `prefix = dp[1][1] + dp[2][1] = 0 + 1 = 1`.\n\nSo `dp[3][2] = 1` - the only set is `[0,1] + [1,2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 1, 0],
                [1, 3, 1],
                [1, 6, 0],
              ],
              states: { "2,2": "compare", "3,2": "active", "1,1": "visited", "2,1": "visited" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 4: 1 + 4 = 5",
          body:
            "Now `prefix = dp[1][1] + dp[2][1] + dp[3][1] = 0 + 1 + 3 = 4`, so `dp[4][2] = dp[3][2] + 4 = 1 + 4 = 5`.\n\nThe answer is the bottom-right cell.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 1, 0],
                [1, 3, 1],
                [1, 6, 5],
              ],
              states: { "3,2": "compare", "4,2": "active", "1,1": "visited", "2,1": "visited", "3,1": "visited" },
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Return dp[4][2] = 5",
          body:
            "`dp[n][k] = 5`. Every cell is computed once and the expensive inner sum became a single addition.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(nk) time · O(nk) space" },
          ],
        },
      ],
    },
    {
      id: "stars-and-bars",
      name: "Stars and bars + nCr",
      tagline: "Every set is a composition of n-1 unit gaps, so the count collapses to one binomial coefficient.",
      time: "O(n + k) precompute, then O(1)",
      space: "O(n + k)",
      pseudocode: [
        "# one way = lengths of k segments (>=1) and k+1 gaps (>=0)",
        "# together they cover the n-1 unit gaps between points",
        "reserve 1 unit per segment: remaining = n - 1 - k",
        "# 2k+1 variables, each >= 0, summing to n-1-k",
        "# stars and bars: H(2k+1, n-1-k) = C(n+k-1, 2k)",
        "precompute fact[0..n+k-1]",
        "precompute inv_fact with Fermat's little theorem",
        "return fact[n+k-1] * inv_fact[2k] * inv_fact[n-k-1]",
      ],
      code: `MOD = 10**9 + 7

def number_of_sets(n, k):
    N = n + k - 1
    fact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact = [1] * (N + 1)
    inv_fact[N] = pow(fact[N], MOD - 2, MOD)
    for i in range(N, 0, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD
    return fact[N] * inv_fact[2 * k] % MOD * inv_fact[N - 2 * k] % MOD`,
      steps: [
        {
          title: "From geometry to lengths",
          body:
            "Between the `n` points there are `n-1` unit gaps. A set of `k` segments is fully described by the lengths of the segments and of the gaps before, between and after them - together they cover every unit gap exactly once.\n\nFor `n = 4`: 3 unit gaps.",
          pseudoLine: 1,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 1, 2, 3],
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "unit gaps", value: "n − 1 = 3" },
                { name: "segments", value: "k = 2" },
              ],
            },
          ],
        },
        {
          title: "Reserve 1 unit per segment",
          body:
            "A segment must cover at least two points, so each one needs at least 1 unit. Reserve one unit for each of the 2 segments: `3 - 2 = 1` unit is left to distribute freely.",
          pseudoLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "segments", value: "2", state: "active" },
                { name: "remaining units", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Stars and bars: 5 variables, sum 1",
          body:
            "After reserving, we have `k` segments and `k+1` gaps = `2k+1 = 5` variables, all >= 0, that must sum to 1. The number of solutions is `H(5, 1) = C(5+1-1, 1) = C(5, 1) = 5`.\n\nThat already equals the answer.",
          pseudoLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "segments", value: "2" },
                { name: "gaps", value: "3" },
                { name: "variables", value: "5" },
                { name: "sum", value: "1" },
              ],
            },
            { kind: "calc", left: "5", op: "choose", right: "1", result: "5", verdict: "match", verdictText: "H(5, 1)" },
          ],
        },
        {
          title: "Simplify to C(n+k-1, 2k)",
          body:
            "The identity `C(m+r-1, r) = C(m+r-1, m-1)` collapses the double sum: `C(n+k-1, n-k-1) = C(n+k-1, 2k)`.\n\nFor `n = 4, k = 2` that is `C(5, 4) = 5`.",
          pseudoLine: 5,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "choose",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "C(n+k-1, 2k) with n=4, k=2",
            },
          ],
        },
        {
          title: "Fill fact up to N = 5",
          body:
            "`fact[i] = i! mod p`, built as a rolling product: `1, 1, 2, 6, 24, 120`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fact",
              values: [1, 1, 2, 6, 24, 120],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
            },
          ],
        },
        {
          title: "inv_fact[5] = 120^(p−2) mod p",
          body:
            "By Fermat's little theorem, the inverse of `a` is `a^(p-2) mod p` when `p` is prime. So `inv_fact[5] = 120^(10⁹+5) mod (10⁹+7) = 808333339`.\n\nCheck: `120 × 808333339 ≡ 1 (mod p)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "120", op: "^", right: "p − 2", result: "808333339" },
            { kind: "vars", items: [{ name: "p", value: "10⁹ + 7" }, { name: "inv_fact[5]", value: "808333339", state: "new" }] },
          ],
        },
        {
          title: "Fill inv_fact downward",
          body:
            "`inv_fact[i-1] = inv_fact[i] * i`, because `1/(i-1)! = i / i!`. Walking down from 5 gives `[1, 1, 500000004, 166666668, 41666667, 808333339]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "inv_fact",
              values: [1, 1, 500000004, 166666668, 41666667, 808333339],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "visited", 3: "visited", 4: "active", 5: "found" },
            },
          ],
        },
        {
          title: "Multiply: C(5, 4) = 5",
          body:
            "`fact[5] × inv_fact[4] × inv_fact[1] = 120 × 41666667 × 1`. The product is `5000000040`, and reducing modulo `10⁹+7` gives 5.\n\nOne formula, one answer.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "120", op: "×", right: "41666667", result: "5000000040" },
            { kind: "calc", left: "5000000040", op: "mod", right: "1000000007", result: "5", verdict: "match", verdictText: "C(5, 4) = 5" },
            { kind: "answer", label: "return", value: "5", sub: "O(1) after precomputation" },
          ],
        },
      ],
    },
  ],
};
