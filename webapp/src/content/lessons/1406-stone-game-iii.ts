import type { Lesson } from "../../lib/types";

export const stoneGameIII: Lesson = {
  question: 1406,
  statement:
    "Alice and Bob take turns taking 1, 2, or 3 whole piles from the front of `stoneValue`, starting with Alice. Each pile's stones go to the player who takes it, and the player with more stones wins. Return `\"Alice\"`, `\"Bob\"`, or `\"Tie\"`.",
  example: {
    input: "stoneValue = [1, 2, 3, 7]",
    output: '"Bob"',
    explanation: "Under optimal play Alice gets 6 stones and Bob gets 7, so Bob wins.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every choice of 1-3 piles and keep the best score difference - recomputing the same positions.",
      time: "O(3ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "score(i):",
        "    if i == n: return 0            # no piles left",
        "    best, take = -inf, 0",
        "    for k in 0..2:",
        "        if i + k < n:",
        "            take += stoneValue[i + k]",
        "            best = max(best, take - score(i + k + 1))",
        "    return best",
        "diff = score(0)",
        'return "Alice" if diff > 0 else "Bob" if diff < 0 else "Tie"',
      ],
      code: `def stone_game_iii(stoneValue):
    n = len(stoneValue)
    def score(i):
        if i == n:
            return 0
        best, take = float("-inf"), 0
        for k in range(3):
            if i + k < n:
                take += stoneValue[i + k]
                best = max(best, take - score(i + k + 1))
        return best
    diff = score(0)
    return "Alice" if diff > 0 else ("Bob" if diff < 0 else "Tie")`,
      steps: [
        {
          title: "score(0): Alice takes 1 pile",
          body:
            "`score(i)` returns the best **difference** (current player's stones minus the opponent's) from position i. At i = 0, Alice can take 1, 2 or 3 piles.\n\nFirst option: take pile 0 (1 stone), then the opponent plays from i = 1 - the value of that branch is `1 - score(1)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=1", state: "active" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "1" }] },
          ],
        },
        {
          title: "score(1) tries 1 pile too",
          body:
            "Nothing is known yet, so the recursion just explores. `score(1)` takes pile 1 (2 stones) and asks `score(2)`: the branch is `2 - score(2)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=2", state: "active" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deeper: score(2) → score(3)",
          body:
            "Same move again: `score(2)` takes pile 2 (3 stones) and calls `score(3)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=3", state: "active" },
                { name: "score", args: "i=2", state: "waiting" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: score(4) = 0",
          body:
            "From i = 3 the only pile is taken, and the call goes to i = 4 - past the last pile. The base case `if i == n: return 0` answers immediately: no piles left, difference 0.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "i = 4: past the end of the row",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=4 → 0", state: "returning" },
                { name: "score", args: "i=3", state: "waiting" },
                { name: "score", args: "i=2", state: "waiting" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "score(3) = 7 - 0 = 7",
          body:
            "The only option at i = 3 is taking the 7: `take - score(4) = 7 - 0 = 7`. The frame returns 7 to score(2).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=3 → 7", state: "returning" },
                { name: "score", args: "i=2", state: "waiting" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "7", op: "-", right: "0", result: "7" },
          ],
        },
        {
          title: "score(2): max(-4, 10) = 10",
          body:
            "score(2) has two options: take 1 pile → `3 - score(3) = 3 - 7 = -4`; take 2 piles → `3 + 7 - score(4) = 10 - 0 = 10`. The best is 10.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 2: "found", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=2 → 10", state: "returning" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "3 - 7 = -4" },
                { name: "take 2", value: "10 - 0 = 10" },
                { name: "best", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "score(1): max(-8, -2, 12)",
          body:
            "Three options now: `2 - 10 = -8`, `5 - 7 = -2`, `12 - 0 = 12`. Best: 12.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=1 → 12", state: "returning" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "2 - 10 = -8" },
                { name: "take 2", value: "5 - 7 = -2" },
                { name: "take 3", value: "12 - 0 = 12" },
                { name: "best", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "score(0) = -1 → Bob",
          body:
            "All three of Alice's openings lose: `1 - 12 = -11`, `3 - 10 = -7`, `6 - 7 = -1`. The best is -1, so Alice ends one stone behind: Bob wins.\n\nBrute force explored every branch - about 3ⁿ calls - and score(2) alone was computed twice.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "The same subproblem, again",
            text: "score(2) is reached from score(0) and from score(1), and each path recomputes it from scratch. Memoization removes exactly that waste.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: "i=0 → -1", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "1 - 12 = -11" },
                { name: "take 2", value: "3 - 10 = -7" },
                { name: "take 3", value: "6 - 7 = -1" },
                { name: "best", value: "-1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "Bob", sub: "best difference -1" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same recursion, but every position's answer is cached the first time - repeats become lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "score(i):",
        "    if i == n: return 0",
        "    if i in memo: return memo[i]",
        "    best, take = -inf, 0",
        "    for k in 0..2:",
        "        if i + k < n:",
        "            take += stoneValue[i + k]",
        "            best = max(best, take - score(i + k + 1))",
        "    memo[i] = best",
        "    return best",
        "diff = score(0)",
        'return "Alice" / "Bob" / "Tie" by the sign of diff',
      ],
      code: `def stone_game_iii(stoneValue):
    n = len(stoneValue)
    memo = {}
    def score(i):
        if i == n:
            return 0
        if i in memo:
            return memo[i]
        best, take = float("-inf"), 0
        for k in range(3):
            if i + k < n:
                take += stoneValue[i + k]
                best = max(best, take - score(i + k + 1))
        memo[i] = best
        return best
    diff = score(0)
    return "Alice" if diff > 0 else ("Bob" if diff < 0 else "Tie")`,
      steps: [
        {
          title: "score(0): cache miss",
          body:
            "Same recursion, plus `memo`: before doing any work, check `if i in memo`. At i = 0 the cache is empty, so the call proceeds.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: "i=0", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Descend to the base case",
          body:
            "score(1), score(2) and score(3) all miss too - the first pass looks exactly like brute force - until score(4) hits the base case and returns 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=4 → 0", state: "returning" },
                { name: "score", args: "i=3", state: "waiting" },
                { name: "score", args: "i=2", state: "waiting" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "score(3) = 7 → memo[3] = 7",
          body:
            "The first real result: `7 - 0 = 7`. Before returning, the frame stores it: `memo[3] = 7`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=3 → 7", state: "returning" },
                { name: "score", args: "i=2", state: "waiting" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "7", op: "-", right: "0", result: "7" },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "7", state: "new" }] },
          ],
        },
        {
          title: "score(2) = 10 → memo[2] = 10",
          body:
            "`max(3 - 7, 10 - 0) = max(-4, 10) = 10`, stored as `memo[2] = 10`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=2 → 10", state: "returning" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "3 - 7 = -4" },
                { name: "take 2", value: "10 - 0 = 10" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "2", value: "10", state: "new" },
                { key: "3", value: "7" },
              ],
            },
          ],
        },
        {
          title: "score(1) asks score(3) → HIT",
          body:
            "score(1)'s second option needs score(3) - already cached. The hit returns 7 with no new frames and no work redone.\n\nThe highlighted row is the reused answer.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=3 → cached 7", state: "returning" },
                { name: "score", args: "i=1", state: "waiting" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: "7", state: "found" },
                { key: "2", value: "10" },
              ],
            },
            { kind: "vars", items: [{ name: "hit", value: "7", state: "found" }] },
          ],
        },
        {
          title: "score(1) = 12 → memo[1] = 12",
          body:
            "Options: `2 - 10 = -8`, `5 - 7 = -2`, `12 - 0 = 12`. The best is stored as `memo[1] = 12`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score", args: "i=1 → 12", state: "returning" },
                { name: "score", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "2 - 10 = -8" },
                { name: "take 2", value: "5 - 7 = -2" },
                { name: "take 3", value: "12 - 0 = 12" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "12", state: "new" },
                { key: "2", value: "10" },
                { key: "3", value: "7" },
              ],
            },
          ],
        },
        {
          title: "score(0) reuses the cache",
          body:
            "The remaining calls of score(0) are all hits: `score(2) = 10` and `score(3) = 7` come straight from the memo, and score(1) is already on the stack.\n\nOnly four distinct positions exist, and each is solved once.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "score", args: "i=0", state: "active" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "12" },
                { key: "2", value: "10", state: "found" },
                { key: "3", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return Bob",
          body:
            "`max(1 - 12, 3 - 10, 6 - 7) = -1 < 0` → `\"Bob\"`. Same answer as brute force, but O(n) states with O(1) work each.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "-1", state: "new" },
                { key: "1", value: "12" },
                { key: "2", value: "10" },
                { key: "3", value: "7" },
              ],
            },
            { kind: "answer", label: "return", value: "Bob", sub: "O(n) time · O(n) memo" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table from the right: dp[i] = best difference from position i, built from the answers to its right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 3)            # dp[i]: best difference from i",
        "for i from n-1 down to 0:",
        "    take, best = 0, -inf",
        "    for k in 0..2:",
        "        if i + k < n:",
        "            take += stoneValue[i + k]",
        "            best = max(best, take - dp[i + k + 1])",
        "    dp[i] = best",
        "diff = dp[0]",
        'return "Alice" if diff > 0 else "Bob" if diff < 0 else "Tie"',
      ],
      code: `def stone_game_iii(stoneValue):
    n = len(stoneValue)
    dp = [0] * (n + 3)
    for i in range(n - 1, -1, -1):
        take, best = 0, float("-inf")
        for k in range(3):
            if i + k < n:
                take += stoneValue[i + k]
                best = max(best, take - dp[i + k + 1])
        dp[i] = best
    diff = dp[0]
    return "Alice" if diff > 0 else ("Bob" if diff < 0 else "Tie")`,
      steps: [
        {
          title: "dp[i] = best difference from i",
          body:
            "Instead of recursing down, fill a table from the right: `dp[i]` is the best difference from position i, and `dp[n] = 0` because an empty row is worth nothing.\n\nThe padding of `n + 3` zeros lets `dp[i + k + 1]` always be read, even near the end.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "will be read right to left",
            },
            {
              kind: "array",
              label: "dp",
              values: ["?", "?", "?", "?", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
              caption: "dp[4] = 0 is the base case",
            },
          ],
        },
        {
          title: "i = 3: 7 - dp[4] = 7",
          body:
            "From i = 3 only one pile can be taken: `7 - dp[4] = 7 - 0 = 7`, so `dp[3] = 7`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["?", "?", "?", "7", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "active", 4: "found" },
            },
            { kind: "calc", left: "7", op: "-", right: "0", result: "7" },
          ],
        },
        {
          title: "i = 2: max(-4, 10) = 10",
          body:
            "Take 1: `3 - dp[3] = 3 - 7 = -4`. Take 2: `3 + 7 - dp[4] = 10 - 0 = 10`. Best 10 → `dp[2] = 10`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["?", "?", "10", "7", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "3 - 7 = -4" },
                { name: "take 2", value: "10 - 0 = 10" },
                { name: "dp[2]", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: max(-8, -2, 12)",
          body:
            "Take 1: `2 - dp[2] = -8`. Take 2: `5 - dp[3] = -2`. Take 3: `12 - dp[4] = 12`. → `dp[1] = 12`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["?", "12", "10", "7", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "2 - 10 = -8" },
                { name: "take 2", value: "5 - 7 = -2" },
                { name: "take 3", value: "12 - 0 = 12" },
              ],
            },
          ],
        },
        {
          title: "i = 0: max(-11, -7, -1)",
          body:
            "Take 1: `1 - dp[1] = -11`. Take 2: `3 - dp[2] = -7`. Take 3: `6 - dp[3] = -1`. → `dp[0] = -1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [1, 2, 3, 7],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["-1", "12", "10", "7", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "1 - 12 = -11" },
                { name: "take 2", value: "3 - 10 = -7" },
                { name: "take 3", value: "6 - 7 = -1" },
              ],
            },
          ],
        },
        {
          title: "Read the difference: -1",
          body:
            "The whole table collapsed into one number: `dp[0] = -1`. Under optimal play Alice collects 6 stones and Bob 7.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["-1", "12", "10", "7", "0"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "diff", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "-1 < 0 → Bob",
          body:
            "The sign of `dp[0]` decides: positive → Alice, negative → Bob, zero → Tie. Here it is negative.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Bob",
              sub: "difference -1 · O(n) time, O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP (3 slots)",
      tagline: "dp[i] only looks 3 ahead, so a 3-slot ring replaces the table - the reference solution.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [-inf] * 3              # slot i % 3 holds dp[i]",
        "dp[n % 3] = 0                # base case",
        "for i from n-1 down to 0:",
        "    take, best = 0, -inf",
        "    for k in 0..min(3, n-i)-1:",
        "        take += stoneValue[i + k]",
        "        best = max(best, take - dp[(i + k + 1) % 3])",
        "    dp[i % 3] = best",
        "diff = dp[0]",
        'return "Alice" if diff > 0 else "Bob" if diff < 0 else "Tie"',
      ],
      code: `def stone_game_iii(stoneValue):
    n = len(stoneValue)
    dp = [float("-inf")] * 3
    dp[n % 3] = 0
    for i in range(n - 1, -1, -1):
        take, best = 0, float("-inf")
        for k in range(min(3, n - i)):
            take += stoneValue[i + k]
            best = max(best, take - dp[(i + k + 1) % 3])
        dp[i % 3] = best
    diff = dp[0]
    return "Alice" if diff > 0 else ("Bob" if diff < 0 else "Tie")`,
      steps: [
        {
          title: "A 3-slot ring",
          body:
            "`dp[i]` only ever reads `dp[i+1]`, `dp[i+2]`, `dp[i+3]`, so three slots are enough: slot `i % 3` holds `dp[i]`.\n\nInitialize every slot to -inf, then plant the base case: `dp[n % 3] = dp[4 % 3] = dp[1] = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["-inf", "0", "-inf"],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
              caption: "slot 1 currently holds dp[4] = 0",
            },
          ],
        },
        {
          title: "i = 3: slot 0 = 7",
          body:
            "k = 0: `take = 7`, and the base sits in slot `(3 + 0 + 1) % 3 = 1`: `7 - 0 = 7`. Write it to slot `3 % 3 = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["7", "0", "-inf"],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "found" },
              caption: "slot 0 now holds dp[3]",
            },
            { kind: "calc", left: "7", op: "-", right: "0", result: "7" },
          ],
        },
        {
          title: "i = 2: slot 2 = 10",
          body:
            "k = 0: `3 - dp[0] = 3 - 7 = -4`. k = 1: `10 - dp[1] = 10 - 0 = 10`. Max 10 → slot `2 % 3 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["7", "0", "10"],
              indexLabels: [0, 1, 2],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "k=0", value: "3 - 7 = -4" },
                { name: "k=1", value: "10 - 0 = 10" },
                { name: "dp[2]", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: slot 1 = 12",
          body:
            "k = 0: `2 - dp[2] = -8`. k = 1: `5 - dp[0] = -2`. k = 2: `12 - dp[1] = 12` - the base 0 is read one last time before slot 1 is overwritten. → 12.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["7", "12", "10"],
              indexLabels: [0, 1, 2],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "k=0", value: "2 - 10 = -8" },
                { name: "k=1", value: "5 - 7 = -2" },
                { name: "k=2", value: "12 - 0 = 12" },
              ],
            },
          ],
        },
        {
          title: "i = 0: slot 0 = -1",
          body:
            "k = 0: `1 - dp[1] = -11`. k = 1: `3 - dp[2] = -7`. k = 2: `6 - dp[0] = -1`. → slot 0 = -1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["-1", "12", "10"],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "k=0", value: "1 - 12 = -11" },
                { name: "k=1", value: "3 - 10 = -7" },
                { name: "k=2", value: "6 - 7 = -1" },
              ],
            },
          ],
        },
        {
          title: "Read the difference: -1",
          body:
            "Since i = 0 wrote to slot `0 % 3 = 0`, the final answer is simply `dp[0] = -1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp slots",
              values: ["-1", "12", "10"],
              indexLabels: [0, 1, 2],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "diff", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "Return Bob",
          body:
            "Negative difference → Bob. The three-slot ring did the work of the whole table: O(n) time, O(1) space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Bob",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
