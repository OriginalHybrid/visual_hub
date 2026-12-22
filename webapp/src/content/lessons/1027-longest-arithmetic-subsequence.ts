import type { Lesson } from "../../lib/types";

export const longestArithmeticSubsequence: Lesson = {
  question: 1027,
  statement:
    "Given an array `nums` of integers, return the length of the longest arithmetic subsequence in `nums`. A subsequence keeps the original order but may skip elements; it is arithmetic when the difference between consecutive elements is always the same.",
  example: {
    input: "nums = [3, 6, 9, 12]",
    output: "4",
    explanation: "3, 6, 9, 12 is arithmetic with common difference 3 - and it uses every element.",
  },
  tags: ["Array", "Dynamic Programming", "Hash Table"],
  approaches: [
    {
      id: "pair-dp",
      name: "Pair DP",
      tagline: "A table for every pair of last two indices; extend whenever the two gaps match.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "n = len(nums)",
        "best = 1",
        "dp = [[2] * n for _ in range(n)]    # dp[i][j]: best chain ending at i, j",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(i):",
        "            if nums[i] - nums[k] == nums[j] - nums[i]:",
        "                dp[i][j] = max(dp[i][j], dp[k][i] + 1)",
        "        best = max(best, dp[i][j])",
        "return best",
      ],
      code: `def longest_arith_seq(nums):
    n = len(nums)
    best = 1
    dp = [[2] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(i):
                if nums[i] - nums[k] == nums[j] - nums[i]:
                    dp[i][j] = max(dp[i][j], dp[k][i] + 1)
            best = max(best, dp[i][j])
    return best`,
      steps: [
        {
          title: "dp[i][j] = best chain ending at i, j",
          body:
            "For every pair `i < j` of last two indices, store the longest arithmetic subsequence that ends with `nums[i], nums[j]`. Any single pair is already length 2, so the table starts full of 2s.\n\nOnly the upper triangle `i < j` is ever used - the rest of the matrix is dead weight. `best = 1` covers arrays with a single element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: {
                "0,0": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "row = i, column = j · only i < j matters",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 0: no k before the first element",
          body:
            "The innermost loop needs an element before `i`. For `i = 0` there is none, so every pair `(0, j)` stays 2 - and `best` becomes 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: { "0,1": "active", "0,2": "visited", "0,3": "visited" },
              caption: "the whole first row is filled with 2s",
            },
            { kind: "vars", items: [{ name: "best", value: "max(1, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 2: 6 − 3 = 9 − 6",
          body:
            "Now `k = 0` exists. Compute both gaps before deciding: `nums[1] − nums[0] = 6 − 3 = 3` and `nums[2] − nums[1] = 9 − 6 = 3`.\n\nThey are equal, so the chain ending at `(0, 1)` can grow by 9: `dp[1][2] = dp[0][1] + 1 = 2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[i] − nums[k]", left: "6", op: "−", right: "3", result: "3" },
            { kind: "calc", label: "nums[j] − nums[i]", left: "9", op: "−", right: "6", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: { "0,1": "visited", "1,2": "active" },
              caption: "dp[1][2] = dp[0][1] + 1 = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 3: gaps 3 and 6 → no extension",
          body:
            "Only `k = 0` is available for `i = 1`. The gaps are `6 − 3 = 3` and `12 − 6 = 6` - different, so the condition fails and `dp[1][3]` stays 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "active", 3: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[i] − nums[k]", left: "6", op: "−", right: "3", result: "3" },
            { kind: "calc", label: "nums[j] − nums[i]", left: "12", op: "−", right: "6", result: "6" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: { "0,1": "visited", "1,3": "compare" },
              caption: "3 ≠ 6, so dp[1][3] keeps its initial 2",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 2, j = 3: k = 1 matches",
          body:
            "First `k = 0`: the gaps `9 − 3 = 6` and `12 − 9 = 3` differ. Then `k = 1`: `9 − 6 = 3` equals `12 − 9 = 3`.\n\nSo `dp[2][3] = dp[1][2] + 1 = 3 + 1 = 4` - a new best, the chain 3 → 6 → 9 → 12.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "out", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "k", index: 1 },
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[i] − nums[k]", left: "9", op: "−", right: "6", result: "3" },
            { kind: "calc", label: "nums[j] − nums[i]", left: "12", op: "−", right: "9", result: "3" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: { "1,2": "visited", "2,3": "active" },
              caption: "dp[2][3] = dp[1][2] + 1 = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "The table is full and the longest chain is `dp[2][3] = 4`.\n\nTime is `O(n³)`: for every pair the code rescans all earlier indices. The next approaches remove that inner scan.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (arithmetic cells)",
              rows: [
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
                [2, 2, 2, 2],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
              caption: "the chain 3 → 6 → 9 → 12 lives on the superdiagonal",
            },
            { kind: "answer", label: "return", value: "4", sub: "3 → 6 → 9 → 12 · O(n³) time" },
          ],
        },
      ],
    },
    {
      id: "fix-the-difference",
      name: "Fix the difference",
      tagline: "Sweep every possible difference d; each sweep is one linear scan over the values.",
      time: "O(n·R), R = max − min",
      space: "O(R)",
      pseudocode: [
        "R = max(nums) - min(nums)",
        "best = 1",
        "for d in range(-R, R + 1):",
        "    length_at = {}",
        "    for x in nums:",
        "        length_at[x] = length_at.get(x - d, 0) + 1",
        "        best = max(best, length_at[x])",
        "return best",
      ],
      code: `def longest_arith_seq(nums):
    R = max(nums) - min(nums)
    best = 1
    for d in range(-R, R + 1):
        length_at = {}
        for x in nums:
            length_at[x] = length_at.get(x - d, 0) + 1
            best = max(best, length_at[x])
    return best`,
      steps: [
        {
          title: "Fix d, then scan once",
          body:
            "If the common difference `d` is known, the problem becomes one linear pass: when value `x` arrives, the best chain ending at `x` is one longer than the best chain ending at `x − d`.\n\nValues span `[3, 12]`, so `d` only ranges from −9 to 9. Start `best = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
            },
            { kind: "hash", label: "length_at", entries: [], emptyHint: "cleared at the start of each d" },
            { kind: "vars", items: [{ name: "d", value: "−9" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "d = −9: every lookup is in the future",
          body:
            "At `x = 3` the predecessor would be `3 − (−9) = 12` - a value that appears later, so its entry is still empty and `length_at[3] = 0 + 1 = 1`. Every value behaves the same way.\n\nA negative difference can only grow on an array that decreases; this one increases, so `best` stays 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "predecessor of 3", left: "3", op: "−", right: "(−9)", result: "12" },
            {
              kind: "hash",
              label: "length_at (after d = −9)",
              entries: [
                { key: "3", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "9", value: "1", state: "muted" },
                { key: "12", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "−9" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "d = 3: 6 − 3 = 3 → 1 + 1 = 2",
          body:
            "Skip ahead to the difference that matters. At `x = 3`: predecessor `3 − 3 = 0` is missing, so `length_at[3] = 1`.\n\nAt `x = 6`: predecessor `6 − 3 = 3` has length 1, so `length_at[6] = 1 + 1 = 2` and `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "predecessor", left: "6", op: "−", right: "3", result: "3" },
            { kind: "calc", label: "new length", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "length_at",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "6", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "3" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "At 9: 9 − 3 = 6 → 2 + 1 = 3",
          body:
            "The chain keeps growing. `9 − 3 = 6`, and `length_at[6] = 2`, so `length_at[9] = 3` and `best` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "predecessor", left: "9", op: "−", right: "3", result: "6" },
            { kind: "calc", label: "new length", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "length_at",
              entries: [
                { key: "3", value: "1", state: "muted" },
                { key: "6", value: "2", state: "found" },
                { key: "9", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "At 12: 12 − 3 = 9 → 3 + 1 = 4",
          body:
            "`12 − 3 = 9`, and `length_at[9] = 3` → `length_at[12] = 4`.\n\n`best` becomes 4: the whole array is one arithmetic chain.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "predecessor", left: "12", op: "−", right: "3", result: "9" },
            { kind: "calc", label: "new length", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "length_at",
              entries: [
                { key: "3", value: "1", state: "muted" },
                { key: "6", value: "2", state: "muted" },
                { key: "9", value: "3", state: "found" },
                { key: "12", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "3" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Other d values cannot beat 4",
          body:
            "`d = 6`: chains like 3 → 9 and 6 → 12, length 2. `d = 9`: 3 → 12, length 2. `d = 0`: all values are distinct, length 1. Positive differences above 3 and every negative one fall short.\n\nSo the sweep ends with `best = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "d", value: "−9 … 9 (all tried)" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "One dictionary pass per difference: `O(n·R)` time with `R = max − min ≤ 500`, and `O(R)` space. No pair table at all.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n·R) time · O(R) space" }],
        },
      ],
    },
    {
      id: "diff-to-length",
      name: "Hash of diff → length",
      tagline: "One dictionary per index remembers the best chain for every difference seen so far.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "best = 1",
        "dp = [{} for _ in range(n)]      # dp[i][d] = best chain ending at i with difference d",
        "for i in range(n):",
        "    for j in range(i):",
        "        d = nums[i] - nums[j]",
        "        dp[i][d] = dp[j].get(d, 1) + 1",
        "        best = max(best, dp[i][d])",
        "return best",
      ],
      code: `def longest_arith_seq(nums):
    n = len(nums)
    best = 1
    dp = [{} for _ in range(n)]
    for i in range(n):
        for j in range(i):
            d = nums[i] - nums[j]
            dp[i][d] = dp[j].get(d, 1) + 1
            best = max(best, dp[i][d])
    return best`,
      steps: [
        {
          title: "One dictionary per index",
          body:
            "Instead of a table over index pairs, store `dp[i][d]` - the longest arithmetic subsequence ending at index `i` with difference `d`. Only differences that actually occurred are stored, in a dictionary per index.\n\nStart: every dictionary is empty and `best = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 9, 12] },
            { kind: "hash", label: "dp[ i ]", entries: [], emptyHint: "all dictionaries empty" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 1, j = 0: d = 6 − 3 = 3",
          body:
            "Compute the difference first: `6 − 3 = 3`.\n\nLook it up in `dp[0]` - it is empty, so the default 1 is used: `dp[1][3] = 1 + 1 = 2`. `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "6", op: "−", right: "3", result: "3" },
            { kind: "hash", label: "dp[0] (lookup)", entries: [], emptyHint: "no entry for 3 → default 1" },
            { kind: "hash", label: "dp[1] (after)", entries: [{ key: "3", value: "2", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 0: d = 9 − 3 = 6",
          body:
            "`9 − 3 = 6`, and `dp[0]` has nothing stored for 6, so `dp[2][6] = 1 + 1 = 2`.\n\nNo improvement over `best = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 0: "visited", 2: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "9", op: "−", right: "3", result: "6" },
            { kind: "hash", label: "dp[0] (lookup)", entries: [], emptyHint: "no entry for 6 → default 1" },
            { kind: "hash", label: "dp[2] (after)", entries: [{ key: "6", value: "2", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 2, j = 1: d = 9 − 6 = 3",
          body:
            "`9 − 6 = 3`, and this time `dp[1][3] = 2` already exists: `dp[2][3] = 2 + 1 = 3`.\n\n`best` becomes 3 - the chain 3 → 6 → 9.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "9", op: "−", right: "6", result: "3" },
            { kind: "hash", label: "dp[1] (lookup)", entries: [{ key: "3", value: "2", state: "found" }] },
            {
              kind: "hash",
              label: "dp[2] (after)",
              entries: [
                { key: "6", value: "2", state: "muted" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3, j = 1: d = 12 − 6 = 6",
          body:
            "`12 − 6 = 6`; `dp[1]` has no entry for 6, so `dp[3][6] = 2`.\n\nNothing new - keep scanning.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 1: "visited", 3: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "12", op: "−", right: "6", result: "6" },
            { kind: "hash", label: "dp[1] (lookup)", entries: [{ key: "3", value: "2", state: "muted" }] },
            { kind: "hash", label: "dp[3] (after)", entries: [{ key: "6", value: "2", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 3, j = 2: d = 12 − 9 = 3",
          body:
            "`12 − 9 = 3`, and `dp[2][3] = 3` → `dp[3][3] = 3 + 1 = 4`.\n\n`best` becomes 4: the chain 3 → 6 → 9 → 12.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 9, 12],
              states: { 2: "visited", 3: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "12", op: "−", right: "9", result: "3" },
            {
              kind: "hash",
              label: "dp[2] (lookup)",
              entries: [
                { key: "6", value: "2", state: "muted" },
                { key: "3", value: "3", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "dp[3] (after)",
              entries: [
                { key: "6", value: "2", state: "muted" },
                { key: "3", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Each pair is processed once and each lookup is `O(1)`, so the time is `O(n²)`. Space is `O(n²)` in the worst case - index `i` can hold up to `i` different differences.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "dp[1]", value: "{3: 2}" },
                { key: "dp[2]", value: "{6: 2, 3: 3}" },
                { key: "dp[3]", value: "{6: 2, 3: 4}" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
