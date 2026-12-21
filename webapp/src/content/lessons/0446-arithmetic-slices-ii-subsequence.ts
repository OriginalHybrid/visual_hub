import type { Lesson } from "../../lib/types";

export const arithmeticSlicesIISubsequence: Lesson = {
  question: 446,
  statement:
    "Given an integer array `nums`, return the number of arithmetic subsequences of `nums`. A subsequence is arithmetic when it has at least three elements and the difference between every pair of consecutive elements is the same. Subsequences are index-based, so the same values at different indices count separately.",
  example: {
    input: "nums = [2, 4, 6, 8, 10]",
    output: "7",
    explanation:
      "The 7 arithmetic subsequences are [2,4,6], [4,6,8], [2,4,6,8], [2,6,10], [6,8,10], [4,6,8,10] and [2,4,6,8,10].",
  },
  tags: ["Array", "Dynamic Programming", "Hash Table"],
  approaches: [
    {
      id: "every-subsequence",
      name: "Check every subsequence",
      tagline: "Enumerate all 2^n index subsets, keep the ones of length at least 3, verify the gaps.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for mask in 0 .. 2^n - 1:",
        "    sub = elements of nums picked by mask",
        "    if len(sub) < 3: continue",
        "    d = sub[1] - sub[0]",
        "    if every later gap equals d: total += 1",
        "return total",
      ],
      code: `def number_of_arithmetic_slices(nums):
    n, total = len(nums), 0
    for mask in range(1 << n):
        sub = [nums[i] for i in range(n) if mask >> i & 1]
        if len(sub) < 3:
            continue
        d = sub[1] - sub[0]
        if all(sub[k] - sub[k-1] == d for k in range(2, len(sub))):
            total += 1
    return total`,
      steps: [
        {
          title: "2⁵ = 32 subsequences to try",
          body:
            "A subsequence is any subset of indices kept in order, so a bitmask of n bits describes one: bit i set means nums[i] is kept.\n\nWith n = 5 there are 2⁵ = 32 masks. We check each one and count the arithmetic ones.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [2, 4, 6, 8, 10] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "masks", value: "2⁵ = 32" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 7 → [2, 4, 6] ✓",
          body:
            "mask 7 = 0b00111 keeps indices 0, 1, 2: the subsequence [2, 4, 6]. First compute `d = 4 - 2 = 2`, then check the next gap: `6 - 4 = 2`.\n\n2 equals d, so this subsequence is arithmetic: `total = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "d = sub[1] − sub[0]", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "calc",
              label: "next gap",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "match",
              verdictText: "equals d = 2 → count it",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "mask 11 → [2, 4, 8] ✗",
          body:
            "mask 11 = 0b01011 keeps indices 0, 1, 3: [2, 4, 8]. Compute `d = 4 - 2 = 2`, then the next gap: `8 - 4 = 4`.\n\n4 does not equal d, so this subsequence is skipped and `total` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 1: "active", 3: "compare" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "d = sub[1] − sub[0]", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "calc",
              label: "next gap",
              left: "8",
              op: "−",
              right: "4",
              result: "4",
              verdict: "too-big",
              verdictText: "4 ≠ d = 2 → not arithmetic",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "masks 14 and 15 also pass",
          body:
            "mask 14 = 0b01110 → [4, 6, 8] with d = 2 and gap 2. mask 15 = 0b01111 → [2, 4, 6, 8] with d = 2 and every gap 2.\n\nTwo more hits: `total = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "new hits",
              entries: [
                { key: "mask 14 → [4, 6, 8]", value: "d=2 · gaps 2, 2 ✓", state: "found" },
                { key: "mask 15 → [2, 4, 6, 8]", value: "d=2 · gaps 2, 2, 2 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "mask 21 → [2, 6, 10] ✓",
          body:
            "mask 21 = 0b10101 keeps indices 0, 2, 4. Now `d = 6 - 2 = 4` and the next gap is `10 - 6 = 4`.\n\nEqual, so it counts: `total = 4`. A different difference works just as well.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 2: "active", 4: "active" },
              connectors: [{ from: 0, to: 4, label: "+4, +4", tone: "mint" }],
            },
            { kind: "calc", label: "d = sub[1] − sub[0]", left: "6", op: "−", right: "2", result: "4" },
            {
              kind: "calc",
              label: "next gap",
              left: "10",
              op: "−",
              right: "6",
              result: "4",
              verdict: "match",
              verdictText: "equals d = 4 → count it",
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "masks 28, 30, 31: the last three",
          body:
            "mask 28 → [6, 8, 10], mask 30 → [4, 6, 8, 10], mask 31 → [2, 4, 6, 8, 10]: all have d = 2 and all gaps equal 2.\n\nThree more hits bring `total` to 7 - every arithmetic subsequence has now been seen.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "new hits",
              entries: [
                { key: "mask 28 → [6, 8, 10]", value: "d=2 ✓", state: "found" },
                { key: "mask 30 → [4, 6, 8, 10]", value: "d=2 ✓", state: "found" },
                { key: "mask 31 → [2, 4, 6, 8, 10]", value: "d=2 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "All 32 masks were checked and exactly 7 were arithmetic subsequences.\n\nThis is correct by definition but exponential - n = 30 would already mean a billion masks.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "O(2ⁿ · n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "dp-on-pairs",
      name: "DP on pairs",
      tagline: "dp[j][i] counts arithmetic subsequences ending with the pair (j, i); extend any pair before j with the same gap.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dp[j][i] = arithmetic subsequences ending with the pair (j, i)",
        "total = 0",
        "for i in 0 .. n-1:",
        "    for j in 0 .. i-1:",
        "        d = nums[i] - nums[j]",
        "        dp[j][i] = 1                    # the pair (j, i) itself",
        "        for p in 0 .. j-1:",
        "            if nums[j] - nums[p] == d:",
        "                dp[j][i] += dp[p][j]    # extend sequences ending at (p, j)",
        "        total += dp[j][i] - 1           # keep only length >= 3",
        "return total",
      ],
      code: `def number_of_arithmetic_slices(nums):
    n, total = len(nums), 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i):
            d = nums[i] - nums[j]
            dp[j][i] = 1
            for p in range(j):
                if nums[j] - nums[p] == d:
                    dp[j][i] += dp[p][j]
            total += dp[j][i] - 1
    return total`,
      steps: [
        {
          title: "A table for every ending pair",
          body:
            "`dp[j][i]` answers: how many arithmetic subsequences of length at least 2 end with nums[j] then nums[i]? A pair is identified by two indices, so the table is n × n.\n\nEvery pair starts at 1 (itself). When an earlier pair `(p, j)` has the same difference, all sequences ending there can be extended by i. At the end we sum `dp[j][i] - 1` - dropping the bare length-2 pair.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [2, 4, 6, 8, 10] },
            {
              kind: "matrix",
              label: "dp (row = j, col = i)",
              rows: [
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
              ],
              caption: "only cells with j < i are ever filled",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pair (0, 1): d = 4 − 2 = 2",
          body:
            "Take the first pair, j = 0 and i = 1. Compute the difference they share: `d = nums[1] - nums[0] = 2`.\n\nBefore touching the table, look for earlier pairs to extend - there are none before index 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "No extension → dp[0][1] = 1",
          body:
            "The inner loop over p finds nothing, so the pair stays a single length-2 sequence: `dp[0][1] = 1`.\n\n`total += 1 - 1 = 0`, because length 2 is not an arithmetic subsequence yet.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["-", 1, "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "0,1": "found" },
            },
            { kind: "calc", label: "total += dp[0][1] − 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pair (1, 2): d = 2, extend [2, 4]",
          body:
            "Now j = 1, i = 2: `d = 6 - 4 = 2`. Scan p < 1: `nums[1] - nums[0] = 4 - 2 = 2`, which equals d.\n\nSo `dp[1][2] = 1 + dp[0][1] = 1 + 1 = 2`: the pair [4, 6] and the extended [2, 4, 6]. `total += 2 - 1 = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [
                { name: "p", index: 0, tone: "muted" },
                { name: "j", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "6", op: "−", right: "4", result: "2" },
            {
              kind: "calc",
              label: "nums[j] − nums[p]",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "equals d → extend",
            },
            { kind: "vars", items: [{ name: "dp[1][2]", value: "1 + 1 = 2", state: "found" }, { name: "total", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "Pair (1, 3): d = 4, no match",
          body:
            "j = 1, i = 3: `d = 8 - 4 = 4`. The only earlier p is 0, and `nums[1] - nums[0] = 2`, which is not 4.\n\nNo extension: `dp[1][3] = 1` and `total` stays 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "active", 3: "active" },
              pointers: [
                { name: "p", index: 0, tone: "muted" },
                { name: "j", index: 1 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "8", op: "−", right: "4", result: "4" },
            {
              kind: "calc",
              label: "nums[j] − nums[p]",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≠ d = 4 → skip p",
            },
            { kind: "vars", items: [{ name: "dp[1][3]", value: "1" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "Pair (2, 3): dp[2][3] = 1 + 2 = 3",
          body:
            "j = 2, i = 3: `d = 8 - 6 = 2`. Check p = 0: `6 - 2 = 4` ≠ 2. Check p = 1: `6 - 4 = 2` - match, and `dp[1][2] = 2`.\n\nSo `dp[2][3] = 1 + 2 = 3` ([6,8], [4,6,8], [2,4,6,8]) and `total = 1 + 2 = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "8", op: "−", right: "6", result: "2" },
            {
              kind: "hash",
              label: "p checks",
              entries: [
                { key: "p=0: 6 − 2", value: "4 ≠ 2", state: "muted" },
                { key: "p=1: 6 − 4", value: "2 = d ✓ · dp[1][2] = 2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "dp[2][3]", value: "1 + 2 = 3", state: "found" }, { name: "total", value: "1 + 2 = 3", state: "found" }] },
          ],
        },
        {
          title: "Pair (2, 4): dp[2][4] = 2",
          body:
            "j = 2, i = 4: `d = 10 - 6 = 4`. p = 0 gives `6 - 2 = 4` - match, with `dp[0][2] = 1`.\n\n`dp[2][4] = 1 + 1 = 2` ([6,10], [2,6,10]) and `total = 3 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 2: "active", 4: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "d = 4", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "10", op: "−", right: "6", result: "4" },
            {
              kind: "calc",
              label: "nums[j] − nums[p]",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "equals d · dp[0][2] = 1",
            },
            { kind: "vars", items: [{ name: "dp[2][4]", value: "1 + 1 = 2", state: "found" }, { name: "total", value: "3 + 1 = 4", state: "found" }] },
          ],
        },
        {
          title: "Pair (3, 4): dp[3][4] = 1 + 3 = 4",
          body:
            "The last pair: j = 3, i = 4, `d = 10 - 8 = 2`. p = 0 → 6, p = 1 → 4, both ≠ 2. p = 2 → `8 - 6 = 2` - match, and `dp[2][3] = 3`.\n\n`dp[3][4] = 1 + 3 = 4` and `total = 4 + 3 = 7`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "j", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "10", op: "−", right: "8", result: "2" },
            {
              kind: "hash",
              label: "p checks",
              entries: [
                { key: "p=0: 8 − 2", value: "6 ≠ 2", state: "muted" },
                { key: "p=1: 8 − 4", value: "4 ≠ 2", state: "muted" },
                { key: "p=2: 8 − 6", value: "2 = d ✓ · dp[2][3] = 3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "dp[3][4]", value: "1 + 3 = 4", state: "found" }, { name: "total", value: "4 + 3 = 7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "The final table stores every pair's count; summing `dp[j][i] - 1` over all pairs gives 7.\n\nThere are O(n²) pairs, and each scans up to n earlier indices - O(n³) time, O(n²) space. The next approach replaces the inner scan with a dictionary lookup.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["-", 1, 1, 1, 1],
                ["-", "-", 2, 1, 1],
                ["-", "-", "-", 3, 2],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "hash-of-diffs",
      name: "Hash of difference counts",
      tagline: "dp[i] is a dict: difference → how many sequences end at i. A lookup replaces the p-scan.",
      time: "O(n²)",
      space: "O(n · d)",
      pseudocode: [
        "total = 0",
        "dp = [empty dict for each index]",
        "for i in 1 .. n-1:",
        "    for j in 0 .. i-1:",
        "        d = nums[i] - nums[j]",
        "        dp[i][d] += 1                  # the pair (j, i)",
        "        if d in dp[j]:",
        "            dp[i][d] += dp[j][d]       # extend sequences ending at j",
        "            total += dp[j][d]",
        "return total",
      ],
      code: `from collections import defaultdict

def number_of_arithmetic_slices(nums):
    total = 0
    dp = [defaultdict(int) for _ in nums]
    for i in range(1, len(nums)):
        for j in range(i):
            d = nums[i] - nums[j]
            dp[i][d] += 1
            if d in dp[j]:
                dp[i][d] += dp[j][d]
                total += dp[j][d]
    return total`,
      steps: [
        {
          title: "One dictionary per index",
          body:
            "Same recurrence as before, but the third loop disappears: `dp[i][d]` is the number of arithmetic subsequences of length at least 2 ending at i whose last difference is d.\n\nWhen we process the pair (j, i) with difference d, the whole p-scan is answered by one lookup: `dp[j][d]` already counts everything ending at j with that difference.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [2, 4, 6, 8, 10] },
            {
              kind: "hash",
              label: "dp",
              entries: [],
              emptyHint: "dp[0] .. dp[4] are all empty dicts",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 0: d = 2, dp[0] has no 2",
          body:
            "First pair: `d = 4 - 2 = 2`. Add the pair itself: `dp[1][2] += 1` → 1.\n\nThen look up 2 in dp[0] - it is empty, so nothing is extended and `total` stays 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "4", op: "−", right: "2", result: "2" },
            { kind: "hash", label: "dp[0]", entries: [], emptyHint: "no key 2" },
            { kind: "hash", label: "dp[1] after update", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2, j = 0: d = 4, dp[0] has no 4",
          body:
            "`d = 6 - 2 = 4`, so `dp[2][4] = 1`. dp[0] is still empty - no 4 to extend.\n\n`total` stays 0. A miss costs one lookup and changes nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "6", op: "−", right: "2", result: "4" },
            { kind: "hash", label: "dp[0]", entries: [], emptyHint: "no key 4" },
            { kind: "hash", label: "dp[2] after update", entries: [{ key: "4", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2, j = 1: d = 2 → extend 1",
          body:
            "`d = 6 - 4 = 2`, so `dp[2][2]` becomes 1. Now look up 2 in dp[1] = {2: 1} - **found**, so add that 1: `dp[2][2] = 1 + 1 = 2`.\n\nEach of those sequences grows by one element (the [2, 4] becomes [2, 4, 6]), so `total += dp[1][2] = 1` → total 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "6", op: "−", right: "4", result: "2" },
            { kind: "hash", label: "dp[1]", entries: [{ key: "2", value: "1", state: "found" }] },
            { kind: "calc", label: "dp[2][2] = 1 + dp[1][2]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "i = 3, j = 1: d = 4, dp[1] has no 4",
          body:
            "`d = 8 - 4 = 4`, so `dp[3][4] = 1`. dp[1] only holds key 2 - the lookup misses.\n\nNote that (3, 0) also contributed nothing: dp[0] is empty. `total` stays 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "8", op: "−", right: "4", result: "4" },
            { kind: "hash", label: "dp[1]", entries: [{ key: "2", value: "1", state: "muted" }] },
            {
              kind: "hash",
              label: "dp[3] after update",
              entries: [
                { key: "6", value: "1", state: "muted" },
                { key: "4", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "i = 3, j = 2: d = 2 → extend 2",
          body:
            "`d = 8 - 6 = 2`. Look up 2 in dp[2] = {4: 1, 2: 2} - found with value 2. So `dp[3][2] = 1 + 2 = 3` and `total = 1 + 2 = 3`.\n\nThe p-scan from the previous approach is now a single dict access.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "8", op: "−", right: "6", result: "2" },
            {
              kind: "hash",
              label: "dp[2]",
              entries: [
                { key: "4", value: "1" },
                { key: "2", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "dp[3][2] = 1 + dp[2][2]", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "1 + 2 = 3", state: "found" }] },
          ],
        },
        {
          title: "i = 4, j = 2: d = 4 → extend 1",
          body:
            "`d = 10 - 6 = 4`. dp[2][4] = 1, so `dp[4][4] = 1 + 1 = 2` and `total = 3 + 1 = 4`.\n\nPairs (4, 0) and (4, 1) missed: dp[0] is empty and dp[1] has no key 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 2: "active", 4: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "d = 4", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "10", op: "−", right: "6", result: "4" },
            {
              kind: "hash",
              label: "dp[2]",
              entries: [
                { key: "4", value: "1", state: "found" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "calc", label: "dp[4][4] = 1 + dp[2][4]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "3 + 1 = 4", state: "found" }] },
          ],
        },
        {
          title: "i = 4, j = 3: d = 2 → extend 3",
          body:
            "Last pair: `d = 10 - 8 = 2`. dp[3] = {6: 1, 4: 1, 2: 3}, so the lookup returns 3. `dp[4][2] = 1 + 3 = 4` and `total = 4 + 3 = 7`.\n\nThose 3 extensions are [6, 8, 10], [4, 6, 8, 10] and [2, 4, 6, 8, 10].",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 8, 10],
              states: { 3: "active", 4: "active" },
              pointers: [
                { name: "j", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "d = 2", tone: "amber" }],
            },
            { kind: "calc", label: "d = nums[i] − nums[j]", left: "10", op: "−", right: "8", result: "2" },
            {
              kind: "hash",
              label: "dp[3]",
              entries: [
                { key: "6", value: "1" },
                { key: "4", value: "1" },
                { key: "2", value: "3", state: "found" },
              ],
            },
            { kind: "calc", label: "dp[4][2] = 1 + dp[3][2]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4 + 3 = 7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "All O(n²) pairs were processed, each with O(1) dictionary work - O(n²) time. The space is the sum of the dictionary sizes, O(n · d) where d is the number of distinct differences.\n\nThe final dicts hold every sequence count; `total` accumulated only the extensions, which are exactly the subsequences of length at least 3.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "final dp",
              entries: [
                { key: "dp[0]", value: "{}" },
                { key: "dp[1]", value: "{2: 1}" },
                { key: "dp[2]", value: "{4: 1, 2: 2}" },
                { key: "dp[3]", value: "{6: 1, 4: 1, 2: 3}" },
                { key: "dp[4]", value: "{8: 1, 6: 1, 4: 2, 2: 4}" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n²) time · O(n · d) space" },
          ],
        },
      ],
    },
  ],
};
