import type { Lesson } from "../../lib/types";

export const minimumNumberOfDaysToEatNOranges: Lesson = {
  question: 1553,
  statement:
    "There are `n` oranges in the kitchen. Each day you may eat exactly one orange, or - when the remaining count is divisible by 2 - eat half of them, or - when it is divisible by 3 - eat two thirds of them. Return the minimum number of days needed to eat all `n` oranges.",
  example: {
    input: "n = 10",
    output: "4",
    explanation: "One optimal schedule: 10 → 9 (eat 1), 9 → 3 (eat 6), 3 → 1 (eat 2), 1 → 0 (eat 1) - 4 days.",
  },
  tags: ["Dynamic Programming", "Memoization", "Math"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "Try every legal meal recursively and take the cheapest - recomputing the same counts over and over.",
      time: "Exponential",
      space: "O(n) call stack",
      pseudocode: [
        "def min_days(n):",
        "    if n <= 1: return n",
        "    best = 1 + min_days(n - 1)",
        "    if n % 2 == 0: best = min(best, 1 + min_days(n // 2))",
        "    if n % 3 == 0: best = min(best, 1 + min_days(n // 3))",
        "    return best",
      ],
      code: `def min_days(n):
    if n <= 1:
        return n
    best = 1 + min_days(n - 1)
    if n % 2 == 0:
        best = min(best, 1 + min_days(n // 2))
    if n % 3 == 0:
        best = min(best, 1 + min_days(n // 3))
    return best`,
      steps: [
        {
          title: "Every day picks the cheapest move",
          body:
            "`min_days(n)` is the fewest days needed to finish `n` oranges. Each day we may eat one orange, and when the count allows we may eat half or two thirds instead - so the answer is one day plus the best of the sub-answers.\n\nTrace `n = 10`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "min_days", args: "n = 10", state: "active" }] },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "Base case: 10 > 1",
          body:
            "With 0 oranges nothing remains; with 1 orange exactly one day remains. `if n <= 1: return n` answers both instantly.\n\n`10` is past that, so this call has real work to do.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "min_days", args: "n = 10", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "n <= 1", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Eat one first: 10 − 1 = 9",
          body:
            "Line 4 always runs: eating a single orange leaves 9 and costs one day, so this branch offers `1 + min_days(9)`.\n\nPython evaluates the call immediately - min_days(9) is pushed on top and min_days(10) waits for its result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "1", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_days", args: "n = 9", state: "active" },
                { name: "min_days", args: "n = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 9: eat one → 8",
          body:
            "The same first branch again: `9 - 1 = 8`. Because 9 is odd the halving move is skipped, but 9 is divisible by 3 (`9 // 3 = 3`), so this frame will try a second branch once the first one returns.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_days", args: "n = 8", state: "active" },
                { name: "min_days", args: "n = 9", state: "waiting" },
                { name: "min_days", args: "n = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 8: eat one → 7",
          body:
            "`8 - 1 = 7`. 8 is even, so line 6 will later try `8 // 2 = 4` as well - but only after the eat-one branch is fully solved.\n\nThe stack is four frames deep.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_days", args: "n = 7", state: "active" },
                { name: "min_days", args: "n = 8", state: "waiting" },
                { name: "min_days", args: "n = 9", state: "waiting" },
                { name: "min_days", args: "n = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The stack sinks to 1",
          body:
            "Nothing interrupts the first branch, so the calls march `7 → 6 → 5 → 4 → 3 → 2 → 1` with no arithmetic performed yet - every frame is frozen mid-expression.\n\nOnly `min_days(1)` hits the base case and returns 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_days", args: "n = 1 → base case", state: "active" },
                { name: "min_days", args: "n = 2", state: "waiting" },
                { name: "min_days", args: "n = 3", state: "waiting" },
                { name: "min_days", args: "n = 4", state: "waiting" },
                { name: "min_days", args: "n = 5", state: "waiting" },
                { name: "min_days", args: "n = 6", state: "waiting" },
                { name: "min_days", args: "n = 7", state: "waiting" },
                { name: "min_days", args: "n = 8", state: "waiting" },
                { name: "min_days", args: "n = 9", state: "waiting" },
                { name: "min_days", args: "n = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwinding - and repeating work",
          body:
            "1 returns to 2; 2 is even, so its second branch asks for `min_days(1)` again, gets 1, and computes `1 + min(1, 1) = 2`. Then 2 returns to 3.\n\nSoon after, 4's second branch calls `min_days(2)` - a brand new frame recomputing the exact 2 we just found. Nothing is remembered between calls.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "min", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_days", args: "n = 2 (again!)", state: "active" },
                { name: "min_days", args: "n = 4", state: "waiting" },
                { name: "min_days", args: "n = 5", state: "waiting" },
                { name: "min_days", args: "n = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Answer 4 - at an exponential price",
          body:
            "After every branch unwinds, `min_days(9) = 3` and `min_days(5) = 4`, so the outermost frame returns `1 + min(3, 4) = 4`.\n\nThe answer is correct, but the same counts get solved over and over. For n = 100 this recursion makes millions of calls.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why it blows up",
            text: "Every call branches into up to three more, and repeated values are recomputed from scratch. Remembering the answers is the entire fix.",
          },
          visual: [
            { kind: "calc", left: "3", op: "min", right: "4", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "correct, but exponential work" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table for every count from 1 to n - each entry reuses the smaller entries it can jump to.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = 0",
        "for i in 1..n:",
        "    dp[i] = dp[i - 1] + 1",
        "    if i % 2 == 0: dp[i] = min(dp[i], dp[i // 2] + 1)",
        "    if i % 3 == 0: dp[i] = min(dp[i], dp[i // 3] + 1)",
        "return dp[n]",
      ],
      code: `def min_days(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + 1
        if i % 2 == 0:
            dp[i] = min(dp[i], dp[i // 2] + 1)
        if i % 3 == 0:
            dp[i] = min(dp[i], dp[i // 3] + 1)
    return dp[n]`,
      steps: [
        {
          title: "dp[0] = 0 seeds the table",
          body:
            "Build the answers bottom-up: `dp[i]` is the minimum days to finish `i` oranges. Zero oranges need zero days.\n\nEvery later entry only reads smaller entries, so one left-to-right pass is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, "?", "?", "?", "?", "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found" },
              caption: "dp[i] = minimum days to finish i oranges",
            },
            { kind: "vars", items: [{ name: "target", value: "10" }] },
          ],
        },
        {
          title: "i = 1: dp[0] + 1 = 1",
          body:
            "For each `i` the first candidate is always `dp[i - 1] + 1` - eat one orange today and finish the rest optimally.\n\n`dp[1] = dp[0] + 1 = 1`: one orange, one day.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, "?", "?", "?", "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 2: halving ties eat-one",
          body:
            "Eat one: `dp[1] + 1 = 2`. Since `2 % 2 = 0`, eating half is legal too: `dp[1] + 1 = 2`.\n\nBoth candidates give 2, so `dp[2] = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, "?", "?", "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 3: two thirds wins",
          body:
            "Eat one: `dp[2] + 1 = 3`. And `3 % 3 = 0`, so eating two thirds is legal too: `dp[1] + 1 = 2`.\n\n`min(3, 2) = 2`, so `dp[3] = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, "?", "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 4: another tie",
          body:
            "Eat one: `dp[3] + 1 = 3`. Half (4 is even): `dp[2] + 1 = 3`.\n\nThe table already remembers dp[2] and dp[3] - that is the whole difference from the recursion.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3, "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 3: "visited", 4: "active" },
            },
            { kind: "calc", label: "both candidates", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "dp[4]", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 5: no shortcut applies",
          body:
            "Neither special move exists here, so the only option is eating one: `dp[4] + 1 = 3 + 1 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3, 4, "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 4: "visited", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "5 % 2", value: "1", state: "muted" },
                { name: "5 % 3", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "i = 6: all three candidates",
          body:
            "6 is divisible by both 2 and 3, so everything competes: eat one `dp[5] + 1 = 5`, half `dp[3] + 1 = 3`, two thirds `dp[2] + 1 = 3`.\n\nThe minimum is 3, so `dp[6] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3, 4, 3, "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "dp[2] + 1", value: "3", state: "muted" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 9: two thirds pays off",
          body:
            "Skip ahead: 7 and 8 only add one to their predecessors (`dp[7] = 4`, `dp[8] = 4`). At 9: eat one `dp[8] + 1 = 5`, and `9 % 3 = 0` gives `dp[3] + 1 = 2 + 1 = 3`.\n\nSo `dp[9] = 3` - much cheaper than walking down one by one.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3, 4, 3, 4, 4, 3, "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "visited", 8: "visited", 9: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 10: return dp[10] = 4",
          body:
            "`10 % 2 = 0` → half: `dp[5] + 1 = 4 + 1 = 5`. Eat one: `dp[9] + 1 = 3 + 1 = 4`. `10 % 3 = 1`, so there is no third move.\n\n`dp[10] = 4`, matching the example - and the table holds the answer for every smaller count too.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 2, 2, 3, 4, 3, 4, 4, 3, 4],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "memoized-jumps",
      name: "Memoized jumps",
      tagline: "Jump straight to the nearest multiple of 2 or 3, and cache every count you solve.",
      time: "O(log² n)",
      space: "O(log² n)",
      pseudocode: [
        "dp(i):",
        "    if i <= 1: return i",
        "    if i in memo: return memo[i]",
        "    to_even = i % 2 + dp(i // 2)",
        "    to_third = i % 3 + dp(i // 3)",
        "    memo[i] = 1 + min(to_even, to_third)",
        "    return memo[i]",
      ],
      code: `def min_days(n):
    memo = {}
    def dp(i):
        if i <= 1:
            return i
        if i in memo:
            return memo[i]
        to_even = i % 2 + dp(i // 2)
        to_third = i % 3 + dp(i // 3)
        memo[i] = 1 + min(to_even, to_third)
        return memo[i]
    return dp(n)`,
      steps: [
        {
          title: "Jump straight to a multiple",
          body:
            "Plain recursion wastes days eating one orange at a time. The trick: to use halving at `i`, eat `i % 2` oranges so the count becomes even, then spend one day halving. To use thirds, eat `i % 3` oranges first.\n\nThat gives `dp(i) = 1 + min(i % 2 + dp(i // 2), i % 3 + dp(i // 3))` - two branches that shrink i fast.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dp", args: "i = 10", state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing computed yet" },
          ],
        },
        {
          title: "Base case: 10 > 1",
          body:
            "`dp(0) = 0` and `dp(1) = 1` - with so few oranges you simply eat them. `10` is past that check, so continue.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dp", args: "i = 10", state: "active" }] },
            { kind: "vars", items: [{ name: "i", value: "10" }] },
          ],
        },
        {
          title: "Cache check: miss",
          body:
            "`memo` is still empty. A hit here would return instantly at line 7; a miss falls through to the real computation.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dp", args: "i = 10", state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - first visit" },
          ],
        },
        {
          title: "Even path: 10 % 2 = 0 → dp(5)",
          body:
            "`10 % 2 = 0`, so no oranges are wasted reaching an even count: `to_even = 0 + dp(5)`.\n\ndp(5) is called now, and dp(10) waits for the result.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "2", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i = 5", state: "active" },
                { name: "dp", args: "i = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(5): 5 % 2 = 1 → dp(2)",
          body:
            "`5 % 2 = 1`: one orange must be eaten before halving, so `to_even = 1 + dp(2)`.\n\nThe stack grows again.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i = 2", state: "active" },
                { name: "dp", args: "i = 5", state: "waiting" },
                { name: "dp", args: "i = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(2): branches and store",
          body:
            "`2 % 2 = 0` → `to_even = 0 + dp(1) = 1`. `2 % 3 = 2` → `to_third = 2 + dp(0) = 2`.\n\nSo `memo[2] = 1 + min(1, 2) = 1 + 1 = 2`, and dp(2) returns 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "min", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "2", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i = 2 → returns 2", state: "returning" },
                { name: "dp", args: "i = 5", state: "waiting" },
                { name: "dp", args: "i = 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(5): both paths cost 3",
          body:
            "`to_even = 1 + dp(2) = 1 + 2 = 3` and `to_third = 2 + dp(1) = 2 + 1 = 3`.\n\n`memo[5] = 1 + min(3, 3) = 4`, and dp(5) returns 4.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "to_even", value: "1 + 2 = 3" },
                { name: "to_third", value: "2 + 1 = 3" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "2" }, { key: "5", value: "4", state: "new" }] },
          ],
        },
        {
          title: "The third path: dp(3)",
          body:
            "Back in dp(10), the other branch still needs `dp(3)`: `to_third = 10 % 3 + dp(3) = 1 + dp(3)`.\n\nFor 3: `3 % 2 = 1` → `1 + dp(1) = 2`; `3 % 3 = 0` → `0 + dp(1) = 1`. So `memo[3] = 1 + min(2, 1) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "min", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "2" }, { key: "3", value: "2", state: "new" }, { key: "5", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "`to_even = 0 + memo[5] = 4` and `to_third = 1 + memo[3] = 3`.\n\n`memo[10] = 1 + min(4, 3) = 4` - only a handful of counts were ever computed, each exactly once.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "to_even", value: "0 + 4 = 4" },
                { name: "to_third", value: "1 + 2 = 3" },
              ],
            },
            { kind: "calc", left: "3", op: "min", right: "4", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "O(log² n) time · O(log² n) memo" },
          ],
        },
      ],
    },
  ],
};
