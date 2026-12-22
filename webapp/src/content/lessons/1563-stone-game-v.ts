import type { Lesson } from "../../lib/types";

export const stoneGameV: Lesson = {
  question: 1563,
  statement:
    "Several stones sit in a row with values `stoneValue`. In each round Alice splits the row into two non-empty rows, Bob discards the row with the larger sum, and Alice's score grows by the sum of the remaining row (on a tie Alice picks which row to discard). The game ends when one stone is left. Return the maximum score Alice can achieve.",
  example: {
    input: "stoneValue = [6,2,3,4,5,5]",
    output: "18",
    explanation:
      "Split 11 | 14: Alice scores 11 and keeps [6,2,3]. Then 6 | 5: she scores 5 and keeps [2,3]; finally 2 | 3: she scores 2. Total 11 + 5 + 2 = 18.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "recursion",
      name: "Plain recursion",
      tagline: "Try every split point, recurse on the row that survives, add the score.",
      time: "Exponential",
      space: "O(n) stack",
      pseudocode: [
        "def best(i, j):              # best score from row i..j",
        "    if i == j: return 0      # one stone: no split left",
        "    res = 0",
        "    for k in i .. j-1:        # split after k",
        "        left  = sum(i..k)",
        "        right = sum(k+1..j)",
        "        if left < right:   cand = left + best(i, k)",
        "        if left > right:   cand = right + best(k+1, j)",
        "        if left == right:  cand = left + max(best(i, k), best(k+1, j))",
        "        res = max(res, cand)",
        "    return res",
        "return best(0, n-1)",
      ],
      code: `def stone_game_v(stoneValue):
    def best(i, j):
        if i == j:
            return 0
        res = 0
        for k in range(i, j):
            left = sum(stoneValue[i:k + 1])
            right = sum(stoneValue[k + 1:j + 1])
            if left < right:
                gain = left + best(i, k)
            elif left > right:
                gain = right + best(k + 1, j)
            else:
                gain = left + max(best(i, k), best(k + 1, j))
            res = max(res, gain)
        return res
    return best(0, len(stoneValue) - 1)`,
      steps: [
        {
          title: "The whole row is one call",
          body:
            "`best(0, 5)` covers all six stones. A split after index `k` gives a left row `i..k` and a right row `k+1..j`: Bob throws away the bigger one, Alice scores the smaller one, and the game continues on the row that survives.\n\nSo each split offers a score plus a smaller subproblem - the perfect shape for recursion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              window: { from: 0, to: 5 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best", args: "i=0 · j=5", state: "active" }] },
          ],
        },
        {
          title: "The two sides of the split after 2",
          body:
            "Try `k = 2`: the left row is `[6, 2, 3]` and the right row is `[4, 5, 5]`. Add each side up before deciding anything.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 2, label: "left", tone: "accent" },
                { from: 3, to: 5, label: "right", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "6 + 2", op: "+", right: "3", result: "11" },
            { kind: "calc", label: "right", left: "4 + 5", op: "+", right: "5", result: "14" },
          ],
        },
        {
          title: "11 < 14 → keep the left row",
          body:
            "The right row is larger, so Bob discards it and Alice scores 11. The rest of this branch is `best(0, 2)`, so the branch returns `11 + best(0, 2)`.\n\nThe right half is crossed out - it plays no further part on this path.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "out", 4: "out", 5: "out" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=0 · j=2", state: "active" },
                { name: "best", args: "i=0 · j=5", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "score from this split", value: "11 + best(0, 2)" }] },
          ],
        },
        {
          title: "[6, 2, 3]: split 6 | 5",
          body:
            "Inside `best(0, 2)` try `k = 0`: left = 6, right = 2 + 3 = 5. This time the **left** row is bigger, so Alice scores 5 and continues on `[2, 3]`: `5 + best(1, 2)`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "out", 4: "out", 5: "out" },
              connectors: [{ from: 1, to: 2, label: "right", tone: "mint" }],
            },
            { kind: "calc", label: "right", left: "2", op: "+", right: "3", result: "5", verdictText: "6 > 5 → keep the right row" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=1 · j=2", state: "active" },
                { name: "best", args: "i=0 · j=2", state: "waiting" },
                { name: "best", args: "i=0 · j=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "[2, 3]: 2 < 3 → keep 2",
          body:
            "Inside `best(1, 2)` the only split is `k = 1`: left = 2, right = 3. The left row is smaller, so Alice scores 2 and continues on `[2]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "out", 1: "active", 2: "compare", 3: "out", 4: "out", 5: "out" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "branch", value: "2 + best(1, 1)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=1 · j=1", state: "active" },
                { name: "best", args: "i=1 · j=2", state: "waiting" },
                { name: "best", args: "i=0 · j=2", state: "waiting" },
                { name: "best", args: "i=0 · j=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: best(1, 1) = 0",
          body:
            "A row with a single stone cannot be split, so line 3 returns 0 immediately.\n\nNow `best(1, 2)` unwinds to `2 + 0 = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out", 5: "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=1 · j=1 → 0", state: "returning" },
                { name: "best", args: "i=1 · j=2", state: "waiting" },
                { name: "best", args: "i=0 · j=2", state: "waiting" },
                { name: "best", args: "i=0 · j=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 5 + 2 = 7, then 11 + 7 = 18",
          body:
            "`best(1, 2) = 2`, so the `k = 0` branch of `[6, 2, 3]` scores `5 + 2 = 7`. The other split of `[6, 2, 3]` (8 | 3) scores only 3, so `best(0, 2) = 7`.\n\nBack at the root: `11 + 7 = 18`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "2", result: "7" },
            { kind: "calc", left: "11", op: "+", right: "7", result: "18", verdict: "match", verdictText: "root branch k = 2" },
            {
              kind: "vars",
              items: [
                { name: "best(1, 2)", value: "2" },
                { name: "best(0, 2)", value: "7" },
                { name: "best(0, 5)", value: "18", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All five root splits",
          body:
            "The loop really tries every `k`. The five root branches score 6, 10, 18, 15 and 5 - `res` keeps the maximum, 18.\n\nThe problem is the repetition: overlapping rows are solved again and again on different branches, so the number of calls grows exponentially.",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Each extra stone can multiply the recursion by a constant factor. Memoizing the result for each (i, j) collapses the tree to O(n²) distinct states - that is the next approach.",
          },
          visual: [
            {
              kind: "hash",
              label: "root split after k → branch score",
              entries: [
                { key: "k = 0", value: "6" },
                { key: "k = 1", value: "10" },
                { key: "k = 2", value: "18", state: "found" },
                { key: "k = 3", value: "15" },
                { key: "k = 4", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "18" },
          ],
        },
      ],
    },
    {
      id: "memo",
      name: "Memoized recursion",
      tagline: "Same recursion, but each row [i..j] is solved once and cached.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "prefix = running sums of stoneValue",
        "@cache",
        "def best(i, j):",
        "    if i == j: return 0",
        "    res = 0",
        "    for k in i .. j-1:",
        "        left, right = prefix[k+1]-prefix[i], prefix[j+1]-prefix[k+1]",
        "        if left < right:   res = max(res, left + best(i, k))",
        "        if left > right:   res = max(res, right + best(k+1, j))",
        "        if left == right:  res = max(res, left + max(best(i, k), best(k+1, j)))",
        "    return res",
        "return best(0, n-1)",
      ],
      code: `from functools import cache
from itertools import accumulate

def stone_game_v(stoneValue):
    prefix = list(accumulate(stoneValue, initial=0))

    @cache
    def best(i, j):
        if i == j:
            return 0
        res = 0
        for k in range(i, j):
            left = prefix[k + 1] - prefix[i]
            right = prefix[j + 1] - prefix[k + 1]
            if left < right:
                res = max(res, left + best(i, k))
            elif left > right:
                res = max(res, right + best(k + 1, j))
            else:
                res = max(res, left + max(best(i, k), best(k + 1, j)))
        return res

    return best(0, len(stoneValue) - 1)`,
      steps: [
        {
          title: "Prefix sums: any row sum in O(1)",
          body:
            "`prefix[t]` is the sum of the first `t` stones: `[0, 6, 8, 11, 15, 20, 25]`. Then `sum(i..j) = prefix[j+1] - prefix[i]` - one subtraction instead of a loop over the row.\n\nFor example, the row `[1..4] = [2, 3, 4, 5]` sums to `20 - 6 = 14`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "out", 1: "active", 2: "active", 3: "active", 4: "active", 5: "out" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", label: "sum(1..4)", left: "20", op: "−", right: "6", result: "14", verdictText: "prefix[5] − prefix[1]" },
          ],
        },
        {
          title: "best(0, 5): the split after 2",
          body:
            "`left = prefix[3] - prefix[0] = 11 - 0 = 11` and `right = prefix[6] - prefix[3] = 25 - 11 = 14`.\n\nSame split as before, now in two subtractions.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              window: { from: 0, to: 5 },
              connectors: [
                { from: 0, to: 2, label: "left", tone: "accent" },
                { from: 3, to: 5, label: "right", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "11", op: "−", right: "0", result: "11" },
            { kind: "calc", label: "right", left: "25", op: "−", right: "11", result: "14" },
          ],
        },
        {
          title: "11 < 14 → recurse on [0, 2]",
          body:
            "Alice keeps the smaller row. The call `best(0, 2)` is made - the first time, so it will be computed and stored.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "out", 4: "out", 5: "out" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=0 · j=2", state: "active" },
                { name: "best", args: "i=0 · j=5", state: "waiting" },
              ],
            },
            { kind: "hash", label: "cache", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "best(0, 2): 6 vs 5",
          body:
            "Inside `[0..2]` try `k = 0`: `left = prefix[1] - prefix[0] = 6`, `right = prefix[3] - prefix[1] = 11 - 6 = 5`.\n\nThe left row is bigger, so Alice scores 5 and keeps `[1..2]`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "out", 4: "out", 5: "out" },
              connectors: [{ from: 1, to: 2, label: "right", tone: "mint" }],
            },
            { kind: "calc", label: "right", left: "11", op: "−", right: "6", result: "5", verdictText: "6 > 5 → keep the right row" },
          ],
        },
        {
          title: "best(1, 2): 2 < 3 → returns 2",
          body:
            "`left = 8 - 6 = 2`, `right = 11 - 8 = 3`. Alice scores 2 and keeps `[1]`, whose base case is 0: `2 + 0 = 2`.\n\nThe interval `(1, 2)` is now stored in the cache.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "out", 1: "active", 2: "compare", 3: "out", 4: "out", 5: "out" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "2 < 3 → keep the left row" },
            { kind: "hash", label: "cache", entries: [{ key: "(1, 2)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "best(0, 2) = max(5 + 2, 3) = 7",
          body:
            "The `k = 0` branch gives `5 + best(1, 2) = 7`; the `k = 1` branch gives `3 + best(2, 2) = 3`. The maximum is 7.\n\n`(0, 2)` is cached as 7 - if another split ever needs this row, it is answered instantly.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdict: "match", verdictText: "beats 3" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(0, 2)", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 11 + 7 = 18",
          body:
            "With `best(0, 2)` known, the root branch finishes: `11 + 7 = 18`. It is stored as `(0, 5) → 18` and returned.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "calc", left: "11", op: "+", right: "7", result: "18", verdict: "match" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(0, 2)", value: "7" },
                { key: "(0, 5)", value: "18", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Why the cache matters",
          body:
            "Every distinct interval `(i, j)` is computed once and then reused. Even in this tiny example `(0, 0)` is requested by three different splits and solved once.\n\nThere are only O(n²) intervals, and each one does O(n) split work - O(n³) time, O(n²) space. Without the cache the same intervals are recomputed along every path, which is exponential.\n\nThe answer is 18.",
          pseudoLine: 2,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "State = (i, j)",
            text: "The score of a row depends only on its two endpoints, never on how we arrived there - that is exactly what makes caching correct.",
          },
          visual: [
            {
              kind: "hash",
              label: "final cache",
              entries: [
                { key: "(0, 0)", value: "0 · asked 3×, solved once", state: "muted" },
                { key: "(0, 1)", value: "2" },
                { key: "(1, 2)", value: "2" },
                { key: "(0, 2)", value: "7" },
                { key: "(4, 5)", value: "5" },
                { key: "(0, 5)", value: "18", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "18", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill dp by increasing row length - every split of [i..j] only needs shorter rows.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "prefix[t] = sum of the first t stones",
        "dp[i][j] = best score from row i..j   (dp[i][i] = 0)",
        "for length in 2 .. n:",
        "    for i in 0 .. n - length:",
        "        j = i + length - 1",
        "        for k in i .. j-1:",
        "            left, right = sum(i..k), sum(k+1..j)",
        "            if left < right:   cand = left + dp[i][k]",
        "            elif left > right: cand = right + dp[k+1][j]",
        "            else:              cand = left + max(dp[i][k], dp[k+1][j])",
        "            dp[i][j] = max(dp[i][j], cand)",
        "return dp[0][n-1]",
      ],
      code: `def stone_game_v(stoneValue):
    n = len(stoneValue)
    prefix = [0]
    for v in stoneValue:
        prefix.append(prefix[-1] + v)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            for k in range(i, j):
                left = prefix[k + 1] - prefix[i]
                right = prefix[j + 1] - prefix[k + 1]
                if left < right:
                    dp[i][j] = max(dp[i][j], left + dp[i][k])
                elif left > right:
                    dp[i][j] = max(dp[i][j], right + dp[k + 1][j])
                else:
                    dp[i][j] = max(dp[i][j], left + max(dp[i][k], dp[k + 1][j]))
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Base cases on the diagonal",
          body:
            "`dp[i][j]` is the best score from row `i..j`. A row of one stone has nothing to split, so `dp[i][i] = 0` for every `i`.\n\nEverything else starts at 0 and is filled in by increasing row length.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "·", "·", "·", "·", "·"],
                ["·", 0, "·", "·", "·", "·"],
                ["·", "·", 0, "·", "·", "·"],
                ["·", "·", "·", 0, "·", "·"],
                ["·", "·", "·", "·", 0, "·"],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: {
                "0,0": "found",
                "1,1": "found",
                "2,2": "found",
                "3,3": "found",
                "4,4": "found",
                "5,5": "found",
              },
              caption: "row i, column j",
            },
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              caption: "n = 6 · lengths 2 .. 6 to fill",
            },
          ],
        },
        {
          title: "length 2: dp[0][1] = 2",
          body:
            "The only split of `[0..1]` is `k = 0`: left = 6, right = 2. The left row is bigger, so Alice scores 2 and keeps `[1]`: `2 + dp[1][1] = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "6 > 2 → score 2 + dp[1][1]" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 2, "·", "·", "·", "·"],
                ["·", 0, "·", "·", "·", "·"],
                ["·", "·", 0, "·", "·", "·"],
                ["·", "·", "·", 0, "·", "·"],
                ["·", "·", "·", "·", 0, "·"],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "0,1": "found", "0,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "length 2: dp[1][2] = 2",
          body:
            "Row `[1..2] = [2, 3]`, split `k = 1`: left = 2, right = 3. Now the right row is bigger, so Alice scores 2: `2 + dp[1][1] = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "2 < 3 → score 2 + dp[1][1]" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 2, "·", "·", "·", "·"],
                ["·", 0, 2, "·", "·", "·"],
                ["·", "·", 0, "·", "·", "·"],
                ["·", "·", "·", 0, "·", "·"],
                ["·", "·", "·", "·", 0, "·"],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "1,2": "found", "1,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "length 3: dp[0][2], k = 0",
          body:
            "Row `[0..2] = [6, 2, 3]`, first split `k = 0`: left = 6, right = 5. Alice keeps the right row and scores 5: `5 + dp[1][2] = 5 + 2 = 7`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdictText: "candidate 7" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 2, 7, "·", "·", "·"],
                ["·", 0, 2, "·", "·", "·"],
                ["·", "·", 0, "·", "·", "·"],
                ["·", "·", "·", 0, "·", "·"],
                ["·", "·", "·", "·", 0, "·"],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "0,2": "found", "0,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "dp[0][2], k = 1: 3 is smaller",
          body:
            "The second split `k = 1`: left = 6 + 2 = 8, right = 3. Alice scores 3: `3 + dp[2][2] = 3`.\n\n`max(7, 3) = 7`, so the cell keeps 7.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stoneValue",
              values: [6, 2, 3, 4, 5, 5],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3", verdictText: "3 < 7 → no change" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 2, 7, "·", "·", "·"],
                ["·", 0, 2, "·", "·", "·"],
                ["·", "·", 0, "·", "·", "·"],
                ["·", "·", "·", 0, "·", "·"],
                ["·", "·", "·", "·", 0, "·"],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "0,2": "active", "0,0": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Shorter lengths are done",
          body:
            "The loops repeat for every length and start: by the time length 6 is reached, every row of length at most 5 has its best score stored.\n\nEach cell depends only on cells with a **smaller length**, which is why this order works.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp after lengths 2 .. 5",
              rows: [
                [0, 2, 7, 10, 13, "·"],
                ["·", 0, 2, 4, 7, 13],
                ["·", "·", 0, 3, 5, 10],
                ["·", "·", "·", 0, 4, 5],
                ["·", "·", "·", "·", 0, 5],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "0,4": "visited", "1,5": "visited", "2,5": "visited" },
            },
          ],
        },
        {
          title: "The last cell: dp[0][5]",
          body:
            "Length 6, start 0 - the whole row. Split `k = 2`: left = 11, right = 14, so Alice scores 11 and keeps `[0..2]`: `11 + dp[0][2] = 11 + 7 = 18`.\n\nThe five splits score 6, 10, 18, 15 and 5; the maximum is 18.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "11", op: "+", right: "7", result: "18", verdict: "match", verdictText: "split k = 2 scores best" },
            {
              kind: "hash",
              label: "root split after k → branch score",
              entries: [
                { key: "k = 0", value: "6" },
                { key: "k = 1", value: "10" },
                { key: "k = 2", value: "18", state: "found" },
                { key: "k = 3", value: "15" },
                { key: "k = 4", value: "5" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 2, 7, 10, 13, 18],
                ["·", 0, 2, 4, 7, 13],
                ["·", "·", 0, 3, 5, 10],
                ["·", "·", "·", 0, 4, 5],
                ["·", "·", "·", "·", 0, 5],
                ["·", "·", "·", "·", "·", 0],
              ],
              states: { "0,5": "found" },
            },
          ],
        },
        {
          title: "Return 18",
          body:
            "`dp[0][5] = 18` is the answer. There are O(n²) cells and each tries O(n) splits - O(n³) time, O(n²) space.\n\nWith a monotone split pointer the inner loop can be narrowed further, bringing the best known solution down to O(n²).",
          pseudoLine: 12,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "18", sub: "O(n³) time · O(n²) space" }],
        },
      ],
    },
  ],
};
