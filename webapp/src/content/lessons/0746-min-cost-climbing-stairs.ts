import type { Lesson } from "../../lib/types";

export const minCostClimbingStairs: Lesson = {
  question: 746,
  statement:
    "You are given an integer array `cost` where `cost[i]` is the price of step `i`. After paying it you may climb one or two steps. You may start on step 0 or step 1, and you must reach the top - past the last step. Return the cheapest total cost.",
  example: {
    input: "cost = [10, 15, 20]",
    output: "15",
    explanation:
      "Start on step 1, pay 15 and jump two steps to the top. Starting on step 0 costs at least 10 + 15 = 25.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Translate the rule literally: from step i pay cost[i], then take the cheaper of one step or two.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def solve(cost):",
        "    n = len(cost)",
        "    go(i):",
        "        if i >= n:",
        "            return 0",
        "        return cost[i] + min(go(i+1), go(i+2))",
        "    return min(go(0), go(1))",
      ],
      code: `def min_cost_climbing_stairs(cost):
    n = len(cost)
    def go(i):
        if i >= n:
            return 0
        return cost[i] + min(go(i + 1), go(i + 2))
    return min(go(0), go(1))`,
      steps: [
        {
          title: "Start: pay, then choose 1 or 2",
          body:
            "From step `i` you always pay `cost[i]` first, then you may move up one or two steps. That is the whole recurrence: `go(i) = cost[i] + min(go(i+1), go(i+2))`.\n\nYou may start on 0 or 1, so the answer is `min(go(0), go(1))`. Python evaluates `go(0)` first, and inside it the left argument `go(1)` before `go(2)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "go", args: "i=0", state: "active" }] },
          ],
        },
        {
          title: "Dive: go(0) → go(1) → go(2)",
          body:
            "Each call needs `min(go(i+1), go(i+2))` before it can add anything, so the chain keeps diving: `go(0)` waits on `go(1)`, which waits on `go(2)`.\n\nNothing has been added yet - every frame is parked in the middle of its expression.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=2", state: "active" },
                { name: "go", args: "i=1", state: "waiting" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: i = 3 → 0",
          body:
            "`go(2)` asks for `go(3)` first. Index 3 is past the last step - that is the top - so the guard `3 >= 3` is true and the call returns 0 without doing any work.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "n = 3",
              result: "True",
              verdict: "match",
              verdictText: "past the last step → return 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=3 → 0", state: "returning" },
                { name: "go", args: "i=2", state: "waiting" },
                { name: "go", args: "i=1", state: "waiting" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: i = 4 → 0",
          body:
            "`go(2)` now evaluates its right argument `go(4)`. It is also past the top, so `4 >= 3` → 0.\n\nBoth children of `go(2)` are base cases - finally something can be added.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: ">=",
              right: "n = 3",
              result: "True",
              verdict: "match",
              verdictText: "past the last step → return 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=4 → 0", state: "returning" },
                { name: "go", args: "i=2", state: "waiting" },
                { name: "go", args: "i=1", state: "waiting" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "go(2) = 20 + min(0, 0) = 20",
          body:
            "The waiting frame finally has both operands. First the choice: `min(0, 0) = 0`. Then the payment: `20 + 0 = 20`.\n\n`go(2)` returns 20 to `go(1)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "20", op: "+", right: "0", result: "20" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=2 = 20", state: "returning" },
                { name: "go", args: "i=1", state: "waiting" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "go(1) = 15 + min(20, 0) = 15",
          body:
            "`go(1)` already holds `go(2) = 20`. Its right argument `go(3)` is a base case and returns 0 instantly.\n\nChoose `min(20, 0) = 0`, then pay: `15 + 0 = 15`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "20", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "15", op: "+", right: "0", result: "15" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=1 = 15", state: "returning" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "go(0) asks go(2) again",
          body:
            "`go(0)` has its left value 15 and now evaluates `go(2)` - the exact call that was fully computed two steps ago. Nothing remembers it, so a brand-new frame starts from scratch.\n\nThis repetition is why the recursion is exponential.",
          pseudoLine: 6,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The same work, twice",
            text: "Every repeated call redoes its whole subtree. For n = 30 this makes over a million calls for an answer a loop finds with 30 additions.",
          },
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "i=2 (again!)", state: "active" },
                { name: "go", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "go(0) = 10 + min(15, 20) = 25",
          body:
            "The repeated `go(2)` grinds through the same base cases and returns 20 again. Now `go(0)` can choose `min(15, 20) = 15` and pay: `10 + 15 = 25`.\n\nReaching the top by starting on step 0 costs 25.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "15", op: "min", right: "20", result: "15" },
            { kind: "calc", left: "10", op: "+", right: "15", result: "25" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "go", args: "i=0 = 25", state: "returning" }],
            },
          ],
        },
        {
          title: "answer = min(25, 15) = 15",
          body:
            "The two allowed starting points are compared: starting on step 1 costs 15, starting on step 0 costs 25.\n\nThe recursion is correct but full of repeated work - the next approach stores each result once.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "25", op: "min", right: "15", result: "15" },
            { kind: "answer", label: "return", value: "15", sub: "start on step 1, pay 15, jump to the top" },
          ],
        },
      ],
    },
    {
      id: "dp-array",
      name: "Bottom-up DP",
      tagline: "Fill dp[i] = cheapest way to arrive at position i, from the two positions below it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def solve(cost):",
        "    n = len(cost)",
        "    dp = [0] * (n + 1)",
        "    for i in 2..n:",
        "        one = dp[i-1] + cost[i-1]",
        "        two = dp[i-2] + cost[i-2]",
        "        dp[i] = min(one, two)",
        "    return dp[n]",
      ],
      code: `def min_cost_climbing_stairs(cost):
    n = len(cost)
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        one = dp[i - 1] + cost[i - 1]
        two = dp[i - 2] + cost[i - 2]
        dp[i] = min(one, two)
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = cheapest way to arrive at i",
          body:
            "Instead of asking a function, keep a table. `dp[i]` is the cheapest cost to **arrive** at position `i`: positions 0 and 1 are free because you may start on either step, and position `n` is the top.\n\nTo arrive at `i` you must have left `i-1` (paying `cost[i-1]`) or `i-2` (paying `cost[i-2]`).",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "bars", label: "cost", values: [10, 15, 20] },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 0, 0],
              states: { 0: "active", 1: "active" },
              caption: "dp[0] = dp[1] = 0 - start on either step for free; dp[3] is the top",
            },
          ],
        },
        {
          title: "i = 2 · coming from step 1",
          body:
            "The first candidate: you stood on step 1 and climbed one step. That costs `dp[1] + cost[1] = 0 + 15 = 15`.\n\nJust compute it - the decision comes after both candidates exist.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 1: "compare" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 0, 0],
              states: { 1: "compare" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            { kind: "calc", label: "one", left: "0", op: "+", right: "15", result: "15" },
          ],
        },
        {
          title: "i = 2 · coming from step 0",
          body:
            "The second candidate: you stood on step 0 and climbed two steps. That costs `dp[0] + cost[0] = 0 + 10 = 10`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 0: "compare" },
              pointers: [{ name: "i-2", index: 0 }],
            },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 0, 0],
              states: { 0: "compare" },
              pointers: [{ name: "i-2", index: 0 }],
            },
            { kind: "calc", label: "two", left: "0", op: "+", right: "10", result: "10" },
          ],
        },
        {
          title: "dp[2] = min(15, 10) = 10",
          body:
            "Now compare the two finished candidates and keep the cheaper: arriving at step 2 is cheapest by jumping from step 0.\n\n`dp[2] = 10`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "15", op: "min", right: "10", result: "10" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 10, 0],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "i = 3 · coming from step 2",
          body:
            "Same recipe for the next position: `one = dp[2] + cost[2] = 10 + 20 = 30`.\n\nNote how `dp[2]` is reused instead of recomputed - that is the whole gain over recursion.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 2: "compare" },
              pointers: [{ name: "i-1", index: 2 }],
            },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 10, 0],
              states: { 2: "compare" },
              pointers: [{ name: "i-1", index: 2 }],
            },
            { kind: "calc", label: "one", left: "10", op: "+", right: "20", result: "30" },
          ],
        },
        {
          title: "i = 3 · coming from step 1",
          body: "The other way in: `two = dp[1] + cost[1] = 0 + 15 = 15`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 1: "compare" },
              pointers: [{ name: "i-2", index: 1 }],
            },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 10, 0],
              states: { 1: "compare" },
              pointers: [{ name: "i-2", index: 1 }],
            },
            { kind: "calc", label: "two", left: "0", op: "+", right: "15", result: "15" },
          ],
        },
        {
          title: "dp[3] = min(30, 15) = 15",
          body:
            "Position 3 is the top. Jumping there from step 1 costs 15, from step 2 it costs 30 - keep 15.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "30", op: "min", right: "15", result: "15" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 10, 15],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Return dp[3] = 15",
          body:
            "The last entry is the cheapest cost to reach the top. Every `dp[i]` was computed once from two smaller ones - `O(n)` time.\n\nBut only the last two entries were ever read again, which the next approach exploits.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "dp",
              values: [0, 0, 10, 15],
              states: { 0: "out", 1: "out", 2: "visited", 3: "found" },
            },
            { kind: "answer", label: "return", value: "15", sub: "dp[3] - cheapest arrival at the top" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP (two variables)",
      tagline: "dp[i] only reads dp[i-1] and dp[i-2] - keep those two in variables and drop the array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def solve(cost):",
        "    prev2 = prev1 = 0",
        "    for i in 2..len(cost):",
        "        one = prev1 + cost[i-1]",
        "        two = prev2 + cost[i-2]",
        "        prev2, prev1 = prev1, min(one, two)",
        "    return prev1",
      ],
      code: `def min_cost_climbing_stairs(cost):
    prev2 = prev1 = 0
    for i in range(2, len(cost) + 1):
        one = prev1 + cost[i - 1]
        two = prev2 + cost[i - 2]
        prev2, prev1 = prev1, min(one, two)
    return prev1`,
      steps: [
        {
          title: "Only the last two values are read",
          body:
            "In the DP table, `dp[i]` depends on `dp[i-1]` and `dp[i-2]` - nothing older. So at the start of iteration `i` keep just `prev2 = dp[i-2]` and `prev1 = dp[i-1]`.\n\nBefore the loop, `prev2 = dp[0] = 0` and `prev1 = dp[1] = 0`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "cost", values: [10, 15, 20] },
            {
              kind: "vars",
              items: [
                { name: "prev2 = dp[0]", value: "0" },
                { name: "prev1 = dp[1]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · one = 0 + 15 = 15",
          body: "Coming from step 1: `one = prev1 + cost[1] = 0 + 15 = 15`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 1: "compare" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
                { name: "one", value: "15", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · two = 0 + 10 = 10",
          body: "Coming from step 0: `two = prev2 + cost[0] = 0 + 10 = 10`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 0: "compare" },
              pointers: [{ name: "i-2", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
                { name: "two", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Shift: prev2 = 0, prev1 = 10",
          body:
            "The tuple assignment computes the right side first: `prev2` becomes the old `prev1 = 0`, and `prev1` becomes `min(15, 10) = 10`.\n\nAfter the shift, `prev1` is exactly `dp[2]` - the table was never needed.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "15", op: "min", right: "10", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "prev2 = dp[1]", value: "0", state: "muted" },
                { name: "prev1 = dp[2]", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · one = 10 + 20 = 30",
          body: "Coming from step 2: `one = prev1 + cost[2] = 10 + 20 = 30`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 2: "compare" },
              pointers: [{ name: "i-1", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "10" },
                { name: "one", value: "30", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · two = 0 + 15 = 15",
          body: "Coming from step 1: `two = prev2 + cost[1] = 0 + 15 = 15`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "cost",
              values: [10, 15, 20],
              states: { 1: "compare" },
              pointers: [{ name: "i-2", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "10" },
                { name: "two", value: "15", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Shift: prev2 = 10, prev1 = 15",
          body:
            "`min(30, 15) = 15`, so `prev1` becomes `dp[3] = 15` and `prev2` becomes the old `prev1 = 10`.\n\nThe loop is finished - `prev1` already holds the answer for the top.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "30", op: "min", right: "15", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "prev2 = dp[2]", value: "10", state: "muted" },
                { name: "prev1 = dp[3]", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return prev1 = 15",
          body:
            "After the loop `prev1` is `dp[n]`, the cheapest arrival at the top. Two variables replace the table, so the space is `O(1)` while the time stays `O(n)`.\n\nThis is the reference solution - the whole DP squeezed into two registers.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "cost", values: [10, 15, 20], states: { 0: "visited", 1: "found", 2: "visited" } },
            { kind: "answer", label: "return", value: "15", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
