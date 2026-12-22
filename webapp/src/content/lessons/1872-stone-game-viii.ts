import type { Lesson } from "../../lib/types";

export const stoneGameVIII: Lesson = {
  question: 1872,
  statement:
    "Alice and Bob play a game on a row of `stones`, Alice first. On a turn a player removes the leftmost `x > 1` stones, adds their sum to their score, and puts that sum back at the front. The game ends when one stone remains. Return the maximum score difference (`Alice − Bob`) Alice can force with optimal play.",
  example: {
    input: "stones = [-1,2,-3,4,-5]",
    output: "5",
    explanation:
      "Alice takes the first four stones: -1 + 2 - 3 + 4 = 2. Bob must take the last two: 2 + (-5) = -3. Difference: 2 - (-3) = 5.",
  },
  tags: ["Array", "Dynamic Programming", "Prefix Sum", "Game Theory"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Play out every legal move and keep the best score difference.",
      time: "Exponential",
      space: "O(n) call stack",
      pseudocode: [
        "play(row):",
        "    if len(row) == 1: return 0",
        "    best = -infinity",
        "    for x from 2 to len(row):",
        "        gain = sum of the x leftmost stones",
        "        best = max(best, gain - play([gain] + row[x:]))",
        "    return best",
        "answer = play(stones)",
      ],
      code: `def stone_game(stones):
    def play(row):
        if len(row) == 1:
            return 0
        best = float("-inf")
        for x in range(2, len(row) + 1):
            gain = sum(row[:x])
            new_row = [gain] + row[x:]
            best = max(best, gain - play(new_row))
        return best
    return play(stones)`,
      steps: [
        {
          title: "The game as a recursion",
          body:
            "A move removes the leftmost `x ≥ 2` stones, adds their sum to the mover's score, and puts that sum back at the front - so the row always gets shorter.\n\n`play(row)` returns the best possible **(my score − opponent's score)** from this row, with both sides playing optimally. The loop tries every legal `x`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "row", values: [-1, 2, -3, 4, -5] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "play([-1, 2, -3, 4, -5])", state: "active" }],
            },
          ],
        },
        {
          title: "One stone → no moves",
          body:
            "With a single stone the game is already over: no move can be made and nobody scores, so the call returns `0`.\n\nEvery branch of the search eventually hits this base case.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "row", values: [-3] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play([-3])", state: "returning" },
                { name: "play([-1, ...])", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "0" }] },
          ],
        },
        {
          title: "Take all five: gain −3",
          body:
            "From the full row one legal move is `x = 5`: take everything. The gain is the sum of the removed stones: `-1 + 2 - 3 + 4 - 5 = -3`.\n\nThe new row is just `[-3]`, so the recursion continues on the base case.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [-1, 2, -3, 4, -5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "calc", left: "-1 + 2 - 3 + 4", op: "+", right: "(-5)", result: "-3" },
            { kind: "array", label: "new row", values: [-3] },
          ],
        },
        {
          title: "Combine: −3 − play([−3])",
          body:
            "A branch is worth `gain - play(new_row)`: what I score now, minus what the opponent can achieve afterwards.\n\n`play([-3]) = 0`, so this branch is `-3 - 0 = -3` - currently the best.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "branch score", left: "-3", op: "−", right: "0", result: "-3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play([-3])", state: "done" },
                { name: "play([-1, ...])", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "-3", state: "new" }] },
          ],
        },
        {
          title: "Try x = 4 instead",
          body:
            "The loop moves to `x = 4`: remove the first four stones and leave the last one. `gain = -1 + 2 - 3 + 4 = 2`, and the new row is `[2, -5]`.\n\nNow the recursion gets a real smaller game to solve.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [-1, 2, -3, 4, -5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted" },
            },
            { kind: "calc", left: "-1 + 2 - 3", op: "+", right: "4", result: "2" },
            { kind: "array", label: "new row", values: [2, -5] },
          ],
        },
        {
          title: "Inside [2, −5]: gain −3",
          body:
            "The recursive call receives `[2, -5]`. Its only legal move is `x = 2`, so it takes both stones: `2 + (-5) = -3`, leaving `[-3]`.\n\nThat inner call then returns `-3 - play([-3]) = -3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "inner row",
              values: [2, -5],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "-5", result: "-3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play([2, -5])", state: "active" },
                { name: "play([-1, ...])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at the root: 2 − (−3) = 5",
          body:
            "The inner call returned `-3`, so this branch is `2 - (-3) = 5` - much better than `-3`.\n\n`best` becomes 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "branch score",
              left: "2",
              op: "−",
              right: "-3",
              result: "5",
              verdict: "match",
              verdictText: "beats -3 → new best",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play([2, -5])", state: "done" },
                { name: "play([-1, ...])", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Every first move compared",
          body:
            "The search also evaluates `x = 2` → `1 - 5 = -4` and `x = 3` → `0 - 5 = -5` (their inner calls return 5). The maximum over all first moves is **5**.\n\nSo Alice's optimal line is the one we traced: take four stones, and Bob is stuck with `[2, -5]`.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Exponential search",
            text: "Every call branches over up to n moves, so the tree explodes for large n. The next approach reuses repeated subgames instead of replaying them.",
          },
          visual: [
            {
              kind: "vars",
              label: "first move → score diff",
              items: [
                { name: "x = 2", value: "-4" },
                { name: "x = 3", value: "-5" },
                { name: "x = 4", value: "5", state: "found" },
                { name: "x = 5", value: "-3" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "Alice − Bob under optimal play" },
          ],
        },
      ],
    },
    {
      id: "memo-dp",
      name: "Memoized DP on the prefix index",
      tagline: "A merged stone is just a prefix sum, so each game state is one index - solve it once.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "P = prefix sums of stones",
        "memo = {}",
        "dp(k):                          # leftmost stone is now P[k]",
        "    if k == n-1: return 0",
        "    if k in memo: return memo[k]",
        "    best = max(P[j] - dp(j) for j in k+1 .. n-1)",
        "    memo[k] = best",
        "    return best",
        "answer = dp(0)",
      ],
      code: `def stone_game(stones):
    n = len(stones)
    P = stones[:]
    for i in range(1, n):
        P[i] += P[i - 1]
    memo = {}
    def dp(k):
        if k == n - 1:
            return 0
        if k in memo:
            return memo[k]
        best = max(P[j] - dp(j) for j in range(k + 1, n))
        memo[k] = best
        return best
    return dp(0)`,
      steps: [
        {
          title: "Merged stones are prefix sums",
          body:
            "After any moves the row always looks like `[P[k], stones[k+1], ...]`, where `P[k]` is the sum of the first `k+1` original stones - the merged stone at the front already contains all stones up to `k`.\n\nSo the whole game state is one index `k`. States repeat, and that is exactly what memoization needs.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "stones", values: [-1, 2, -3, 4, -5] },
            {
              kind: "array",
              label: "P = prefix sums",
              values: [-1, 1, -2, 2, -3],
              states: { 4: "active" },
            },
            { kind: "calc", label: "P[4] = P[3] + stones[4]", left: "2", op: "+", right: "-5", result: "-3" },
          ],
        },
        {
          title: "Base case: k = n − 1",
          body:
            "When `k` is the last index, one stone is left and the game is over: `dp(4)` returns 0.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 4: "active" },
              pointers: [{ name: "k", index: 4 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dp(k=4)", state: "returning" }] },
            { kind: "vars", items: [{ name: "return", value: "0" }] },
          ],
        },
        {
          title: "dp(3): the only jump is j = 4",
          body:
            "From state 3 the mover must take both remaining stones, so the merged stone becomes `P[4]`. The value is `P[4] - dp(4) = -3 - 0 = -3`.\n\nIn general `dp(k) = max over j > k of (P[j] - dp(j))`: jumping to `j` scores `P[j]` now and hands `dp(j)` to the opponent.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "k", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "j", tone: "amber" }],
            },
            { kind: "calc", label: "P[4] − dp(4)", left: "-3", op: "−", right: "0", result: "-3" },
          ],
        },
        {
          title: "Memoize dp(3) = −3",
          body:
            "Store the result in `memo` before returning. Whenever a later state considers `j = 3`, it reads `-3` instantly instead of replaying the whole subgame.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [{ kind: "hash", label: "memo", entries: [{ key: "dp(3)", value: "-3", state: "new" }] }],
        },
        {
          title: "dp(2): evaluate both jumps",
          body:
            "From state 2 the mover can jump to `j = 3` or `j = 4`. Compute each option from the already-known `dp` values: `P[3] - dp(3) = 2 - (-3) = 5` and `P[4] - dp(4) = -3 - 0 = -3`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 2: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "k", index: 2 },
                { name: "j", index: 3, tone: "mint" },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "j = 3: P[3] − dp(3)", left: "2", op: "−", right: "-3", result: "5" },
            { kind: "calc", label: "j = 4: P[4] − dp(4)", left: "-3", op: "−", right: "0", result: "-3" },
          ],
        },
        {
          title: "dp(2) = max(5, −3) = 5",
          body:
            "The best jump is `j = 3`: take just enough stones to leave `P[3]` at the front. Store `memo[2] = 5`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "max(5, -3)", value: "5", state: "found" }] },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dp(3)", value: "-3" },
                { key: "dp(2)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(1): three jumps, all memo-ready",
          body:
            "Options: `P[2] - dp(2) = -2 - 5 = -7`, `P[3] - dp(3) = 2 - (-3) = 5`, `P[4] - dp(4) = -3 - 0 = -3`.\n\nEvery `dp` value was computed earlier - that is the memo payoff: no subgame is solved twice. The best is 5.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "j = 2", left: "-2", op: "−", right: "5", result: "-7" },
            { kind: "calc", label: "j = 3", left: "2", op: "−", right: "-3", result: "5" },
            { kind: "calc", label: "j = 4", left: "-3", op: "−", right: "0", result: "-3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dp(3)", value: "-3", state: "found" },
                { key: "dp(2)", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dp(0): Alice's four choices",
          body:
            "Options from the start: `P[1] - dp(1) = 1 - 5 = -4`, `P[2] - dp(2) = -2 - 5 = -7`, `P[3] - dp(3) = 2 - (-3) = 5`, `P[4] - dp(4) = -3 - 0 = -3`.\n\nThe maximum is 5: Alice takes four stones, leaving `[2, -5]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "j = 1", left: "1", op: "−", right: "5", result: "-4" },
            { kind: "calc", label: "j = 2", left: "-2", op: "−", right: "5", result: "-7" },
            { kind: "calc", label: "j = 3", left: "2", op: "−", right: "-3", result: "5", verdict: "match", verdictText: "best" },
            { kind: "calc", label: "j = 4", left: "-3", op: "−", right: "0", result: "-3" },
          ],
        },
        {
          title: "Return dp(0) = 5",
          body:
            "`dp(0)` is the answer. There are `n` states and each scans at most `n` jumps, so the memoized version runs in O(n²) - a huge improvement over the exponential search.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dp(1)", value: "5" },
                { key: "dp(2)", value: "5" },
                { key: "dp(3)", value: "-3" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) memo" },
          ],
        },
      ],
    },
    {
      id: "suffix-max-table",
      name: "Suffix maximum DP",
      tagline: "Fill dp right to left while one running maximum answers every state in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "P = prefix sums of stones",
        "dp = [0] * n                 # dp[n-1] = 0",
        "best = P[n-1]                # max of P[j] - dp[j] for j >= n-1",
        "for k from n-2 down to 0:",
        "    dp[k] = best",
        "    best = max(best, P[k] - dp[k])",
        "return dp[0]",
      ],
      code: `def stone_game(stones):
    n = len(stones)
    P = stones[:]
    for i in range(1, n):
        P[i] += P[i - 1]
    dp = [0] * n
    best = P[n - 1]
    for k in range(n - 2, -1, -1):
        dp[k] = best
        best = max(best, P[k] - dp[k])
    return dp[0]`,
      steps: [
        {
          title: "Start from the prefix sums",
          body:
            "Same reduction as before: a state is an index `k` and the row is `[P[k], stones[k+1], ...]`.\n\nCompute `P` once - every later step reads it.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "stones", values: [-1, 2, -3, 4, -5] },
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 3: "active" },
            },
            { kind: "calc", label: "P[3] = P[2] + stones[3]", left: "-2", op: "+", right: "4", result: "2" },
          ],
        },
        {
          title: "Initialize: best = P[4] = −3",
          body:
            "`dp[n-1] = 0` (no moves left), so `best` starts as `P[4] - dp[4] = -3 - 0 = -3` - the only candidate for jumps `j ≥ 4`.\n\n`best` is a running maximum: it will always hold `max(P[j] - dp[j])` over the jumps already seen.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "array", label: "dp", values: ["?", "?", "?", "?", 0], caption: "? = not computed yet" },
            { kind: "vars", items: [{ name: "best", value: "-3" }] },
          ],
        },
        {
          title: "k = 3: write dp[3] = best",
          body:
            "For state 3 the best reachable jump is whatever `best` holds: `dp[3] = -3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["?", "?", "?", -3, 0],
              states: { 3: "found" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "-3" }] },
          ],
        },
        {
          title: "k = 3: add jump j = 3 to best",
          body:
            "Now fold the new jump into the running maximum: `P[3] - dp[3] = 2 - (-3) = 5`, so `best = max(-3, 5) = 5`.\n\nFrom now on, every earlier state sees 5 as a candidate.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 3: "active", 4: "muted" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "calc", label: "P[3] − dp[3]", left: "2", op: "−", right: "-3", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "k = 2: dp[2] = 5",
          body: "The maximum jumps on: `dp[2] = best = 5`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["?", "?", 5, -3, 0],
              states: { 2: "found" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "k = 2: 5 survives the update",
          body:
            "`P[2] - dp[2] = -2 - 5 = -7`, and `max(5, -7) = 5` - the running maximum is unchanged.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "P[2] − dp[2]", left: "-2", op: "−", right: "5", result: "-7", verdictText: "does not beat 5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "k = 1: dp[1] = 5",
          body: "Again `dp[1] = best = 5`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["?", 5, 5, -3, 0],
              states: { 1: "found" },
              pointers: [{ name: "k", index: 1 }],
            },
          ],
        },
        {
          title: "k = 1: −4 does not beat 5",
          body: "`P[1] - dp[1] = 1 - 5 = -4`, so `best` stays 5.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "P[1] − dp[1]", left: "1", op: "−", right: "5", result: "-4", verdictText: "does not beat 5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "k = 0: dp[0] = 5",
          body:
            "The last iteration writes `dp[0] = 5`. Its update computes `P[0] - dp[0] = -1 - 5 = -6`, which is discarded - nothing is left to read it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [5, 5, 5, -3, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "k", index: 0 }],
            },
          ],
        },
        {
          title: "Return dp[0] = 5",
          body:
            "Each state is filled once and the update is O(1), so the whole table costs O(n) time.\n\n`dp[0]` is Alice's optimal score difference.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why a running maximum works",
            text: "dp[k] = max over j > k of (P[j] - dp[j]). Descending k only adds one new j each time, so a single variable can carry the maximum forward.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) table" }],
        },
      ],
    },
    {
      id: "suffix-max-constant-space",
      name: "Suffix maximum, O(1) space",
      tagline: "dp[k] is read once, right after it is written - so the table collapses to one variable.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "P = prefix sums of stones",
        "value = P[n-1]              # 2 stones left: the mover takes both",
        "for k from n-3 down to 0:",
        "    value = max(value, P[k+1] - value)",
        "return value",
      ],
      code: `def stone_game(stones):
    n = len(stones)
    for i in range(1, n):
        stones[i] += stones[i - 1]
    value = stones[n - 1]
    for k in range(n - 3, -1, -1):
        value = max(value, stones[k + 1] - value)
    return value`,
      steps: [
        {
          title: "Prefix sums, in place",
          body:
            "Compute the prefix sums directly inside `stones`: after the loop `stones[i]` is `P[i]`.\n\nNo copy needed - the original values are never read again.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones → P", values: [-1, 1, -2, 2, -3] },
            { kind: "calc", left: "-2", op: "+", right: "4", result: "2", verdictText: "P[3]" },
          ],
        },
        {
          title: "Base: value = P[4] = −3",
          body:
            "With two stones left the mover takes both, so the value of that state is the total `P[n-1] = -3`.\n\nEverything below is one loop: each iteration adds the single new jump and keeps the best.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 4: "active" },
              pointers: [{ name: "P[n-1]", index: 4 }],
            },
            { kind: "vars", items: [{ name: "value", value: "-3" }] },
          ],
        },
        {
          title: "k = 2: new jump j = 3",
          body:
            "Compared to the state to its right, state 2 gains exactly one new option: jump to `j = 3`, worth `P[3] - value = 2 - (-3) = 5`.\n\nSo `value = max(-3, 5) = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 2: "muted", 3: "active", 4: "muted" },
              pointers: [{ name: "k+1", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "new option", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "-3", result: "5", verdict: "match", verdictText: "beats -3" },
            { kind: "vars", items: [{ name: "value", value: "5", state: "new" }] },
          ],
        },
        {
          title: "k = 1: new jump j = 2",
          body:
            "The new option is `P[2] - value = -2 - 5 = -7`. It loses to the existing 5, so `value` stays 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 1: "muted", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "k+1", index: 2 }],
            },
            { kind: "calc", left: "-2", op: "−", right: "5", result: "-7", verdictText: "does not beat 5" },
            { kind: "vars", items: [{ name: "value", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "k = 0: new jump j = 1",
          body:
            "The last new option is `P[1] - value = 1 - 5 = -4`, which also loses: `max(5, -4) = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "P",
              values: [-1, 1, -2, 2, -3],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "k+1", index: 1 }],
            },
            { kind: "calc", left: "1", op: "−", right: "5", result: "-4", verdictText: "does not beat 5" },
            { kind: "vars", items: [{ name: "value", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "After the loop `value` holds the answer for the initial state: Alice forces a difference of 5.\n\nOne pass over the stones, one variable of extra memory: O(n) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
