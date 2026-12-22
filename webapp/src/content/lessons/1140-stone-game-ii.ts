import type { Lesson } from "../../lib/types";

export const stoneGameII: Lesson = {
  question: 1140,
  statement:
    "Alice and Bob play with piles of stones in a row. On a turn the player takes the first `x` remaining piles, where `1 <= x <= 2M`, and then `M` becomes `max(M, x)`; the game starts with `M = 1`. Return the maximum number of stones Alice can collect if both play optimally.",
  example: {
    input: "piles = [2, 7, 9, 4, 4]",
    output: "10",
    explanation:
      "Alice takes 1 pile (2). Bob then takes 2 piles (7 + 9 = 16), and Alice takes the last 2 (4 + 4 = 8): 2 + 8 = 10.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every legal x, let the opponent do the same, and keep the move that leaves them the least - with no memory.",
      time: "O(2ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "suffix[i] = piles[i] + ... + piles[n-1]        # stones left",
        "def dfs(i, m):                               # best haul when M = m",
        "    if i == n: return 0",
        "    best = infinity",
        "    for x in 1 .. min(2m, n-i):",
        "        best = min(best, dfs(i+x, max(m, x)))",
        "    return suffix[i] - best                  # total − opponent's best",
        "return dfs(0, 1)",
      ],
      code: `def stone_game_ii(piles):
    n = len(piles)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + piles[i]
    def dfs(i, m):
        if i == n:
            return 0
        best = float("inf")
        for x in range(1, min(2 * m, n - i) + 1):
            best = min(best, dfs(i + x, max(m, x)))
        return suffix[i] - best
    return dfs(0, 1)`,
      steps: [
        {
          title: "Suffix sums: stones left",
          body:
            "`suffix[i]` counts the stones in `piles[i:]` - the pot the player to move is fighting over. It is built right to left: `suffix[i] = piles[i] + suffix[i + 1]`.\n\nWith the five piles: `suffix[1] = 7 + 17 = 24`, up to `suffix[0] = 2 + 24 = 26`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "piles", values: [2, 7, 9, 4, 4] },
            {
              kind: "array",
              label: "suffix",
              values: [26, 24, 17, 8, 4, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "suffix[i] = stones in piles[i:]",
            },
            { kind: "calc", label: "suffix[1]", left: "7", op: "+", right: "17", result: "24" },
          ],
        },
        {
          title: "Root call: dfs(0, 1)",
          body:
            "`dfs(i, m)` returns the most stones the player to move can collect from `piles[i:]` when `M = m`. Alice starts the game at `dfs(0, 1)`.\n\n`M = 1` allows `x = 1` or `x = 2` piles (`1 <= x <= 2M`), and afterwards `M` becomes `max(M, x)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 7, 9, 4, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "x can cover 1 or 2 piles",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1)", args: "M = 1 → x ∈ {1, 2}", state: "active" }] },
            { kind: "vars", items: [{ name: "suffix[0]", value: "26" }] },
          ],
        },
        {
          title: "x = 1 → push dfs(1, 1)",
          body:
            "A player can only score what the opponent leaves behind, so for `x = 1` the opponent is handed `piles[1:]`: `dfs(1, max(1, 1)) = dfs(1, 1)`.\n\nPython evaluates that call before the root can continue - it goes on the stack.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 7, 9, 4, 4],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
              caption: "after Alice takes pile 0, Bob plays on [1..4]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "M = 1", state: "active" },
                { name: "dfs(0, 1)", args: "waiting for x = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Every call branches again",
          body:
            "Inside `dfs(1, 1)`, `M` is still 1, so it queues `dfs(2, 1)` and `dfs(3, 2)` - and each of those queues up to 4 more calls.\n\nNothing is remembered: the same `(i, m)` state is solved again and again from different branches.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "x = 1 branch", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "queued next", value: "dfs(3, 2)" }, { name: "memoized", value: "nothing", state: "muted" }] },
          ],
        },
        {
          title: "dfs(1, 1) returns 16",
          body:
            "Its two children come back with `dfs(2, 1) = 13` and `dfs(3, 2) = 8`. The opponent's best is the smaller one, `min(13, 8) = 8`, because the player picks the move that leaves the opponent least.\n\nSo Bob, the player at `(1, 1)`, keeps `suffix[1] - 8 = 24 - 8 = 16`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "13", op: "min", right: "8", result: "8" },
            { kind: "calc", left: "24", op: "−", right: "8", result: "16" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "returns 16", state: "returning" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "best = min(∞, 16) = 16",
          body:
            "Back at the root, the `x = 1` child returned 16. `best` tracks the smallest opponent haul seen so far: `min(∞, 16) = 16`.\n\nThe root adds nothing of its own yet - its stones come from `suffix[0] - best` at the very end.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "∞", op: "min", right: "16", result: "16" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1)", args: "best = 16", state: "active" }] },
          ],
        },
        {
          title: "x = 2 → dfs(2, 2) = 17",
          body:
            "The second option leaves 2 piles and sets `M = max(1, 2) = 2`, so the opponent may take up to 4 piles. Their options are worth 8, 4 and 0 - they can reach the end, so the smallest is 0.\n\nThat call returns `suffix[2] - 0 = 17`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "8", op: "min", right: "4", result: "4" },
            { kind: "calc", left: "4", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "17", op: "−", right: "0", result: "17" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "returns 17", state: "returning" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "min(16, 17) = 16 keeps x = 1",
          body:
            "The root compares the opponent's two possible hauls: 16 after taking 1 pile, 17 after taking 2. It prefers to leave less, so `best = min(16, 17) = 16`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "16", op: "min", right: "17", result: "16" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1)", args: "best = 16", state: "active" }] },
          ],
        },
        {
          title: "Return 26 − 16 = 10",
          body:
            "The root returns `suffix[0] - best = 26 - 16 = 10`: Alice's optimal haul. Bob's 16 and Alice's 10 split all 26 stones.\n\nCorrect - but the call tree re-solves states without mercy. Next: remember them.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "26", op: "−", right: "16", result: "10" },
            { kind: "answer", label: "return", value: "10", sub: "Alice 10 · Bob 16 of 26 stones" },
          ],
        },
      ],
    },
    {
      id: "memoized-minimax",
      name: "Memoized minimax",
      tagline: "The same suffix recursion, but each (i, m) state is solved once and cached in a dictionary.",
      time: "O(n³) worst case",
      space: "O(n²)",
      pseudocode: [
        "suffix[i] = piles[i] + ... + piles[n-1]",
        "memo = {}                                    # (i, m) → best haul",
        "def dfs(i, m):",
        "    if i == n: return 0",
        "    if (i, m) in memo: return memo[(i, m)]",
        "    best = infinity",
        "    for x in 1 .. min(2m, n-i):",
        "        best = min(best, dfs(i+x, max(m, x)))",
        "    memo[(i, m)] = suffix[i] - best",
        "    return memo[(i, m)]",
        "return dfs(0, 1)",
      ],
      code: `def stone_game_ii(piles):
    n = len(piles)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + piles[i]
    memo = {}
    def dfs(i, m):
        if i == n:
            return 0
        if (i, m) in memo:
            return memo[(i, m)]
        best = float("inf")
        for x in range(1, min(2 * m, n - i) + 1):
            best = min(best, dfs(i + x, max(m, x)))
        memo[(i, m)] = suffix[i] - best
        return memo[(i, m)]
    return dfs(0, 1)`,
      steps: [
        {
          title: "Add a notebook: memo",
          body:
            "The plain recursion re-solves the same `(i, m)` state from different branches. Fix: a dictionary keyed by `(i, m)` - solve once, then look it up.\n\n`memo` starts empty and the root `dfs(0, 1)` is called.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo (i, m) → haul", entries: [], emptyHint: "empty" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1)", args: "M = 1", state: "active" }] },
          ],
        },
        {
          title: "Lookup (0, 1): miss",
          body:
            "`(0, 1) in memo` is false - nothing cached yet - so the function continues to compute it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "memo (i, m) → haul", entries: [], emptyHint: "(0, 1) not cached" },
            { kind: "vars", items: [{ name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Deep in the tree: dfs(3, 2)",
          body:
            "Following the `x = 2` branch of `dfs(1, 1)` lands on `dfs(3, 2)`. Before it is solved, its sibling `dfs(2, 1)` already finished and was cached as 13.\n\nNow `M = 2`, so `x` can be 1 or 2 on the two remaining piles.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 7, 9, 4, 4],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "hash", label: "memo (i, m) → haul", entries: [{ key: "(2, 1)", value: "13" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "i = 3 · M = 2", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3, 2): min(4, 0) = 0 → store 8",
          body:
            "The children are `dfs(4, 2) = 4` and `dfs(5, 3) = 0` (no piles left). Compute first: `min(4, 0) = 0`.\n\nThen store: `memo[(3, 2)] = suffix[3] - 0 = 8`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "8", op: "−", right: "0", result: "8" },
            { kind: "hash", label: "memo (i, m) → haul", entries: [{ key: "(2, 1)", value: "13" }, { key: "(3, 2)", value: "8", state: "new" }] },
          ],
        },
        {
          title: "dfs(1, 1): min(13, 8) = 8 → store 16",
          body:
            "With both children known, `min(13, 8) = 8` and `memo[(1, 1)] = 24 - 8 = 16`.\n\nTwo states are now cached, and every later request for them is free.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "13", op: "min", right: "8", result: "8" },
            { kind: "calc", left: "24", op: "−", right: "8", result: "16" },
            {
              kind: "hash",
              label: "memo (i, m) → haul",
              entries: [
                { key: "(2, 1)", value: "13" },
                { key: "(3, 2)", value: "8" },
                { key: "(1, 1)", value: "16", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2) asks for (3, 2) → HIT",
          body:
            "The root's other branch needs `dfs(2, 2)`, whose first option is `dfs(3, 2)` - already solved. Line 11 returns 8 instantly instead of exploring the subtree again.\n\nThat is the entire payoff of the memo.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "memo (i, m) → haul",
              entries: [
                { key: "(3, 2)", value: "8", state: "found" },
                { key: "(2, 1)", value: "13" },
                { key: "(1, 1)", value: "16" },
              ],
            },
            { kind: "calc", label: "cache hit", left: "dfs(3, 2)", op: "=", right: "memo[(3, 2)]", result: "8", verdict: "match", verdictText: "return 8 instantly" },
          ],
        },
        {
          title: "dfs(2, 2): min(8, 4, 0) = 0 → store 17",
          body:
            "The three options are 8 (a hit), `dfs(4, 2) = 4` and `dfs(5, 3) = 0`. Compute `min(8, 4, 0) = 0`.\n\nThen `memo[(2, 2)] = 17 - 0 = 17`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "8", op: "min", right: "4", result: "4" },
            { kind: "calc", left: "4", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "17", op: "−", right: "0", result: "17" },
            {
              kind: "hash",
              label: "memo (i, m) → haul",
              entries: [
                { key: "(2, 2)", value: "17", state: "new" },
                { key: "(3, 2)", value: "8" },
                { key: "(1, 1)", value: "16" },
                { key: "(2, 1)", value: "13" },
              ],
            },
          ],
        },
        {
          title: "Root: min(16, 17) = 16 → store 10",
          body:
            "Finally the root computes `min(16, 17) = 16` and stores `memo[(0, 1)] = 26 - 16 = 10`.\n\nEvery `(i, m)` pair is solved at most once: O(n²) states, each trying up to O(n) moves.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "16", op: "min", right: "17", result: "16" },
            { kind: "calc", left: "26", op: "−", right: "16", result: "10" },
            { kind: "hash", label: "memo (root)", entries: [{ key: "(0, 1)", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "`dfs(0, 1)` returns the cached 10 - Alice's optimal haul.\n\nSame answer as the plain recursion, but each state's subtree is explored only once.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "O(n³) worst case · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "Bottom-up DP table",
      tagline: "Fill dp[i][m] from the end of the row backwards - every cell reads only cells already computed below it.",
      time: "O(n³) worst case",
      space: "O(n²)",
      pseudocode: [
        "suffix[i] = piles[i] + ... + piles[n-1]",
        "dp = (n+1) × (n+1) table of zeros          # dp[i][m]",
        "for i from n-1 down to 0:",
        "    for m from 1 to n:",
        "        best = infinity",
        "        for x in 1 .. min(2m, n-i):",
        "            best = min(best, dp[i+x][max(m, x)])",
        "        dp[i][m] = suffix[i] - best",
        "return dp[0][1]",
      ],
      code: `def stone_game_ii(piles):
    n = len(piles)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + piles[i]
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for m in range(1, n + 1):
            best = float("inf")
            for x in range(1, min(2 * m, n - i) + 1):
                best = min(best, dp[i + x][max(m, x)])
            dp[i][m] = suffix[i] - best
    return dp[0][1]`,
      steps: [
        {
          title: "The table: dp[i][m]",
          body:
            "The memo is really a table: rows are the start index `i`, columns are `M`. `dp[i][m]` = best haul from `piles[i:]` when `M = m`.\n\nIt is zero-filled; row 5 is the base case (no piles left). Columns `m = 4, 5` are omitted - with `2m ≥ n` a player can take everything, so they repeat column 3.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "·", "·", "·"],
                ["4", "·", "·", "·"],
                ["5", "0", "0", "0"],
              ],
              caption: "dp[0][1] (top left data cell) will be the answer",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "i = 4: one pile left → 4",
          body:
            "At `i = 4` only one pile remains, so `x = 1` whatever `m` is, and there is nothing after it: `dp[5][1] = 0`.\n\nCompute `suffix[4] - 0 = 4 - 0 = 4` - the whole row is 4.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "dp[4][1]", left: "4", op: "−", right: "0", result: "4" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "·", "·", "·"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "5,1": "found", "5,2": "found", "5,3": "found" },
              caption: "row i = 4 filled",
            },
          ],
        },
        {
          title: "i = 3, m = 1: read the children",
          body:
            "Now `dp[3][1]`: `x` can be 1 or 2 (`2m = 2`, `n - i = 2`). The children are the cells `dp[4][1]` (x = 1) and `dp[5][2]` (x = 2, since `max(1, 2) = 2`).\n\nLook them up first: 4 and 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "?", "·", "·"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "4,1": "active", "5,1": "compare", "6,2": "compare" },
              caption: "green target · the two children it reads",
            },
            { kind: "vars", items: [{ name: "x = 1 → dp[4][1]", value: "4" }, { name: "x = 2 → dp[5][2]", value: "0" }] },
          ],
        },
        {
          title: "min(4, 0) = 0 → dp[3][1] = 8",
          body:
            "Compute the opponent's best: `min(4, 0) = 0`. Then `dp[3][1] = suffix[3] - 0 = 8 - 0 = 8`.\n\nFor `m = 2, 3` the same minimum hits `dp[5][·] = 0`, so the whole row is 8.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "4", op: "min", right: "0", result: "0" },
            { kind: "calc", left: "8", op: "−", right: "0", result: "8" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "4,1": "found", "4,2": "found", "4,3": "found" },
              caption: "row i = 3 filled",
            },
          ],
        },
        {
          title: "i = 2, m = 1: read the children",
          body:
            "For `dp[2][1]` the children are `dp[3][1]` (x = 1) and `dp[4][2]` (x = 2, `max(1, 2) = 2`).\n\nBoth are already in the table: 8 and 4.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "?", "·", "·"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "3,1": "active", "4,1": "compare", "5,2": "compare" },
            },
            { kind: "vars", items: [{ name: "x = 1 → dp[3][1]", value: "8" }, { name: "x = 2 → dp[4][2]", value: "4" }] },
          ],
        },
        {
          title: "min(8, 4) = 4 → dp[2][1] = 13",
          body:
            "`min(8, 4) = 4`, then `dp[2][1] = suffix[2] - 4 = 17 - 4 = 13`.\n\nFor `m >= 2` the range of `x` reaches `dp[5][·] = 0`, so those cells are `17 - 0 = 17`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "8", op: "min", right: "4", result: "4" },
            { kind: "calc", left: "17", op: "−", right: "4", result: "13" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "13", "17", "17"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "3,1": "found", "3,2": "found", "3,3": "found" },
              caption: "row i = 2 filled",
            },
          ],
        },
        {
          title: "i = 1, m = 1: read the children",
          body:
            "`dp[1][1]` reads `dp[2][1]` (x = 1) and `dp[3][2]` (x = 2).\n\nThe table now answers both: 13 and 8.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "?", "·", "·"],
                ["2", "13", "17", "17"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "2,1": "active", "3,1": "compare", "4,2": "compare" },
            },
            { kind: "vars", items: [{ name: "x = 1 → dp[2][1]", value: "13" }, { name: "x = 2 → dp[3][2]", value: "8" }] },
          ],
        },
        {
          title: "min(13, 8) = 8 → dp[1][1] = 16",
          body:
            "`min(13, 8) = 8`, then `dp[1][1] = suffix[1] - 8 = 24 - 8 = 16`.\n\nWith `m >= 2` the player can reach the last piles, so the rest of the row is `24`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "13", op: "min", right: "8", result: "8" },
            { kind: "calc", left: "24", op: "−", right: "8", result: "16" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "·", "·", "·"],
                ["1", "16", "24", "24"],
                ["2", "13", "17", "17"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "2,1": "found", "2,2": "found", "2,3": "found" },
              caption: "row i = 1 filled",
            },
          ],
        },
        {
          title: "i = 0, m = 1: read the children",
          body:
            "The final cell `dp[0][1]` reads `dp[1][1]` (x = 1) and `dp[2][2]` (x = 2).\n\nFrom the table: 16 and 17.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "?", "·", "·"],
                ["1", "16", "24", "24"],
                ["2", "13", "17", "17"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "1,1": "active", "2,1": "compare", "3,2": "compare" },
            },
            { kind: "vars", items: [{ name: "x = 1 → dp[1][1]", value: "16" }, { name: "x = 2 → dp[2][2]", value: "17" }] },
          ],
        },
        {
          title: "min(16, 17) = 16 → dp[0][1] = 10",
          body:
            "`min(16, 17) = 16`, so `dp[0][1] = suffix[0] - 16 = 26 - 16 = 10`.\n\nThe rest of row 0: `dp[0][2] = 26 - min(24, 17, 8, 4) = 22` and `dp[0][3] = 26`. The answer is the top-left data cell - Alice's optimal haul.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "16", op: "min", right: "17", result: "16" },
            { kind: "calc", left: "26", op: "−", right: "16", result: "10" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ m", "1", "2", "3"],
                ["0", "10", "22", "26"],
                ["1", "16", "24", "24"],
                ["2", "13", "17", "17"],
                ["3", "8", "8", "8"],
                ["4", "4", "4", "4"],
                ["5", "0", "0", "0"],
              ],
              states: { "1,1": "found", "1,2": "found", "1,3": "found" },
              caption: "dp[0][1] = 10 - the table is complete",
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n³) worst case · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
