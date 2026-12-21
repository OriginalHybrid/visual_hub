import type { Lesson } from "../../lib/types";

export const splitArrayLargestSum: Lesson = {
  question: 410,
  statement:
    "Given an integer array `nums` and an integer `k`, split `nums` into `k` non-empty contiguous subarrays and return the smallest possible largest subarray sum.",
  example: {
    input: "nums = [7, 2, 5, 10, 8], k = 2",
    output: "18",
    explanation: "Splitting as [7, 2, 5] | [10, 8] gives sums 14 and 18 - the largest is 18, and no split does better.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "try-all-splits",
      name: "Try every split",
      tagline: "Enumerate every way to place k − 1 cuts and keep the smallest largest part.",
      time: "O(C(n−1, k−1) · n)",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for cuts in combinations(range(1, n), k - 1):",
        "    start, largest = 0, 0",
        "    for end in cuts + (n,):",
        "        part = sum(nums[start:end])",
        "        largest = max(largest, part)",
        "        start = end",
        "    best = min(best, largest)",
        "return best",
      ],
      code: `from itertools import combinations

def split_array(nums, k):
    best = float("inf")
    for cuts in combinations(range(1, len(nums)), k - 1):
        start, largest = 0, 0
        for end in cuts + (len(nums),):
            largest = max(largest, sum(nums[start:end]))
            start = end
        best = min(best, largest)
    return best`,
      steps: [
        {
          title: "k parts need k − 1 cuts",
          body:
            "Splitting into k non-empty parts means placing k − 1 cuts in the n − 1 gaps between elements. For `k = 2` that is a single cut with 4 possible positions, and `combinations` enumerates them all.\n\n`best` keeps the smallest largest-part seen so far.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              caption: "cut positions are the gaps before indexes 1, 2, 3, 4",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "cuts needed", value: "1" },
                { name: "candidates", value: "C(4, 1) = 4" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "cut = 1: 7 | 25",
          body:
            "First candidate: cut after index 0, so the parts are `nums[0:1] = [7]` and `nums[1:5] = [2, 5, 10, 8]`.\n\nSum both parts, take the larger, then offer it to `best`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 1, tone: "mint" }],
              window: { from: 0, to: 0 },
              caption: "part 1 in the window · part 2 after the cut",
            },
            { kind: "vars", items: [{ name: "part 1", value: "7" }, { name: "part 2", value: "2+5+10+8 = 25" }] },
            { kind: "calc", label: "largest part", left: "7", op: "vs", right: "25", result: "25" },
            { kind: "vars", items: [{ name: "best", value: "min(∞, 25) = 25", state: "found" }] },
          ],
        },
        {
          title: "cut = 2: 9 | 23",
          body:
            "Cut after index 1: parts `[7, 2]` and `[5, 10, 8]`, with sums 9 and 23.\n\nThe largest is 23, and `23 < 25` - so `best` improves to 23.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 2, tone: "mint" }],
              window: { from: 0, to: 1 },
              caption: "part 1 in the window · part 2 after the cut",
            },
            { kind: "vars", items: [{ name: "part 1", value: "7+2 = 9" }, { name: "part 2", value: "5+10+8 = 23" }] },
            { kind: "calc", label: "largest part", left: "9", op: "vs", right: "23", result: "23" },
            { kind: "vars", items: [{ name: "best", value: "min(25, 23) = 23", state: "found" }] },
          ],
        },
        {
          title: "cut = 3: 14 | 18",
          body:
            "Cut after index 2: parts `[7, 2, 5]` and `[10, 8]`, with sums 14 and 18.\n\nLargest 18 beats 23, so `best` becomes 18. This is the split the example returns.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 3, tone: "mint" }],
              window: { from: 0, to: 2 },
              caption: "part 1 in the window · part 2 after the cut",
            },
            { kind: "vars", items: [{ name: "part 1", value: "7+2+5 = 14" }, { name: "part 2", value: "10+8 = 18" }] },
            { kind: "calc", label: "largest part", left: "14", op: "vs", right: "18", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "min(23, 18) = 18", state: "found" }] },
          ],
        },
        {
          title: "cut = 4: 24 | 8 - no improvement",
          body:
            "The last cut leaves `[7, 2, 5, 10]` and `[8]`: sums 24 and 8, largest 24.\n\n`24 < 18` is false, so `best` stays 18.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "visited" },
              pointers: [{ name: "cut", index: 4, tone: "mint" }],
              window: { from: 0, to: 3 },
              caption: "part 1 in the window · part 2 after the cut",
            },
            { kind: "vars", items: [{ name: "part 1", value: "7+2+5+10 = 24" }, { name: "part 2", value: "8" }] },
            { kind: "calc", label: "largest part", left: "24", op: "vs", right: "8", result: "24" },
            { kind: "vars", items: [{ name: "best", value: "min(18, 24) = 18", state: "muted" }] },
          ],
        },
        {
          title: "Return 18",
          body:
            "Every cut was tried. The smallest largest-part is 18, produced by cut = 3: `[7, 2, 5] | [10, 8]`.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why this is only the easy version",
            text: "There are C(n−1, k−1) cut sets. For n = 100 and k = 50 that is astronomically many - the other approaches avoid the enumeration.",
          },
          visual: [
            {
              kind: "array",
              label: "winning split",
              values: [7, 2, 5, 10, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "[7, 2, 5] | [10, 8] → max(14, 18) = 18",
            },
            { kind: "answer", label: "return", value: "18" },
          ],
        },
      ],
    },
    {
      id: "dp",
      name: "Dynamic programming",
      tagline: "Build the best split for every prefix and every number of parts, one cut at a time.",
      time: "O(k·n²)",
      space: "O(k·n)",
      pseudocode: [
        "prefix[0] = 0",
        "for i, num in enumerate(nums): prefix[i+1] = prefix[i] + num",
        "dp = (k+1) × (n+1) table of infinity",
        "dp[0][0] = 0",
        "for parts in range(1, k + 1):",
        "    for end in range(parts, n + 1):",
        "        for cut in range(parts - 1, end):",
        "            largest = max(dp[parts-1][cut], prefix[end] - prefix[cut])",
        "            dp[parts][end] = min(dp[parts][end], largest)",
        "return dp[k][n]",
      ],
      code: `def split_array(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, num in enumerate(nums):
        prefix[i + 1] = prefix[i] + num
    dp = [[float("inf")] * (n + 1) for _ in range(k + 1)]
    dp[0][0] = 0
    for parts in range(1, k + 1):
        for end in range(parts, n + 1):
            for cut in range(parts - 1, end):
                largest = max(dp[parts - 1][cut], prefix[end] - prefix[cut])
                dp[parts][end] = min(dp[parts][end], largest)
    return dp[k][n]`,
      steps: [
        {
          title: "Prefix sums: any part sum in O(1)",
          body:
            "`prefix[i]` is the sum of the first `i` numbers, so the part `nums[cut:end]` is just `prefix[end] - prefix[cut]` - no inner loop needed.\n\nEach entry is one addition: 7, 7+2 = 9, 9+5 = 14, 14+10 = 24, 24+8 = 32.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [7, 2, 5, 10, 8] },
            { kind: "array", label: "prefix", values: [0, 7, 9, 14, 24, 32] },
            { kind: "calc", label: "example: sum(nums[1:3])", left: "prefix[3]", op: "−", right: "prefix[1]", result: "14 − 7 = 7" },
          ],
        },
        {
          title: "Initialize the dp table",
          body:
            "`dp[parts][end]` = the smallest possible largest part when the first `end` numbers are split into `parts` groups. Every cell starts at ∞ - no split is known yet.\n\nRows are `parts = 0..2`, columns are `end = 0..5`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              caption: "row = parts used · column = first `end` numbers",
            },
          ],
        },
        {
          title: "Base case: dp[0][0] = 0",
          body:
            "Zero numbers split into zero parts has largest part 0 - the only finite cell in row 0. Every other `dp[0][end]` stays ∞ because numbers cannot be covered with no parts.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "dp[0][0]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "parts = 1: the whole prefix is one part",
          body:
            "With one part the only possible cut is 0, so `dp[1][end] = max(dp[0][0], prefix[end] - prefix[0]) = prefix[end]`.\n\nRow 1 becomes exactly the prefix sums. `dp[1][0]` stays ∞: an empty prefix cannot fill one part.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "0,0": "muted", "1,1": "found", "1,2": "found", "1,3": "found", "1,4": "found", "1,5": "found" },
            },
            { kind: "vars", items: [{ name: "dp[1][end]", value: "prefix[end]" }] },
          ],
        },
        {
          title: "Cell (2, 2): only cut = 1",
          body:
            "Two parts covering the first 2 numbers: the last part must start at cut = 1. Its sum is `prefix[2] - prefix[1] = 9 - 7 = 2`, and the first part's best is `dp[1][1] = 7`.\n\nThe largest part is `max(7, 2) = 7`, so `dp[2][2] = 7`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "∞", "∞", "∞"],
              ],
              states: { "1,1": "active", "2,2": "found" },
            },
            { kind: "calc", label: "last part", left: "prefix[2]", op: "−", right: "prefix[1]", result: "9 − 7 = 2" },
            { kind: "calc", label: "largest part", left: "7", op: "vs", right: "2", result: "7" },
            { kind: "vars", items: [{ name: "dp[2][2]", value: "min(∞, 7) = 7", state: "found" }] },
          ],
        },
        {
          title: "Cell (2, 3): compare cut = 1 and 2",
          body:
            "The last part can start at cut = 1 or cut = 2.\n\ncut = 1: `max(dp[1][1] = 7, 14 − 7 = 7) = 7`. cut = 2: `max(dp[1][2] = 9, 14 − 9 = 5) = 9`. Keep the smaller largest part: `dp[2][3] = 7`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "7", "∞", "∞"],
              ],
              states: { "1,1": "active", "1,2": "active", "2,3": "found" },
            },
            { kind: "calc", label: "cut = 1", left: "7", op: "vs", right: "7", result: "7" },
            { kind: "calc", label: "cut = 2", left: "9", op: "vs", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "dp[2][3]", value: "min(7, 9) = 7", state: "found" }] },
          ],
        },
        {
          title: "Cell (2, 4): three cuts to compare",
          body:
            "Now cut can be 1, 2 or 3. Last-part sums are 24 − 7 = 17, 24 − 9 = 15, 24 − 14 = 10, paired with first-part bests 7, 9, 14.\n\nThe maxima are 17, 15 and 14 - the smallest is 14, so `dp[2][4] = 14`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "7", "14", "∞"],
              ],
              states: { "1,1": "active", "1,2": "active", "1,3": "active", "2,4": "found" },
            },
            { kind: "calc", label: "cut = 1", left: "7", op: "vs", right: "17", result: "17" },
            { kind: "calc", label: "cut = 2", left: "9", op: "vs", right: "15", result: "15" },
            { kind: "calc", label: "cut = 3", left: "14", op: "vs", right: "10", result: "14" },
            { kind: "vars", items: [{ name: "dp[2][4]", value: "min(17, 15, 14) = 14", state: "found" }] },
          ],
        },
        {
          title: "Cell (2, 5): cuts 1 and 2",
          body:
            "The last cell covers all 5 numbers. Try cut = 1 and cut = 2 first: last-part sums are 32 − 7 = 25 and 32 − 9 = 23, against first-part bests 7 and 9.\n\nBoth candidates are large - and we have not computed the other cuts yet.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "7", "14", "∞"],
              ],
              states: { "1,1": "active", "1,2": "active", "2,5": "compare" },
            },
            { kind: "calc", label: "cut = 1", left: "7", op: "vs", right: "25", result: "25" },
            { kind: "calc", label: "cut = 2", left: "9", op: "vs", right: "23", result: "23" },
          ],
        },
        {
          title: "Cell (2, 5): cuts 3 and 4",
          body:
            "cut = 3: last part is `nums[3:5] = 10 + 8 = 18`, first part best is 14 → `max(14, 18) = 18`. cut = 4: `max(24, 8) = 24`.\n\nThe four candidates are 25, 23, 18, 24 - the smallest is 18, which corresponds to `[7, 2, 5] | [10, 8]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "7", "14", "∞"],
              ],
              states: { "1,3": "active", "1,4": "active", "2,5": "compare" },
            },
            { kind: "calc", label: "cut = 3", left: "14", op: "vs", right: "18", result: "18" },
            { kind: "calc", label: "cut = 4", left: "24", op: "vs", right: "8", result: "24" },
          ],
        },
        {
          title: "dp[2][5] = 18 → return",
          body:
            "The smallest of 25, 23, 18, 24 is 18, so `dp[2][5] = 18`. The answer is `dp[k][n]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["0", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "7", "9", "14", "24", "32"],
                ["∞", "∞", "7", "7", "14", "18"],
              ],
              states: { "2,5": "found" },
            },
            { kind: "vars", items: [{ name: "min(25, 23, 18, 24)", value: "18", state: "found" }] },
            { kind: "answer", label: "return", value: "18", sub: "dp[2][5] · [7, 2, 5] | [10, 8]" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the answer",
      tagline: "Guess a cap, greedily count the parts it needs, and use that count to move the bounds.",
      time: "O(n log(sum(nums)))",
      space: "O(1)",
      pseudocode: [
        "parts_needed(cap):",
        "    parts, total = 1, 0",
        "    for num in nums:",
        "        total += num",
        "        if total > cap:",
        "            total, parts = num, parts + 1",
        "    return parts",
        "low, high = max(nums), sum(nums)",
        "while low < high:",
        "    mid = (low + high) // 2",
        "    if parts_needed(mid) <= k: high = mid",
        "    else: low = mid + 1",
        "return low",
      ],
      code: `def split_array(nums, k):
    def parts_needed(cap):
        parts, total = 1, 0
        for num in nums:
            total += num
            if total > cap:
                total = num
                parts += 1
        return parts

    low, high = max(nums), sum(nums)
    while low < high:
        mid = (low + high) // 2
        if parts_needed(mid) <= k:
            high = mid
        else:
            low = mid + 1
    return low`,
      steps: [
        {
          title: "The answer lies between 10 and 32",
          body:
            "No part can be smaller than the largest single number - `max(nums) = 10` must live inside some part. And one part holding everything gives `sum(nums) = 32`.\n\nSo binary search `low = 10`, `high = 32`, always keeping the answer inside [low, high].",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 3: "active" },
              caption: "the largest element is the smallest possible cap",
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "max = 10" },
                { name: "high", value: "sum = 32" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Probe 21: 2 parts needed",
          body:
            "`mid = (10 + 32) // 2 = 21`. Greedily pack numbers while the running total stays ≤ 21: 7, then 9, then 14. Adding 10 would make 24 > 21, so cut - 10 starts part 2 - and 10 + 8 = 18 still fits.\n\nTwo parts suffice, because never cutting early always uses the fewest parts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(10 + 32)", op: "//", right: "2", result: "21" },
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 3 }],
              window: { from: 0, to: 2 },
              caption: "[7, 2, 5] = 14 · [10, 8] = 18",
            },
            { kind: "calc", label: "adding 10", left: "14", op: "+", right: "10", result: "24", verdict: "too-big", verdictText: "24 > cap 21 → cut" },
            { kind: "vars", items: [{ name: "parts", value: "2" }] },
          ],
        },
        {
          title: "2 ≤ 2 → cap 21 works → high = 21",
          body:
            "The cap allows k parts or fewer, so 21 is a valid answer - maybe not the smallest. The answer is ≤ 21, so `high` moves down to `mid` (not mid − 1: 21 itself might be the answer).",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "low", value: "10" }, { name: "high", value: "21", state: "active" }] },
          ],
        },
        {
          title: "Probe 15: 3 parts needed",
          body:
            "`mid = (10 + 21) // 2 = 15`. Pack again: 7 + 2 + 5 = 14 fits; adding 10 gives 24 > 15 → cut, part 2 is 10; adding 8 gives 18 > 15 → cut again, 8 starts part 3.\n\nThe parts are [7, 2, 5], [10], [8] - three of them.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(10 + 21)", op: "//", right: "2", result: "15" },
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "compare" },
              window: { from: 0, to: 2 },
              caption: "parts: [7, 2, 5] | [10] | [8]",
            },
            { kind: "calc", label: "adding 10", left: "14", op: "+", right: "10", result: "24", verdict: "too-big", verdictText: "24 > cap 15 → cut" },
            { kind: "calc", label: "adding 8", left: "10", op: "+", right: "8", result: "18", verdict: "too-big", verdictText: "18 > cap 15 → cut again" },
            { kind: "vars", items: [{ name: "parts", value: "3" }] },
          ],
        },
        {
          title: "3 > 2 → cap 15 is too small → low = 16",
          body:
            "Needing more than k parts means no split into 2 parts keeps every part ≤ 15. The answer must be larger, so `low = mid + 1 = 16`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "low", value: "16", state: "active" }, { name: "high", value: "21" }] },
          ],
        },
        {
          title: "Probe 18: 2 parts needed",
          body:
            "`mid = (16 + 21) // 2 = 18`. Pack: 14 fits; 14 + 10 = 24 > 18 → cut, part 2 starts at 10; 10 + 8 = 18 is not > 18, so 8 stays in the same part.\n\nThe boundary matters: the code cuts only when strictly over the cap. Parts: [7, 2, 5] and [10, 8].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(16 + 21)", op: "//", right: "2", result: "18" },
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 3 }],
              window: { from: 0, to: 2 },
              caption: "[7, 2, 5] = 14 · [10, 8] = 18",
            },
            { kind: "calc", label: "adding 10", left: "14", op: "+", right: "10", result: "24", verdict: "too-big", verdictText: "24 > cap 18 → cut" },
            { kind: "calc", label: "adding 8", left: "10", op: "+", right: "8", result: "18", verdict: "match", verdictText: "18 ≤ cap 18 → no cut" },
            { kind: "vars", items: [{ name: "parts", value: "2" }] },
          ],
        },
        {
          title: "2 ≤ 2 → cap 18 works → high = 18",
          body:
            "18 is feasible, so the answer is at most 18. `high` becomes 18 - the range is now [16, 18].",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "low", value: "16" }, { name: "high", value: "18", state: "active" }] },
          ],
        },
        {
          title: "Probe 17: 3 parts needed",
          body:
            "`mid = (16 + 18) // 2 = 17`. Pack: 14; adding 10 gives 24 > 17 → cut; adding 8 gives 18 > 17 → cut again.\n\nThree parts are needed, so 17 cannot be the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(16 + 18)", op: "//", right: "2", result: "17" },
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 5, 10, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "compare" },
              window: { from: 0, to: 2 },
              caption: "parts: [7, 2, 5] | [10] | [8]",
            },
            { kind: "calc", label: "adding 10", left: "14", op: "+", right: "10", result: "24", verdict: "too-big", verdictText: "24 > cap 17 → cut" },
            { kind: "calc", label: "adding 8", left: "10", op: "+", right: "8", result: "18", verdict: "too-big", verdictText: "18 > cap 17 → cut again" },
            { kind: "vars", items: [{ name: "parts", value: "3" }] },
          ],
        },
        {
          title: "3 > 2 → low = 18 → return 18",
          body:
            "17 is too small, so `low = 17 + 1 = 18`. Now `low = high = 18`, the loop ends, and `low` is the smallest feasible cap.\n\nThe example's answer is confirmed: 18.",
          pseudoLine: 12,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why binary search is valid",
            text: "Feasibility is monotone: if cap c works, every larger cap works too. That is exactly the shape binary search needs.",
          },
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "low", value: "18", state: "active" }, { name: "high", value: "18", state: "active" }] },
            { kind: "answer", label: "return", value: "18", sub: "O(n log(sum(nums))) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
