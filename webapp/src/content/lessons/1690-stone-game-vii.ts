import type { Lesson } from "../../lib/types";

export const stoneGameVII: Lesson = {
  question: 1690,
  statement:
    "Alice and Bob take turns removing a stone from either end of a row. The mover scores the sum of the stones still in the row. Alice moves first and both play optimally - return Alice's score minus Bob's.",
  example: {
    input: "stones = [5, 3, 1, 4, 2]",
    output: "6",
    explanation: "Alice opens by taking 2, banking 13. Under optimal play her final margin is 6.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Game Theory", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force-minimax",
      name: "Brute force minimax",
      tagline: "The game is a binary tree of choices - explore every branch.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "play(i, j):                # best difference the mover can force",
        "    if i == j: return 0",
        "    total = sum(stones[i..j])",
        "    left  = total - stones[i] - play(i+1, j)",
        "    right = total - stones[j] - play(i, j-1)",
        "    return max(left, right)",
        "return play(0, n-1)",
      ],
      code: `def stone_game_vii(stones):
    def play(i, j):
        if i == j:
            return 0
        total = sum(stones[i:j+1])
        take_left = total - stones[i] - play(i+1, j)
        take_right = total - stones[j] - play(i, j-1)
        return max(take_left, take_right)
    return play(0, len(stones) - 1)`,
      steps: [
        {
          title: "Alice moves on 5 stones",
          body:
            "A move removes an end stone and scores the sum of what is left; both players maximize their own final score.\n\n`play(i, j)` returns the best difference (mover minus opponent) the player to move can force from `stones[i..j]`. Start at the root - the whole row.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [5, 3, 1, 4, 2],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "play(0, 4)", args: "stones = [5, 3, 1, 4, 2]", state: "active" }],
            },
          ],
        },
        {
          title: "Total 15 → taking 5 scores 10",
          body:
            "Compute the row total first: `5 + 3 + 1 + 4 + 2 = 15`. Removing an end stone scores everything that stays: taking 5 scores `15 - 5 = 10`, taking 2 scores `15 - 2 = 13`.\n\nThose are the immediate points - each move also hands the rest of the row to the opponent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [5, 3, 1, 4, 2],
              states: { 0: "compare", 4: "compare" },
              connectors: [{ from: 0, to: 4, label: "total 15", tone: "muted" }],
            },
            { kind: "calc", label: "take left", left: "15", op: "−", right: "5", result: "10" },
            { kind: "calc", label: "take right", left: "15", op: "−", right: "2", result: "13" },
          ],
        },
        {
          title: "Each choice recurses",
          body:
            "Taking 5 is worth `10 - play(1, 4)`: the 10 points now, minus what Bob can force from `[3,1,4,2]`. Taking 2 is worth `13 - play(0, 3)`.\n\nThe root returns the larger net - and each of those calls branches into two more.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(1, 4)", args: "Bob to move on [3, 1, 4, 2]", state: "active" },
                { name: "play(0, 4)", args: "max(10 − ?, 13 − ?)", state: "returning" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take 5", value: "10 − play(1,4)" },
                { name: "take 2", value: "13 − play(0,3)" },
              ],
            },
          ],
        },
        {
          title: "Inside play(1, 4)",
          body:
            "`[3,1,4,2]` sums to 10, so taking 3 scores `10 - 3 = 7` and taking 2 scores `10 - 2 = 8`.\n\nEvery call repeats the same recipe: total, two scores, recurse on the shorter row. That is why the tree doubles at every depth.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stones[1..4]",
              values: [3, 1, 4, 2],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "3", result: "7" },
            { kind: "calc", left: "10", op: "−", right: "2", result: "8" },
          ],
        },
        {
          title: "Same interval, many times",
          body:
            "Branches re-converge: `[1,3]` is reached both by taking 4 from `[3,1,4,2]` and by taking 5 from `[5,3,1,4]`, and `[2,3]` is reached from three different removal orders.\n\nFor n stones the tree makes `2^n - 1 = 31` calls here, but there are only `n(n+1)/2 = 15` distinct intervals.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              label: "work at n = 5",
              items: [
                { name: "calls", value: "31" },
                { name: "distinct intervals", value: "15" },
                { name: "repeated solves", value: "16", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Fully expanded → 6",
          body:
            "Expanding every branch returns `play(1, 4) = 7` and `play(0, 3) = 7`, so the root decides `max(10 - 7, 13 - 7) = max(3, 6) = 6`.\n\nAlice takes the right end (2) first and guarantees a margin of 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "taking 5", left: "10", op: "−", right: "7", result: "3" },
            {
              kind: "calc",
              label: "taking 2",
              left: "13",
              op: "−",
              right: "7",
              result: "6",
              verdict: "match",
              verdictText: "better - take 2",
            },
            { kind: "answer", label: "return", value: "6", sub: "Alice − Bob" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same tree, but every interval is solved once and cached.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "prefix = running totals of stones",
        "memo = {}                # (i, j) -> best difference",
        "play(i, j):",
        "    if i == j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    total = prefix[j+1] - prefix[i]",
        "    left  = total - stones[i] - play(i+1, j)",
        "    right = total - stones[j] - play(i, j-1)",
        "    memo[(i, j)] = max(left, right)",
        "    return memo[(i, j)]",
      ],
      code: `def stone_game_vii(stones):
    prefix = [0]
    for s in stones:
        prefix.append(prefix[-1] + s)
    memo = {}
    def play(i, j):
        if i == j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        total = prefix[j + 1] - prefix[i]
        take_left = total - stones[i] - play(i+1, j)
        take_right = total - stones[j] - play(i, j-1)
        memo[(i, j)] = max(take_left, take_right)
        return memo[(i, j)]
    return play(0, len(stones) - 1)`,
      steps: [
        {
          title: "Prefix sums + empty memo",
          body:
            "`prefix[k]` is the sum of the first k stones, so `sum(i..j) = prefix[j+1] - prefix[i]` costs one subtraction.\n\n`memo` will cache the best difference for every interval - exactly the intervals brute force kept recomputing.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [5, 3, 1, 4, 2] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 8, 9, 13, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no interval solved yet" },
          ],
        },
        {
          title: "Root: 15 → 10 or 13",
          body:
            "Call `play(0, 4)`: the total is 15, so taking 5 scores 10 and taking 2 scores 13. The memo is still empty, so both children have to be solved from scratch.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [5, 3, 1, 4, 2],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            { kind: "calc", left: "15", op: "−", right: "5", result: "10" },
            { kind: "calc", left: "15", op: "−", right: "2", result: "13" },
          ],
        },
        {
          title: "First result: play(3, 4) = 4",
          body:
            "The recursion dives left: `play(0,4) → play(1,4) → play(2,4) → play(3,4)`. On `[4,2]` the total is 6: taking 4 scores 2, taking 2 scores 4, so `play(3, 4) = max(2, 4) = 4`.\n\nStore it: `memo[(3, 4)] = 4`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stones[3..4]",
              values: [4, 2],
              indexLabels: [3, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(3, 4)", value: "4", state: "new" }],
            },
          ],
        },
        {
          title: "play(2, 3) = 4, play(2, 4) = 2",
          body:
            "Back up one level: `[1,4]` gives `max(5-1, 5-4) = 4`, cached too. Now `[1,4,2]` totals 7: `max(7-1-4, 7-2-4) = max(2, 1) = 2`.\n\nEach interval is solved once - the memo already pays off.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stones[2..4]",
              values: [1, 4, 2],
              indexLabels: [2, 3, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 3)", value: "4", state: "new" },
                { key: "(3, 4)", value: "4" },
              ],
            },
            { kind: "calc", left: "7 − 1", op: "−", right: "4", result: "2" },
            { kind: "calc", left: "7 − 2", op: "−", right: "4", result: "1" },
          ],
        },
        {
          title: "Memo hit inside play(1, 3)",
          body:
            "`[3,1,4]` totals 8. Its left child is `play(2, 3)` - already cached, so it returns 4 without recursing. The right child `[3,1]` is new: `max(4-3, 4-1) = 3`.\n\nThen `play(1, 3) = max(8-3-4, 8-4-3) = max(1, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "3", state: "new" },
                { key: "(2, 3)", value: "4", state: "found" },
                { key: "(2, 4)", value: "2" },
                { key: "(3, 4)", value: "4" },
              ],
            },
            { kind: "calc", left: "8 − 3", op: "−", right: "4", result: "1" },
            { kind: "calc", left: "8 − 4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "Root reads its children: 6",
          body:
            "With every interval cached, `play(1, 4) = 7` and `play(0, 3) = 7` are simple lookups. The root takes `max(10 - 7, 13 - 7) = max(3, 6) = 6`.\n\nEach interval solved once: O(n²) work instead of O(2ⁿ).",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "5" },
                { key: "(1, 2)", value: "3" },
                { key: "(2, 3)", value: "4" },
                { key: "(3, 4)", value: "4" },
                { key: "(0, 2)", value: "3" },
                { key: "(1, 3)", value: "1" },
                { key: "(2, 4)", value: "2" },
                { key: "(0, 3)", value: "7", state: "found" },
                { key: "(1, 4)", value: "7", state: "found" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "7", result: "3" },
            {
              kind: "calc",
              left: "13",
              op: "−",
              right: "7",
              result: "6",
              verdict: "match",
              verdictText: "memoized answer",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up interval DP",
      tagline: "Fill a table of every interval, shortest first - no recursion at all.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "prefix = running totals of stones",
        "dp = n × n zeros        # dp[i][i] = 0",
        "for i from n-1 down to 0:",
        "    for j from i+1 to n-1:",
        "        total = prefix[j+1] - prefix[i]",
        "        take_left  = total - stones[i] - dp[i+1][j]",
        "        take_right = total - stones[j] - dp[i][j-1]",
        "        dp[i][j] = max(take_left, take_right)",
        "return dp[0][n-1]",
      ],
      code: `def stone_game_vii(stones):
    n = len(stones)
    prefix = [0]
    for s in stones:
        prefix.append(prefix[-1] + s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            total = prefix[j + 1] - prefix[i]
            take_left = total - stones[i] - dp[i + 1][j]
            take_right = total - stones[j] - dp[i][j - 1]
            dp[i][j] = max(take_left, take_right)
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Prefix sums for O(1) totals",
          body:
            "`prefix[k]` is the sum of the first k stones: `[0, 5, 8, 9, 13, 15]`. Then `sum(i..j) = prefix[j+1] - prefix[i]` - one subtraction, used by every cell of the table we are about to fill.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "stones", values: [5, 3, 1, 4, 2] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 8, 9, 13, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
          ],
        },
        {
          title: "A table of intervals",
          body:
            "`dp[i][j]` is the best difference for the mover on `stones[i..j]`. The diagonal stays 0 - with one stone left a move scores nothing.\n\nFilling i from n-1 down and j upward guarantees `dp[i+1][j]` and `dp[i][j-1]` are ready when a cell needs them.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, "·", "·", "·", "·"],
                [1, "·", 0, "·", "·", "·"],
                [2, "·", "·", 0, "·", "·"],
                [3, "·", "·", "·", 0, "·"],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "rows = i, columns = j · dp[i][j] = best margin from stones[i..j]",
            },
          ],
        },
        {
          title: "Length 2: dp[0][1]",
          body:
            "Interval `[5,3]` totals 8. Taking 5 leaves 3, taking 3 leaves 5 - the opponent then faces a single stone worth 0, so these are final: `dp[0][1] = max(8-5-0, 8-3-0) = max(3, 5) = 5`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, 5, "·", "·", "·"],
                [1, "·", 0, "·", "·", "·"],
                [2, "·", "·", 0, "·", "·"],
                [3, "·", "·", "·", 0, "·"],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "1,2": "active", "1,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "max → dp[0][1] = 5",
            },
          ],
        },
        {
          title: "Finish length 2",
          body:
            "The same recipe fills the rest: `dp[1][2] = max(4-3, 4-1) = 3`, `dp[2][3] = max(5-1, 5-4) = 4`, `dp[3][4] = max(6-4, 6-2) = 4`.\n\nRead each entry as: from this interval, the player to move wins by this much.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, 5, "·", "·", "·"],
                [1, "·", 0, 3, "·", "·"],
                [2, "·", "·", 0, 4, "·"],
                [3, "·", "·", "·", 0, 4],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "3,4": "active", "4,4": "compare" },
            },
            { kind: "calc", label: "dp[2][3]", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "Length 3: dp[0][2]",
          body:
            "`[5,3,1]` totals 9. Taking 5: `9 - 5 - dp[1][2] = 4 - 3 = 1`. Taking 1: `9 - 1 - dp[0][1] = 8 - 5 = 3`. So `dp[0][2] = 3`.\n\nThe same sweep gives `dp[1][3] = max(8-3-4, 8-4-3) = 1` and `dp[2][4] = max(7-1-4, 7-2-4) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, 5, 3, "·", "·"],
                [1, "·", 0, 3, 1, "·"],
                [2, "·", "·", 0, 4, 2],
                [3, "·", "·", "·", 0, 4],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "1,3": "active", "2,3": "compare", "1,2": "compare", "2,4": "visited", "3,5": "visited" },
            },
            { kind: "calc", left: "9 − 5", op: "−", right: "3", result: "1" },
            {
              kind: "calc",
              left: "9 − 1",
              op: "−",
              right: "5",
              result: "3",
              verdict: "match",
              verdictText: "max → dp[0][2] = 3",
            },
          ],
        },
        {
          title: "Length 4: dp[0][3] and dp[1][4]",
          body:
            "`[5,3,1,4]` totals 13: `max(13-5-1, 13-4-3) = max(7, 6) = 7`.\n\n`[3,1,4,2]` totals 10: `max(10-3-2, 10-2-1) = max(5, 7) = 7`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, 5, 3, 7, "·"],
                [1, "·", 0, 3, 1, 7],
                [2, "·", "·", 0, 4, 2],
                [3, "·", "·", "·", 0, 4],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "2,5": "active", "3,5": "compare", "2,4": "compare", "1,4": "visited" },
            },
            { kind: "calc", left: "10 − 3", op: "−", right: "2", result: "5" },
            {
              kind: "calc",
              left: "10 − 2",
              op: "−",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "max → dp[1][4] = 7",
            },
          ],
        },
        {
          title: "Root: dp[0][4] = 6",
          body:
            "The whole row totals 15. Taking 5: `15 - 5 - dp[1][4] = 10 - 7 = 3`. Taking 2: `15 - 2 - dp[0][3] = 13 - 7 = 6`. So `dp[0][4] = 6`.\n\nEvery interval was filled once: O(n²) cells, O(n²) time.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why two rows suffice",
            text: "dp[i][j] reads dp[i+1][j] (the row below) and dp[i][j-1] (the same row, to the left). Keeping just those two rolling rows gives O(n) space - exactly what the reference solution does.",
          },
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", 0, 1, 2, 3, 4],
                [0, 0, 5, 3, 7, 6],
                [1, "·", 0, 3, 1, 7],
                [2, "·", "·", 0, 4, 2],
                [3, "·", "·", "·", 0, 4],
                [4, "·", "·", "·", "·", 0],
              ],
              states: { "1,5": "found" },
              caption: "dp[0][4] is the answer",
            },
            { kind: "calc", left: "15 − 5", op: "−", right: "7", result: "3" },
            {
              kind: "calc",
              left: "15 − 2",
              op: "−",
              right: "7",
              result: "6",
              verdict: "match",
              verdictText: "max → dp[0][4] = 6",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
