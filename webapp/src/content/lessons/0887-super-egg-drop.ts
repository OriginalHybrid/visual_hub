import type { Lesson } from "../../lib/types";

export const superEggDrop: Lesson = {
  question: 887,
  statement:
    "You have `k` eggs and a building with `n` floors. There is a critical floor: an egg dropped from above it breaks, an egg dropped at or below it survives. Return the minimum number of drops that guarantees finding the critical floor in the worst case.",
  example: {
    input: "k = 1, n = 2",
    output: "2",
    explanation:
      "With a single egg you must test floor by floor: drop from floor 1, then floor 2 - 2 drops in the worst case.",
  },
  tags: ["Dynamic Programming", "Binary Search", "Math"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every first drop floor, take the worst branch, keep the best floor - no memory at all.",
      time: "Exponential",
      space: "O(n + k)",
      pseudocode: [
        "solve(eggs, floors):",
        "    if floors == 0 or eggs == 0: return 0 if floors == 0 else ∞",
        "    if eggs == 1 or floors == 1: return floors",
        "    best = ∞",
        "    for x in 1 .. floors:",
        "        breaks = solve(eggs - 1, x - 1)",
        "        holds = solve(eggs, floors - x)",
        "        best = min(best, 1 + max(breaks, holds))",
        "    return best",
      ],
      code: `def super_egg_drop(k, n):
    def solve(eggs, floors):
        if floors == 0 or eggs == 0:
            return 0 if floors == 0 else float("inf")
        if eggs == 1 or floors == 1:
            return floors
        best = float("inf")
        for x in range(1, floors + 1):
            breaks = solve(eggs - 1, x - 1)
            holds = solve(eggs, floors - x)
            best = min(best, 1 + max(breaks, holds))
        return best
    return solve(k, n)`,
      steps: [
        {
          title: "One drop, two possible worlds",
          body:
            "`solve(eggs, floors)` returns the worst-case number of drops. Dropping from floor x has two outcomes: the egg breaks (critical floor below → `solve(eggs − 1, x − 1)`) or it holds (critical floor at or above → `solve(eggs, floors − x)`). One drop is spent, then we must survive the worse branch: `1 + max(...)`. Try every x and keep the smallest.\n\nThe lesson example k = 1, n = 2 is too small to see this - with one egg the answer is simply n - so the walkthrough uses k = 2, n = 6 → 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(2, 6)", args: "eggs=2 · floors=6", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "6" },
                { name: "base case?", value: "no - loop over x", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 1: if the egg breaks",
          body:
            "First candidate: drop from floor 1. If it breaks, no floor below is left and one egg remains: `solve(1, 0)`.\n\n`floors == 0` is a base case - it returns 0 without any further drops.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 0)", args: "floors = 0 → return 0", state: "returning" },
                { name: "solve(2, 6)", args: "x = 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "breaks", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 1: if the egg holds",
          body:
            "If it holds, floor 1 is safe and 5 floors remain above, still with both eggs: `solve(2, 5)`. That subtree returns 3 (the DP approaches will tabulate exactly this value).\n\nThe worst case for x = 1 is therefore `1 + max(0, 3)` - compute it: 4.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 5)", args: "→ 3", state: "returning" },
                { name: "solve(2, 6)", args: "x = 1", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "max(0, 3)", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "x = 3: the balanced drop",
          body:
            "x = 3 splits the building evenly: 2 floors below (`solve(1, 2) = 2`, one egg) and 3 floors above (`solve(2, 3) = 2`).\n\nWorst case `1 + max(2, 2)` = 3 - better than 4. Balancing the branches is exactly what minimizes the worst case.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2)", args: "one egg → 2", state: "returning" },
                { name: "solve(2, 3)", args: "→ 2", state: "returning" },
                { name: "solve(2, 6)", args: "x = 3", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "max(2, 2)", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "x = 6: drop at the top",
          body:
            "The other extreme: if it breaks at floor 6, `solve(1, 5) = 5` floors below still need testing one by one; if it holds, `solve(2, 0) = 0` floors are left. Worst case `1 + max(5, 0)` = 6.\n\nGoing too high is as bad as going too low.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "max(5, 0)",
              result: "6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 5)", args: "→ 5", state: "returning" },
                { name: "solve(2, 0)", args: "floors = 0 → 0", state: "returning" },
                { name: "solve(2, 6)", args: "x = 6", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3 (unchanged)", state: "found" }] },
          ],
        },
        {
          title: "Best of all six floors",
          body:
            "Every x has now been tried: x = 1 → 4, 2 → 4, 3 → 3, 4 → 4, 5 → 5, 6 → 6. The minimum is 3, reached at x = 3.\n\nThe loop returns it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "worst case per x",
              values: [4, 4, 3, 4, 5, 6],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 2: "found" },
              caption: "index label = first drop floor x",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Why plain recursion explodes",
          body:
            "Look at the calls: `solve(2, 5)` from x = 1 internally computes `solve(2, 3)` and `solve(2, 2)` - and x = 3 computes `solve(2, 3)` all over again. Each call fans out into two, and the same `(eggs, floors)` pairs recur at every level: exponential work for only k × n distinct subproblems.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "Memoizing solve(eggs, floors) collapses the tree to k × n entries - that is the DP approach.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack (excerpt)",
              frames: [
                { name: "solve(2, 3)", args: "computed again and again", state: "active" },
                { name: "solve(2, 5)", args: "from x = 1", state: "waiting" },
                { name: "solve(2, 6)", args: "root", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The minimum over all first drops is 3: with 2 eggs and 6 floors you can always find the critical floor in 3 drops, and some outcomes need all 3.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "k = 2, n = 6 · worst case" }],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Tabulate every (eggs, floors) pair once - each cell reuses the row above and its own left side.",
      time: "O(k · n²)",
      space: "O(k · n)",
      pseudocode: [
        "dp = (k+1) × (n+1) zeros",
        "for floors in 1 .. n: dp[0][floors] = ∞",
        "for eggs in 1 .. k:",
        "    for floors in 1 .. n:",
        "        best = ∞",
        "        for x in 1 .. floors:",
        "            breaks = dp[eggs-1][x-1]",
        "            holds = dp[eggs][floors-x]",
        "            best = min(best, 1 + max(breaks, holds))",
        "        dp[eggs][floors] = best",
        "return dp[k][n]",
      ],
      code: `def super_egg_drop(k, n):
    dp = [[0] * (n + 1) for _ in range(k + 1)]
    for floors in range(1, n + 1):
        dp[0][floors] = float("inf")
    for eggs in range(1, k + 1):
        for floors in range(1, n + 1):
            best = float("inf")
            for x in range(1, floors + 1):
                breaks = dp[eggs - 1][x - 1]
                holds = dp[eggs][floors - x]
                best = min(best, 1 + max(breaks, holds))
            dp[eggs][floors] = best
    return dp[k][n]`,
      steps: [
        {
          title: "A table instead of a call tree",
          body:
            "`dp[e][f]` is the recursion's answer for e eggs and f floors, stored once. Two base rules: `dp[e][0] = 0` (nothing to test) and `dp[0][f] = ∞` for f > 0 (no egg, cannot test).\n\nEach cell reads `dp[e-1][x-1]` from the row above and `dp[e][f-x]` from its own row, left of it - so filling rows top to bottom, columns left to right works.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "row = eggs, column = floors",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Row 0: impossible without eggs",
          body:
            "With zero eggs only 0 floors is solvable - any positive floor gets ∞, meaning 'cannot be determined'. This row makes the break branch of a one-egg drop correctly punish x > 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "0,2": "muted", "0,3": "muted", "0,4": "muted", "0,5": "muted", "0,6": "muted" },
            },
          ],
        },
        {
          title: "Row 1: one egg tests floor by floor",
          body:
            "e = 1, f = 1: x can only be 1 → `1 + max(dp[0][0], dp[1][0])` = `1 + max(0, 0)` = 1.\n\nFor bigger f the same logic repeats: a single egg must check each floor, so row 1 becomes [0, 1, 2, 3, 4, 5, 6]. In every cell the break branch is ∞ when x > 1, which forces x = 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "found", "1,2": "found", "1,3": "found", "1,4": "found", "1,5": "found", "1,6": "found" },
            },
          ],
        },
        {
          title: "dp[2][1] = 1",
          body:
            "Now two eggs. x = 1 is the only option: `1 + max(dp[1][0], dp[2][0])` = `1 + max(0, 0)` = 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 0, 0, 0, 0, 0],
              ],
              states: { "2,1": "found" },
            },
          ],
        },
        {
          title: "dp[2][2]: both x give 2",
          body:
            "x = 1: `1 + max(dp[1][0]=0, dp[2][1]=1)` = 2. x = 2: `1 + max(dp[1][1]=1, dp[2][0]=0)` = 2.\n\nNo tie-break needed - the minimum is 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(0, 1)", result: "2" },
            { kind: "calc", left: "1", op: "+", right: "max(1, 0)", result: "2" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 0, 0, 0, 0],
              ],
              states: { "2,2": "found" },
            },
          ],
        },
        {
          title: "dp[2][3]: x = 2 is the balance point",
          body:
            "x = 1: `1 + max(0, dp[2][2]=2)` = 3. x = 2: `1 + max(dp[1][1]=1, dp[2][1]=1)` = 2. x = 3: `1 + max(dp[1][2]=2, dp[2][0]=0)` = 3.\n\nThe middle drop splits 3 floors into 1 below and 1 above - the worst branch is only 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(0, 2)", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "max(1, 1)", result: "2" },
            { kind: "calc", left: "1", op: "+", right: "max(2, 0)", result: "3" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, 0, 0, 0],
              ],
              states: { "2,3": "found" },
            },
          ],
        },
        {
          title: "dp[2][4] and dp[2][5] = 3",
          body:
            "dp[2][4]: x = 2 → `1 + max(1, dp[2][2]=2)` = 3 (x = 3 also gives 3).\ndp[2][5]: x = 2 → `1 + max(1, dp[2][3]=2)` = 3 (x = 3 also gives 3).\n\nThe row is stabilizing at 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(1, 2)", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "max(2, 2)", result: "3" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, 3, 3, 0],
              ],
              states: { "2,4": "found", "2,5": "found" },
            },
          ],
        },
        {
          title: "dp[2][6]: three candidates, 3 wins",
          body:
            "x = 2: `1 + max(dp[1][1]=1, dp[2][4]=3)` = 4. x = 3: `1 + max(dp[1][2]=2, dp[2][3]=2)` = 3. x = 4: `1 + max(dp[1][3]=3, dp[2][2]=2)` = 4.\n\nMinimum 3 - the egg drop problem is all about making the two branches as equal as possible.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(1, 3)", result: "4" },
            { kind: "calc", left: "1", op: "+", right: "max(2, 2)", result: "3", verdict: "match", verdictText: "best x" },
            { kind: "calc", left: "1", op: "+", right: "max(3, 2)", result: "4" },
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, 3, 3, 3],
              ],
              states: { "2,6": "found" },
            },
          ],
        },
        {
          title: "Return dp[2][6] = 3",
          body:
            "Every cell was filled exactly once, each in O(floors) work - that is O(k · n²) time for the whole table. The answer is the last cell.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, 3, 3, 3],
              ],
              states: { "2,6": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(k · n²) time · O(k · n) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-dp",
      name: "Binary search DP",
      tagline: "Same recurrence, but the best x sits where the break cost crosses the hold cost - binary search it.",
      time: "O(k · n log n)",
      space: "O(k · n)",
      pseudocode: [
        "dp = (k+1) × (n+1) zeros",
        "for floors in 1 .. n: dp[0][floors] = ∞",
        "for eggs in 1 .. k:",
        "    for floors in 1 .. n:",
        "        lo, hi, best = 1, floors, ∞",
        "        while lo <= hi:",
        "            x = (lo + hi) // 2",
        "            breaks = dp[eggs-1][x-1]",
        "            holds = dp[eggs][floors-x]",
        "            worst = 1 + max(breaks, holds)",
        "            best = min(best, worst)",
        "            if breaks > holds: hi = x - 1",
        "            else: lo = x + 1",
        "        dp[eggs][floors] = best",
        "return dp[k][n]",
      ],
      code: `def super_egg_drop(k, n):
    dp = [[0] * (n + 1) for _ in range(k + 1)]
    for floors in range(1, n + 1):
        dp[0][floors] = float("inf")
    for eggs in range(1, k + 1):
        for floors in range(1, n + 1):
            lo, hi, best = 1, floors, float("inf")
            while lo <= hi:
                x = (lo + hi) // 2
                breaks = dp[eggs - 1][x - 1]
                holds = dp[eggs][floors - x]
                worst = 1 + max(breaks, holds)
                best = min(best, worst)
                if breaks > holds:
                    hi = x - 1
                else:
                    lo = x + 1
            dp[eggs][floors] = best
    return dp[k][n]`,
      steps: [
        {
          title: "The two costs move in opposite directions",
          body:
            "As x grows, `breaks = dp[eggs-1][x-1]` can only grow (more floors below), while `holds = dp[eggs][floors-x]` can only shrink (fewer floors above). Their max is a valley - smallest where the two cross.\n\nSo for each cell, instead of trying all floors, binary search x. Row 1 is [0,1,2,3,4,5,6] and row 2 already holds [0,1,2,2] for the earlier columns.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, "·", "·", "·"],
              ],
              states: { "2,6": "active" },
              caption: "computing dp[2][6] · · = not computed yet",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 6) // 2 = 3",
          body:
            "The first probe of the binary search is the middle floor: `(lo + hi) // 2 = (1 + 6) // 2 = 3`.\n\nThis x decides which two table cells we read next.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "x", left: "(1 + 6)", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "x", value: "3", state: "active" }] },
          ],
        },
        {
          title: "breaks = dp[1][2] = 2 · holds = dp[2][3] = 2",
          body:
            "Read both cells for x = 3: the row above at column x − 1 = 2 gives 2, and the current row at column 6 − 3 = 3 gives 2.\n\nWorst case: `1 + max(2, 2)` = 3, so `best` becomes 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, "·", "·", "·"],
              ],
              states: { "1,2": "compare", "2,3": "compare", "2,6": "active" },
              caption: "breaks ← dp[1][2] · holds ← dp[2][3]",
            },
            { kind: "calc", left: "1", op: "+", right: "max(2, 2)", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "2 > 2 is False → search higher",
          body:
            "Compare the two costs: `breaks > holds` is `2 > 2` - False. The break side is not the bottleneck, so a larger x may still do better: `lo = x + 1 = 4`.\n\n(On a tie either direction is safe; the code goes right.)",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4", state: "new" },
                { name: "hi", value: "6" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = (4 + 6) // 2 = 5",
          body: "The window is now x ∈ [4, 6], so probe its middle: 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "x", left: "(4 + 6)", op: "//", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "x", value: "5", state: "active" }] },
          ],
        },
        {
          title: "breaks = dp[1][4] = 4 · holds = dp[2][1] = 1",
          body:
            "For x = 5: breaks reads dp[1][4] = 4 and holds reads dp[2][1] = 1.\n\nWorst case `1 + max(4, 1)` = 5. That is worse than best = 3, so best stays 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, "·", "·", "·"],
              ],
              states: { "1,4": "compare", "2,1": "compare", "2,6": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "max(4, 1)", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "3 (unchanged)" }] },
          ],
        },
        {
          title: "4 > 1 is True → search lower",
          body:
            "Now `breaks > holds` is `4 > 1` - True. The break side dominates, so dropping higher only hurts: `hi = x − 1 = 4`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "4", state: "new" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = 4: breaks = 3 · holds = 2",
          body:
            "The window shrank to x ∈ [4, 4]: probe 4. breaks = dp[1][3] = 3, holds = dp[2][2] = 2.\n\nWorst case `1 + max(3, 2)` = 4; best stays 3. And `3 > 2` is True, so `hi = 3`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, "·", "·", "·"],
              ],
              states: { "1,3": "compare", "2,2": "compare", "2,6": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "max(3, 2)", result: "4" },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
          ],
        },
        {
          title: "lo = 4 > hi = 3 → dp[2][6] = 3",
          body:
            "The search window is empty, so the loop ends and the best value found - 3 - is stored in the cell.\n\nOnly 3 probes instead of 6 candidate floors; for large n the saving is a full log n factor.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp[eggs][floors]",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞", "∞"],
                [0, 1, 2, 3, 4, 5, 6],
                [0, 1, 2, 2, "·", "·", 3],
              ],
              states: { "2,6": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(k · n log n) time · O(k · n) space" },
          ],
        },
      ],
    },
    {
      id: "moves-dp",
      name: "Binary search on moves (math)",
      tagline: "Flip the DP: with m moves and k eggs you cover C(m,1)+…+C(m,k) floors - find the smallest m that covers n.",
      time: "O(k log n)",
      space: "O(1)",
      pseudocode: [
        "covers(moves):",
        "    total, c = 0, 1",
        "    for i in 1 .. k:",
        "        c = c * (moves - i + 1) // i",
        "        total += c",
        "        if total >= n: return True",
        "    return False",
        "lo, hi = 1, n",
        "while lo <= hi:",
        "    moves = (lo + hi) // 2",
        "    if covers(moves): hi = moves - 1",
        "    else: lo = moves + 1",
        "return lo",
      ],
      code: `def super_egg_drop(k, n):
    def covers(moves):
        total, c = 0, 1
        for i in range(1, k + 1):
            c = c * (moves - i + 1) // i
            total += c
            if total >= n:
                return True
        return False
    lo, hi = 1, n
    while lo <= hi:
        moves = (lo + hi) // 2
        if covers(moves):
            hi = moves - 1
        else:
            lo = moves + 1
    return lo`,
      steps: [
        {
          title: "Flip the question",
          body:
            "Instead of 'how many drops for n floors', ask 'how many floors can m moves with k eggs cover?'. A strategy with m moves either breaks an egg or not: `f(m, k) = f(m−1, k−1) + f(m−1, k) + 1` (the +1 is the floor you drop from). With `f(m, 0) = 0` this solves to `f(m, k) = C(m,1) + … + C(m,k)`.\n\nFor m = 1, k = 2: C(1,1) + C(1,2) = 1 + 0 = 1 floor.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "f(1, 2)", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "6" },
                { name: "goal", value: "smallest m with f(m, k) ≥ n" },
              ],
            },
          ],
        },
        {
          title: "moves = (1 + 6) // 2 = 3",
          body:
            "Search m in [1, n]. The first probe is `(1 + 6) // 2 = 3`.\n\nHow many floors do 3 moves with 2 eggs cover? Compute the binomials.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "moves", left: "(1 + 6)", op: "//", right: "2", result: "3" },
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 2: "active" },
              window: { from: 0, to: 5 },
            },
          ],
        },
        {
          title: "C(3,1) + C(3,2) = 3 + 3 = 6",
          body:
            "i = 1: `c = 1 · (3−1+1) // 1 = 3`, total = 3.\ni = 2: `c = 3 · (3−2+1) // 2 = 3`, total = 6.\n\n6 floors with 3 moves - exactly n, so the check `total >= n` fires.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "i = 2", left: "3 × 2", op: "//", right: "2", result: "3" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "total ≥ n?", value: "6 ≥ 6 → True", state: "found" }] },
          ],
        },
        {
          title: "3 moves suffice → hi = 2",
          body:
            "`covers(3)` is True, so 3 is a feasible number of moves but maybe not the smallest: `hi = moves − 1 = 2`.\n\nBinary search keeps the lower half.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "found", 3: "out", 4: "out", 5: "out" },
              window: { from: 0, to: 1 },
              caption: "window = [lo..hi] = [1..2]",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "moves = (1 + 2) // 2 = 1",
          body: "The window is [1, 2], so probe 1: with a single move, how many floors can 2 eggs cover?",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "moves", left: "(1 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "covers(1): 1 + 0 = 1 < 6",
          body:
            "i = 1: `c = 1 · 1 // 1 = 1`, total = 1. i = 2: `c = 1 · (1−2+1) // 2 = 0`, total stays 1.\n\n1 floor < 6 floors, so `covers(1)` is False - one move is not enough, even with two eggs (the second egg never gets a chance to matter in a single drop).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "i = 2", left: "1 × 0", op: "//", right: "2", result: "0" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "0", result: "1", verdict: "too-small", verdictText: "1 < n = 6" },
          ],
        },
        {
          title: "1 move is not enough → lo = 2",
          body: "`covers(1)` is False, so the answer is strictly larger than 1: `lo = moves + 1 = 2`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "active" },
              window: { from: 1, to: 1 },
              caption: "window = [2..2]",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "new" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "covers(2): 2 + 1 = 3 < 6",
          body:
            "Probe `(2 + 2) // 2 = 2`. i = 1: c = 2, total = 2. i = 2: `c = 2 · 1 // 2 = 1`, total = 3.\n\n3 floors is still short of 6, so 2 moves do not suffice either.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "i = 2", left: "2 × 1", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "total", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "3 < n = 6" },
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "active", 3: "out", 4: "out", 5: "out" },
              window: { from: 1, to: 1 },
              caption: "window = [2..2]",
            },
          ],
        },
        {
          title: "2 moves are not enough → lo = 3",
          body:
            "`covers(2)` is False, so `lo = moves + 1 = 3`. Now `lo` has passed `hi` and the search is over.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "candidate moves",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out" },
              caption: "lo = 3 > hi = 2 - window empty",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "new" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "`lo = 3` has passed `hi = 2`, so the smallest sufficient number of moves is 3.\n\nEach check costs O(k) and the search O(log n) checks - O(k log n) time and O(1) space, the reference solution's insight.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(k log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
