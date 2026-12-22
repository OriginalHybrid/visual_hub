import type { Lesson } from "../../lib/types";

export const minimumCostToMergeStones: Lesson = {
  question: 1000,
  statement:
    "You are given `n` piles of stones and an integer `k`. In one move you merge exactly `k` consecutive piles into one pile, paying the total weight of the merged piles. Return the minimum total cost to merge everything into one pile, or `-1` if it is impossible.",
  example: {
    input: "stones = [3, 2, 4, 1], k = 2",
    output: "20",
    explanation: "Merge 3+2 = 5 → [5,4,1], then 4+1 = 5 → [5,5], then 5+5 = 10. Total = 5 + 5 + 10 = 20.",
  },
  tags: ["Array", "Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-merge",
      name: "Brute force",
      tagline: "Try every k-pile window, recurse on the remaining piles and keep the cheapest branch.",
      time: "Exponential",
      space: "O(n)",
      pseudocode: [
        "if (n - 1) % (k - 1) != 0: return -1",
        "def search(piles):",
        "    if len(piles) < k: return 0",
        "    best = inf",
        "    for i in 0 .. len(piles)-k:",
        "        merged = sum(piles[i:i+k])",
        "        cost = merged + search(piles[:i] + [merged] + piles[i+k:])",
        "        best = min(best, cost)",
        "    return best",
        "return search(stones)",
      ],
      code: `def merge_stones(stones, k):
    if (len(stones) - 1) % (k - 1):
        return -1
    def search(piles):
        if len(piles) < k:
            return 0
        best = float("inf")
        for i in range(len(piles) - k + 1):
            merged = sum(piles[i:i + k])
            rest = piles[:i] + [merged] + piles[i + k:]
            cost = merged + search(rest)
            best = min(best, cost)
        return best
    return search(stones)`,
      steps: [
        {
          title: "Feasibility: (n − 1) mod (k − 1)",
          body:
            "Every merge replaces `k` piles with 1, so the pile count drops by exactly `k − 1`. Going from `n = 4` piles down to 1 requires `(4 − 1)` to be divisible by `(2 − 1)`.\n\n`3 mod 1 = 0` - this instance is solvable, so the search may run.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stones", values: [3, 2, 4, 1] },
            {
              kind: "calc",
              label: "(n − 1) mod (k − 1)",
              left: "3",
              op: "mod",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 → feasible",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Merge the first window: 3 + 2",
          body:
            "`search([3,2,4,1])` tries every k-sized window. At `i = 0` the piles are 3 and 2: merging them costs `3 + 2 = 5` and leaves one pile of 5.\n\nThe branch then recurses on `[5,4,1]`, so its total will be `5 + search([5,4,1])`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [3, 2, 4, 1],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Inside [5,4,1]: 5 + 4 = 9",
          body:
            "The recursive call receives `[5,4,1]`. Its first window merges 5 and 4 into 9, leaving `[9,1]` - and that pair merges for `9 + 1 = 10`.\n\nSo this sub-branch costs `9 + 10 = 19`. No comparison yet, just the number.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 4, 1],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "The other window wins: 15 < 19",
          body:
            "The second window of `[5,4,1]` merges 4 and 1 for 5, leaving `[5,5]`, which merges for 10 - sub-branch `5 + 10 = 15`.\n\n`min(19, 15) = 15`, so `search([5,4,1]) = 15` and the first root branch is `5 + 15 = 20`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [5, 4, 1],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "10",
              result: "15",
              verdict: "too-small",
              verdictText: "15 < 19 · new best",
            },
            { kind: "vars", items: [{ name: "branch", value: "5 + 15 = 20" }] },
          ],
        },
        {
          title: "Root window i = 1: 2 + 4 = 6",
          body:
            "Back at the top level, the next first merge is 2 and 4: cost 6, leaving `[3,6,1]`.\n\nThat subproblem prefers `6 + 1 = 7` (then `3 + 7 = 10`), so its best is 17 and the branch is `6 + 17 = 23` - worse than 20.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [3, 2, 4, 1],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "17",
              result: "23",
              verdict: "too-big",
              verdictText: "23 > 20 · keep 20",
            },
          ],
        },
        {
          title: "Root window i = 2: 4 + 1 = 5",
          body:
            "Last window: 4 and 1 merge for 5, leaving `[3,2,5]`. Its best sub-branch is `3 + 2 = 5` then `5 + 5 = 10`, so `5 + 10 = 15` and the branch is `5 + 15 = 20`.\n\nA tie - the answer stays 20.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [3, 2, 4, 1],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "15",
              result: "20",
              verdict: "match",
              verdictText: "ties the best",
            },
          ],
        },
        {
          title: "Minimum over branches: 20",
          body:
            "The three first merges lead to 20, 23 and 20 - the minimum is 20.\n\nThe recursion is correct but solves `[5,5]`, `[9,1]` and friends again and again. The next approach caches exactly those sub-ranges.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "branch i=0", value: "20", state: "found" },
                { name: "branch i=1", value: "23", state: "muted" },
                { name: "branch i=2", value: "20", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "20", sub: "5 + 5 + 10" },
          ],
        },
      ],
    },
    {
      id: "memoized-ranges",
      name: "Memoized ranges",
      tagline: "Same recursion, but every range [i..j] is solved once and cached in a dictionary.",
      time: "O(n³/k)",
      space: "O(n²)",
      pseudocode: [
        "if (n - 1) % (k - 1) != 0: return -1",
        "prefix[i] = sum of stones[:i]",
        "memo = {}",
        "def solve(i, j):",
        "    if i == j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    best = inf",
        "    for m in i .. j-1 step k-1:",
        "        best = min(best, solve(i, m) + solve(m+1, j))",
        "    if (j - i) % (k - 1) == 0:",
        "        best += prefix[j+1] - prefix[i]",
        "    memo[(i, j)] = best",
        "    return best",
        "return solve(0, n-1)",
      ],
      code: `def merge_stones(stones, k):
    n = len(stones)
    if (n - 1) % (k - 1):
        return -1
    prefix = [0]
    for x in stones:
        prefix.append(prefix[-1] + x)
    memo = {}
    def solve(i, j):
        if i == j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        best = float("inf")
        for m in range(i, j, k - 1):
            best = min(best, solve(i, m) + solve(m + 1, j))
        if (j - i) % (k - 1) == 0:
            best += prefix[j + 1] - prefix[i]
        memo[(i, j)] = best
        return best
    return solve(0, n - 1)`,
      steps: [
        {
          title: "Prefix sums + a memo",
          body:
            "`prefix[i]` is the sum of the first i stones: `[0, 3, 5, 9, 10]`. Any segment weight is then one subtraction: `prefix[j+1] − prefix[i]`.\n\n`memo` caches `solve(i, j)` so each range is computed once. It starts empty.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "stones", values: [3, 2, 4, 1] },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "prefix[0]", value: "0" },
                { key: "prefix[1]", value: "3" },
                { key: "prefix[2]", value: "5" },
                { key: "prefix[3]", value: "9" },
                { key: "prefix[4]", value: "10" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing solved yet" },
          ],
        },
        {
          title: "solve(0,3) · first split m = 0",
          body:
            "The last merge of `[0..3]` joins a left range `[i..m]` and a right range `[m+1..j]`; `m` steps by `k − 1 = 1` so both sides stay mergeable.\n\nAt `m = 0` the left side is just pile 0 (cost 0) and the right side is `[1..3]`, which must be solved first.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [3, 2, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "m", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 3)", args: "right half", state: "active" },
                { name: "solve(0, 3)", args: "m = 0 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve(2,3) = 0 + 5 = 5",
          body:
            "The deepest range is `[2..3]` - stones 4 and 1. Its only split is `m = 2`, and both halves are single piles worth 0.\n\nThe range is fully mergeable, so its weight is paid: `prefix[4] − prefix[2] = 10 − 5 = 5`. Store `memo[(2,3)] = 0 + 5 = 5`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [3, 2, 4, 1],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 3)", value: "5", state: "new" }] },
          ],
        },
        {
          title: "solve(1,3): 5 vs 6 → keep 5",
          body:
            "Now `[1..3]` tries both splits. `m = 1` gives `solve(1,1) + solve(2,3) = 0 + 5`. `m = 2` gives `solve(1,2) + solve(3,3) = 6 + 0`, because `[1..2]` alone costs `2 + 4 = 6`.\n\n`5 < 6`, so the best split sum is 5.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [3, 2, 4, 1],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "m = 1", left: "0", op: "+", right: "5", result: "5" },
            { kind: "calc", label: "m = 2", left: "6", op: "+", right: "0", result: "6" },
          ],
        },
        {
          title: "solve(1,3) = 5 + 7 = 12",
          body:
            "`[1..3]` is fully mergeable too, so the last merge adds its weight: `prefix[4] − prefix[1] = 10 − 3 = 7`.\n\nBest split 5 plus 7 → `memo[(1,3)] = 12`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "7", result: "12" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 3)", value: "5" },
                { key: "(1, 2)", value: "6" },
                { key: "(1, 3)", value: "12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root m = 1: 5 + 5 = 10",
          body:
            "Back at the root. `m = 1` splits into `[0..1]`, which costs `3 + 2 = 5`, and `[2..3]`, cached as 5.\n\nSplit sum `5 + 5 = 10` - better than m = 0's `0 + 12 = 12`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [3, 2, 4, 1],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [
                { from: 0, to: 1, label: "5", tone: "amber" },
                { from: 2, to: 3, label: "5", tone: "amber" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "5", state: "new" },
                { key: "(2, 3)", value: "5", state: "found" },
                { key: "(1, 3)", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Pay the final merge: 10 + 10 = 20",
          body:
            "The whole array is fully mergeable, so the last merge costs `prefix[4] − prefix[0] = 10` on top of the best split: `10 + 10 = 20`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "10",
              result: "20",
              verdict: "match",
              verdictText: "memo[(0,3)] = 20",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 1)", value: "5" },
                { key: "(1, 3)", value: "12" },
                { key: "(0, 3)", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "m = 2 is worse: 14 + 10 = 24",
          body:
            "The last split is `solve(0,2) + solve(3,3) = 14 + 0 = 14`; after the final merge that is `14 + 10 = 24`, so the minimum stays 20.\n\nEvery range was solved once: O(n²) states × O(n/k) splits each.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "14",
              op: "+",
              right: "10",
              result: "24",
              verdict: "too-big",
              verdictText: "24 > 20 · keep 20",
            },
          ],
        },
        {
          title: "Return 20",
          body: "`solve(0,3)` is now stored and returned - the minimum cost is 20.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "20", sub: "O(n³/k) time · O(n²) space" }],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill dp[i][j] by increasing length - every split is just a lookup of two shorter solved ranges.",
      time: "O(n³/k)",
      space: "O(n²)",
      pseudocode: [
        "if (n - 1) % (k - 1) != 0: return -1",
        "prefix[i] = sum of stones[:i]",
        "dp = n × n table of 0",
        "for length in k-1 .. n-1:",
        "    for i in 0 .. n-length-1:",
        "        j = i + length",
        "        dp[i][j] = min over m = i, i+k-1, ... of dp[i][m] + dp[m+1][j]",
        "        if length % (k - 1) == 0:",
        "            dp[i][j] += prefix[j+1] - prefix[i]",
        "return dp[0][n-1]",
      ],
      code: `def merge_stones(stones, k):
    n = len(stones)
    if (n - 1) % (k - 1):
        return -1
    prefix = [0]
    for x in stones:
        prefix.append(prefix[-1] + x)
    dp = [[0] * n for _ in range(n)]
    for length in range(k - 1, n):
        for i in range(n - length):
            j = i + length
            dp[i][j] = min(dp[i][m] + dp[m + 1][j] for m in range(i, j, k - 1))
            if length % (k - 1) == 0:
                dp[i][j] += prefix[j + 1] - prefix[i]
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table filled by increasing length",
          body:
            "`dp[i][j]` = minimum cost to merge `stones[i..j]` as far as possible. Shorter ranges are solved first, so a split at length L only reads cells shorter than L.\n\nThe feasibility check passes and the 4×4 table starts at 0 - single piles cost nothing, which is exactly the diagonal.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, "·", "·", "·"],
                ["1", "·", 0, "·", "·"],
                ["2", "·", "·", 0, "·"],
                ["3", "·", "·", "·", 0],
              ],
              caption: "dp[i][j] for stones [3, 2, 4, 1]",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "length 1 · (0,1): 3 + 2 = 5",
          body:
            "For `length = 1` the only split is `m = 0`: `dp[0][0] + dp[1][1] = 0 + 0 = 0`. Length 1 is divisible by `k − 1 = 1`, so the segment weight `prefix[2] − prefix[0] = 5` is added.\n\n`dp[0][1] = 5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, "·", "·"],
                ["1", "·", 0, "·", "·"],
                ["2", "·", "·", 0, "·"],
                ["3", "·", "·", "·", 0],
              ],
              states: { "1,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "length 1 · (2,3): 4 + 1 = 5",
          body:
            "Same layer, remaining cells: `dp[1][2] = 2 + 4 = 6` and `dp[2][3] = 4 + 1 = 5`. A length-1 range merges into one pile, so each cell pays exactly its segment weight.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, "·", "·"],
                ["1", "·", 0, 6, "·"],
                ["2", "·", "·", 0, 5],
                ["3", "·", "·", "·", 0],
              ],
              states: { "1,2": "found", "2,3": "found", "3,4": "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "length 2 · (0,2): 6 vs 5, then + 9",
          body:
            "Two splits: `m = 0` gives `dp[0][0] + dp[1][2] = 0 + 6 = 6`; `m = 1` gives `dp[0][1] + dp[2][2] = 5 + 0 = 5`.\n\nThe minimum is 5, and length 2 is divisible by 1, so the segment weight 9 is added: `5 + 9 = 14`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, "·", "·"],
                ["1", "·", 0, 6, "·"],
                ["2", "·", "·", 0, 5],
                ["3", "·", "·", "·", 0],
              ],
              states: { "1,3": "active" },
            },
            { kind: "calc", label: "m = 0", left: "0", op: "+", right: "6", result: "6" },
            { kind: "calc", label: "m = 1", left: "5", op: "+", right: "0", result: "5" },
            {
              kind: "calc",
              label: "pay the merge",
              left: "5",
              op: "+",
              right: "9",
              result: "14",
              verdict: "match",
              verdictText: "dp[0][2] = 14",
            },
          ],
        },
        {
          title: "length 2 · (1,3): 5 vs 6, then + 7",
          body:
            "`m = 1`: `dp[1][1] + dp[2][3] = 0 + 5 = 5`. `m = 2`: `dp[1][2] + dp[3][3] = 6 + 0 = 6`.\n\nMinimum 5 plus the segment weight `prefix[4] − prefix[1] = 7` gives `dp[1][3] = 12`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, 14, "·"],
                ["1", "·", 0, 6, "·"],
                ["2", "·", "·", 0, 5],
                ["3", "·", "·", "·", 0],
              ],
              states: { "2,4": "active" },
            },
            { kind: "calc", label: "m = 1", left: "0", op: "+", right: "5", result: "5" },
            { kind: "calc", label: "m = 2", left: "6", op: "+", right: "0", result: "6" },
            {
              kind: "calc",
              label: "pay the merge",
              left: "5",
              op: "+",
              right: "7",
              result: "12",
              verdict: "match",
              verdictText: "dp[1][3] = 12",
            },
          ],
        },
        {
          title: "length 3 · (0,3): 12 vs 10 vs 14",
          body:
            "The final cell mixes every split: `m = 0` → `0 + 12 = 12`, `m = 1` → `5 + 5 = 10`, `m = 2` → `14 + 0 = 14`.\n\nThe minimum is 10, from `m = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, 14, "·"],
                ["1", "·", 0, 6, 12],
                ["2", "·", "·", 0, 5],
                ["3", "·", "·", "·", 0],
              ],
              states: { "1,4": "active" },
            },
            { kind: "calc", label: "m = 0", left: "0", op: "+", right: "12", result: "12" },
            { kind: "calc", label: "m = 1", left: "5", op: "+", right: "5", result: "10" },
            { kind: "calc", label: "m = 2", left: "14", op: "+", right: "0", result: "14" },
          ],
        },
        {
          title: "Pay 10 → dp[0][3] = 20",
          body:
            "Length 3 is divisible by 1, so the whole array's weight `prefix[4] − prefix[0] = 10` is added: `10 + 10 = 20`.\n\nThat is the answer cell - every range contributed exactly once, for O(n³/k) time.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "10",
              result: "20",
              verdict: "match",
              verdictText: "dp[0][3] = 20",
            },
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i\\j", "0", "1", "2", "3"],
                ["0", 0, 5, 14, 20],
                ["1", "·", 0, 6, 12],
                ["2", "·", "·", 0, 5],
                ["3", "·", "·", "·", 0],
              ],
              states: { "1,4": "found" },
            },
            { kind: "answer", label: "return", value: "20", sub: "O(n³/k) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
