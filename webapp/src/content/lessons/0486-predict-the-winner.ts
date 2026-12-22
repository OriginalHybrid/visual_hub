import type { Lesson } from "../../lib/types";

export const predictTheWinner: Lesson = {
  question: 486,
  statement:
    "Two players take turns picking a number from either end of `nums`; every pick is added to that player's score. Both play optimally and Player 1 moves first - return `true` if Player 1 can win. A tie also counts as a win for Player 1.",
  example: {
    input: "nums = [1,5,2]",
    output: "false",
    explanation:
      "If Player 1 takes 2, Player 2 takes 5 and Player 1 gets 1 - that is 3 vs 5. Taking 1 first is no better (Player 2 still gets 5). Player 2 wins either way.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Recursion", "Game Theory"],
  approaches: [
    {
      id: "minimax-recursion",
      name: "Minimax recursion",
      tagline: "Try both ends, let the opponent do the same, and keep the better branch.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def score(i, j):                  # net score for the mover on nums[i..j]",
        "    if i == j: return nums[i]",
        "    take_left = nums[i] - score(i+1, j)",
        "    take_right = nums[j] - score(i, j-1)",
        "    return max(take_left, take_right)",
        "return score(0, n-1) >= 0          # ties count as a win",
      ],
      code: `def predict_the_winner(nums):
    def score(i, j):
        if i == j:
            return nums[i]
        take_left = nums[i] - score(i + 1, j)
        take_right = nums[j] - score(i, j - 1)
        return max(take_left, take_right)
    return score(0, len(nums) - 1) >= 0`,
      steps: [
        {
          title: "Call score(0, 2)",
          body:
            "`score(i, j)` returns the best **score difference** (current player minus opponent) that the player to move can force from `nums[i..j]`. The difference is all we need: at the end, `>= 0` means Player 1 wins or ties.\n\nStart with the full range, `i = 0`, `j = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score(0, 2)", args: "i = 0 · j = 2", state: "active" }],
            },
          ],
        },
        {
          title: "i ≠ j → compute the left option",
          body:
            "The mover must pick an end. Taking the left end gives `nums[0] = 1`, then the opponent moves on `[1..2]` with the roles swapped - so the net value of this branch is `1 − score(1, 2)`.\n\n`score(1, 2)` is unknown, so we descend into it first. The part still to be solved is outlined.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
              caption: "after taking nums[0], the opponent plays on [1..2]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take_left", value: "1 − score(1, 2)", state: "active" }] },
          ],
        },
        {
          title: "score(2, 2) → base case: 2",
          body:
            "Inside `score(1, 2)`, the left option needs `score(2, 2)`. A range of one number has no choice: `i == j`, so it simply returns `nums[2] = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(2, 2)", args: "i == j → return 2", state: "returning" },
                { name: "score(1, 2)", args: "waiting on score(2, 2)", state: "waiting" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "take_left = 5 − 2 = 3",
          body:
            "Back in `score(1, 2)`: taking the left end means `nums[1] = 5` now, and the opponent faces `[2..2]`, worth 2 to them. Net: `5 − 2 = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "take_left", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "take_right = 2 − 5 = −3",
          body:
            "The right option: take `nums[2] = 2`, leaving `[1..1]` to the opponent. That single number is a base case - `score(1, 1) = 5` - so this branch is worth `2 − 5 = −3`.\n\nA negative value means the opponent would outscore us by 3 if we picked this end.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "5", result: "(−3)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "max(3, −3) = 3 → return 3",
          body:
            "The mover at `[1..2]` prefers the left end: 3 beats −3. So `score(1, 2) = 3` - whoever moves on `[5, 2]` wins by 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "max",
              right: "(−3)",
              result: "3",
              verdict: "match",
              verdictText: "left end is better",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "returning 3", state: "returning" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in score(0, 2): 1 − 3 = −2",
          body:
            "Now the outer call can finish its left option: `take_left = 1 − 3 = −2`. If Player 1 takes the 1, Player 2 wins the rest by 3, so Player 1 nets −2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "3", result: "(−2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score(0, 2)", args: "i = 0 · j = 2", state: "active" }],
            },
          ],
        },
        {
          title: "score(0, 1) = max(−4, 4) = 4",
          body:
            "The right option needs `score(0, 1)`. With two numbers each end is one pick: `1 − 5 = −4` versus `5 − 1 = 4` - the mover takes 5 and wins the pair by 4.\n\nSame min-max rule as before, just one level down, so we only keep the resulting value 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "(−4)",
              op: "max",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "score(0, 1) = 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(0, 1)", args: "returning 4", state: "returning" },
                { name: "score(0, 2)", args: "waiting on score(0, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "take_right = 2 − 4 = −2",
          body:
            "Back in the outer call: `take_right = nums[2] − score(0, 1) = 2 − 4 = −2`. Taking the right end is just as bad as taking the left end.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "4", result: "(−2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score(0, 2)", args: "i = 0 · j = 2", state: "active" }],
            },
          ],
        },
        {
          title: "max(−2, −2) = −2 → Player 1 loses",
          body:
            "Both ends lead to the same net −2, so `score(0, 2) = −2`. The check `−2 >= 0` is false: Player 1 cannot win from `[1, 5, 2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "calc",
              left: "(−2)",
              op: "max",
              right: "(−2)",
              result: "(−2)",
              verdict: "too-small",
              verdictText: "−2 < 0 → Player 1 loses",
            },
            { kind: "answer", label: "return", value: "false", sub: "best score difference is −2" },
          ],
        },
      ],
    },
    {
      id: "memoized-minimax",
      name: "Memoized minimax",
      tagline: "Same recursion, but every range is solved once and cached - overlaps become free.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def score(i, j):",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if i == j:",
        "        memo[(i, j)] = nums[i]",
        "    else:",
        "        best = max(nums[i] - score(i+1, j),",
        "                   nums[j] - score(i, j-1))",
        "        memo[(i, j)] = best",
        "    return memo[(i, j)]",
        "return score(0, n-1) >= 0",
      ],
      code: `def predict_the_winner(nums):
    memo = {}
    def score(i, j):
        if (i, j) in memo:
            return memo[(i, j)]
        if i == j:
            memo[(i, j)] = nums[i]
        else:
            best = max(nums[i] - score(i + 1, j),
                       nums[j] - score(i, j - 1))
            memo[(i, j)] = best
        return memo[(i, j)]
    return score(0, len(nums) - 1) >= 0`,
      steps: [
        {
          title: "Call score(0, 2) - memo is empty",
          body:
            "The recursion repeats whole ranges: `[1..2]` is reached from `[0..2]`, and `[1..1]` from several places. Each range has only one best value, so solve it once and cache it.\n\n`memo` maps a range `(i, j)` to its score difference.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score(0, 2)", args: "i = 0 · j = 2", state: "active" }],
            },
          ],
        },
        {
          title: "Miss → descend into (1, 2)",
          body:
            "`(0, 2)` is not in `memo`, so we must compute it. Its left option needs `score(1, 2)` - push that call and remember where we left off.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(0, 2) not cached" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case → memo[(2, 2)] = 2",
          body:
            "`score(2, 2)` has `i == j`: it stores `nums[2] = 2` under the key `(2, 2)` and returns it. Even base cases are cached now - later callers get them for free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2, 2)", value: "2", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(2, 2)", args: "i == j → 2", state: "returning" },
                { name: "score(1, 2)", args: "waiting on score(2, 2)", state: "waiting" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "take_left = 5 − 2 = 3",
          body:
            "Back in `score(1, 2)`, the left branch is `nums[1] − score(2, 2) = 5 − 2 = 3`. The cached value answered instantly.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "take_left", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "take_right: (1, 1) = 5 → 2 − 5 = −3",
          body:
            "The right branch is `nums[2] − score(1, 1)`. `score(1, 1)` is a base case, so it caches 5 and returns it: `2 − 5 = −3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "5", result: "(−3)" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "max(3, −3) = 3 → memo[(1, 2)] = 3",
          body:
            "The better branch is 3, so `(1, 2)` is solved: store 3 in `memo` and return it to the caller. If any other range ever asks for `[1..2]`, the answer is already there.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "max",
              right: "(−3)",
              result: "3",
              verdict: "match",
              verdictText: "left end is better",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "5" },
                { key: "(1, 2)", value: "3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(1, 2)", args: "returning 3", state: "returning" },
                { name: "score(0, 2)", args: "waiting on score(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in (0, 2): 1 − 3 = −2, need (0, 1)",
          body:
            "`take_left = nums[0] − score(1, 2) = 1 − 3 = −2`. Now the right option needs `score(0, 1)` - push it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "3", result: "(−2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(0, 1)", args: "i = 0 · j = 1", state: "active" },
                { name: "score(0, 2)", args: "waiting on score(0, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(1, 1) is a cache hit → 5",
          body:
            "`score(0, 1)` needs `score(1, 1)` - and that key is already in `memo`. The call returns 5 immediately, without touching the array. This is the whole point: the overlapping subproblem is solved once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "5", state: "found" },
                { key: "(1, 2)", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "hit", state: "found" }] },
          ],
        },
        {
          title: "memo[(0, 1)] = max(−4, 4) = 4",
          body:
            "With 5 and 1 available: `1 − 5 = −4` or `5 − 1 = 4`, so the mover wins the pair by 4. `memo[(0, 1)] = 4`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "(−4)",
              op: "max",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "memo[(0, 1)] = 4",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "5" },
                { key: "(1, 2)", value: "3" },
                { key: "(0, 1)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "max(1 − 3, 2 − 4) = −2 → false",
          body:
            "Final decision at `(0, 2)`: left is `1 − 3 = −2`, right is `2 − 4 = −2`. `max(−2, −2) = −2`, and `−2 >= 0` is false - Player 1 loses.\n\nThe memo turned 2ⁿ calls into at most one call per range: n(n+1)/2 ranges for O(n²) work.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "4", result: "(−2)" },
            {
              kind: "calc",
              left: "(−2)",
              op: "max",
              right: "(−2)",
              result: "(−2)",
              verdict: "too-small",
              verdictText: "−2 < 0 → Player 1 loses",
            },
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(2, 2)", value: "2" },
                { key: "(1, 1)", value: "5" },
                { key: "(1, 2)", value: "3" },
                { key: "(0, 1)", value: "4" },
                { key: "(0, 0)", value: "1" },
                { key: "(0, 2)", value: "−2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "dp[0][2] = −2 < 0" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill a table by range length: every cell reuses the two ranges one element shorter.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(nums)",
        "dp = [[0]*n for _ in range(n)]",
        "for i in range(n): dp[i][i] = nums[i]",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        take_left = nums[i] - dp[i+1][j]",
        "        take_right = nums[j] - dp[i][j-1]",
        "        dp[i][j] = max(take_left, take_right)",
        "return dp[0][n-1] >= 0",
      ],
      code: `def predict_the_winner(nums):
    n = len(nums)
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = nums[i]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = max(nums[i] - dp[i + 1][j],
                           nums[j] - dp[i][j - 1])
    return dp[0][n - 1] >= 0`,
      steps: [
        {
          title: "Table of ranges, diagonal first",
          body:
            "The recursion computes many ranges - store them in `dp[i][j]` = best score difference for the mover on `nums[i..j]`. A range of length 1 has no choice, so the diagonal is just `nums[i]`.\n\nEvery longer range depends only on ranges one element shorter, so fill by increasing length.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 0, 0],
                [0, 5, 0],
                [0, 0, 2],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "length 1: dp[i][i] = nums[i]",
            },
          ],
        },
        {
          title: "(0, 1): take_left = 1 − 5 = −4",
          body:
            "Length 2 ranges first. For `(0, 1)` the mover can take the left end: `nums[0] = 1`, then the opponent gets `dp[1][1] = 5`. Net `1 − 5 = −4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 0, 0],
                [0, 5, 0],
                [0, 0, 2],
              ],
              states: { "0,0": "compare", "1,1": "compare", "2,2": "found", "0,1": "active" },
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "5", result: "(−4)" },
          ],
        },
        {
          title: "(0, 1): take_right = 5 − 1 = 4",
          body:
            "Or take the right end: `nums[1] = 5`, leaving `dp[0][0] = 1` to the opponent. Net `5 − 1 = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 0, 0],
                [0, 5, 0],
                [0, 0, 2],
              ],
              states: { "0,0": "compare", "1,1": "compare", "2,2": "found", "0,1": "active" },
            },
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "(0, 1): max(−4, 4) = 4 → store",
          body:
            "The mover prefers 4, so `dp[0][1] = 4`. From now on any longer range that contains `[0..1]` reads this cell instead of recomputing it.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 4, 0],
                [0, 5, 0],
                [0, 0, 2],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "0,1": "found" },
            },
            {
              kind: "calc",
              left: "(−4)",
              op: "max",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "dp[0][1] = 4",
            },
          ],
        },
        {
          title: "(1, 2): max(5 − 2, 2 − 5) = 3",
          body:
            "Same recipe for `(1, 2)`: `5 − 2 = 3` versus `2 − 5 = −3`, so `dp[1][2] = 3`. The diagonal cells are the opponents' values.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 4, 0],
                [0, 5, 0],
                [0, 0, 2],
              ],
              states: { "0,1": "found", "1,1": "compare", "2,2": "compare", "1,2": "active" },
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", left: "2", op: "−", right: "5", result: "(−3)" },
            {
              kind: "calc",
              left: "3",
              op: "max",
              right: "(−3)",
              result: "3",
              verdict: "match",
              verdictText: "dp[1][2] = 3",
            },
          ],
        },
        {
          title: "(0, 2): take_left = 1 − 3 = −2",
          body:
            "Now the full range. Taking the left end leaves `[1..2]`, whose stored value is `dp[1][2] = 3`: `1 − 3 = −2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 4, 0],
                [0, 5, 3],
                [0, 0, 2],
              ],
              states: { "0,1": "found", "1,2": "compare", "0,0": "compare", "0,2": "active" },
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "3", result: "(−2)" },
          ],
        },
        {
          title: "(0, 2): take_right = 2 − 4 = −2",
          body:
            "Taking the right end leaves `[0..1]`, stored as `dp[0][1] = 4`: `2 − 4 = −2`. Both ends are equally bad here.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 4, 0],
                [0, 5, 3],
                [0, 0, 2],
              ],
              states: { "0,1": "compare", "1,2": "found", "2,2": "compare", "0,2": "active" },
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "4", result: "(−2)" },
          ],
        },
        {
          title: "max(−2, −2) = −2 → false",
          body:
            "`dp[0][2] = −2`, and `−2 >= 0` is false - Player 1 loses.\n\nWith `[1,5,233,7]` the same table ends at `dp[0][3] = 222 >= 0`, so the answer there is true. The whole table is n(n+1)/2 cells, each filled in O(1): O(n²) time.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[i][j]",
              rows: [
                [1, 4, "−2"],
                [0, 5, 3],
                [0, 0, 2],
              ],
              states: { "0,2": "found" },
            },
            {
              kind: "calc",
              left: "(−2)",
              op: "max",
              right: "(−2)",
              result: "(−2)",
              verdict: "too-small",
              verdictText: "−2 < 0 → Player 1 loses",
            },
            { kind: "answer", label: "return", value: "false", sub: "dp[0][2] = −2 < 0" },
          ],
        },
      ],
    },
    {
      id: "rolling-row-dp",
      name: "Interval DP, one row",
      tagline: "The table is only ever read one row below - keep a single row and update it in place.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = nums[:]              # row n-1 of the table",
        "for i from n-2 down to 0:",
        "    for j from i+1 to n-1:",
        "        dp[j] = max(nums[i] - dp[j],      # old dp[j] = dp[i+1][j]",
        "                       nums[j] - dp[j-1])  # new dp[j-1] = dp[i][j-1]",
        "return dp[n-1] >= 0",
      ],
      code: `def predict_the_winner(nums):
    n = len(nums)
    dp = nums[:]
    for i in range(n - 2, -1, -1):
        for j in range(i + 1, n):
            dp[j] = max(nums[i] - dp[j],
                        nums[j] - dp[j - 1])
    return dp[n - 1] >= 0`,
      steps: [
        {
          title: "Reuse one row of the table",
          body:
            "`dp[i][j]` needs `dp[i+1][j]` (the row below) and `dp[i][j-1]` (already updated, same row). So one row is enough if we update it left to right while walking `i` upward.\n\nInitially `dp = nums` represents the last row. `dp[j]` holds the row below until it is overwritten.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 2],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "found" },
              caption: "only dp[2] is meaningful so far - the rest get overwritten in time",
            },
          ],
        },
        {
          title: "i = 1, j = 2: take_left = 5 − 2 = 3",
          body:
            "First range of length 2. `nums[1] − dp[2] = 5 − 2 = 3` - `dp[2]` still holds the row below, which is `dp[2][2] = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 2],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_left", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "take_right = 2 − 5 = −3",
          body:
            "`nums[2] − dp[1] = 2 − 5 = −3`. `dp[1]` has not been overwritten yet, and with `j = i + 1` it is exactly the diagonal `dp[1][1] = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 2],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "5", result: "(−3)" },
          ],
        },
        {
          title: "dp[2] = max(3, −3) = 3",
          body:
            "Write the winner into `dp[2]`: it is now row 1's value `dp[1][2] = 3`, and the row-below value is gone.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "max",
              right: "(−3)",
              result: "3",
              verdict: "match",
              verdictText: "dp[2] = 3",
            },
          ],
        },
        {
          title: "i = 0, j = 1: take_left = 1 − 5 = −4",
          body:
            "Move `i` up. `nums[0] − dp[1] = 1 − 5 = −4`; `dp[1]` still holds the old row value, which here is the diagonal 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 1: "active", 0: "compare", 2: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "5", result: "(−4)" },
          ],
        },
        {
          title: "take_right = 5 − 1 = 4",
          body: "`nums[1] − dp[0] = 5 − 1 = 4`. `dp[0]` is the diagonal `dp[0][0] = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 5, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 1: "active", 0: "compare", 2: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "dp[1] = max(−4, 4) = 4",
          body: "Row 0 now reads `dp[0] = 1`, `dp[1] = 4` - the same values the full table had.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "(−4)", op: "max", right: "4", result: "4", verdict: "match", verdictText: "dp[1] = 4" },
          ],
        },
        {
          title: "i = 0, j = 2: 1 − dp[2] = 1 − 3 = −2",
          body:
            "Last cell. `take_left = nums[0] − dp[2] = 1 − 3 = −2` - `dp[2]` has not been touched yet in this row, so it is still `dp[1][2] = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "active", 1: "compare", 0: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_left", left: "1", op: "−", right: "3", result: "(−2)" },
          ],
        },
        {
          title: "take_right = 2 − dp[1] = 2 − 4 = −2",
          body:
            "`take_right = nums[2] − dp[1] = 2 − 4 = −2`. This time `dp[1]` is the **new** row value `dp[0][1] = 4` - that is why the loop must run left to right.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, 3],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "active", 1: "compare", 0: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "take_right", left: "2", op: "−", right: "4", result: "(−2)" },
          ],
        },
        {
          title: "dp[2] = max(−2, −2) = −2 → false",
          body:
            "`dp[2] = −2` is `dp[0][2]`, and `−2 >= 0` is false - Player 1 loses.\n\nThe same O(n²) work as the full table, but only O(n) memory. Fun fact: for an even-length array Player 1 can always secure a tie by committing to the better parity class, which is why the reference code returns true immediately in that case.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 4, "−2"],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]"],
              states: { 2: "found", 1: "found", 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "(−2)",
              op: "max",
              right: "(−2)",
              result: "(−2)",
              verdict: "too-small",
              verdictText: "−2 < 0 → Player 1 loses",
            },
            { kind: "answer", label: "return", value: "false", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
