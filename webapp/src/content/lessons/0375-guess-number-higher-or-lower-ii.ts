import type { Lesson } from "../../lib/types";

export const guessNumberHigherOrLowerII: Lesson = {
  question: 375,
  statement:
    "We are playing the guess game. I pick a number between `1` and `n`, and you guess it. After every wrong guess of `x` you pay `x` dollars, and I tell you whether my number is higher or lower. Return the minimum amount of money you need to guarantee a win.",
  example: {
    input: "n = 10",
    output: "16",
    explanation: "Guess 7 first: the answer is in [1, 6] or [8, 10], and 7 + max(8, 9) = 16 covers the worse side.",
  },
  tags: ["Dynamic Programming", "Math", "Game Theory"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every guess, let the worse side set the price, keep the cheapest - and remember nothing.",
      time: "O(3^n)",
      space: "O(n)",
      pseudocode: [
        "def solve(i, j):              # numbers i..j still possible",
        "    if i >= j: return 0      # 0 or 1 number: nothing to pay",
        "    best = infinity",
        "    for k in i..j:           # try every guess",
        "        left = solve(i, k - 1)",
        "        right = solve(k + 1, j)",
        "        cost = k + max(left, right)",
        "        best = min(best, cost)",
        "    return best",
        "return solve(1, n)",
      ],
      code: `def get_money_amount(n):
    def solve(i, j):
        if i >= j:
            return 0
        best = float("inf")
        for k in range(i, j + 1):
            left = solve(i, k - 1)
            right = solve(k + 1, j)
            cost = k + max(left, right)
            best = min(best, cost)
        return best
    return solve(1, n)`,
      steps: [
        {
          title: "State: numbers i..j possible",
          body:
            "A wrong guess `k` costs `k` dollars and tells us the answer is lower or higher, so the candidates shrink to one side. `solve(i, j)` is the minimum money that guarantees a win when the answer is somewhere in `i..j`.\n\nAt the root the range is `1..10`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active", 9: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 9, tone: "mint" },
              ],
              window: { from: 0, to: 9 },
              caption: "the small label under each cell is the number itself",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(1, 10)", args: "i = 1 · j = 10", state: "active" }],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "j", value: "10" }] },
          ],
        },
        {
          title: "Base case: one number is free",
          body:
            "If `i >= j` there is at most one candidate left. A single number is guessed correctly for free, and an empty range means the side the answer could be on is empty - both cost 0.\n\nNo guess, no payment: return 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 0 },
              states: { 0: "found" },
              pointers: [{ name: "i = j", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(1, 1)", args: "i >= j → return 0", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "return", value: "0", state: "found" }] },
          ],
        },
        {
          title: "solve(1, 2): guess k = 1",
          body:
            "Now two numbers are possible. Guess `k = 1`: if it is wrong we pay 1, and the only candidate left is 2 - a single number, free. So `left = solve(1, 0) = 0` and `right = solve(2, 2) = 0`.\n\nCompute the cost first: `1 + max(0, 0) = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "guess k = 1", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2)", args: "k = 1", state: "active" },
                { name: "solve(1, 0)", args: "empty → 0", state: "done" },
                { name: "solve(2, 2)", args: "one number → 0", state: "done" },
              ],
            },
          ],
        },
        {
          title: "The other guess: k = 2 → 2",
          body:
            "Guess `k = 2` instead: pay 2 if wrong, and `solve(1, 1) = 0`, `solve(3, 2) = 0` - a single number and an empty range.\n\nCost: `2 + max(0, 0) = 2`. Both candidates are now known; we have not chosen between them yet.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "guess k = 2", left: "2", op: "+", right: "max(0, 0)", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2)", args: "k = 2", state: "active" },
                { name: "solve(1, 1)", args: "one number → 0", state: "done" },
                { name: "solve(3, 2)", args: "empty → 0", state: "done" },
              ],
            },
          ],
        },
        {
          title: "Keep the cheaper: min(1, 2) = 1",
          body:
            "The candidates are 1 and 2. We choose the guess - the adversary does not - so take the minimum: `best = min(1, 2) = 1`.\n\nSo two numbers cost at most 1 dollar.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "k = 1", value: "1", state: "found" },
                { name: "k = 2", value: "2" },
              ],
            },
            { kind: "calc", label: "best", left: "best", op: "=", right: "min(1, 2)", result: "1" },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 2)", args: "return 1", state: "returning" }] },
          ],
        },
        {
          title: "solve(1, 3): three candidates",
          body:
            "With three numbers every guess combines already-solved smaller ranges:\n\n`k = 1`: 1 + max(0, 2) = 3 · `k = 2`: 2 + max(0, 0) = 2 · `k = 3`: 3 + max(1, 0) = 4.\n\nAll three are computed before any choice - the middle guess makes both sides single numbers.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "k = 1", value: "1 + max(0, 2) = 3" },
                { name: "k = 2", value: "2 + max(0, 0) = 2", state: "found" },
                { name: "k = 3", value: "3 + max(1, 0) = 4" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 3)", args: "trying every k", state: "active" },
                { name: "solve(2, 3)", args: "= 2", state: "done" },
                { name: "solve(1, 2)", args: "= 1", state: "done" },
              ],
            },
          ],
        },
        {
          title: "Decide: best = min(3, 2, 4) = 2",
          body:
            "The decision is now trivial: the middle guess is cheapest, `best = 2`. Note that the recursion had to solve `solve(2, 3)` and `solve(1, 2)` to get here - ranges that other branches will ask for again.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "best", op: "=", right: "min(3, 2, 4)", result: "2" },
            { kind: "vars", items: [{ name: "solve(1, 3)", value: "2", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 3)", args: "return 2", state: "returning" }] },
          ],
        },
        {
          title: "Root: guess 5 splits the range",
          body:
            "Back at the top: guessing `k = 5` costs 5 and leaves `[1, 4]` or `[6, 10]`. We do not pick which side the answer is on - the adversary does - so the cost is `5 + max(solve(1, 4), solve(6, 10))`.\n\nOuter `min` over k = our choice of guess; inner `max` = the worst case.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 9 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "active", 5: "compare", 6: "compare", 7: "compare", 8: "compare", 9: "compare" },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "vars",
              label: "cost of guessing 5",
              items: [
                { name: "left", value: "solve(1, 4)" },
                { name: "right", value: "solve(6, 10)" },
                { name: "cost", value: "5 + max(left, right)" },
              ],
            },
          ],
        },
        {
          title: "Recomputation makes it exponential",
          body:
            "Only `n(n+1)/2 = 55` different ranges exist, but this recursion has no memory: `solve(1, 2)` is solved again inside every branch that needs it. The call tree grows like `3^n` - for n = 10 that is already ~32,000 calls.\n\nThe answer is 16, but the next approach gets it much faster by caching ranges.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 10)", state: "active" },
                { name: "solve(1, 4)", state: "waiting" },
                { name: "solve(1, 2)", args: "solved again", state: "waiting" },
                { name: "solve(1, 2)", args: "solved again", state: "waiting" },
              ],
            },
            { kind: "answer", label: "return", value: "16", sub: "n = 10 · the slow way" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same minimax, but every interval is solved once and cached in a dictionary.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def solve(i, j):",
        "    if i >= j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    best = infinity",
        "    for k in i..j:",
        "        cost = k + max(solve(i, k - 1), solve(k + 1, j))",
        "        best = min(best, cost)",
        "    memo[(i, j)] = best",
        "    return best",
        "return solve(1, n)",
      ],
      code: `def get_money_amount(n):
    memo = {}
    def solve(i, j):
        if i >= j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        best = float("inf")
        for k in range(i, j + 1):
            cost = k + max(solve(i, k - 1), solve(k + 1, j))
            best = min(best, cost)
        memo[(i, j)] = best
        return best
    return solve(1, n)`,
      steps: [
        {
          title: "Add a notebook: memo = {}",
          body:
            "The fix is one dictionary: look a range up before solving it, store it right after. Every `(i, j)` is then computed at most once.\n\n`memo` starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "no ranges solved yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 10)", state: "active" }] },
            { kind: "vars", items: [{ name: "possible ranges", value: "55" }] },
          ],
        },
        {
          title: "solve(1, 2), k = 1 → 1",
          body:
            "First visit to `[1, 2]`: the lookup misses. Guess `k = 1` costs `1 + max(solve(1, 0), solve(2, 2)) = 1 + max(0, 0) = 1`.\n\nSo far this is exactly the plain recursion - the notebook only pays off later.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "lookup (1, 2): miss" },
            { kind: "calc", label: "guess k = 1", left: "1", op: "+", right: "max(0, 0)", result: "1" },
          ],
        },
        {
          title: "solve(1, 2), k = 2 → best 1",
          body:
            "Second candidate: `2 + max(0, 0) = 2`. Compare with the first: `best = min(1, 2) = 1`.\n\nThe range is finished, so the next line stores it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "guess k = 2", left: "2", op: "+", right: "max(0, 0)", result: "2" },
            { kind: "calc", label: "keep the best", left: "best", op: "=", right: "min(1, 2)", result: "1" },
          ],
        },
        {
          title: "Store memo[(1, 2)] = 1",
          body:
            "Write the finished range into the notebook. From now on any call to `solve(1, 2)`, from any branch, returns 1 after a single lookup.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
            },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Second visit: instant return",
          body:
            "Another branch asks for `solve(1, 2)` again. The lookup hits, so the entire subtree is skipped and the stored 1 is returned.\n\nThat is the whole difference: one dictionary probe instead of recursion.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(1, 2)", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "lookup (1, 2)", value: "hit → 1", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 2)", args: "memoized: return 1", state: "returning" }] },
          ],
        },
        {
          title: "solve(1, 3) reuses both halves",
          body:
            "For `[1, 3]`: `k = 1` needs `solve(2, 3) = 2` (stored), `k = 3` needs `solve(1, 2) = 1` (stored). Candidates: `1 + max(0, 2) = 3`, `2 + max(0, 0) = 2`, `3 + max(1, 0) = 4`.\n\nTwo of the three guesses are now cheap lookups instead of recursion.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "possible numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "1", state: "found" },
                { key: "(2, 3)", value: "2", state: "found" },
              ],
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "k = 1", value: "1 + max(0, 2) = 3" },
                { name: "k = 2", value: "2 + max(0, 0) = 2", state: "found" },
                { name: "k = 3", value: "3 + max(1, 0) = 4" },
              ],
            },
          ],
        },
        {
          title: "best = 2, store the range",
          body:
            "Minimum of 3, 2, 4 is 2, so `memo[(1, 3)] = 2`. Every interval is filled exactly once and each fill tries at most `n` guesses: O(n³) time, O(n²) space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "best", op: "=", right: "min(3, 2, 4)", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "1" },
                { key: "(2, 3)", value: "2" },
                { key: "(1, 3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The notebook is a triangular table",
          body:
            "`memo[(i, j)]` exists only for `i <= j`, so the notebook is the upper triangle of an i × j table - the same table the bottom-up approach fills with loops.\n\nRow r is `i = r + 1`, column c is `j = c + 1`; the dotted cells (i > j) are never needed.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "memo for i, j = 1..4",
              rows: [
                [0, 1, 2, 4],
                ["·", 0, 2, 3],
                ["·", "·", 0, 3],
                ["·", "·", "·", 0],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "found", "0,3": "active" },
              caption: "dp[i][j] = guaranteed cost for numbers i..j",
            },
          ],
        },
        {
          title: "Final: solve(1, 10) = 16",
          body:
            "Once every range is stored, the root simply reads its value: 16 dollars guarantee a win for n = 10. Top-down or bottom-up - the table is identical, only the filling order differs.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 10)", args: "memo hit → 16", state: "returning" }] },
            { kind: "answer", label: "return", value: "16", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP (bottom-up)",
      tagline: "Fill every interval from shortest to longest - the answer ends up in one cell.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dp = zeros, size (n+2) x (n+2)    # dp[i][j] for numbers i..j",
        "for length in 2..n:",
        "    for i in 1..n-length+1:",
        "        j = i + length - 1",
        "        dp[i][j] = infinity",
        "        for k in i..j:",
        "            cost = k + max(dp[i][k-1], dp[k+1][j])",
        "            dp[i][j] = min(dp[i][j], cost)",
        "return dp[1][n]",
      ],
      code: `def get_money_amount(n):
    dp = [[0] * (n + 2) for _ in range(n + 2)]
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            dp[i][j] = float("inf")
            for k in range(i, j + 1):
                cost = k + max(dp[i][k - 1], dp[k + 1][j])
                dp[i][j] = min(dp[i][j], cost)
    return dp[1][n]`,
      steps: [
        {
          title: "A table for every interval",
          body:
            "Instead of recursing, fill a table. `dp[i][j]` is the guaranteed cost for numbers `i..j`. Single numbers (the diagonal) and empty ranges (row 0 and column 0) cost 0, so the table starts as all zeros.\n\nThe goal cell is `dp[1][10]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp (row = i, column = j)",
              rows: [
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,10": "active", "1,1": "muted", "5,5": "muted", "10,10": "muted" },
              caption: "0 = empty range, single number, or not filled yet",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "length 2: dp[1][2], guess k = 1",
          body:
            "Intervals are solved shortest first. For `dp[1][2]` try `k = 1`: pay 1 now, and the worse side is `max(dp[1][0], dp[2][2]) = max(0, 0) = 0`.\n\nCost: `1 + 0 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp[0..3][0..3]",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "1,2": "active", "1,0": "compare", "2,2": "compare" },
              caption: "rows i = 0..3 · columns j = 0..3",
            },
            { kind: "calc", label: "k = 1", left: "1", op: "+", right: "max(0, 0)", result: "1" },
          ],
        },
        {
          title: "guess k = 2 → 2",
          body:
            "Second candidate: `k = 2` pays 2, and `max(dp[1][1], dp[3][2]) = max(0, 0) = 0` - one single number and one empty range.\n\nCost: `2 + 0 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp[0..3][0..3]",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "1,2": "active", "1,1": "compare", "3,2": "compare" },
              caption: "rows i = 0..3 · columns j = 0..3",
            },
            { kind: "calc", label: "k = 2", left: "2", op: "+", right: "max(0, 0)", result: "2" },
          ],
        },
        {
          title: "Keep the minimum: dp[1][2] = 1",
          body:
            "Both candidates computed: `dp[1][2] = min(1, 2) = 1`. With two numbers one guess is always enough - write 1 into the cell.\n\nThe rest of the length-2 band is filled the same way: `dp[2][3] = 2`, `dp[3][4] = 3`, ...",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp[0..3][0..3]",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "1,2": "found" },
              caption: "dp[1][2] written",
            },
            { kind: "calc", left: "dp[1][2]", op: "=", right: "min(1, 2)", result: "1" },
          ],
        },
        {
          title: "length 3: dp[1][3]",
          body:
            "Now every side is a shorter interval that is already solved:\n\n`k = 1`: 1 + max(0, dp[2][3]=2) = 3 · `k = 2`: 2 + max(0, 0) = 2 · `k = 3`: 3 + max(dp[1][2]=1, 0) = 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp[0..3][0..3]",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 2],
                [0, 0, 0, 0],
              ],
              states: { "1,3": "active", "2,3": "found", "1,2": "found" },
              caption: "dp[2][3] and dp[1][2] were filled by earlier lengths",
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "k = 1", value: "1 + max(0, 2) = 3" },
                { name: "k = 2", value: "2 + max(0, 0) = 2", state: "found" },
                { name: "k = 3", value: "3 + max(1, 0) = 4" },
              ],
            },
          ],
        },
        {
          title: "dp[1][3] = min(3, 2, 4) = 2",
          body:
            "Guess 2 is optimal: both sides become single numbers. Store 2 in the cell.\n\nEvery cell only reads strictly shorter intervals, which is exactly why filling by length works.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp[0..3][0..3]",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 1, 2],
                [0, 0, 0, 2],
                [0, 0, 0, 0],
              ],
              states: { "1,3": "found" },
              caption: "dp[1][3] written",
            },
            { kind: "calc", left: "dp[1][3]", op: "=", right: "min(3, 2, 4)", result: "2" },
          ],
        },
        {
          title: "Shorter intervals are always ready",
          body:
            "When computing an interval of length L, both dependencies are shorter: `dp[i][k-1]` ends before k, `dp[k+1][j]` starts after k. The outer loop goes by length, so both are already filled.\n\nExample: `dp[5][9]` (length 5) with k = 7 reads `dp[5][6] = 6` and `dp[8][9] = 8` - both of length 2. The table after lengths 2-4:",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp after lengths 2-4",
              rows: [
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 1, 2, 4, "·", "·", "·", "·", "·", "·"],
                [0, "·", 0, 2, 3, 6, "·", "·", "·", "·", "·"],
                [0, "·", "·", 0, 3, 4, 8, "·", "·", "·", "·"],
                [0, "·", "·", "·", 0, 4, 5, 10, "·", "·", "·"],
                [0, "·", "·", "·", "·", 0, 5, 6, 12, "·", "·"],
                [0, "·", "·", "·", "·", "·", 0, 6, 7, 14, "·"],
                [0, "·", "·", "·", "·", "·", "·", 0, 7, 8, 16],
                [0, "·", "·", "·", "·", "·", "·", "·", 0, 8, 9],
                [0, "·", "·", "·", "·", "·", "·", "·", "·", 0, 9],
                [0, "·", "·", "·", "·", "·", "·", "·", "·", "·", 0],
              ],
              states: { "5,9": "active", "5,6": "compare", "8,9": "compare" },
              caption: "· = not computed yet · rows and columns are 0..10",
            },
          ],
        },
        {
          title: "Final cell: dp[1][10] = 16",
          body:
            "After lengths up to 10 the whole table is filled and the root cell holds the answer: `dp[1][10] = 16`. The optimal first guess is 7: `7 + max(dp[1][6], dp[8][10]) = 7 + max(8, 9) = 16`.\n\nEvery cell once, at most 10 guesses each: O(n³) time, O(n²) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (complete)",
              rows: [
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 1, 2, 4, 6, 8, 10, 12, 14, 16],
                [0, 0, 0, 2, 3, 6, 8, 10, 12, 14, 16],
                [0, 0, 0, 0, 3, 4, 8, 10, 12, 14, 16],
                [0, 0, 0, 0, 0, 4, 5, 10, 12, 14, 16],
                [0, 0, 0, 0, 0, 0, 5, 6, 12, 14, 16],
                [0, 0, 0, 0, 0, 0, 0, 6, 7, 14, 16],
                [0, 0, 0, 0, 0, 0, 0, 0, 7, 8, 16],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 9],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,10": "found", "1,6": "compare", "8,10": "compare" },
              caption: "the answer sits in row 1, column 10",
            },
            { kind: "calc", label: "best first guess", left: "7", op: "+", right: "max(8, 9)", result: "16" },
            { kind: "answer", label: "return", value: "16", sub: "n = 10 · O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
