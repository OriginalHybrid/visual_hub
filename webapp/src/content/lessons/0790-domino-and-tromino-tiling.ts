import type { Lesson } from "../../lib/types";

export const dominoAndTrominoTiling: Lesson = {
  question: 790,
  statement:
    "You have an unlimited supply of `2 × 1` dominoes and L-shaped trominoes (three squares). Return the number of ways to tile a `2 × n` board completely, modulo `10⁹ + 7`.",
  example: {
    input: "n = 3",
    output: "5",
    explanation: "Three tilings use dominoes only and two use a pair of L trominoes.",
  },
  tags: ["Dynamic Programming", "Math", "Recurrence"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Recount from the left edge",
      tagline: "Split every tiling by what covers the leftmost column, and recurse on what is left.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "tilings(n):",
        "    if n <= 1: return 1",
        "    if n == 2: return 2",
        "    total = tilings(n-1) + tilings(n-2)",
        "    for k in 3..n:",
        "        total += 2 * tilings(n-k)",
        "    return total",
      ],
      code: `def tilings(n):
    if n <= 1:
        return 1
    if n == 2:
        return 2
    total = tilings(n - 1) + tilings(n - 2)
    for k in range(3, n + 1):
        total += 2 * tilings(n - k)
    return total`,
      steps: [
        {
          title: "Every tiling starts at the left edge",
          body:
            "Look at the leftmost column of the `2 × n` board. Exactly one of these happens: a vertical domino covers it (rest: `2 × (n−1)`), two horizontal dominoes start there (rest: `2 × (n−2)`), or an L tromino covers it - and an L always leaves a one-cell notch that only another L can close, so trominoes come in staircase pairs of some length `k ≥ 3`, in 2 orientations, leaving `2 × (n−k)`.\n\nThose are exactly the three terms of the recursion.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "domino tiling of 2 × 3",
              rows: [
                ["A", "B", "B"],
                ["A", "C", "C"],
              ],
              caption: "vertical domino A + horizontal dominoes B and C",
            },
            {
              kind: "matrix",
              label: "tromino tiling of 2 × 3",
              rows: [
                ["A", "A", "B"],
                ["A", "B", "B"],
              ],
              caption: "two L trominoes: a staircase of length 3",
            },
          ],
        },
        {
          title: "Domino cases for n = 3: 2 + 1",
          body:
            "For `n = 3`: the vertical-domino case leaves `2 × 2`, which has `f(2) = 2` tilings (two vertical or two horizontal dominoes); the two-horizontal case leaves `2 × 1`, which has `f(1) = 1`.\n\n`2 + 1 = 3` so far.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "f(2) + f(1)", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Staircase k = 3: 2 · f(0)",
          body:
            "For `n = 3` the only tromino staircase has length 3: the two L's together fill the whole board. There are 2 orientations (notch on top or bottom) and nothing is left over - `f(0) = 1`, the empty board has exactly one tiling: do nothing.\n\n`2 · 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "staircase k = 3", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "the two orientations",
              rows: [
                ["A", "A", "B"],
                ["A", "B", "B"],
              ],
              caption: "notch at the bottom (and its mirror below)",
            },
            {
              kind: "matrix",
              rows: [
                ["A", "B", "B"],
                ["A", "A", "B"],
              ],
              caption: "notch at the top",
            },
          ],
        },
        {
          title: "Running total: 3 + 2 = 5",
          body:
            "The loop adds the staircase term to the domino total: `3 + 2 = 5`.\n\nSo `f(3) = 5`, matching the example.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "total", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "The same work repeats",
          body:
            "Count the calls: `f(3)` makes 4, `f(4)` makes 8, `f(5)` makes 16 - it doubles every time, about `2^(n−1)` calls, because each call re-solves the same smaller boards from scratch. For `n = 30` that is roughly 5·10⁸ calls.\n\nThis is exactly the overlap a cache fixes.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings(2)", args: "recomputed again", state: "active" },
                { name: "tilings(3)", args: "waiting on f(2)", state: "waiting" },
                { name: "tilings(4)", args: "waiting on f(3)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "calls per input",
              items: [
                { name: "f(3)", value: "4" },
                { name: "f(4)", value: "8" },
                { name: "f(5)", value: "16" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The recursion returns 5 for `n = 3` - correct, but it paid for every repeated subproblem.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "5 tilings of the 2 × 3 board" }],
        },
      ],
    },
    {
      id: "memoized",
      name: "Remember every answer",
      tagline: "The same recursion, but each board size is solved once and its answer is cached.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "tilings(n, memo):",
        "    if n in memo: return memo[n]",
        "    if n <= 1: result = 1",
        "    elif n == 2: result = 2",
        "    else:",
        "        result = tilings(n-1) + tilings(n-2)",
        "        for k in 3..n:",
        "            result += 2 * tilings(n-k)",
        "    memo[n] = result % MOD",
        "    return memo[n]",
      ],
      code: `def tilings(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        result = 1
    elif n == 2:
        result = 2
    else:
        result = tilings(n - 1, memo) + tilings(n - 2, memo)
        for k in range(3, n + 1):
            result += 2 * tilings(n - k, memo)
    memo[n] = result % (10**9 + 7)
    return memo[n]`,
      steps: [
        {
          title: "Empty memo, call tilings(3)",
          body:
            "Memoization keeps a dictionary `memo` from `n` to its answer. Every call first asks: have I solved this exact board before?",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "tilings", args: "(3)", state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "3 not in memo → solve it",
          body:
            "The lookup misses, so the call falls through to the base cases. `n = 3` is neither `<= 1` nor `== 2`, so the `else` branch runs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entry for 3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Descend into tilings(2)",
          body:
            "`result = tilings(2) + tilings(1)` - the left call runs first, pushing a new frame on top.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings", args: "(2)", state: "active" },
                { name: "tilings", args: "(3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "n == 2 is a base case → 2",
          body:
            "Inside `tilings(2)` the lookup misses too, but `n == 2` is a base case: a `2 × 2` board has exactly 2 tilings (two vertical dominoes, or two horizontal ones), so `result = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings", args: "(2) → 2", state: "returning" },
                { name: "tilings", args: "(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Store memo[2] = 2",
          body:
            "Before returning, the answer is cached: `memo[2] = 2`. Any future request for a `2 × 2` board is now a single dictionary lookup.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "2", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings", args: "(2) → 2", state: "done" },
                { name: "tilings", args: "(3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "tilings(1): base case → 1",
          body:
            "Back in `tilings(3)`, the second call is `tilings(1)`. A `2 × 1` board has exactly one tiling - a single vertical domino - so `result = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings", args: "(1) → 1", state: "returning" },
                { name: "tilings", args: "(3)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "2" }] },
          ],
        },
        {
          title: "Store memo[1] = 1",
          body:
            "The base answer is cached the same way: `memo[1] = 1`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1", state: "new" }, { key: "2", value: "2" }] },
          ],
        },
        {
          title: "result = 2 + 1 = 3",
          body:
            "Both children returned, so the domino part is `2 + 1 = 3` - the same two cases as in the previous approach.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "calc", label: "f(2) + f(1)", left: "2", op: "+", right: "1", result: "3" }],
        },
        {
          title: "k = 3: add 2 · 1 = 2",
          body:
            "The staircase loop calls `tilings(0)`: the empty board has 1 tiling, cached as `memo[0] = 1`. Add `2 · 1 = 2` for the two orientations.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "2 · f(0)", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "1", state: "new" },
                { key: "1", value: "1" },
                { key: "2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "result = 3 + 2 = 5 → memo[3] = 5",
          body:
            "The total is `3 + 2 = 5`, stored under `memo[3]` before returning.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "total", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: "5", state: "new" },
                { key: "2", value: "2" },
                { key: "1", value: "1" },
                { key: "0", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The next call is instant",
          body:
            "Now imagine `tilings(4)`: its own call to `tilings(2)` finds `2` in the memo and returns immediately - no recursion at all.\n\nEvery subproblem is solved once, so the exponential tree becomes a chain of `n` distinct boards.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tilings", args: "(2) → cache hit: 2", state: "done" },
                { name: "tilings", args: "(4)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "`tilings(3)` returns `memo[3] = 5`, with every smaller board still cached for later calls.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "each board size solved once" }],
        },
      ],
    },
    {
      id: "bottom-up",
      name: "Fill a table left to right",
      tagline: "Turn the recursion around: compute f(1), f(2), f(3), … in order so every dependency already exists.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = 1",
        "for i in 1..n:",
        "    dp[i] = dp[i-1] + (dp[i-2] if i >= 2 else 0)",
        "    for k in 3..i:",
        "        dp[i] += 2 * dp[i-k]",
        "return dp[n] % MOD",
      ],
      code: `def tilings(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + (dp[i - 2] if i >= 2 else 0)
        for k in range(3, i + 1):
            dp[i] += 2 * dp[i - k]
    return dp[n] % (10**9 + 7)`,
      steps: [
        {
          title: "dp[i] = tilings of 2 × i",
          body:
            "The table has one slot per board width. `dp[0] = 1` seeds it: the empty board has one tiling - do nothing.\n\nEach later slot is built only from slots to its left, so a single left-to-right pass is enough.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              states: { 0: "found" },
              caption: "index = board width, value = number of tilings",
            },
          ],
        },
        {
          title: "i = 1: 1 + 0 = 1",
          body:
            "`dp[1] = dp[0] + 0 = 1` - for `i = 1` there is no `dp[i-2]`, so the code adds 0. One vertical domino.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "dp[1]", left: "dp[0]", op: "+", right: "0", result: "1" },
            { kind: "array", label: "dp", values: [1, 1, 0, 0], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "i = 2: 1 + 1 = 2",
          body:
            "`dp[2] = dp[1] + dp[0] = 1 + 1 = 2` - two vertical dominoes, or two horizontal ones.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "dp[2]", left: "dp[1]", op: "+", right: "dp[0]", result: "2" },
            { kind: "array", label: "dp", values: [1, 1, 2, 0], states: { 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "i = 3: dominoes give 2 + 1 = 3",
          body:
            "`dp[3] = dp[2] + dp[1] = 2 + 1 = 3` - the vertical-domino and two-horizontal cases.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "dp[3] before the loop", left: "dp[2]", op: "+", right: "dp[1]", result: "3" },
            { kind: "array", label: "dp", values: [1, 1, 2, 3], states: { 2: "visited", 3: "active" } },
          ],
        },
        {
          title: "i = 3: k = 3 adds 2 · 1 = 2",
          body:
            "The inner loop handles tromino staircases: for `k = 3` it adds `2 · dp[0] = 2 · 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "staircase k = 3", left: "2", op: "×", right: "dp[0] = 1", result: "2" },
          ],
        },
        {
          title: "dp[3] = 3 + 2 = 5",
          body:
            "After the inner loop the slot holds the final answer for width 3: `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "dp[3]", left: "3", op: "+", right: "2", result: "5" },
            { kind: "array", label: "dp", values: [1, 1, 2, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" } },
          ],
        },
        {
          title: "Return dp[3] = 5",
          body:
            "The loop ends at `i = 4 > n = 3`, and the function returns `dp[3] % MOD = 5`.\n\nNo repeated work: every slot was filled exactly once - but each slot still scans all the earlier ones, which is the `O(n²)` part.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "three-slot",
      name: "Fold the sum into three slots",
      tagline: "Squeeze the sum recurrence until only f(n−1) and f(n−3) remain - three rolling values, constant space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [1, 1, 2]      # f(0), f(1), f(2)",
        "for i in 3..n:",
        "    dp[i % 3] = 2·dp[(i-1) % 3] + dp[(i-3) % 3]",
        "return dp[n % 3]",
      ],
      code: `def tilings(n):
    mod = 10**9 + 7
    dp = [1, 1, 2]
    for i in range(3, n + 1):
        dp[i % 3] = (2 * dp[(i - 1) % 3] + dp[(i - 3) % 3]) % mod
    return dp[n % 3]`,
      steps: [
        {
          title: "Subtract the recurrence from itself",
          body:
            "The full sum is `f(n) = f(n−1) + f(n−2) + 2·(f(n−3) + … + f(0))`. Write the same line for `n−1`: `f(n−1) = f(n−2) + f(n−3) + 2·(f(n−4) + … + f(0))`.\n\nSubtracting cancels almost everything: `f(n) − f(n−1) = f(n−1) − f(n−3)`, so `f(n) = 2·f(n−1) + f(n−3)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "seeds",
              values: [1, 1, 2],
              indexLabels: ["f(0)", "f(1)", "f(2)"],
              caption: "the three base values the recurrence starts from",
            },
          ],
        },
        {
          title: "Check the shortcut on n = 4",
          body:
            "Full sum: `f(3) + f(2) + 2·(f(1) + f(0)) = 5 + 2 + 2·(1 + 1) = 11`.\n\nShortcut: `2·f(3) + f(1) = 2·5 + 1 = 11`. Same number - the algebra holds.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "full sum", left: "5", op: "+", right: "2 + 2·(1 + 1)", result: "11" },
            { kind: "calc", label: "shortcut", left: "2·5", op: "+", right: "1", result: "11", verdict: "match", verdictText: "same answer" },
          ],
        },
        {
          title: "Start the 3-slot window",
          body:
            "Only the last three values are ever needed, so a 3-element list holds them: `dp = [1, 1, 2]`. Slot `i % 3` always receives `f(i)`, overwriting the value that is no longer needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2],
              indexLabels: ["slot 0", "slot 1", "slot 2"],
              caption: "slot i % 3 holds the newest f(i)",
            },
          ],
        },
        {
          title: "i = 3: 2·2 + 1 = 5 → slot 0",
          body:
            "`i % 3 = 0`, `(i−1) % 3 = 2`, `(i−3) % 3 = 0`, so `dp[0] = 2·dp[2] + dp[0] = 2·2 + 1 = 5`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2·2", op: "+", right: "1", result: "5" },
            {
              kind: "array",
              label: "dp",
              values: [5, 1, 2],
              indexLabels: ["f(3)", "f(1)", "f(2)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "i = 4 > n → loop ends",
          body:
            "The range stops at `n = 3`, so the loop is done after one iteration.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "n", value: "3" },
                { name: "loop", value: "finished", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return dp[3 % 3] = 5",
          body:
            "`n % 3 = 0`, so the function returns `dp[0] = 5` - the same answer with `O(1)` memory.\n\nFor `n = 4` the next write would be `dp[1] = 2·5 + 1 = 11`, and so on; only three numbers ever live at once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
