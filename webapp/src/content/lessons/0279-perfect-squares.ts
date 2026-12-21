import type { Lesson } from "../../lib/types";

export const perfectSquares: Lesson = {
  question: 279,
  statement:
    "Given an integer `n`, return the fewest perfect squares whose sum equals `n`. A perfect square is `1, 4, 9, 16, ...` and the same square may be used more than once.",
  example: {
    input: "n = 12",
    output: "3",
    explanation: "12 = 4 + 4 + 4. No single square is 12 and no two squares sum to 12, so 3 is minimal.",
  },
  tags: ["Math", "Dynamic Programming", "Breadth-First Search"],
  approaches: [
    {
      id: "dp",
      name: "Dynamic programming",
      tagline: "dp[i] = fewest squares summing to i, built from smaller dp values.",
      time: "O(n√n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "for i in 1..n:",
        "    dp[i] = i                    # i copies of 1",
        "    for s in 1..isqrt(i):",
        "        dp[i] = min(dp[i], dp[i - s*s] + 1)",
        "return dp[n]",
      ],
      code: `def num_squares(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = i
        s = 1
        while s * s <= i:
            dp[i] = min(dp[i], dp[i - s * s] + 1)
            s += 1
    return dp[n]`,
      steps: [
        {
          title: "dp[0] = 0, the rest unknown",
          body:
            "`dp[i]` will hold the fewest squares that sum to `i`. The base case is free: 0 needs zero squares.\n\nEvery other entry starts unknown (∞) and is filled left to right - each answer only looks at smaller indexes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
              caption: "dp[i] = fewest squares summing to i",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "squares", value: "1, 4, 9" },
              ],
            },
          ],
        },
        {
          title: "i = 1: dp[0] + 1 = 1",
          body:
            "The only square ≤ 1 is `1`. Take the best way to build `1 − 1 = 0` (zero squares) and add this square: `dp[0] + 1 = 1`.\n\nSo `dp[1] = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "dp[0]", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 2: dp[1] + 1 = 2",
          body:
            "Again only the square 1 fits: `dp[1] + 1 = 1 + 1 = 2`. Two copies of 1 make 2 - and no square equals 2, so that is optimal.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "dp[1]", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 3: dp[2] + 1 = 3",
          body:
            "Same story: `dp[2] + 1 = 2 + 1 = 3`. Three copies of 1 - the worst case `dp[i] = i` is never beaten while only 1 fits.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "dp[2]", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 4, s = 1: dp[3] + 1 = 4",
          body:
            "Now two squares are ≤ 4: `1` and `4`. Compute each candidate before minimizing.\n\n`s = 1`: `dp[3] + 1 = 3 + 1 = 4` - exactly the starting value `dp[4] = 4` (four copies of 1).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 4, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 3: "compare", 4: "active" },
            },
            { kind: "calc", left: "dp[3]", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "i = 4, s = 2: dp[0] + 1 = 1",
          body:
            "`s = 2` means the square is `4` itself: `dp[4 − 4] + 1 = dp[0] + 1 = 0 + 1 = 1`.\n\n1 beats 4, so `dp[4]` becomes 1 - a single square.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "compare", 4: "found" },
            },
            {
              kind: "calc",
              left: "dp[0]",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 < 4 → new best",
            },
          ],
        },
        {
          title: "The same loop fills dp[5..11]",
          body:
            "Nothing new happens for `i = 5..11`: try every square, keep the smallest `dp[i − s*s] + 1`.\n\nThe result is `dp = [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, ∞]`. Squares are instant wins: `dp[4] = dp[9] = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, "∞"],
              states: { 4: "found", 9: "found" },
              caption: "computed left to right; 12 is next",
            },
          ],
        },
        {
          title: "i = 12, s = 1: dp[11] + 1 = 4",
          body:
            "`dp[12]` starts at 12 (twelve copies of 1). The first square proposes `dp[11] + 1 = 3 + 1 = 4` - already a big cut.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 4],
              states: { 11: "compare", 12: "active" },
            },
            { kind: "calc", left: "dp[11]", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "s = 2: dp[8] + 1 = 3 is better",
          body:
            "`dp[12 − 4] + 1 = dp[8] + 1 = 2 + 1 = 3`.\n\n3 < 4, so the current best drops to 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 3],
              states: { 8: "compare", 11: "visited", 12: "active" },
            },
            {
              kind: "calc",
              left: "dp[8]",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 < 4 → new best",
            },
          ],
        },
        {
          title: "s = 3: dp[3] + 1 = 4 is not better",
          body:
            "`dp[12 − 9] + 1 = dp[3] + 1 = 3 + 1 = 4`, which is larger than 3 - the minimum ignores it.\n\nAll squares ≤ 12 have now been tried.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 3],
              states: { 3: "compare", 12: "active" },
            },
            {
              kind: "calc",
              left: "dp[3]",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → keep 3",
            },
          ],
        },
        {
          title: "dp[12] = min(4, 3, 4) = 3",
          body:
            "Collect the three candidates: `4` (square 1), `3` (square 4) and `4` (square 9). The smallest is **3**, so `dp[12] = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 3],
              states: { 12: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "4, 3, 4" },
                { name: "dp[12]", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dp[12] = 3",
          body:
            "The fewest squares for 12 is **3**: `12 = 4 + 4 + 4`. The DP tried every square for every i, so the minimum is exact.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 3],
              states: { 12: "found" },
              caption: "12 = 4 + 4 + 4",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n√n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS over remainders",
      tagline: "Each level subtracts one more square - the first level that hits 0 is the fewest.",
      time: "O(n√n)",
      space: "O(n)",
      pseudocode: [
        "squares = perfect squares up to n",
        "level, frontier, seen = 0, [n], {n}",
        "while frontier:",
        "    level += 1",
        "    next_frontier = []",
        "    for x in frontier:",
        "        for s in squares with s <= x:",
        "            y = x - s",
        "            if y == 0: return level",
        "            if y not in seen: seen.add(y); next_frontier.append(y)",
        "    frontier = next_frontier",
      ],
      code: `def num_squares(n):
    squares = [s * s for s in range(1, int(n ** 0.5) + 1)]
    level, frontier, seen = 0, [n], {n}
    while frontier:
        level += 1
        next_frontier = []
        for x in frontier:
            for s in squares:
                if s > x:
                    break
                y = x - s
                if y == 0:
                    return level
                if y not in seen:
                    seen.add(y)
                    next_frontier.append(y)
        frontier = next_frontier`,
      steps: [
        {
          title: "Shortest path from 12 to 0",
          body:
            "Think of each number as a node with an edge `x → x − s` for every square `s ≤ x`. A path from `n` to 0 is exactly a sum of squares, so the fewest squares is the shortest path.\n\nBFS explores by levels: level 1 is everything one square away, level 2 two squares away, and so on. The first time 0 appears, its level is minimal.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "frontier", values: [12], caption: "queue - process left to right" },
            {
              kind: "vars",
              items: [
                { name: "level", value: "0" },
                { name: "squares", value: "1, 4, 9" },
              ],
            },
          ],
        },
        {
          title: "Level 1: 12 − 1, 12 − 4, 12 − 9",
          body:
            "From 12 subtract every square that fits: `12 − 1 = 11`, `12 − 4 = 8`, `12 − 9 = 3`.\n\nNone of them is 0, and all three are new - they form the level 1 frontier.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "12", op: "−", right: "1", result: "11" },
            { kind: "calc", left: "12", op: "−", right: "4", result: "8" },
            { kind: "calc", left: "12", op: "−", right: "9", result: "3" },
            { kind: "array", label: "frontier (level 1)", values: [11, 8, 3] },
            { kind: "vars", items: [{ name: "level", value: "1" }] },
          ],
        },
        {
          title: "Level 2: expand 11",
          body:
            "Process the level-1 frontier left to right. From 11: `11 − 1 = 10`, `11 − 4 = 7`, `11 − 9 = 2` - all new, all queued at level 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "frontier (level 1)",
              values: [11, 8, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "11", op: "−", right: "1", result: "10" },
            { kind: "calc", left: "11", op: "−", right: "4", result: "7" },
            { kind: "calc", left: "11", op: "−", right: "9", result: "2" },
            { kind: "array", label: "next frontier", values: [10, 7, 2] },
            { kind: "vars", items: [{ name: "level", value: "2" }] },
          ],
        },
        {
          title: "Expand 8: 8 − 4 = 4 is new",
          body:
            "From 8: `8 − 1 = 7` was already queued from 11, so it is skipped. `8 − 4 = 4` is new - 4 joins the frontier.\n\nA value is never re-queued: its first visit is already the shortest.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "frontier (level 1)",
              values: [11, 8, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "1",
              result: "7",
              verdictText: "7 already queued → skip",
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
            {
              kind: "array",
              label: "next frontier",
              values: [10, 7, 2, 4],
              states: { 1: "muted", 3: "found" },
              caption: "7 was queued from 11; 4 is new",
            },
          ],
        },
        {
          title: "Expand 3: nothing new",
          body:
            "`3 − 1 = 2` is already queued, and `3 − 4 < 0`, so the inner loop breaks. The level-2 frontier is complete: `[10, 7, 2, 4]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "frontier (level 1)",
              values: [11, 8, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "2 already queued" },
            { kind: "array", label: "next frontier (level 2)", values: [10, 7, 2, 4] },
            { kind: "vars", items: [{ name: "level", value: "2" }] },
          ],
        },
        {
          title: "Level 3: 4 − 4 = 0",
          body:
            "Level 3 expands 10, 7 and 2 first without reaching 0. Then `x = 4`: `4 − 4 = 0`.\n\nZero appears for the first time - three squares are enough.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "frontier (level 2)",
              values: [10, 7, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "4",
              result: "0",
              verdict: "match",
              verdictText: "reached 0 at level 3",
            },
            { kind: "vars", items: [{ name: "level", value: "3" }] },
          ],
        },
        {
          title: "Return level 3",
          body:
            "The `y == 0` check returns the current level: **3**. The path was `12 → 8 → 4 → 0`, i.e. `12 = 4 + 4 + 4`.\n\nBFS is exact here because every edge costs one square - a shorter sum would have been found at a lower level.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why BFS gives the minimum",
            text: "Levels are explored in order, so the first 0 reached uses the fewest squares. No path can hide at a smaller level.",
          },
          visual: [
            {
              kind: "array",
              label: "shortest path",
              values: [12, 8, 4, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "−4", tone: "mint" },
                { from: 1, to: 2, label: "−4", tone: "mint" },
                { from: 2, to: 3, label: "−4", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "12 = 4 + 4 + 4 · O(n√n) time" },
          ],
        },
      ],
    },
    {
      id: "lagrange",
      name: "Number theory (Lagrange)",
      tagline: "Every n is at most four squares - three formulas decide between 1, 2, 3 and 4.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "r = isqrt(n)",
        "if r*r == n: return 1",
        "m = n",
        "while m % 4 == 0: m //= 4",
        "if m % 8 == 7: return 4",
        "for a in 1..isqrt(n):",
        "    b = isqrt(n - a*a)",
        "    if b*b == n - a*a: return 2",
        "return 3",
      ],
      code: `import math

def num_squares(n):
    r = math.isqrt(n)
    if r * r == n:
        return 1
    m = n
    while m % 4 == 0:
        m //= 4
    if m % 8 == 7:
        return 4
    for a in range(1, math.isqrt(n) + 1):
        b = math.isqrt(n - a * a)
        if b * b == n - a * a:
            return 2
    return 3`,
      steps: [
        {
          title: "Lagrange: the answer is 1-4",
          body:
            "Lagrange's four-square theorem says every positive integer is a sum of at most four squares - so the answer is always one of 1, 2, 3, 4, and three cheap tests decide which.\n\nStart with `r = isqrt(12) = 3`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "squares below 12",
              values: [1, 4, 9],
              caption: "r = 3 is the largest root that fits",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "r", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 × 3 = 9 ≠ 12 → not 1",
          body:
            "Compare `r * r` with `n`: `3 × 3 = 9`, not 12. So 12 is not a perfect square and the answer is not 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < 12 → n is not a square",
            },
          ],
        },
        {
          title: "Strip factors of 4: 12 → 3",
          body:
            "A number of the form `4^k · (8m + 7)` needs exactly four squares. Divide out every factor of 4 first: `12 // 4 = 3`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "m", value: "3" }] },
          ],
        },
        {
          title: "3 % 8 = 3 ≠ 7 → not 4",
          body:
            "Test the `8m + 7` shape: `3 % 8 = 3`, not 7, so the four-square case is out.\n\nHad the remainder been 7, the answer would be 4 immediately.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "8",
              result: "3",
              verdictText: "3 ≠ 7 → keep checking",
            },
          ],
        },
        {
          title: "a = 1: 12 − 1 = 11 is not square",
          body:
            "The only remaining possibility is 3, unless 12 splits into two squares. Try `a = 1`: `12 − 1² = 11`, and `isqrt(11)² = 3² = 9 ≠ 11`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "12", op: "−", right: "1²", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "isqrt(11) = 3" },
                { name: "b²", value: "9 ≠ 11", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a = 2 and 3 also fail",
          body:
            "`a = 2`: `12 − 4 = 8`, and `isqrt(8)² = 2² = 4 ≠ 8`.\n\n`a = 3`: `12 − 9 = 3`, and `isqrt(3)² = 1² = 1 ≠ 3`. No pair of squares adds to 12, so the answer is not 2.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "12", op: "−", right: "2²", result: "8" },
            { kind: "calc", left: "12", op: "−", right: "3²", result: "3" },
            {
              kind: "matrix",
              label: "two-square attempts",
              rows: [
                ["a", "n − a²", "b²", "equal?"],
                ["1", "11", "9", "no"],
                ["2", "8", "4", "no"],
                ["3", "3", "1", "no"],
              ],
              caption: "no b² equals n − a²",
            },
          ],
        },
        {
          title: "No test matched → 3",
          body:
            "12 is not a square, not of the form `4^k(8m+7)`, and not a sum of two squares - so three squares must do: `12 = 4 + 4 + 4`.\n\nThe whole method runs in O(√n) time with O(1) extra space.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(√n) time · O(1) space" }],
        },
      ],
    },
  ],
};
