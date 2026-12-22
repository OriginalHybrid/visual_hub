import type { Lesson } from "../../lib/types";

export const partitionArrayForMaximumSum: Lesson = {
  question: 1043,
  statement:
    "Given an integer array `arr` and an integer `k`, split `arr` into contiguous blocks of length at most `k`. Every element of a block is replaced by the block's maximum, and the score is the sum of the resulting array. Return the largest score you can get.",
  example: {
    input: "arr = [1,15,7,9,2,5,10], k = 3",
    output: "84",
    explanation: "[1,15,7][9][2,5,10] → [15,15,15,9,10,10,10] → 45 + 9 + 30 = 84.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "every-partition",
      name: "Try every partition",
      tagline: "Generate every way to cut the array into blocks of size ≤ k, score each one, keep the best.",
      time: "Exponential (44 partitions here)",
      space: "O(n) recursion depth",
      pseudocode: [
        "best = 0",
        "def score(sizes):",
        "    total = sum of max(block) * len(block)",
        "def all_partitions(start, sizes):",
        "    if start == n:",
        "        best = max(best, score(sizes)); return",
        "    for size in 1..min(k, n - start):",
        "        all_partitions(start + size, sizes + [size])",
        "all_partitions(0, [])",
        "return best",
      ],
      code: `def max_sum(arr, k):
    n, best = len(arr), 0

    def score(sizes):
        start, total = 0, 0
        for size in sizes:
            total += max(arr[start:start + size]) * size
            start += size
        return total

    def all_partitions(start, sizes):
        nonlocal best
        if start == n:
            best = max(best, score(sizes))
            return
        for size in range(1, min(k, n - start) + 1):
            all_partitions(start + size, sizes + [size])

    all_partitions(0, [])
    return best`,
      steps: [
        {
          title: "Every partition = block sizes",
          body:
            "A partition of the whole array is just a list of block sizes summing to `n`: `[3, 1, 3]` means blocks of 3, 1 and 3. The recursion generates every such list (each size ≤ `k = 3`).\n\nFor this array there are 44 lists - and that count grows exponentially, which is the weakness the next approaches fix.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 2, label: "3", tone: "amber" },
                { from: 3, to: 3, label: "1" },
                { from: 4, to: 6, label: "3" },
              ],
              caption: "one partition: sizes [3, 1, 3]",
            },
            {
              kind: "vars",
              items: [
                { name: "sizes", value: "[3, 1, 3]" },
                { name: "sum", value: "7 = n" },
              ],
            },
          ],
        },
        {
          title: "Score [1, 3, 3]",
          body:
            "Blocks `[1]`, `[15,7,9]`, `[2,5,10]`. Each block adds its maximum times its length:\n\n`1·1 + 15·3 + 10·3 = 1 + 45 + 30 = 76`. `best` becomes 76.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 0, label: "max 1" },
                { from: 1, to: 3, label: "max 15", tone: "amber" },
                { from: 4, to: 6, label: "max 10", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "block scores",
              entries: [
                { key: "[1]", value: "1 × 1 = 1" },
                { key: "[15,7,9]", value: "15 × 3 = 45" },
                { key: "[2,5,10]", value: "10 × 3 = 30" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "76" },
                { name: "best", value: "76", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Score [2, 2, 3] → new best",
          body:
            "Blocks `[1,15]`, `[7,9]`, `[2,5,10]`: `15·2 + 9·2 + 10·3 = 30 + 18 + 30 = 78`.\n\n78 beats 76, so `best` becomes 78.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 1, label: "max 15", tone: "amber" },
                { from: 2, to: 3, label: "max 9" },
                { from: 4, to: 6, label: "max 10", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "block scores",
              entries: [
                { key: "[1,15]", value: "15 × 2 = 30" },
                { key: "[7,9]", value: "9 × 2 = 18" },
                { key: "[2,5,10]", value: "10 × 3 = 30" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "78" },
                { name: "best", value: "78", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Score [2, 3, 2] → 77, no change",
          body:
            "Blocks `[1,15]`, `[7,9,2]`, `[5,10]`: `30 + 27 + 20 = 77`.\n\n77 is below the current best 78, so `best` stays 78 - it only moves up.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 1, label: "max 15" },
                { from: 2, to: 4, label: "max 9", tone: "amber" },
                { from: 5, to: 6, label: "max 10" },
              ],
            },
            {
              kind: "hash",
              label: "block scores",
              entries: [
                { key: "[1,15]", value: "15 × 2 = 30" },
                { key: "[7,9,2]", value: "9 × 3 = 27" },
                { key: "[5,10]", value: "10 × 2 = 20" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "77" },
                { name: "best", value: "78" },
              ],
            },
          ],
        },
        {
          title: "Score [3, 2, 2] → new best",
          body:
            "Blocks `[1,15,7]`, `[9,2]`, `[5,10]`: `45 + 18 + 20 = 83`.\n\n83 > 78 → `best` becomes 83.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 2, label: "max 15", tone: "amber" },
                { from: 3, to: 4, label: "max 9" },
                { from: 5, to: 6, label: "max 10", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "block scores",
              entries: [
                { key: "[1,15,7]", value: "15 × 3 = 45" },
                { key: "[9,2]", value: "9 × 2 = 18" },
                { key: "[5,10]", value: "10 × 2 = 20" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "83" },
                { name: "best", value: "83", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Score [3, 1, 3] → new best",
          body:
            "Blocks `[1,15,7]`, `[9]`, `[2,5,10]`: `45 + 9 + 30 = 84`.\n\n84 > 83 → `best` becomes 84. This is the partition from the example - no other cut scores higher.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 2, label: "max 15", tone: "amber" },
                { from: 3, to: 3, label: "max 9" },
                { from: 4, to: 6, label: "max 10", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "block scores",
              entries: [
                { key: "[1,15,7]", value: "15 × 3 = 45" },
                { key: "[9]", value: "9 × 1 = 9" },
                { key: "[2,5,10]", value: "10 × 3 = 30" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "84" },
                { name: "best", value: "84", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 84",
          body:
            "After all 44 partitions are scored, the best is 84. But the same suffix is scored again and again inside different prefixes - that repetition is exactly what dynamic programming removes.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              connectors: [
                { from: 0, to: 2, label: "15", tone: "mint" },
                { from: 3, to: 3, label: "9", tone: "mint" },
                { from: 4, to: 6, label: "10", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "84", sub: "[1,15,7][9][2,5,10]" },
          ],
        },
      ],
    },
    {
      id: "dp-array",
      name: "Bottom-up DP array",
      tagline: "dp[i] = best score for the first i elements; try every last block of length j ≤ k.",
      time: "O(n·k)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "for i in 1..n:",
        "    block_max = 0",
        "    for j in 1..k:",
        "        if i - j < 0: break",
        "        block_max = max(block_max, arr[i - j])",
        "        dp[i] = max(dp[i], dp[i - j] + block_max * j)",
        "return dp[n]",
      ],
      code: `def max_sum(arr, k):
    n = len(arr)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        block_max = 0
        for j in range(1, k + 1):
            if i - j < 0:
                break
            block_max = max(block_max, arr[i - j])
            dp[i] = max(dp[i], dp[i - j] + block_max * j)
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = best for first i",
          body:
            "`dp[i]` is the best score for the prefix `arr[0:i]`. `dp[0] = 0` for the empty prefix; everything else is unknown.\n\nFor each `i`, the code guesses the length `j` of the last block - every split is covered because the last block starts at `i - j`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 15, 7, 9, 2, 5, 10] },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found" },
              caption: "dp[i] = best score for arr[0:i] · dp[0] is the empty prefix",
            },
          ],
        },
        {
          title: "i = 1: last block [1]",
          body:
            "Only `j = 1` fits: the last block is `[1]`, maximum 1. Score: `dp[0] + 1·1 = 0 + 1 = 1` → `dp[1] = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
              caption: "winning block j = 1 · max 1",
            },
            { kind: "hash", label: "candidates", entries: [{ key: "j = 1 · max 1", value: "1 + 0 = 1", state: "found" }] },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "i = 2: try j = 1, 2",
          body:
            "`j = 1`: block `[15]`, max 15 → `15 + dp[1] = 15 + 1 = 16`.\n\n`j = 2`: block `[1,15]`, max stays 15 → `30 + dp[0] = 30 + 0 = 30`. Best: `dp[2] = 30`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 1: "found" },
              window: { from: 0, to: 1 },
              caption: "winning block j = 2 · max 15",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 15", value: "15 + 1 = 16" },
                { key: "j = 2 · max 15", value: "30 + 0 = 30", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "i = 3: three candidates",
          body:
            "`j = 1`: `[7]` → `7 + dp[2] = 7 + 30 = 37`.\n\n`j = 2`: `[15,7]` max 15 → `30 + dp[1] = 30 + 1 = 31`.\n\n`j = 3`: `[1,15,7]` max 15 → `45 + dp[0] = 45`. Best: `dp[3] = 45`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 1: "found" },
              window: { from: 0, to: 2 },
              caption: "winning block j = 3 · max 15",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 7", value: "7 + 30 = 37" },
                { key: "j = 2 · max 15", value: "30 + 1 = 31" },
                { key: "j = 3 · max 15", value: "45 + 0 = 45", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "i = 4: best is j = 1",
          body:
            "`j = 1`: `[9]` → `9 + dp[3] = 9 + 45 = 54`.\n\n`j = 2`: `[7,9]` max 9 → `18 + dp[2] = 18 + 30 = 48`.\n\n`j = 3`: `[15,7,9]` max 15 → `45 + dp[1] = 45 + 1 = 46`. Best: `dp[4] = 54`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 3: "found" },
              window: { from: 3, to: 3 },
              caption: "winning block j = 1 · max 9",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 9", value: "9 + 45 = 54", state: "found" },
                { key: "j = 2 · max 9", value: "18 + 30 = 48" },
                { key: "j = 3 · max 15", value: "45 + 1 = 46" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 54, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "visited", 4: "active" },
            },
          ],
        },
        {
          title: "i = 5: best is j = 2",
          body:
            "`j = 1`: `[2]` → `2 + 54 = 56`.\n\n`j = 2`: `[9,2]` max 9 → `18 + 45 = 63`.\n\n`j = 3`: `[7,9,2]` max 9 → `27 + 30 = 57`. Best: `dp[5] = 63`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 3: "found" },
              window: { from: 3, to: 4 },
              caption: "winning block j = 2 · max 9",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 2", value: "2 + 54 = 56" },
                { key: "j = 2 · max 9", value: "18 + 45 = 63", state: "found" },
                { key: "j = 3 · max 9", value: "27 + 30 = 57" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 54, 63, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "visited", 5: "active" },
            },
          ],
        },
        {
          title: "i = 6: best is j = 3",
          body:
            "`j = 1`: `[5]` → `5 + 63 = 68`.\n\n`j = 2`: `[2,5]` max 5 → `10 + 54 = 64`.\n\n`j = 3`: `[9,2,5]` max 9 → `27 + 45 = 72`. Best: `dp[6] = 72`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 3: "found" },
              window: { from: 3, to: 5 },
              caption: "winning block j = 3 · max 9",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 5", value: "5 + 63 = 68" },
                { key: "j = 2 · max 5", value: "10 + 54 = 64" },
                { key: "j = 3 · max 9", value: "27 + 45 = 72", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 54, 63, 72, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "visited", 6: "active" },
            },
          ],
        },
        {
          title: "i = 7: the answer appears",
          body:
            "`j = 1`: `[10]` → `10 + 72 = 82`.\n\n`j = 2`: `[5,10]` max 10 → `20 + 63 = 83`.\n\n`j = 3`: `[2,5,10]` max 10 → `30 + 54 = 84`. Best: `dp[7] = 84` - the last block is `[2,5,10]`, exactly the example partition.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 6: "found" },
              window: { from: 4, to: 6 },
              caption: "winning block j = 3 · max 10",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "j = 1 · max 10", value: "10 + 72 = 82" },
                { key: "j = 2 · max 10", value: "20 + 63 = 83" },
                { key: "j = 3 · max 10", value: "30 + 54 = 84", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 54, 63, 72, 84],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "visited", 7: "active" },
            },
          ],
        },
        {
          title: "Return dp[7] = 84",
          body:
            "`dp[7]` covers the whole array. Every `i` did at most `k` constant-time updates: O(n·k) time, O(n) space.\n\nBut `dp[i]` only reads the previous `k` entries - the next approach keeps just those.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 30, 45, 54, 63, 72, 84],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "84", sub: "O(n·k) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP (k + 1 slots)",
      tagline: "Keep only the last k + 1 dp values in a circular buffer - O(k) space.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "W = k + 1; dp = [0] * W",
        "for i in 0..n-1:",
        "    dp[i % W] = 0",
        "    block_max = 0",
        "    for j in 1..min(k, i + 1):",
        "        block_max = max(block_max, arr[i - j + 1])",
        "        prev = dp[(i - j) % W] if i >= j else 0",
        "        dp[i % W] = max(dp[i % W], prev + block_max * j)",
        "return dp[(n - 1) % W]",
      ],
      code: `def max_sum(arr, k):
    W = k + 1
    dp = [0] * W
    for i in range(len(arr)):
        dp[i % W] = 0
        block_max = 0
        for j in range(1, min(k, i + 1) + 1):
            block_max = max(block_max, arr[i - j + 1])
            prev = dp[(i - j) % W] if i >= j else 0
            dp[i % W] = max(dp[i % W], prev + block_max * j)
    return dp[(len(arr) - 1) % W]`,
      steps: [
        {
          title: "Only k + 1 entries are live",
          body:
            "At index `i`, `dp` is read at `i - 1` down to `i - k` - so only the last `k + 1` values matter (`k = 3` → 4 slots). Store them in a ring: writing `dp[i % 4]` overwrites the entry from `i - 4`, which can never be read again.\n\nSlot = index mod 4.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ring buffer",
              values: [0, 0, 0, 0],
              indexLabels: ["slot 0", "slot 1", "slot 2", "slot 3"],
              caption: "dp[i % 4] · W = k + 1 = 4",
            },
            { kind: "vars", items: [{ name: "W", value: "4" }] },
          ],
        },
        {
          title: "i = 6: write slot 2",
          body:
            "The last element has index 6, so the write slot is `6 % 4 = 2`. Before writing, the slots hold the answers for `i = 4, 5, 2, 3`: 63, 72, 45, 54.\n\nThe stale 45 (from `i = 2`) can never be read again, so it is reset to 0 first.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: [63, 72, 0, 54],
              indexLabels: ["i = 4", "i = 5", "i = 6 (writing)", "i = 3"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited" },
              caption: "old value 45 from i = 2 was overwritten",
            },
          ],
        },
        {
          title: "j = 1: 72 + 10 = 82",
          body:
            "Block `[10]`, max 10. The previous answer comes from slot `(6 - 1) % 4 = 1`, which holds 72.\n\nCandidate: `72 + 10·1 = 82` → slot 2 becomes 82.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 6: "found" },
              window: { from: 6, to: 6 },
              caption: "block [10] → max 10",
            },
            { kind: "hash", label: "prev lookup", entries: [{ key: "slot (6 − 1) % 4 = 1", value: "72", state: "found" }] },
            { kind: "calc", label: "candidate", left: "72", op: "+", right: "10", result: "82" },
            {
              kind: "array",
              label: "slots",
              values: [63, 72, 82, 54],
              indexLabels: ["i = 4", "i = 5", "i = 6", "i = 3"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "j = 2: 63 + 20 = 83",
          body:
            "Block `[5,10]`: the max only grows, `max(10, 5) = 10`. Previous answer from slot `(6 - 2) % 4 = 0` → 63.\n\nCandidate: `63 + 10·2 = 83` beats 82 → slot 2 becomes 83.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 6: "found" },
              window: { from: 5, to: 6 },
              caption: "block [5,10] → max stays 10",
            },
            { kind: "hash", label: "prev lookup", entries: [{ key: "slot (6 − 2) % 4 = 0", value: "63", state: "found" }] },
            { kind: "calc", label: "candidate", left: "63", op: "+", right: "20", result: "83" },
            {
              kind: "array",
              label: "slots",
              values: [63, 72, 83, 54],
              indexLabels: ["i = 4", "i = 5", "i = 6", "i = 3"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "j = 3: 54 + 30 = 84",
          body:
            "Block `[2,5,10]`, max still 10. Previous answer from slot `(6 - 3) % 4 = 3` → 54.\n\nCandidate: `54 + 10·3 = 84` - the best so far → slot 2 becomes 84.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 15, 7, 9, 2, 5, 10],
              states: { 6: "found" },
              window: { from: 4, to: 6 },
              caption: "block [2,5,10] → max stays 10",
            },
            { kind: "hash", label: "prev lookup", entries: [{ key: "slot (6 − 3) % 4 = 3", value: "54", state: "found" }] },
            { kind: "calc", label: "candidate", left: "54", op: "+", right: "30", result: "84" },
            {
              kind: "array",
              label: "slots",
              values: [63, 72, 84, 54],
              indexLabels: ["i = 4", "i = 5", "i = 6", "i = 3"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Return dp[6 % 4] = 84",
          body:
            "`j = 4` would exceed `k`, so the inner loop ends and the function returns `dp[(n - 1) % W] = dp[2] = 84`.\n\nSame recurrence as the full table, but only 4 numbers stay alive: O(n·k) time, O(k) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "84", sub: "O(n·k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
