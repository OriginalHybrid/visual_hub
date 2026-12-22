import type { Lesson } from "../../lib/types";

export const stoneGameIV: Lesson = {
  question: 1510,
  statement:
    "Alice and Bob take turns removing stones from a pile of `n`; Alice moves first. On each turn a player removes a **non-zero square** number of stones (1, 4, 9, 16, ...). The player who cannot make a move loses. Return `true` if Alice wins, assuming both play optimally.",
  example: {
    input: "n = 4",
    output: "true",
    explanation: "Alice removes all 4 stones (2² = 4) and Bob has no move left. Removing 1 instead would leave 3 - a winning position for Bob - so optimal play is to take the whole pile.",
  },
  tags: ["Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "A position is winning if one move hands the opponent a losing position - try every square, no memory.",
      time: "Exponential - every square branches again",
      space: "O(n)",
      pseudocode: [
        "def win(n):",
        "    if n == 0:",
        "        return False        # no move: you lose",
        "    for k = 1, 2, ... while k*k <= n:",
        "        if win(n - k*k) == False:",
        "            return True     # hand the opponent a losing position",
        "    return False            # every move gives the opponent a win",
      ],
      code: `def winner_square_game(n):
    if n == 0:
        return False
    k = 1
    while k * k <= n:
        if not winner_square_game(n - k * k):
            return True
        k += 1
    return False`,
      steps: [
        {
          title: "win(4): can the mover win?",
          body:
            "`win(n)` answers one question: with `n` stones and you to move, can you force a win? You can if **some** legal move leaves the opponent in a losing position - otherwise every move helps them.\n\nWith `n = 4` the legal moves are the squares at most 4: take 1 or take 4. The loop starts at `k = 1`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "win(4)", args: "n = 4", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 1: compute 4 − 1",
          body:
            "Before any decision, compute the pile this move creates: `4 - 1·1 = 3`. Whether 3 is winning is unknown, so the call `win(3)` must run first - the current frame freezes and waits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n − k²", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(3)", args: "n = 3", state: "active" },
                { name: "win(4)", args: "waiting for win(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "win(3): try k = 1",
          body:
            "Inside `win(3)` the loop restarts at `k = 1`. Compute `3 - 1 = 2` and descend into `win(2)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n − k²", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(2)", args: "n = 2", state: "active" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Down to win(0), one square at a time",
          body:
            "`win(2)` computes `2 - 1 = 1` and calls `win(1)`; `win(1)` computes `1 - 1 = 0` and calls `win(0)`.\n\nEvery frame is frozen on its first move, waiting for an answer from below.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "win(2)", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "win(1)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(0)", args: "n = 0", state: "active" },
                { name: "win(1)", args: "waiting", state: "waiting" },
                { name: "win(2)", args: "waiting", state: "waiting" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(0) = False: no move left",
          body:
            "With 0 stones there is nothing to take, so the player to move loses immediately: `win(0) = False`.\n\nThis bottom fact now decides every frame above it, one return at a time.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(0)", args: "returns False", state: "returning" },
                { name: "win(1)", args: "waiting", state: "waiting" },
                { name: "win(2)", args: "waiting", state: "waiting" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "win(0)", value: "False", state: "found" }] },
          ],
        },
        {
          title: "win(1): move to a loss → True",
          body:
            "Back in `win(1)`: its only move led to `win(0) = False`, meaning the **opponent** loses. So `not False` is True and `win(1)` returns True.\n\nA position is winning exactly when one move leads to a losing position.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "decision in win(1)",
              left: "win(0)",
              op: "=",
              right: "False",
              result: "win(1) = True",
              verdict: "match",
              verdictText: "the opponent has no move",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(1)", args: "returns True", state: "returning" },
                { name: "win(2)", args: "waiting", state: "waiting" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(2): k = 2 is out of range",
          body:
            "`win(2)` received `win(1) = True` - that move only helps the opponent. The next `k` is 2, so check the bound before trying it: `2·2 = 4 > 2`. The loop ends without a winning move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "loop bound",
              left: "2 · 2",
              op: ">",
              right: "2",
              result: "stop",
              verdict: "too-big",
              verdictText: "no more squares to try",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(2)", args: "k = 2", state: "active" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(2) = False",
          body:
            "Every legal move handed the opponent a winning position, so `win(2) = False` - a losing pile. That False is returned to `win(3)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(2)", args: "returns False", state: "returning" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "win(2)", value: "False", state: "found" }] },
          ],
        },
        {
          title: "win(3): win(2) = False → True",
          body:
            "`win(3)` gets `win(2) = False`: its move `3 - 1 = 2` leaves a losing position, so `win(3) = True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "decision in win(3)",
              left: "win(2)",
              op: "=",
              right: "False",
              result: "win(3) = True",
              verdict: "match",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(3)", args: "returns True", state: "returning" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(4): k = 2 → compute 4 − 4",
          body:
            "`win(4)` got `win(3) = True` from `k = 1`, which is no good. `k` becomes 2 and `2·2 = 4 <= 4` is legal, so compute `4 - 4 = 0` and call `win(0)`.\n\nThe base case is checked first, so it answers immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n − k²", left: "4", op: "−", right: "4", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(0)", args: "n = 0", state: "active" },
                { name: "win(4)", args: "k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(4) = True → return",
          body:
            "`win(0) = False` means clearing the pile leaves the opponent with nothing: `win(4) = True`.\n\nCorrect - but the same subpositions were recomputed over and over, because nothing is remembered.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "decision in win(4)",
              left: "win(0)",
              op: "=",
              right: "False",
              result: "win(4) = True",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "True", sub: "take all 4 stones (2²)" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but every solved pile is cached - repeated subproblems become dictionary lookups.",
      time: "O(n√n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def win(x):",
        "    if x == 0: return False",
        "    if x in memo: return memo[x]        # solved before",
        "    for k = 1, 2, ... while k*k <= x:",
        "        if win(x - k*k) == False:",
        "            memo[x] = True; return True",
        "    memo[x] = False; return False",
        "return win(n)",
      ],
      code: `def winner_square_game(n):
    memo = {}
    def win(x):
        if x == 0:
            return False
        if x in memo:
            return memo[x]
        k = 1
        while k * k <= x:
            if not win(x - k * k):
                memo[x] = True
                return True
            k += 1
        memo[x] = False
        return False
    return win(n)`,
      steps: [
        {
          title: "Remember every answer",
          body:
            "`win(x)` depends only on `x`, so each pile has exactly one answer - no need to compute it twice. A dictionary `memo` stores it the first time, and later calls just read it.\n\nStart with an empty `memo` and call `win(4)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "win(4)", args: "x = 4", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - every answer will be stored here" },
          ],
        },
        {
          title: "win(4): 4 − 1 = 3, not cached",
          body:
            "4 is not in `memo`, so the loop runs. Compute the move first: `4 - 1 = 3`. `memo` has nothing for 3 yet, so the recursive call `win(3)` must be made.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "x − k²", left: "4", op: "−", right: "1", result: "3" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "3 is not stored yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(3)", args: "x = 3", state: "active" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Dive: 3 → 2 → 1 → 0",
          body:
            "Nothing is cached yet, so the first branch unfolds exactly like the plain recursion: `3 - 1 = 2`, then `2 - 1 = 1`, then `1 - 1 = 0`.\n\nThe memo pays off only when a pile is reached twice - that starts on the way back up.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "win(3)", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "win(2)", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "win(1)", left: "1", op: "−", right: "1", result: "0" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty - nothing has returned yet" },
          ],
        },
        {
          title: "win(0) = False: base case",
          body:
            "`x == 0` is checked before the memo, so 0 is answered directly: no stones, no move, `False`. It is not worth storing.\n\nEvery waiting frame now gets a value to work with.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(0)", args: "returns False", state: "returning" },
                { name: "win(1)", args: "waiting", state: "waiting" },
                { name: "win(2)", args: "waiting", state: "waiting" },
                { name: "win(3)", args: "waiting", state: "waiting" },
                { name: "win(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(1) = True → store memo[1]",
          body:
            "`win(0) = False` means the opponent loses, so `win(1) = True`. Before returning, store it: `memo[1] = True`.\n\nFrom now on, any call `win(1)` is a single lookup.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "decision in win(1)",
              left: "win(0)",
              op: "=",
              right: "False",
              result: "win(1) = True",
              verdict: "match",
            },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "True", state: "new" }] },
          ],
        },
        {
          title: "win(2): memo[1] is already there",
          body:
            "In `win(2)`, compute `2 - 1 = 1` - then the call `win(1)` checks the memo and finds it: `memo[1] = True`. The whole subtree is skipped, just like that.\n\nTrue means the move helps the opponent, so `k` moves on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "x − k²", left: "2", op: "−", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "win(2)", args: "x = 2 · k = 1", state: "active" }],
            },
          ],
        },
        {
          title: "win(2): 2·2 = 4 > 2 → False",
          body:
            "The next `k` is 2, but `4 > 2`, so there are no more moves. No move reached a losing position, therefore `win(2) = False` and `memo[2] = False`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "loop bound",
              left: "2 · 2",
              op: ">",
              right: "2",
              result: "stop",
              verdict: "too-big",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "True" },
                { key: "2", value: "False", state: "new" },
              ],
            },
          ],
        },
        {
          title: "win(3): memo[2] = False → True",
          body:
            "`win(3)` calls `win(2)` and the memo answers instantly: `False`. That is a losing position for the opponent, so `win(3) = True`, stored as `memo[3] = True`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "decision in win(3)",
              left: "win(2)",
              op: "=",
              right: "False",
              result: "win(3) = True",
              verdict: "match",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "2", value: "False", state: "found" },
                { key: "1", value: "True" },
                { key: "3", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "win(4): k = 1 hit, then k = 2",
          body:
            "Back in `win(4)`: `win(3)` is cached as True, so `k` becomes 2. Compute `4 - 4 = 0` and call `win(0)` - the base case again.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "x − k²", left: "4", op: "−", right: "4", result: "0" },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win(0)", args: "x = 0", state: "active" },
                { name: "win(4)", args: "k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "win(0) = False → win(4) = True",
          body:
            "Taking all 4 stones leaves the opponent at 0, a loss: `win(4) = True`, stored as `memo[4]`.\n\nEvery pile was solved at most once - the repeated branches became lookups.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "1", value: "True" },
                { key: "2", value: "False" },
                { key: "3", value: "True" },
                { key: "4", value: "True", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n√n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table from 0 to n: dp[i] is True when some square leaves the opponent at a False.",
      time: "O(n√n)",
      space: "O(n)",
      pseudocode: [
        "dp = [False] * (n + 1)      # dp[i]: can the player to move win with i stones?",
        "for i in 1 .. n:",
        "    for k = 1, 2, ... while k*k <= i:",
        "        if dp[i - k*k] == False:",
        "            dp[i] = True    # leave a losing position",
        "            break",
        "return dp[n]",
      ],
      code: `def winner_square_game(n):
    dp = [False] * (n + 1)
    for i in range(1, n + 1):
        k = 1
        while k * k <= i:
            if not dp[i - k * k]:
                dp[i] = True
                break
            k += 1
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = can the mover win?",
          body:
            "The recursion asked top-down; the table asks bottom-up. `dp[i]` is True if the player to move with `i` stones can force a win.\n\nBase: `dp[0] = False` - no stones means no move, so the mover loses. The rest start False and get filled left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found" },
              caption: "F = losing for the mover · T = winning",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "i = 1: compute 1 − 1",
          body:
            "For `i = 1` the only square is `k = 1`. Compute which pile remains: `1 - 1·1 = 0`. Only after that do we look at `dp[0]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 0: "compare" },
            },
            { kind: "calc", label: "i − k²", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "dp[0] = False → dp[1] = True",
          body:
            "`dp[0]` is False: removing 1 stone leaves the opponent losing. So `dp[1] = True` and the inner loop breaks.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[0]", value: "False", state: "found" },
                { name: "dp[1]", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: compute 2 − 1",
          body:
            "Move to `i = 2`, `k = 1`: `2 - 1 = 1`. The table already holds the answer for 1, so the lookup is immediate.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 1: "compare" },
            },
            { kind: "calc", label: "i − k²", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "dp[1] = True → no win yet",
          body:
            "`dp[1]` is True, so taking 1 stone gives the opponent a winning position - not a good move. `k` becomes 2 and the bound must be checked: `2·2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 1: "found" },
            },
            { kind: "calc", label: "k²", left: "2", op: "·", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "dp[1]", value: "True", state: "muted" }] },
          ],
        },
        {
          title: "4 > 2 → dp[2] stays False",
          body:
            "`4 > 2`, so `k = 2` is not a legal move and the loop ends. No move was found that leaves a losing position, so `dp[2]` remains False.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              label: "loop bound",
              left: "4",
              op: ">",
              right: "2",
              result: "stop",
              verdict: "too-big",
              verdictText: "dp[2] = False",
            },
          ],
        },
        {
          title: "i = 3: compute 3 − 1",
          body:
            "`i = 3`, `k = 1`: `3 - 1 = 2`. The remaining pile is 2 - and `dp[2]` was just settled as False.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "active", 2: "compare" },
            },
            { kind: "calc", label: "i − k²", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "dp[2] = False → dp[3] = True",
          body:
            "Leaving 2 stones hands the opponent a losing position, so `dp[3] = True` - the table lookup did all the work.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "T", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[2]", value: "False", state: "found" },
                { name: "dp[3]", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: compute 4 − 1",
          body:
            "Last pile: `i = 4`, `k = 1`: `4 - 1 = 3`. But `dp[3] = True`, so this move gives the opponent a win - keep looking.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "T", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "active", 3: "compare" },
            },
            { kind: "calc", label: "i − k²", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "k = 2: compute 4 − 4",
          body:
            "`k = 2` is legal here (`4 <= 4`). Compute `4 - 4 = 0` - the remaining pile is 0, the one position we know is losing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "T", "F", "T", "F"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "active", 0: "compare" },
            },
            { kind: "calc", label: "i − k²", left: "4", op: "−", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "dp[0] = False → dp[4] = True → return",
          body:
            "`dp[0] = False`, so taking 4 stones wins: `dp[4] = True`. The loop is done and `return dp[n]` gives the answer.\n\nEach `i` scans at most √i squares, so the table costs O(n√n) time and O(n) space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: ["F", "T", "F", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "dp[4] · O(n√n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
