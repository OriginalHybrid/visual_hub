import type { Lesson } from "../../lib/types";

export const jumpGameV: Lesson = {
  question: 1340,
  statement:
    "Given an array `arr` and a distance `d`, you may jump from index `i` to index `j` when `|i − j| ≤ d`, `arr[i] > arr[j]`, and every index `k` strictly between them has `arr[k] < arr[i]`. Return the maximum number of indices you can visit on one such path.",
  example: {
    input: "arr = [6,4,14,6,8,13,9,7,10,6,12], d = 2",
    output: "4",
    explanation: "One best path is 12 → 10 → 9 → 7 (indices 10 → 8 → 6 → 7).",
  },
  tags: ["Array", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "plain-dfs",
      name: "Plain DFS",
      tagline: "Try every legal jump from every start - no memory, so the same index is explored over and over.",
      time: "exponential",
      space: "O(n)",
      pseudocode: [
        "def dfs(i):",
        "    best = 1",
        "    for j left of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        best = max(best, 1 + dfs(j))",
        "    for j right of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        best = max(best, 1 + dfs(j))",
        "    return best",
        "return max(dfs(i) for i in range(n))",
      ],
      code: `def max_jumps(arr, d):
    n = len(arr)

    def dfs(i):
        best = 1
        for j in range(i - 1, max(i - d, 0) - 1, -1):
            if arr[j] >= arr[i]:
                break
            best = max(best, 1 + dfs(j))
        for j in range(i + 1, min(i + d, n - 1) + 1):
            if arr[j] >= arr[i]:
                break
            best = max(best, 1 + dfs(j))
        return best

    return max(dfs(i) for i in range(n))`,
      steps: [
        {
          title: "Try every jump from every start",
          body:
            "`dfs(i)` answers: starting at `i`, how many indices can I visit on the best downward path? From `i` you may jump to any `j` within distance `d` that is lower - and the scan in a direction stops as soon as it meets a value ≥ `arr[i]`, because nothing beyond it is reachable.\n\nNo memory: the same `j` is explored again from every path that reaches it.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              caption: "d = 2 · a jump goes at most 2 cells to a strictly lower value",
            },
            { kind: "vars", items: [{ name: "n", value: "11" }] },
          ],
        },
        {
          title: "Start at 10 (12): j = 9 is lower",
          body:
            "Take `dfs(10)`. The left scan starts at index 9: `arr[9] = 6 < 12`, so jumping there is legal. Recurse into `dfs(9)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 9: "compare" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 8, to: 10 },
            },
            { kind: "calc", left: "12", op: ">", right: "6", result: "True", verdict: "match", verdictText: "legal jump to 9" },
          ],
        },
        {
          title: "dfs(9) hits walls",
          body:
            "From 9 the left neighbor 8 is `10 ≥ 6`, and the right neighbor 10 is `12 ≥ 6`. Both scans break immediately, so `dfs(9)` returns 1 - a path of just itself.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 8: "out", 10: "out" },
              pointers: [{ name: "i", index: 9 }],
              window: { from: 7, to: 10 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(9)", state: "active" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "Back at 10: 1 + dfs(9) = 2",
          body: "The jump to 9 is worth `1 + 1 = 2` indices, so `best = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 9: "visited" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 8, to: 10 },
            },
            { kind: "calc", left: "1", op: "+", right: "dfs(9) = 1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Next j = 8 (10) → recurse",
          body:
            "The scan continues left: `arr[8] = 10 < 12`, still within `d = 2`. Recurse into `dfs(8)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 9: "visited", 8: "compare" },
              pointers: [
                { name: "i", index: 10 },
                { name: "j", index: 8, tone: "mint" },
              ],
              window: { from: 8, to: 10 },
            },
          ],
        },
        {
          title: "dfs(8): jump to 7",
          body:
            "Inside `dfs(8)` the left scan meets index 7: `7 < 10`, legal. (Index 6 is legal too - `9 < 10`.)",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 7: "compare" },
              pointers: [{ name: "i", index: 8 }],
              window: { from: 6, to: 10 },
            },
            { kind: "calc", left: "10", op: ">", right: "7", result: "True", verdict: "match", verdictText: "legal jump to 7" },
          ],
        },
        {
          title: "dfs(7) returns 1",
          body:
            "From 7: left index 6 is `9 ≥ 7` and right index 8 is `10 ≥ 7`. Both scans break immediately, so it returns 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 6: "out", 8: "out" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", state: "active" },
                { name: "dfs(8)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "dfs(8) tries 6: dfs(7) runs again",
          body:
            "Back in `dfs(8)`, `best = 2` from the jump to 7. Then `j = 6` (`9 < 10`) recurses into `dfs(6)` - and from 6, the right scan calls `dfs(7)` **again**.\n\nThe same subproblem, recomputed because nothing was remembered.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "dfs(7) was already solved one step ago. Without memory, every path re-solves it.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", state: "active" },
                { name: "dfs(6)", state: "waiting" },
                { name: "dfs(8)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(6) = 2 → dfs(8) = 3",
          body:
            "`dfs(6)` gets `1 + dfs(7) = 2` and returns it. So `dfs(8) = max(2, 1 + 2) = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "calc", left: "1", op: "+", right: "dfs(6) = 2", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Back at 10: 1 + 3 = 4",
          body:
            "The jump to 8 is worth `1 + 3 = 4` - the longest path, `12 → 10 → 9 → 7`.\n\nEvery other start explores its own paths and returns at most 4, so the answer is 4.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 10: "found", 8: "found", 6: "found", 7: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "best across all starts" },
            { kind: "answer", label: "return", value: "4", sub: "12 → 10 → 9 → 7" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Memoized DFS",
      tagline: "Cache each dfs(i) result - an index is solved once and then answered by a lookup.",
      time: "O(n·d)",
      space: "O(n)",
      pseudocode: [
        "memo = [0] * n",
        "def dfs(i):",
        "    if memo[i]: return memo[i]",
        "    best = 1",
        "    for j left of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        best = max(best, 1 + dfs(j))",
        "    for j right of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        best = max(best, 1 + dfs(j))",
        "    memo[i] = best",
        "    return best",
        "return max(dfs(i) for i in range(n))",
      ],
      code: `def max_jumps(arr, d):
    n = len(arr)
    memo = [0] * n

    def dfs(i):
        if memo[i]:
            return memo[i]
        best = 1
        for j in range(i - 1, max(i - d, 0) - 1, -1):
            if arr[j] >= arr[i]:
                break
            best = max(best, 1 + dfs(j))
        for j in range(i + 1, min(i + d, n - 1) + 1):
            if arr[j] >= arr[i]:
                break
            best = max(best, 1 + dfs(j))
        memo[i] = best
        return best

    return max(dfs(i) for i in range(n))`,
      steps: [
        {
          title: "Remember each dfs result",
          body:
            "The brute force solves `dfs(7)` twice because nothing persists. Add a `memo` list: before exploring, check `memo[i]`; after finishing, store `memo[i] = best`.\n\nEach index is then solved exactly once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              caption: "d = 2",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "all zeros" },
            { kind: "vars", items: [{ name: "goal", value: "each index solved once" }] },
          ],
        },
        {
          title: "dfs(9) = 1 → memo[9] = 1",
          body:
            "Starting from 10, the first recursion is `dfs(9)`: both scans break, so it returns 1 - and that 1 is now written into `memo[9]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 8: "out", 10: "out" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "hash", label: "memo", entries: [{ key: "9", value: "1", state: "new" }] },
          ],
        },
        {
          title: "dfs(7) = 1 → memo[7] = 1",
          body:
            "Next `dfs(8)` recurses into 7. Same walls (6 is `9 ≥ 7`, 8 is `10 ≥ 7`), so `memo[7] = 1`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 6: "out", 8: "out" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: "1", state: "new" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(6) asks for 7 → memo hit",
          body:
            "From 6 the right scan reaches 7. Instead of exploring again, `dfs(6)` checks `memo[7]` - it is 1, so it returns immediately.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 7: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: "1", state: "found" },
                { key: "9", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", state: "active" },
                { name: "dfs(8)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "memo[6] = 1 + 1 = 2",
          body: "The best from 6 is `1 + memo[7] = 2`, stored in `memo[6]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "memo[7] = 1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "6", value: "2", state: "new" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(8) = 1 + memo[6] = 3",
          body:
            "Back at 8: the jump to 7 was worth 2, the jump to 6 is worth `1 + 2 = 3` → `memo[8] = 3`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "memo[6] = 2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3", state: "new" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(10) = 1 + memo[8] = 4",
          body: "Finally the start: `1 + 3 = 4` → `memo[10] = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "memo[8] = 3", result: "4", verdict: "match", verdictText: "longest path" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3" },
                { key: "9", value: "1" },
                { key: "10", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: max over all starts = 4",
          body:
            "The outer loop still calls `dfs(i)` for every i, but after its first solve each one is answered from `memo`: O(n·d) time overall and O(n) memory.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "3" },
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3" },
                { key: "9", value: "1" },
                { key: "10", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "max(memo) · 12 → 10 → 9 → 7" },
          ],
        },
      ],
    },
    {
      id: "sorted-dp",
      name: "Sort by height + DP",
      tagline: "Process pillars shortest first: every reachable neighbor already has its final dp value.",
      time: "O(n log n + n·d)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n",
        "for i in indices sorted by arr[i] ascending:",
        "    for j left of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        dp[i] = max(dp[i], 1 + dp[j])",
        "    for j right of i, at most d away:",
        "        if arr[j] >= arr[i]: stop",
        "        dp[i] = max(dp[i], 1 + dp[j])",
        "return max(dp)",
      ],
      code: `def max_jumps(arr, d):
    n = len(arr)
    dp = [1] * n
    for i in sorted(range(n), key=lambda i: arr[i]):
        for j in range(i - 1, max(i - d, 0) - 1, -1):
            if arr[j] >= arr[i]:
                break
            dp[i] = max(dp[i], 1 + dp[j])
        for j in range(i + 1, min(i + d, n - 1) + 1):
            if arr[j] >= arr[i]:
                break
            dp[i] = max(dp[i], 1 + dp[j])
    return max(dp)`,
      steps: [
        {
          title: "Shortest pillar first",
          body:
            "You can only jump to strictly lower values, so process indices in increasing `arr[i]`. When `i` is processed, every reachable `j` has `arr[j] < arr[i]` and is already done: `dp[j]` is final.\n\nThen `dp[i] = 1 + best dp[j]` over legal jumps.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              caption: "sorted order: 1, 0, 3, 9, 7, 4, 6, 8, 10, 5, 2",
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "all 1s" },
          ],
        },
        {
          title: "i = 1 (4): both sides walled",
          body:
            "Index 1 is the shortest pillar. Left is `6 ≥ 4` and right is `14 ≥ 4`, so both scans break immediately: `dp[1] = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 0: "out", 2: "out" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 3 },
            },
            { kind: "hash", label: "dp", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0 (6): dp[0] = 1 + dp[1] = 2",
          body: "Right neighbor 1 is lower: `dp[0] = max(1, 1 + dp[1]) = 2`. Then 14 blocks the scan.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 1: "found", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[1] = 1", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2", state: "new" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 3, 9, 7: walled, dp = 1",
          body:
            "These three pillars are boxed in by taller neighbors within distance 2, so each scan breaks at once and each keeps `dp = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 3: "active", 9: "active", 7: "active" },
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "1", state: "new" },
                { key: "7", value: "1", state: "new" },
                { key: "9", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4 (8): dp[4] = 1 + dp[3] = 2",
          body:
            "Left neighbor 3 is lower (`6 < 8`) → 2. Then 14 blocks. Right neighbor 5 is `13 ≥ 8`, blocked.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 3: "found", 2: "out", 5: "out" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 2, to: 6 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[3] = 1", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "new" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 6 (9): dp[6] = 1 + dp[7] = 2",
          body:
            "Left is blocked by 13 at index 5, but right neighbor 7 (`7 < 9`) gives `1 + 1 = 2`. Index 8 (10) then blocks.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 5: "out", 7: "found", 8: "out" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 4, to: 8 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[7] = 1", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "6", value: "2", state: "new" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 8 (10): dp[8] = 1 + dp[6] = 3",
          body:
            "Left scan: 7 gives 2, then 6 gives `1 + 2 = 3`; 13 blocks. Right scan: 9 gives 2, then 12 blocks. `dp[8] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 7: "visited", 6: "found", 9: "visited", 5: "out", 10: "out" },
              pointers: [{ name: "i", index: 8 }],
              window: { from: 6, to: 10 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[7] = 1", result: "2" },
            { kind: "calc", left: "1", op: "+", right: "dp[6] = 2", result: "3", verdict: "match", verdictText: "final dp[8]" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3", state: "new" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 10 (12): dp[10] = 1 + dp[8] = 4",
          body:
            "Left scan: 9 gives `1 + 1 = 2`, then 8 gives `1 + 3 = 4`. Nothing beats 4, so `dp[10] = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12],
              states: { 9: "visited", 8: "found" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 8, to: 10 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[9] = 1", result: "2" },
            { kind: "calc", left: "1", op: "+", right: "dp[8] = 3", result: "4", verdict: "match", verdictText: "final dp[10]" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3" },
                { key: "9", value: "1" },
                { key: "10", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tall pillars finish; return max(dp) = 4",
          body:
            "The remaining pillars 13 and 14 only reach `dp = 3` each, so the maximum over the whole table is 4.\n\nSorting costs O(n log n) and the scans touch at most `2d` neighbors per index: O(n·d) more.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "3" },
                { key: "6", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "3" },
                { key: "9", value: "1" },
                { key: "10", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "12 → 10 → 9 → 7" },
          ],
        },
      ],
    },
  ],
};
