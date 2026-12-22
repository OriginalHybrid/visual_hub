import type { Lesson } from "../../lib/types";

export const eggDropWith2Eggs: Lesson = {
  question: 1884,
  statement:
    "You have two identical eggs and a building with `n` floors. There is a floor `f` (with `0 ≤ f ≤ n`) such that an egg dropped from a floor above `f` breaks, while an egg dropped from `f` or below survives. Return the minimum number of drops needed in the worst case to determine `f` with certainty.",
  example: {
    input: "n = 2",
    output: "2",
    explanation:
      "Drop from floor 1. If it breaks, f = 0. If it survives, drop from floor 2: breaking means f = 1, surviving means f = 2. One drop can never separate the three possibilities, so 2 is the minimum.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every first drop, take the worst branch, keep the best first drop.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "drops(eggs, floors):",
        "    if floors <= 1: return floors",
        "    if eggs == 1: return floors",
        "    best = infinity",
        "    for k in 1 .. floors:              # first drop from floor k",
        "        breaks = drops(eggs - 1, k - 1)",
        "        holds  = drops(eggs, floors - k)",
        "        best = min(best, 1 + max(breaks, holds))",
        "    return best",
      ],
      code: `def two_egg_drop(n):
    def drops(eggs, floors):
        if floors <= 1:
            return floors
        if eggs == 1:
            return floors
        best = float("inf")
        for k in range(1, floors + 1):
            worst = 1 + max(drops(eggs - 1, k - 1), drops(eggs, floors - k))
            best = min(best, worst)
        return best
    return drops(2, n)`,
      steps: [
        {
          title: "One drop, two futures",
          body:
            "A drop from floor `k` either breaks the egg (you are left with 1 egg and floors `1..k-1` to check) or it survives (2 eggs, floors `k+1..n`). You must be ready for the worse one, so dropping at `k` costs `1 + max(breaks, holds)`.\n\nThe recursion tries every `k` and returns the smallest such cost. Start with `n = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drops", args: "eggs = 2 · floors = 2", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "eggs", value: "2" },
                { name: "floors", value: "2" },
              ],
            },
          ],
        },
        {
          title: "k = 1: the egg breaks",
          body:
            "Drop the first egg from floor 1. If it breaks, `f` must be 0 - but the code only knows that after solving the subproblem `drops(1, 0)`: one egg, zero floors left.\n\nThe parent frame pauses while the child runs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drops", args: "eggs = 1 · floors = 0", state: "active" },
                { name: "drops", args: "eggs = 2 · floors = 2 · k = 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "breaks", value: "drops(1, 0)", state: "active" },
                { name: "holds", value: "drops(2, 1)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Base case: zero floors → 0",
          body:
            "`floors <= 1` returns immediately: with no floors left there is nothing to test, so `drops(1, 0) = 0`.\n\nOne drop has been spent, and the break branch needs 0 more.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drops", args: "eggs = 1 · floors = 0", state: "returning" },
                { name: "drops", args: "eggs = 2 · floors = 2 · k = 1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "floors = 0", left: "0", op: "≤", right: "1", result: "return 0" },
          ],
        },
        {
          title: "Survives: drops(2, 1) → 1",
          body:
            "If the egg survives, floor 1 is ruled out and the subproblem is `drops(2, 1)` - also a base case, returning 1, because a single floor needs a single drop.\n\nSo for `k = 1`: `breaks = 0`, `holds = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drops", args: "eggs = 2 · floors = 1", state: "returning" },
                { name: "drops", args: "eggs = 2 · floors = 2 · k = 1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "floors = 1", left: "1", op: "≤", right: "1", result: "return 1" },
          ],
        },
        {
          title: "k = 1 costs 1 + max(0, 1) = 2",
          body:
            "Worst case for this `k` is the slower branch: `1 + max(0, 1) = 2`. That becomes the first candidate for `best`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drops", args: "eggs = 2 · floors = 2 · k = 1", state: "active" }],
            },
            { kind: "calc", label: "worst case for k = 1", left: "1", op: "+", right: "max(0, 1)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 2: drop from the top",
          body:
            "Now drop from floor 2. Breaking leaves `drops(1, 1) = 1`; surviving leaves `drops(2, 0) = 0`. Worst case again `1 + max(1, 0) = 2`.\n\nSo `best = min(2, 2) = 2` - a tie.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drops", args: "eggs = 2 · floors = 2 · k = 2", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "breaks", value: "drops(1, 1) = 1" },
                { name: "holds", value: "drops(2, 0) = 0" },
                { name: "best", value: "min(2, 2) = 2", state: "found" },
              ],
            },
            { kind: "calc", label: "worst case for k = 2", left: "1", op: "+", right: "max(1, 0)", result: "2" },
          ],
        },
        {
          title: "Return 2",
          body:
            "No first floor does better than 2 drops, so the answer is 2.\n\nNotice `drops(2, 1)` was computed inside `drops(2, 2)` - and it would be recomputed again on every other path. Without memoization the same subproblems explode exponentially.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drops", args: "eggs = 2 · floors = 2", state: "done" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "exponential without memoization" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a small table: best drops for every (eggs, floors) pair, smallest first.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = table [eggs][floors], dp[1][f] = f",
        "for f in 1 .. n:",
        "    dp[2][f] = infinity",
        "    for k in 1 .. f:                  # first drop from floor k",
        "        worst = 1 + max(dp[1][k-1], dp[2][f-k])",
        "        dp[2][f] = min(dp[2][f], worst)",
        "return dp[2][n]",
      ],
      code: `def two_egg_drop(n):
    dp = [[0] * (n + 1) for _ in range(3)]     # dp[eggs][floors]
    for f in range(1, n + 1):
        dp[1][f] = f                         # one egg: try floors in order
    for f in range(1, n + 1):
        dp[2][f] = float("inf")
        for k in range(1, f + 1):
            worst = 1 + max(dp[1][k - 1], dp[2][f - k])
            dp[2][f] = min(dp[2][f], worst)
    return dp[2][n]`,
      steps: [
        {
          title: "dp[eggs][floors]",
          body:
            "Instead of recursing, fill a small table: `dp[e][f]` = minimum worst-case drops with `e` eggs and `f` floors. Two facts seed it: zero floors need zero drops, and with one egg you must try floors one by one, so `dp[1][f] = f`.\n\nHere `n = 2`, so the table is 3 rows × 3 columns.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, "·", "·"],
                ["2 eggs", 0, "·", "·"],
              ],
              states: { "1,1": "active", "2,1": "active" },
              caption: "dp[2][2] (bottom right) will be the answer",
            },
          ],
        },
        {
          title: "One egg: f drops for f floors",
          body:
            "With a single egg you cannot afford to break it high up, so you test floors 1, 2, ... in order: the worst case is exactly `f` drops.\n\nRow 1 is now `[0, 1, 2]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, 1, 2],
                ["2 eggs", 0, "·", "·"],
              ],
              states: { "1,2": "found", "1,3": "found" },
            },
          ],
        },
        {
          title: "f = 1: drop from floor 1",
          body:
            "One floor, so the only choice is `k = 1`: breaking leaves `dp[1][0] = 0`, surviving leaves `dp[2][0] = 0`, and `1 + max(0, 0) = 1`.\n\n`dp[2][1] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, 1, 2],
                ["2 eggs", 0, 1, "·"],
              ],
              states: { "2,2": "active" },
            },
            { kind: "calc", label: "k = 1", left: "1", op: "+", right: "max(0, 0)", result: "1" },
          ],
        },
        {
          title: "f = 2, k = 1: break at the bottom",
          body:
            "Two floors. Drop from 1: breaking leaves 0 floors with 1 egg (`dp[1][0] = 0`), surviving leaves 1 floor with 2 eggs (`dp[2][1] = 1`).\n\nCandidate: `1 + max(0, 1) = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, 1, 2],
                ["2 eggs", 0, 1, "·"],
              ],
              states: { "2,3": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "k = 1", left: "1", op: "+", right: "max(0, 1)", result: "2" },
          ],
        },
        {
          title: "f = 2, k = 2: drop from the top",
          body:
            "Drop from 2: breaking leaves `dp[1][1] = 1`, surviving leaves `dp[2][0] = 0` → `1 + max(1, 0) = 2`.\n\nSo `dp[2][2] = min(2, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, 1, 2],
                ["2 eggs", 0, 1, 2],
              ],
              states: { "2,3": "found" },
            },
            { kind: "calc", label: "k = 2", left: "1", op: "+", right: "max(1, 0)", result: "2" },
          ],
        },
        {
          title: "Return dp[2][2] = 2",
          body:
            "The answer sits in the bottom-right corner: 2 drops.\n\nTime is O(n²) - each of `n` cells tries up to `n` first drops - and space is O(n), since only the previous row is ever needed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["floors", 0, 1, 2],
                ["1 egg", 0, 1, 2],
                ["2 eggs", 0, 1, 2],
              ],
              states: { "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "triangular-math",
      name: "Triangular numbers (math)",
      tagline: "x drops can cover x(x+1)/2 floors - find the smallest x that covers n.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "x = 0",
        "while x * (x + 1) // 2 < n:       # x drops cover at most x*(x+1)/2 floors",
        "    x += 1",
        "return x",
      ],
      code: `def two_egg_drop(n):
    x = 0
    while x * (x + 1) // 2 < n:
        x += 1
    return x`,
      steps: [
        {
          title: "Plan x drops: x(x+1)/2 floors",
          body:
            "Suppose you allow yourself `x` drops. Drop the first egg at floor `x`. If it breaks, you have `x - 1` drops left and one egg - enough to walk up the `x - 1` floors below, one by one. If it survives, drop again `x - 1` floors higher, and so on.\n\nThe reach is `x + (x - 1) + ... + 1 = x(x+1)/2` floors. With `x = 3`: 3 + 2 + 1 = 6 floors.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "floors covered per drop · x = 3",
              values: [3, 2, 1],
              caption: "3 + 2 + 1 = 6 floors in 3 drops",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "x = 0: covers 0 floors",
          body:
            "Try the smallest budget first: `0 × 1 // 2 = 0 < 2`, so zero drops cannot even cover one floor. Increase to `x = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "x = 0 · floors covered",
              left: "0 × 1",
              op: "÷",
              right: "2",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 2 floors",
            },
          ],
        },
        {
          title: "x = 1: covers 1 floor",
          body:
            "`1 × 2 // 2 = 1 < 2` - one drop can cover only a single floor, not two. Increase again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "x = 1 · floors covered",
              left: "1 × 2",
              op: "÷",
              right: "2",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 2 floors",
            },
          ],
        },
        {
          title: "x = 2: covers 3 floors ≥ 2",
          body:
            "`2 × 3 // 2 = 3 ≥ 2` - two drops can always cover two floors, so the loop stops with `x = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "x = 2 · floors covered",
              left: "2 × 3",
              op: "÷",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≥ 2 floors → stop",
            },
          ],
        },
        {
          title: "Why not x = 1?",
          body:
            "The check is a proof, not a guess: with `x - 1 = 1` drop you cover only `1 × 2 // 2 = 1` floor, and there are 3 possible answers (`f = 0, 1, 2`). One drop cannot separate them, so 2 is the minimum.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "x - 1 = 1 · floors covered",
              left: "1 × 2",
              op: "÷",
              right: "2",
              result: "1",
              verdict: "too-small",
              verdictText: "1 floor < 2 → 1 drop is not enough",
            },
          ],
        },
        {
          title: "Answer: 2",
          body:
            "Two drops are necessary and sufficient.\n\nFor `n = 100` the same loop gives `x = 14` (13 × 14 / 2 = 91 < 100 ≤ 105 = 14 × 15 / 2). The closed form is `ceil((√(1+8n) − 1) / 2)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(√n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
