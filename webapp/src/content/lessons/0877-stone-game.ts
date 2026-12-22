import type { Lesson } from "../../lib/types";

export const stoneGame: Lesson = {
  question: 877,
  statement:
    "Alice and Bob play a game with piles of stones arranged in a row. On each turn a player takes an entire pile from either end of the row. Alice moves first, and both play optimally. Return `true` if Alice wins.",
  example: {
    input: "piles = [5, 3, 4, 5]",
    output: "true",
    explanation: "Alice can force 9 stones (the piles at even indices, 5 + 4) against Bob's 8, so she wins.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try both ends, let the opponent do the same, and keep the best score difference - with no memory.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def play(i, j):              # score difference from piles[i..j]",
        "    if i == j: return piles[i]",
        "    take_left = piles[i] - play(i + 1, j)",
        "    take_right = piles[j] - play(i, j - 1)",
        "    return max(take_left, take_right)",
        "return play(0, n - 1) > 0",
      ],
      code: `def stone_game(piles):
    def play(i, j):
        if i == j:
            return piles[i]
        take_left = piles[i] - play(i + 1, j)
        take_right = piles[j] - play(i, j - 1)
        return max(take_left, take_right)
    return play(0, len(piles) - 1) > 0`,
      steps: [
        {
          title: "Root call: play(0, 3)",
          body:
            "`play(i, j)` returns the best **score difference** the player to move can get from `piles[i..j]` - their stones minus the opponent's. Positive means they win.\n\nAt the root `i = 0` and `j = 3`: the whole row, Alice to move.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "play(0, 3)", args: "i = 0 · j = 3", state: "active" }],
            },
          ],
        },
        {
          title: "0 == 3? No → branch",
          body:
            "The base case is `i == j`: a single pile, which the player simply takes. Here `0 == 3` is false, so both ends are still in play and the function must try them both.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "base case?", left: "0", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Left candidate needs play(1, 3)",
          body:
            "Taking the left pile earns `piles[i] = 5`, but the opponent then plays on `[i+1..j]` just as well - so the difference becomes `5 - play(1, 3)`.\n\nPython must evaluate `play(1, 3)` first: push it on the stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "out", 1: "active", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              caption: "after taking pile 0, the opponent plays on [1..3]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(1, 3)", args: "i = 1 · j = 3", state: "active" },
                { name: "play(0, 3)", args: "waiting for the left candidate", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: play(2, 3) first",
          body:
            "play(1, 3) repeats the same reasoning: its left candidate is `3 - play(2, 3)`, so the recursion dives once more.\n\nEvery frame is frozen mid-expression, waiting for its left child.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 3)", args: "i = 2 · j = 3", state: "active" },
                { name: "play(1, 3)", args: "waiting", state: "waiting" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: play(3, 3) → 5",
          body:
            "Now `i == j == 3`: one pile left. The player takes it - `return piles[3] = 5` - and the frame is done.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "active", 3: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(3, 3)", args: "returns 5", state: "returning" },
                { name: "play(2, 3)", args: "waiting", state: "waiting" },
                { name: "play(1, 3)", args: "waiting", state: "waiting" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left take: 4 − 5 = −1",
          body: "Back in play(2, 3): `take_left = piles[2] - play(3, 3) = 4 - 5 = -1`. Negative - taking the left pile would leave the opponent better off.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "take_left", left: "4", op: "−", right: "5", result: "−1" },
          ],
        },
        {
          title: "Base case: play(2, 2) → 4",
          body: "The right candidate needs `play(2, 2)`: one pile, so it returns 4 immediately.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 2)", args: "returns 4", state: "returning" },
                { name: "play(2, 3)", args: "waiting", state: "waiting" },
                { name: "play(1, 3)", args: "waiting", state: "waiting" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right take: 5 − 4 = 1",
          body: "`take_right = piles[3] - play(2, 2) = 5 - 4 = 1`. Taking the right pile is better so far.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "4", result: "1" },
          ],
        },
        {
          title: "max(−1, 1) = 1 → play(2, 3) = 1",
          body: "The player picks the better end: `max(-1, 1) = 1`. From two piles, the player to move wins by one.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "return", left: "−1", op: "max", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 3)", args: "returns 1", state: "returning" },
                { name: "play(1, 3)", args: "i = 1 · j = 3", state: "active" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back up: left = 3 − 1 = 2",
          body: "play(1, 3) receives 1 and finishes its left candidate: `piles[1] - play(2, 3) = 3 - 1 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "take_left", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "out", 1: "active", 2: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
          ],
        },
        {
          title: "Right = 5 − 1 = 4 → play(1, 3) = 4",
          body:
            "The right candidate is `piles[3] - play(1, 2)`. play(1, 2) mirrors play(2, 3) and evaluates to 1, so `5 - 1 = 4`.\n\nDecision: `max(2, 4) = 4` - play(1, 3) returns 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "return", left: "2", op: "max", right: "4", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(1, 3)", args: "returns 4", state: "returning" },
                { name: "play(0, 3)", args: "i = 0 · j = 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root: max(1, 1) = 1 > 0 → True",
          body:
            "The root gets left = `5 - 4 = 1` and right = `5 - play(0, 2) = 5 - 4 = 1` (play(0, 2) evaluates to 4 the same way). `max(1, 1) = 1 > 0`, so Alice wins.\n\nBut count the work: every call splits into two more - about 2ⁿ calls for n piles.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "take_left", left: "5", op: "−", right: "4", result: "1" },
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "4", result: "1" },
            { kind: "answer", label: "return", value: "True", sub: "score difference 1 > 0" },
          ],
        },
      ],
    },
    {
      id: "memoized-minimax",
      name: "Memoized minimax",
      tagline: "The same recursion, but each range is solved once and cached - repeated subtrees become lookups.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def play(i, j):",
        "    if i == j: return piles[i]",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    take_left = piles[i] - play(i + 1, j)",
        "    take_right = piles[j] - play(i, j - 1)",
        "    memo[(i, j)] = max(take_left, take_right)",
        "    return memo[(i, j)]",
        "return play(0, n - 1) > 0",
      ],
      code: `def stone_game(piles):
    memo = {}
    def play(i, j):
        if i == j:
            return piles[i]
        if (i, j) in memo:
            return memo[(i, j)]
        take_left = piles[i] - play(i + 1, j)
        take_right = piles[j] - play(i, j - 1)
        memo[(i, j)] = max(take_left, take_right)
        return memo[(i, j)]
    return play(0, len(piles) - 1) > 0`,
      steps: [
        {
          title: "Root call, empty memo",
          body:
            "The plain recursion re-solves the same ranges from different branches. Fix: a dictionary `memo` keyed by `(i, j)` - solve each range once, then look it up.\n\n`play(0, 3)` starts with an empty cache.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "play(0, 3)", args: "i = 0 · j = 3", state: "active" }],
            },
            { kind: "hash", label: "memo (i,j) → diff", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Lookup (0, 3): miss",
          body: "`(0, 3) in memo` is false - nothing cached yet - so the function proceeds to compute it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo (i,j) → diff", entries: [], emptyHint: "(0, 3) not cached" },
            { kind: "vars", items: [{ name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Inside play(2, 3): left = 4 − 5 = −1",
          body:
            "The left branch dives to play(2, 3). Its base cases are single piles - play(3, 3) = 5 and play(2, 2) = 4 - so the left take is `4 - 5 = -1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "take_left", left: "4", op: "−", right: "5", result: "−1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 3)", args: "i = 2 · j = 3", state: "active" },
                { name: "play(1, 3)", args: "waiting", state: "waiting" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right = 5 − 4 = 1",
          body: "`take_right = piles[3] - play(2, 2) = 5 - 4 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "take_right", left: "5", op: "−", right: "4", result: "1" },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "max = 1 → memo[(2, 3)] = 1",
          body:
            "`max(-1, 1) = 1` is stored before returning: `memo[(2, 3)] = 1`. The next time anyone needs this range it is a single dictionary lookup.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "store", left: "−1", op: "max", right: "1", result: "1" },
            { kind: "hash", label: "memo (i,j) → diff", entries: [{ key: "(2, 3)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "play(1, 2) = 1 → cached",
          body:
            "play(1, 3)'s right candidate is play(1, 2): `max(3 - 4, 4 - 3) = max(-1, 1) = 1`, stored too.\n\nNow the range `(1, 2)` exists in the cache.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "play(1, 2)", left: "−1", op: "max", right: "1", result: "1" },
            {
              kind: "hash",
              label: "memo (i,j) → diff",
              entries: [
                { key: "(2, 3)", value: "1" },
                { key: "(1, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "play(1, 3) = max(2, 4) = 4",
          body:
            "With both children known: `3 - 1 = 2` and `5 - 1 = 4`, so `memo[(1, 3)] = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "hash",
              label: "memo (i,j) → diff",
              entries: [
                { key: "(2, 3)", value: "1" },
                { key: "(1, 2)", value: "1" },
                { key: "(1, 3)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "play(0, 2) asks play(1, 2) → HIT",
          body:
            "The root's right branch, play(0, 2), needs play(1, 2) - and it is in the cache. Line 7 returns 1 instantly instead of re-solving the range.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "memo (i,j) → diff",
              entries: [
                { key: "(1, 2)", value: "1", state: "found" },
                { key: "(2, 3)", value: "1" },
                { key: "(1, 3)", value: "4" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(0, 2)", args: "i = 0 · j = 2", state: "active" },
                { name: "play(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "hit → 1", state: "found" }] },
          ],
        },
        {
          title: "play(0, 2) = max(4, 2) = 4",
          body: "`5 - 1 = 4` and `4 - play(0, 1) = 4 - 2 = 2` → `memo[(0, 2)] = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "hash", label: "memo (i,j) → diff", entries: [{ key: "(0, 2)", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Root: max(1, 1) = 1 > 0 → True",
          body:
            "`5 - 4 = 1` from both ends, so `memo[(0, 3)] = 1` and Alice wins.\n\nEach of the ~n²/2 ranges is solved once: O(n²) time instead of O(2ⁿ).",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "answer", label: "return", value: "True", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling 1-D DP",
      tagline: "Fill the same table bottom-up, but keep only one row - each cell overwrites the row below it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * n",
        "for i from n-1 down to 0:",
        "    dp[i] = piles[i]",
        "    for j from i+1 to n-1:",
        "        dp[j] = max(piles[i] - dp[j], piles[j] - dp[j-1])",
        "return dp[-1] >= 0",
      ],
      code: `def stone_game(piles):
    n = len(piles)
    dp = [0] * n
    for i in range(n - 1, -1, -1):
        dp[i] = piles[i]
        for j in range(i + 1, n):
            dp[j] = max(piles[i] - dp[j], piles[j] - dp[j - 1])
    return dp[-1] >= 0`,
      steps: [
        {
          title: "One row stores a whole table",
          body:
            "`dp[i][j]` is the best score difference on `piles[i..j]`, so `dp[i][j] = max(piles[i] - dp[i+1][j], piles[j] - dp[i][j-1])`.\n\nThe 1-D array `dp` holds one row at a time. While filling `j`, `dp[j]` is still the row below (`dp[i+1][j]`) and `dp[j-1]` is already the current row (`dp[i][j-1]`).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 0, 0] },
            { kind: "vars", items: [{ name: "i", value: "starts at 3" }] },
          ],
        },
        {
          title: "i = 3: dp[3] = 5",
          body: "The last row starts at the last pile: `dp[3] = piles[3] = 5` - one pile, take it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 5],
              states: { 3: "active" },
            },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 2, j = 3: compute both terms",
          body:
            "`piles[2] - dp[3] = 4 - 5` and `piles[3] - dp[2] = 5 - 4`. Here `dp[3]` is still row 3 (value 5) and `dp[2]` is row 2's single pile (4).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "5", result: "−1" },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 4, 5],
              states: { 2: "compare", 3: "compare" },
            },
          ],
        },
        {
          title: "max(−1, 1) = 1 → dp[3] = 1",
          body: "The larger candidate overwrites `dp[3]`: it now means `dp[2][3] = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "−1", op: "max", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 4, 1],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "i = 1, j = 2: max(3 − 4, 4 − 3) = 1",
          body:
            "New row: `dp[1] = 3`, then `dp[2] = max(3 - dp[2], 4 - dp[1]) = max(-1, 1) = 1`.\n\nBefore the update `dp[2]` held 4 (row 2); after it holds 1 (row 1).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "4", result: "−1" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "array", label: "dp", values: [0, 3, 1, 1], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 1, j = 3: max(3 − 1, 5 − 1) = 4",
          body: "`dp[3] = max(piles[1] - dp[3], piles[3] - dp[2]) = max(3 - 1, 5 - 1) = 4` → `dp = [0, 3, 1, 4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "array", label: "dp", values: [0, 3, 1, 4], states: { 3: "found" } },
          ],
        },
        {
          title: "i = 0, j = 1: max(5 − 3, 3 − 5) = 2",
          body: "`dp[0] = 5`, then `dp[1] = max(5 - 3, 3 - 5) = max(2, -2) = 2` → `dp = [5, 2, 1, 4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            { kind: "calc", left: "3", op: "−", right: "5", result: "−2" },
            { kind: "array", label: "dp", values: [5, 2, 1, 4], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 0, j = 2: max(5 − 1, 4 − 2) = 4",
          body:
            "Note `dp[1]` is already the new row (2), so the second term uses `dp[0][1]`, not row 1: `max(5 - 1, 4 - 2) = 4` → `dp = [5, 2, 4, 4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "array", label: "dp", values: [5, 2, 4, 4], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 0, j = 3: max(5 − 4, 5 − 4) = 1",
          body: "The last cell: `max(1, 1) = 1` → `dp = [5, 2, 4, 1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            { kind: "array", label: "dp", values: [5, 2, 4, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "dp[-1] = 1 ≥ 0 → True",
          body:
            "`dp[-1]` is `dp[0][n-1]`, the score difference for the whole row with Alice to move. `1 >= 0`, so Alice wins.\n\nO(n²) time, O(n) space - the whole table collapsed into one row.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "dp", values: [5, 2, 4, 1], states: { 3: "found" } },
            { kind: "answer", label: "return", value: "True", sub: "score difference 1 ≥ 0" },
          ],
        },
      ],
    },
    {
      id: "parity-insight",
      name: "Parity insight",
      tagline: "With an even number of piles, Alice can force either all even-index piles or all odd-index ones - take the bigger group.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "even = sum(piles[0::2])    # indices 0, 2, ...",
        "odd = sum(piles[1::2])     # indices 1, 3, ...",
        "alice = max(even, odd)     # she takes the bigger group",
        "bob = min(even, odd)",
        "return alice > bob",
      ],
      code: `def stone_game(piles):
    even = sum(piles[0::2])
    odd = sum(piles[1::2])
    alice = max(even, odd)
    bob = min(even, odd)
    return alice > bob`,
      steps: [
        {
          title: "Split the row by index parity",
          body:
            "With an even number of piles the two ends always have **opposite** parity: index 0 is even and index n-1 is odd. So Alice can decide on move one whether she will collect all even-index piles or all odd-index ones.\n\nHere even indices hold `5, 4` and odd indices hold `3, 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "active", 2: "active", 1: "visited", 3: "visited" },
              caption: "active = even indices (0, 2) · visited = odd indices (1, 3)",
            },
            {
              kind: "vars",
              items: [
                { name: "even group", value: "5 + 4" },
                { name: "odd group", value: "3 + 5" },
              ],
            },
          ],
        },
        {
          title: "even = 5 + 4 = 9",
          body: "Sum the even-index piles: `piles[0] + piles[2] = 5 + 4 = 9`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "even", left: "5", op: "+", right: "4", result: "9" },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: "odd = 3 + 5 = 8",
          body: "Sum the odd-index piles: `piles[1] + piles[3] = 3 + 5 = 8`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "odd", left: "3", op: "+", right: "5", result: "8" },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 1: "found", 3: "found", 0: "muted", 2: "muted" },
            },
          ],
        },
        {
          title: "Alice takes the bigger group: max(9, 8) = 9",
          body:
            "Alice chooses the parity group worth more: `max(9, 8) = 9`, leaving Bob 8.\n\nThe parity lock: after Alice takes pile 0, both remaining ends (1 and 3) are odd - Bob **must** take an odd pile, which exposes another even end for Alice. She never loses her group.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why the strategy holds",
            text: "With an even count, one end is even and the other odd. Whatever Bob takes, an end of the opposite parity - Alice's group - is exposed again.",
          },
          visual: [
            { kind: "calc", label: "alice", left: "9", op: "max", right: "8", result: "9" },
            {
              kind: "array",
              label: "piles",
              values: [5, 3, 4, 5],
              states: { 0: "out", 1: "active", 3: "active", 2: "muted" },
              pointers: [
                { name: "Bob left", index: 1 },
                { name: "Bob right", index: 3 },
              ],
              caption: "after Alice takes pile 0: both ends are odd, Bob is stuck with odd",
            },
          ],
        },
        {
          title: "bob = min(9, 8) = 8",
          body: "Whatever Alice does not take, Bob is left with: `min(even, odd) = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "bob", left: "9", op: "min", right: "8", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "alice", value: "9", state: "found" },
                { name: "bob", value: "8" },
              ],
            },
          ],
        },
        {
          title: "9 > 8 → True",
          body:
            "`alice > bob` is true, so return `True`. The total number of stones is odd, so the two sums can never tie - with an even number of piles Alice always wins.\n\nO(n) to sum the piles, O(1) extra space - no game tree at all.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "9", op: ">", right: "8", result: "True", verdict: "match", verdictText: "Alice wins 9 to 8" },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
