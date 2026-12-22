import type { Lesson } from "../../lib/types";

export const new21Game: Lesson = {
  question: 837,
  statement:
    "Alice starts with 0 points and keeps drawing a card uniformly from 1 to `maxPts` while her score is below `k`. She stops as soon as her score reaches `k` or more. Return the probability that her final score is `n` or less.",
  example: {
    input: "n = 10, k = 1, maxPts = 10",
    output: "1.00000",
    explanation:
      "k = 1 means she draws exactly one card, and every card 1..10 is at most n = 10, so she always finishes at 10 or less. (With n = 6 the same single draw wins only on cards 1..6: 6/10 = 0.60000.)",
  },
  tags: ["Math", "Dynamic Programming", "Sliding Window", "Probability and Statistics"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Follow every possible draw sequence and average the outcomes at each score.",
      time: "O(maxPtsᵏ) worst case",
      space: "O(k) call stack",
      pseudocode: [
        "define play(score):",
        "    if score >= k:",
        "        return 1.0 if score <= n else 0.0",
        "    total = 0",
        "    for draw in 1..maxPts:",
        "        total += play(score + draw)",
        "    return total / maxPts",
        "return play(0)",
      ],
      code: `def new21_game(n, k, maxPts):
    def play(score):
        if score >= k:
            return 1.0 if score <= n else 0.0
        total = 0.0
        for draw in range(1, maxPts + 1):
            total += play(score + draw)
        return total / maxPts
    return play(0)`,
      steps: [
        {
          title: "Start at score 0",
          body:
            "Alice begins at `score = 0`. The first thing `play` does is check whether the game is already over: is `score >= k`?\n\nWith `k = 1`, `0 >= 1` is false - she has to draw a card.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "play(0)", args: "score = 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "k", value: "1" },
                { name: "maxPts", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Ten equally likely draws",
          body:
            "Since 0 < k, the loop asks for every card `draw = 1..maxPts`. Each is equally likely, so each child will contribute with weight `1/10`.\n\nThe child scores are `0 + draw` - the values 1 through 10.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "draws",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              caption: "each card has probability 1/10",
            },
            {
              kind: "vars",
              items: [
                { name: "maxPts", value: "10" },
                { name: "weight each", value: "0.1" },
              ],
            },
          ],
        },
        {
          title: "First child: 0 + 1 = 1",
          body:
            "Take the first draw, `draw = 1`, and compute the child score before doing anything else: `0 + 1 = 1`.\n\nThe recursive call `play(1)` still has to run - nothing is decided yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "draws",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "draw", index: 0 }],
            },
            { kind: "calc", label: "child score", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "play(1): 1 ≥ k and 1 ≤ n",
          body:
            "Inside `play(1)`: `1 >= 1` is true, so the game is over. The score also satisfies `1 <= n = 10`, so this branch returns `1.0` - a win.\n\nThe base case is checked before any further drawing, which is exactly what stops the recursion.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(1)", args: "score = 1 ≥ k", state: "returning" },
                { name: "play(0)", args: "waiting for draw 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 >= 1", value: "True" },
                { name: "1 <= 10", value: "True" },
                { name: "return", value: "1.0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All ten children return 1.0",
          body:
            "Every draw lands on a score in 1..10. All of them are `>= k = 1` and all are `<= n = 10`, so each of the ten branches returns `1.0`.\n\n`total` therefore accumulates `10 × 1.0 = 10.0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "scores reached",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            { kind: "calc", label: "total", left: "10", op: "×", right: "1.0", result: "10.0" },
          ],
          note: {
            kind: "tip",
            title: "This input is the lucky case",
            text: "k = 1 means one draw decides everything. For larger k the tree is much deeper: every non-terminal state expands maxPts more calls.",
          },
        },
        {
          title: "Average: 10 / 10 = 1.0",
          body:
            "Return `total / maxPts = 10 / 10 = 1.0`: with k = 1 and n = 10 she is guaranteed to finish at 10 or less.\n\nThe recursion is correct, but it pays for it - the same score is recomputed from many different paths.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "10.0",
              op: "÷",
              right: "10",
              result: "1.0",
              verdict: "match",
              verdictText: "n = 10, k = 1",
            },
            {
              kind: "answer",
              label: "return",
              value: "1.00000",
              sub: "n = 6 gives 0.60000: only 6 of the 10 cards are ≤ 6",
            },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same recurrence, but each score's probability is stored after its first computation.",
      time: "O(k · maxPts)",
      space: "O(k)",
      pseudocode: [
        "memo = {}",
        "define play(score):",
        "    if score >= k: return 1.0 if score <= n else 0.0",
        "    if score in memo: return memo[score]",
        "    total = 0",
        "    for draw in 1..maxPts:",
        "        total += play(score + draw)",
        "    memo[score] = total / maxPts",
        "    return memo[score]",
        "return play(0)",
      ],
      code: `def new21_game(n, k, maxPts):
    memo = {}
    def play(score):
        if score >= k:
            return 1.0 if score <= n else 0.0
        if score in memo:
            return memo[score]
        total = 0.0
        for draw in range(1, maxPts + 1):
            total += play(score + draw)
        memo[score] = total / maxPts
        return memo[score]
    return play(0)`,
      steps: [
        {
          title: "A richer example, plus memory",
          body:
            "n = 10, k = 1 was too small to see any repeated work. Use the other canonical example: `n = 21, k = 17, maxPts = 10`.\n\nThe only new ingredient is `memo`, empty at the start. It will map each score to its already-computed probability.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "21" },
                { name: "k", value: "17" },
                { name: "maxPts", value: "10" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "The first chain runs to 16",
          body:
            "`play(0)` starts with draw 1, so it calls `play(1)`, which calls `play(2)`, and so on. This head-first descent continues until the first score that is terminal.\n\nWith `k = 17` that is `play(16)`: `16 < 17`, so it is the deepest state that still has to draw.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(16)", args: "score = 16 < 17", state: "active" },
                { name: "play(15)", args: "waiting on draw 1", state: "waiting" },
                { name: "play(…)", args: "…", state: "waiting" },
                { name: "play(1)", args: "waiting on draw 1", state: "waiting" },
                { name: "play(0)", args: "waiting on draw 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "play(16) asks for 17..26",
          body:
            "`16 < k` and 16 is not in `memo`, so the loop runs: the children are `16 + 1` through `16 + 10`, i.e. the scores 17 to 26.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "children of play(16)",
              values: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
              pointers: [{ name: "16 + draw", index: 0 }],
            },
            { kind: "calc", label: "last child", left: "16", op: "+", right: "10", result: "26" },
          ],
        },
        {
          title: "Base values: five 1.0, five 0.0",
          body:
            "Every child is `>= 17 = k`, so each one is terminal. Whether it is a win depends only on `score <= n = 21`:\n\nscores 17..21 return `1.0`, scores 22..26 return `0.0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "play(child)",
              values: ["17: 1.0", "18: 1.0", "19: 1.0", "20: 1.0", "21: 1.0", "22: 0.0", "23: 0.0", "24: 0.0", "25: 0.0", "26: 0.0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out" },
            },
          ],
        },
        {
          title: "Sum 5.0 → memo[16] = 0.5",
          body:
            "Add the ten children: `5 × 1.0 + 5 × 0.0 = 5.0`. Then `play(16) = 5.0 / 10 = 0.5`, and that value is written into `memo` before returning.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5.0", op: "÷", right: "10", result: "0.5" },
            { kind: "hash", label: "memo", entries: [{ key: "16", value: "0.5", state: "new" }] },
          ],
        },
        {
          title: "Back in play(15): a memo hit",
          body:
            "The call `play(15)` resumes its own loop. Its first child is `play(16)` again - but this time `16 in memo` is true, so it returns 0.5 immediately instead of expanding ten more calls.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "16", value: "0.5", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "lookup 16", value: "hit" },
                { name: "work done", value: "0 new calls" },
              ],
            },
          ],
        },
        {
          title: "Add the rest of 15's children",
          body:
            "The remaining children are 17..25: five base wins (17..21) and four base losses (22..25).\n\n`0.5 + 5.0 = 5.5` - the cached child plus the five wins.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "children of play(15)",
              values: ["16: 0.5", "17: 1.0", "18: 1.0", "19: 1.0", "20: 1.0", "21: 1.0", "22: 0.0", "23: 0.0", "24: 0.0", "25: 0.0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "out", 7: "out", 8: "out", 9: "out" },
            },
            { kind: "calc", left: "0.5", op: "+", right: "5.0", result: "5.5" },
          ],
        },
        {
          title: "memo[15] = 5.5 / 10 = 0.55",
          body: "Divide by `maxPts` and store: `memo[15] = 0.55`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5.5", op: "÷", right: "10", result: "0.55" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "15", value: "0.55", state: "new" },
                { key: "16", value: "0.5" },
              ],
            },
          ],
        },
        {
          title: "memo[14] = 6.05 / 10 = 0.605",
          body:
            "Unwinding continues the same way: the children of 14 are 15..24, so the sum is `0.55 + 0.5 + 5.0 + 0.0 = 6.05`.\n\n`6.05 / 10 = 0.605`, stored for later.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "6.05", op: "÷", right: "10", result: "0.605" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "14", value: "0.605", state: "new" },
                { key: "15", value: "0.55" },
                { key: "16", value: "0.5" },
              ],
            },
          ],
        },
        {
          title: "Return play(0) = 0.73278",
          body:
            "The unwinding reaches `play(0)`, whose value is the answer. Without memory this tree would blow up exponentially; with memory each of the 17 states 0..16 is solved exactly once, doing 10 additions each - `17 × 10 = 170` operations.\n\nThat is `O(k · maxPts)`, but the inner loop is still there. The next approach removes it.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo (17 states filled)",
              entries: [
                { key: "16", value: "0.5" },
                { key: "15", value: "0.55" },
                { key: "14", value: "0.605" },
                { key: "…", value: "…" },
                { key: "0", value: "0.73278", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "0.73278",
              sub: "n = 21, k = 17, maxPts = 10",
            },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding-window probability",
      tagline: "Fill dp from right to left while a running sum replaces the whole inner loop.",
      time: "O(n + maxPts)",
      space: "O(n + maxPts)",
      pseudocode: [
        "dp = [0] * (n + maxPts + 1)",
        "for x in k..n+maxPts: dp[x] = 1.0 if x <= n else 0.0",
        "window = dp[k] + dp[k+1] + ... + dp[k+maxPts-1]",
        "for x from k-1 down to 0:",
        "    dp[x] = window / maxPts",
        "    window += dp[x] - dp[x + maxPts]",
        "return dp[0]",
      ],
      code: `def new21_game(n, k, maxPts):
    dp = [0.0] * (n + maxPts + 1)
    for x in range(k, n + maxPts + 1):
        dp[x] = 1.0 if x <= n else 0.0
    window = sum(dp[k:k + maxPts])
    for x in range(k - 1, -1, -1):
        dp[x] = window / maxPts
        window += dp[x] - dp[x + maxPts]
    return dp[0]`,
      steps: [
        {
          title: "Base cases: scores ≥ k",
          body:
            "`dp[x]` is the probability that the final score is at most `n`, given that we are at score `x`. If `x >= k` the game is already over, so `dp[x]` is simply `1.0` when `x <= n` and `0.0` otherwise.\n\nFor `k = 17, n = 21`: indices 17..21 are 1.0, indices 22..26 are 0.0. Why up to 26? The largest draw from 16 is 10, and 16 + 10 = 26.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              caption: "indices 0..26 · values above 21 are 0.0",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "17" },
                { name: "n", value: "21" },
                { name: "maxPts", value: "10" },
              ],
            },
          ],
        },
        {
          title: "First window: dp[17..26]",
          body:
            "For `x = 16` the recurrence needs `dp[17] + dp[18] + ... + dp[26]`. Add them: five 1.0s plus five 0.0s.\n\n`window = 5.0`. This sum is exactly the inner loop of the memoized version, kept up to date instead of recomputed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              window: { from: 17, to: 26 },
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "5.0", state: "active" },
                { name: "from 17..21", value: "5 × 1.0" },
                { name: "from 22..26", value: "5 × 0.0" },
              ],
            },
          ],
        },
        {
          title: "dp[16] = 5.0 / 10 = 0.5",
          body:
            "The recurrence is `dp[x] = window / maxPts` - the average over all ten possible draws. For `x = 16`: `5.0 / 10 = 0.5`, and it is stored in `dp[16]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 16: "active", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              window: { from: 17, to: 26 },
            },
            { kind: "calc", left: "5.0", op: "÷", right: "10", result: "0.5" },
          ],
        },
        {
          title: "Slide: add 0.5, drop 0.0",
          body:
            "For `x = 15` the window must become `dp[16..25]`. Slide it one position: add the value just computed, `dp[16] = 0.5`, and remove `dp[26] = 0.0`.\n\n`5.0 + 0.5 - 0.0 = 5.5` - two operations instead of ten additions.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 16: "active", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "compare" },
              window: { from: 16, to: 25 },
            },
            { kind: "calc", left: "5.0", op: "+", right: "0.5", result: "5.5" },
            { kind: "vars", items: [{ name: "dropped dp[26]", value: "0.0", state: "muted" }] },
          ],
        },
        {
          title: "dp[15] = 5.5 / 10 = 0.55",
          body: "Same recurrence with the updated window: `5.5 / 10 = 0.55`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0.55", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 15: "active", 16: "visited", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              window: { from: 16, to: 25 },
            },
            { kind: "calc", left: "5.5", op: "÷", right: "10", result: "0.55" },
          ],
        },
        {
          title: "Slide again: 5.5 + 0.55 = 6.05",
          body:
            "Window for `x = 14` is `dp[15..24]`: add `dp[15] = 0.55` and drop `dp[25] = 0.0`.\n\n`5.5 + 0.55 = 6.05`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5.5", op: "+", right: "0.55", result: "6.05" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0.55", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 15: "active", 16: "visited", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "compare", 26: "out" },
              window: { from: 15, to: 24 },
            },
          ],
        },
        {
          title: "dp[14] = 6.05 / 10 = 0.605",
          body: "`6.05 / 10 = 0.605`. The loop repeats this pair - divide, then slide - for x = 13, 12, ... down to 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0.605", "0.55", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 14: "active", 15: "visited", 16: "visited", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              window: { from: 15, to: 24 },
            },
            { kind: "calc", left: "6.05", op: "÷", right: "10", result: "0.605" },
          ],
        },
        {
          title: "…the loop reaches x = 10",
          body:
            "After repeating the same two lines, the table holds dp[10..16]: `0.78578, 0.80525, 0.73205, 0.6655, 0.605, 0.55, 0.5`.\n\nThe window is now `dp[11..20]`, summing to `7.8578`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "dp[10..16]",
              entries: [
                { key: "10", value: "0.78578" },
                { key: "11", value: "0.80525" },
                { key: "12", value: "0.73205" },
                { key: "13", value: "0.6655" },
                { key: "14", value: "0.605" },
                { key: "15", value: "0.55" },
                { key: "16", value: "0.5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "window dp[11..20]", value: "7.8578", state: "active" },
                { name: "dp[10]", value: "0.78578" },
              ],
            },
          ],
        },
        {
          title: "When a 1.0 leaves the window",
          body:
            "For `x = 9`: slide by adding `dp[10] = 0.78578` and removing `dp[20] = 1.0`.\n\n`7.8578 + 0.78578 = 8.64358`, then `8.64358 - 1.0 = 7.64358`. The drop matters now - earlier the leaving values were all 0.0. `dp[9] = 7.64358 / 10 = 0.76436`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "7.8578", op: "+", right: "0.78578", result: "8.64358" },
            { kind: "calc", left: "8.64358", op: "−", right: "1.0", result: "7.64358", verdictText: "dp[20] leaves the window" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0.76436", "0.78578", "0.80525", "0.73205", "0.6655", "0.605", "0.55", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 9: "active", 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "visited", 15: "visited", 16: "visited", 17: "found", 18: "found", 19: "found", 20: "compare", 21: "found", 22: "out", 23: "out", 24: "out", 25: "out", 26: "out" },
              window: { from: 10, to: 19 },
            },
          ],
        },
        {
          title: "Return dp[0] = 0.73278",
          body:
            "At `x = 0` the window is `dp[1..10]`, summing to `7.32778`. Divide once more: `7.32778 / 10 = 0.73278` - the probability that Alice finishes with 21 or less.\n\nEvery state was computed once and each slide costs two operations, so the whole algorithm is linear.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp (complete)",
              values: ["0.73278", "0.73937", "0.7387", "0.73205", "0.7205", "0.705", "0.68636", "0.71487", "0.74079", "0.76436", "0.78578", "0.80525", "0.73205", "0.6655", "0.605", "0.55", "0.5", "1", "1", "1", "1", "1", "0", "0", "0", "0", "0"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" },
              window: { from: 1, to: 10 },
            },
            {
              kind: "calc",
              left: "7.32778",
              op: "÷",
              right: "10",
              result: "0.73278",
              verdict: "match",
              verdictText: "n = 21, k = 17",
            },
            {
              kind: "answer",
              label: "return",
              value: "0.73278",
              sub: "O(n + maxPts) time · O(n + maxPts) space",
            },
          ],
        },
      ],
    },
  ],
};
