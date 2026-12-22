import type { Lesson } from "../../lib/types";

export const palindromeRemoval: Lesson = {
  question: 1246,
  statement:
    "You are given an integer array `arr`. In one move you may pick a **palindromic** subarray `arr[i..j]` and remove it - the elements on both sides then close the gap. Return the minimum number of moves needed to remove every element.",
  example: {
    input: "arr = [1, 3, 4, 1, 5]",
    output: "3",
    explanation: "Remove [4], then [1, 3, 1], then [5] - three palindromic removals.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "exhaustive-removal",
      name: "Exhaustive removal search",
      tagline: "At every leftover array, remove each palindromic slice in turn and keep the shortest complete sequence.",
      time: "Exponential",
      space: "O(n²)",
      pseudocode: [
        "best = n                       # n single removals always work",
        "dfs(a, moves):",
        "    if a is empty: best = min(best, moves); return",
        "    if moves >= best: return   # prune this branch",
        "    for i in 0..len(a)-1:",
        "        for j in i..len(a)-1:",
        "            if a[i..j] is a palindrome:",
        "                dfs(a without a[i..j], moves + 1)",
        "dfs(arr, 0)",
        "return best",
      ],
      code: `def minimum_moves(arr):
    best = len(arr)
    def dfs(a, moves):
        nonlocal best
        if not a:
            best = min(best, moves)
            return
        if moves >= best:
            return
        for i in range(len(a)):
            for j in range(i, len(a)):
                if a[i:j + 1] == a[i:j + 1][::-1]:
                    dfs(a[:i] + a[j + 1:], moves + 1)
    dfs(list(arr), 0)
    return best`,
      steps: [
        {
          title: "Only singles are palindromes yet",
          body:
            "At every moment the leftover array is some sequence. The brute force enumerates **every palindromic slice** of it, removes each one, and repeats - exploring all orders.\n\nStart: `[1, 3, 4, 1, 5]`. No slice of length 2 or more reads the same both ways, so only the five single elements qualify and the double loop will try each of them.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 0: "active" },
              caption: "i = 0, j = 0: [1] is the first palindrome found",
            },
          ],
        },
        {
          title: "Branch 1: remove the first 1",
          body:
            "`i = 0, j = 0` hits a palindrome, so recurse on `[3, 4, 1, 5]` with `moves = 1`. That remainder has no equal neighbours either, so it needs four single removals.\n\nBranch total: `1 + 4 = 5`, so `best = 5` for now.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "leftover",
              values: [1, 3, 4, 1, 5],
              states: { 0: "out", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "removed [1] · leftover [3, 4, 1, 5]",
            },
            { kind: "calc", label: "branch total", left: "best", op: "=", right: "1 + 4", result: "5" },
            { kind: "vars", items: [{ name: "moves", value: "1" }, { name: "best", value: "5" }] },
          ],
        },
        {
          title: "Backtrack: remove 3 instead",
          body:
            "The search unwinds and tries the next palindrome: `i = 1, j = 1`, removing `[3]`. Leftover: `[1, 4, 1, 5]` - and now `[1, 4, 1]` is a palindrome, something the first branch never saw.\n\nThis is the point of brute force: a different first move exposes different merges.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "leftover",
              values: [1, 3, 4, 1, 5],
              states: { 0: "active", 1: "out", 2: "active", 3: "active", 4: "active" },
              caption: "removed [3] · leftover [1, 4, 1, 5]",
            },
            { kind: "vars", items: [{ name: "moves", value: "1" }, { name: "best", value: "5" }] },
          ],
        },
        {
          title: "Remove [1,4,1] in one move",
          body:
            "Inside `[1, 4, 1, 5]` the recursion finds `i = 0, j = 2` palindromic and removes all three at once, leaving `[5]`.\n\nMoves so far: `1` for `[3]` plus `1` for `[1, 4, 1]` = 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "leftover",
              values: [1, 3, 4, 1, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              caption: "removed [3] and [1, 4, 1] · leftover [5]",
            },
            { kind: "calc", label: "moves used", left: "moves", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "Empty array → best = min(5, 3)",
          body:
            "One more removal empties the array: 3 moves in total. Compare with the stored best before continuing: `min(5, 3) = 3`.\n\nFrom now on any branch that already used 3 moves can never improve the answer.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              caption: "the whole array is gone after 3 moves",
            },
            { kind: "calc", label: "compare", left: "best", op: "=", right: "min(5, 3)", result: "3", verdict: "too-small", verdictText: "3 beats the old 5" },
          ],
        },
        {
          title: "Prune the rest of the tree",
          body:
            "Other branches are cut off by `if moves >= best: return`: for example removing `[4]` first reaches `[1, 3, 1, 5]`, then `[1, 3, 1]`, then `[5]` - also 3 moves, never fewer.\n\nThe search is exhaustive but wasteful: the same leftover arrays are recomputed again and again.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this explodes",
            text: "Every state branches into all palindromic slices, and identical leftovers are reached by many different orders - exponential work with no memory.",
          },
          visual: [
            {
              kind: "vars",
              label: "after the full search",
              items: [{ name: "best", value: "3", state: "found" }, { name: "prune when", value: "moves >= best" }],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The shortest complete removal uses three palindromic moves: `[4]`, then `[1, 3, 1]`, then `[5]`.\n\nCorrect - but exponential. The next approaches attack that.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "[4] → [1, 3, 1] → [5]" }],
        },
      ],
    },
    {
      id: "memoized-intervals",
      name: "Memoized interval recursion",
      tagline: "Ask the same question about intervals instead of arrays, and cache every interval the first time it is solved.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "dfs(i, j):",
        "    if i > j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    best = 1 + dfs(i+1, j)              # remove arr[i] alone",
        "    if arr[i] == arr[i+1]:",
        "        best = min(best, 1 + dfs(i+2, j))",
        "    for k in i+2..j:",
        "        if arr[i] == arr[k]:",
        "            best = min(best, dfs(i+1, k-1) + dfs(k+1, j))",
        "    memo[(i, j)] = best",
        "    return best",
        "return dfs(0, n-1)",
      ],
      code: `def minimum_moves(arr):
    memo = {}
    def dfs(i, j):
        if i > j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        best = 1 + dfs(i + 1, j)
        if i + 1 <= j and arr[i] == arr[i + 1]:
            best = min(best, 1 + dfs(i + 2, j))
        for k in range(i + 2, j + 1):
            if arr[i] == arr[k]:
                best = min(best, dfs(i + 1, k - 1) + dfs(k + 1, j))
        memo[(i, j)] = best
        return best
    return dfs(0, len(arr) - 1)`,
      steps: [
        {
          title: "Answer intervals, not whole arrays",
          body:
            "After a palindrome is removed the array closes up, so the work splits into intervals: `dfs(i, j)` = min moves to wipe `arr[i..j]` completely, and an empty interval (`i > j`) costs 0.\n\nWithout memory the same interval is re-solved many times, so store each result in `memo`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no interval solved yet" },
          ],
        },
        {
          title: "Smallest interval: dfs(4, 4)",
          body:
            "The first option `1 + dfs(i + 1, j)` digs all the way down to a single element. `dfs(4, 4)` = `1 + dfs(5, 4)` = `1 + 0`, because `[5]` is a palindrome: one move.\n\nStore it: `memo[(4, 4)] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }, { name: "j", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", label: "dfs(4, 4)", left: "best", op: "=", right: "1 + 0", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(4, 4)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "dfs(3, 4) = 1 + dfs(4, 4)",
          body:
            "One level up: `dfs(3, 4)` first tries removing `arr[3] = 1` alone, which needs `dfs(4, 4)` - a **cache hit**, no recomputation: `1 + 1 = 2`.\n\n`arr[3] != arr[4]` (1 vs 5), so nothing better appears. Store `memo[(3, 4)] = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 3: "active", 4: "visited" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 4 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "best", op: "=", right: "1 + 1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 4)", value: "1", state: "found" },
                { key: "(3, 4)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 4) = 1 + 2 = 3",
          body:
            "`dfs(2, 4)` starts from `1 + dfs(3, 4)` and the second interval is already cached: `1 + 2 = 3`. No equal neighbours, no k partner, so 3 stands.\n\n`memo[(2, 4)] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 2: "active", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 4 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "best", op: "=", right: "1 + 2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 4)", value: "1" },
                { key: "(3, 4)", value: "2", state: "found" },
                { key: "(2, 4)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 4) = 1 + 3 = 4",
          body:
            "Same pattern: `1 + dfs(2, 4) = 1 + 3 = 4`, cached. Nothing pairs with `arr[1] = 3` inside [1, 4], so `memo[(1, 4)] = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 1: "active", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "best", op: "=", right: "1 + 3", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 4)", value: "1" },
                { key: "(3, 4)", value: "2" },
                { key: "(2, 4)", value: "3", state: "found" },
                { key: "(1, 4)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at dfs(0, 4): 1 + 4 = 5",
          body:
            "The top call computes its fallback: remove `arr[0] = 1` alone, then solve [1, 4] - a cache hit worth 4: `1 + 4 = 5`.\n\nThat is only the current best. The k loop may still find a pair for `arr[0] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "best", op: "=", right: "1 + 4", result: "5" },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1, 4)", value: "4", state: "found" }, { key: "(2, 4)", value: "3" }, { key: "(3, 4)", value: "2" }, { key: "(4, 4)", value: "1" }],
            },
          ],
        },
        {
          title: "k = 3 needs dfs(1, 2)",
          body:
            "Scan k: at `k = 2`, `arr[0] = 1` vs `arr[2] = 4` - no. At `k = 3`, `arr[0] == arr[3] == 1` - pair! The formula needs `dfs(1, 2)`, not cached yet.\n\nSolve it: `1 + dfs(2, 2) = 1 + 1 = 2`, and store both `memo[(2, 2)] = 1` and `memo[(1, 2)] = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "dfs(1, 2)", left: "best", op: "=", right: "1 + 1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 4)", value: "1" },
                { key: "(3, 4)", value: "2" },
                { key: "(2, 4)", value: "3" },
                { key: "(1, 4)", value: "4" },
                { key: "(2, 2)", value: "1", state: "new" },
                { key: "(1, 2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair k = 3: 2 + 1 = 3",
          body:
            "Now both halves are known: `dfs(1, 2) = 2` and `dfs(4, 4) = 1` (hit). The pair costs `2 + 1 = 3` - clear the inside, the equal 1s vanish inside that same move, then clear what follows k.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 1, 5],
              states: { 0: "active", 3: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "k", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "amber" }],
            },
            { kind: "calc", label: "pair sum", left: "dfs(1, 2) + dfs(4, 4)", op: "=", right: "2 + 1", result: "3" },
          ],
        },
        {
          title: "min(5, 3) = 3 → store and return",
          body:
            "The pair beats the fallback: `min(5, 3) = 3`. Store `memo[(0, 4)] = 3` and the top call returns 3.\n\nEvery interval is solved at most once: O(n²) states, each doing O(n) k-work → O(n³).",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "memo[(0, 4)]", op: "=", right: "min(5, 3)", result: "3", verdict: "too-small", verdictText: "the pair wins" },
            { kind: "hash", label: "memo (final)", entries: [{ key: "(4, 4)", value: "1" }, { key: "(3, 4)", value: "2" }, { key: "(2, 4)", value: "3" }, { key: "(1, 4)", value: "4" }, { key: "(2, 2)", value: "1" }, { key: "(1, 2)", value: "2" }, { key: "(0, 4)", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill the same recurrence bottom-up by increasing interval length - no recursion, no call stack.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "n = len(arr); dp = (n+1)×(n+1) zeros",
        "for length in 1..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        if length == 1: dp[i][j] = 1; continue",
        "        dp[i][j] = 1 + dp[i+1][j]        # remove arr[i] alone",
        "        if arr[i] == arr[i+1]:",
        "            dp[i][j] = min(dp[i][j], 1 + dp[i+2][j])",
        "        for k in i+2..j:",
        "            if arr[i] == arr[k]:",
        "                dp[i][j] = min(dp[i][j], dp[i+1][k-1] + dp[k+1][j])",
        "return dp[0][n-1]",
      ],
      code: `def minimum_moves(arr):
    n = len(arr)
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(1, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if length == 1:
                dp[i][j] = 1
                continue
            dp[i][j] = 1 + dp[i + 1][j]
            if arr[i] == arr[i + 1]:
                dp[i][j] = min(dp[i][j], 1 + dp[i + 2][j])
            for k in range(i + 2, j + 1):
                if arr[i] == arr[k]:
                    dp[i][j] = min(dp[i][j], dp[i + 1][k - 1] + dp[k + 1][j])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table for every interval",
          body:
            "`dp[i][j]` = the fewest moves to remove `arr[i..j]` completely. When `i > j` the interval is empty and costs 0 - that is why the whole lower-left triangle starts at 0.\n\nWe fill by increasing length: all length-1 intervals, then length 2, and so on. The final answer lands in the top-right cell, `dp[0][4]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "·", "·", "·", "·"],
                ["1", "0", "·", "·", "·", "·"],
                ["2", "0", "0", "·", "·", "·"],
                ["3", "0", "0", "0", "·", "·"],
                ["4", "0", "0", "0", "0", "·"],
              ],
              caption: "below the diagonal: empty ranges (0) · above: not filled yet",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Length 1: every element alone",
          body:
            "A one-element interval is already a palindrome, so it always needs exactly one move: `dp[i][i] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "·", "·", "·", "·"],
                ["1", "0", "1", "·", "·", "·"],
                ["2", "0", "0", "1", "·", "·"],
                ["3", "0", "0", "0", "1", "·"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "the diagonal: dp[i][i] = 1",
            },
          ],
        },
        {
          title: "Length 2: [1,3] needs 2",
          body:
            "For `dp[0][1]` the fallback is: remove `arr[0]` alone, then the rest: `dp[0][1] = 1 + dp[1][1] = 1 + 1 = 2`.\n\n`arr[0] = 1` vs `arr[1] = 3` - not equal, so no pairing, and there is no k in `i+2..j`. All length-2 cells are 2: no equal neighbours anywhere in [1, 3, 4, 1, 5].",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "·", "·", "·"],
                ["1", "0", "1", "2", "·", "·"],
                ["2", "0", "0", "1", "2", "·"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,2": "active", "2,3": "compare", "3,4": "compare", "4,5": "compare" },
              caption: "dp[0][1] = 2, and the same for the other length-2 intervals",
            },
            { kind: "calc", label: "dp[0][1]", left: "dp[0][1]", op: "=", right: "1 + dp[1][1]", result: "2" },
          ],
        },
        {
          title: "Length 3: all 3s",
          body:
            "`dp[0][2] = 1 + dp[1][2] = 1 + 2 = 3`. `arr[0] = 1` vs `arr[1] = 3`: no. The only k is 2: `arr[0] = 1` vs `arr[2] = 4`: no.\n\nSo 3 stands, and the other length-3 intervals are also 3.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "·", "·"],
                ["1", "0", "1", "2", "3", "·"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,3": "active" },
              caption: "dp[0][2] = 3",
            },
            { kind: "calc", label: "dp[0][2]", left: "dp[0][2]", op: "=", right: "1 + dp[1][2]", result: "3" },
          ],
        },
        {
          title: "Length 4: first candidate 4",
          body:
            "Now intervals of four elements. For `dp[0][3]` the fallback removes `arr[0]` alone: `dp[0][3] = 1 + dp[1][3] = 1 + 3 = 4`.\n\nThat is only the starting value - the k loop may beat it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "4", "·"],
                ["1", "0", "1", "2", "3", "·"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,4": "active", "2,4": "compare" },
              caption: "dp[0][3] = 1 + dp[1][3] = 4 (tentative)",
            },
            { kind: "calc", label: "candidate", left: "dp[0][3]", op: "=", right: "1 + dp[1][3]", result: "4" },
          ],
        },
        {
          title: "Pair the two 1s: 2 + 0 = 2",
          body:
            "`arr[0] = 1` equals `arr[3] = 1`, so pair them: clear the inside [3, 4] (`dp[1][2] = 2`), then the equal 1s disappear inside the same final move, and what follows k is past j - an empty range worth `dp[4][3] = 0`.\n\n`2 + 0 = 2`, which is smaller than 4.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "2", "·"],
                ["1", "0", "1", "2", "3", "·"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,4": "found", "2,3": "compare", "5,4": "compare" },
              caption: "inside dp[1][2] = 2 · after k: dp[4][3] = 0 (empty)",
            },
            { kind: "calc", label: "pair 1 with 1", left: "dp[1][2] + dp[4][3]", op: "=", right: "2 + 0", result: "2" },
            { kind: "calc", label: "keep the smaller", left: "dp[0][3]", op: "=", right: "min(4, 2)", result: "2", verdict: "too-small", verdictText: "2 beats 4" },
          ],
        },
        {
          title: "Length 4: [3,4,1,5] → 4",
          body:
            "The second length-4 interval: `dp[1][4] = 1 + dp[2][4] = 1 + 3 = 4`. `arr[1] = 3` has no equal neighbour (4) and no partner k (the remaining values are 1 and 5), so 4 stands.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "2", "·"],
                ["1", "0", "1", "2", "3", "4"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "2,5": "active", "3,5": "compare" },
              caption: "dp[1][4] = 4",
            },
            { kind: "calc", label: "dp[1][4]", left: "dp[1][4]", op: "=", right: "1 + dp[2][4]", result: "4" },
          ],
        },
        {
          title: "Length 5: first candidate 5",
          body:
            "The whole array. Fallback: `dp[0][4] = 1 + dp[1][4] = 1 + 4 = 5` - five moves is what removing everything one by one costs.\n\n`arr[0] = 1` vs `arr[1] = 3`: no neighbour shortcut.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "2", "5"],
                ["1", "0", "1", "2", "3", "4"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,5": "active", "2,5": "compare" },
              caption: "dp[0][4] = 1 + dp[1][4] = 5 (tentative)",
            },
            { kind: "calc", label: "candidate", left: "dp[0][4]", op: "=", right: "1 + dp[1][4]", result: "5" },
          ],
        },
        {
          title: "k = 3: the two 1s pair for 3",
          body:
            "Scan k from 2: `arr[0] = 1` vs `arr[2] = 4` - no. At `k = 3`: `arr[0] = arr[3] = 1` - pair! Inside [1, 2] costs `dp[1][2] = 2`, and [4, 4] after it costs `dp[4][4] = 1`.\n\n`2 + 1 = 3 < 5`, so `dp[0][4] = 3`. (k = 4: 1 vs 5 - no.)",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "2", "3"],
                ["1", "0", "1", "2", "3", "4"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,5": "found", "2,3": "compare", "5,5": "compare" },
              caption: "inside dp[1][2] = 2 · after k: dp[4][4] = 1",
            },
            { kind: "calc", label: "pair 1 with 1", left: "dp[1][2] + dp[4][4]", op: "=", right: "2 + 1", result: "3" },
            { kind: "calc", label: "keep the smaller", left: "dp[0][4]", op: "=", right: "min(5, 3)", result: "3", verdict: "too-small", verdictText: "3 beats 5" },
          ],
        },
        {
          title: "Return dp[0][4] = 3",
          body:
            "The top-right cell holds 3: remove `[4]`, then `[1, 3, 1]`, then `[5]`.\n\nEach of the n(n+1)/2 intervals is solved once, with an O(n) scan over k → O(n³) time, O(n²) table.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "1", "2", "3", "2", "3"],
                ["1", "0", "1", "2", "3", "4"],
                ["2", "0", "0", "1", "2", "3"],
                ["3", "0", "0", "0", "1", "2"],
                ["4", "0", "0", "0", "0", "1"],
              ],
              states: { "1,5": "found" },
              caption: "answer = dp[0][4] (top right)",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
