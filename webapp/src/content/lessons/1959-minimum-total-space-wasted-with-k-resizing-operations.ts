import type { Lesson } from "../../lib/types";

export const minTotalSpaceWasted: Lesson = {
  question: 1959,
  statement:
    "You are designing a dynamic array. `nums[t]` is the number of elements it must hold at time `t`, so the capacity at time `t` must be at least `nums[t]`, and the space wasted there is `capacity - nums[t]`. The initial capacity is free to choose, and you may resize at most `k` times. Return the minimum total wasted space over all times.",
  example: {
    input: "nums = [10,20,15,30,20], k = 2",
    output: "15",
    explanation:
      "Use capacities [10, 20, 20, 30, 30]: waste (10-10) + (20-20) + (20-15) + (30-30) + (30-20) = 15.",
  },
  tags: ["Array", "Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "brute-partitions",
      name: "Try every resize plan",
      tagline: "Enumerate every way to cut the array into at most k+1 segments and keep the cheapest.",
      time: "O(2^n · n)",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for cuts in all subsets of {1..n-1} with len(cuts) <= k:",
        "    start = 0",
        "    waste = 0",
        "    for end in cuts + [n]:",
        "        segment = nums[start:end]",
        "        waste += max(segment) * len(segment) - sum(segment)",
        "        start = end",
        "    best = min(best, waste)",
        "return best",
      ],
      code: `from itertools import combinations
def min_space_wasted(nums, k):
    n = len(nums)
    best = float("inf")
    for cuts_count in range(min(k, n - 1) + 1):
        for cuts in combinations(range(1, n), cuts_count):
            start, waste = 0, 0
            for end in cuts + (n,):
                segment = nums[start:end]
                waste += max(segment) * len(segment) - sum(segment)
                start = end
            best = min(best, waste)
    return best`,
      steps: [
        {
          title: "Every resize plan is a set of cuts",
          body:
            "`k` resizes split the timeline into at most `k + 1` segments, and inside one segment the capacity never changes - so it must be the segment's maximum. A plan is just a choice of up to `k` cut positions among the `n - 1` gaps.\n\nFor `n = 5, k = 2` there are C(4,0) + C(4,1) + C(4,2) = 1 + 4 + 6 = **11 plans**. We score each one.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              caption: "cut positions sit between the cells",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "2" },
                { name: "plans", value: "11" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "No cuts: one segment",
          body:
            "With zero cuts the capacity is the global maximum 30 for all five times. The segment's waste is `max × len − sum`: `30 × 5 − 95 = 55`.\n\nThat is the first value of `best`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              window: { from: 0, to: 4 },
              caption: "one segment: capacity 30 everywhere",
            },
            { kind: "calc", label: "segment waste", left: "30 × 5", op: "−", right: "95", result: "55" },
            { kind: "vars", items: [{ name: "best", value: "55", state: "new" }] },
          ],
        },
        {
          title: "One cut, after 10",
          body:
            "Now the timeline is `[10]` and `[20,15,30,20]`. The first segment wastes 0 (capacity 10); the second uses capacity 30: `30 × 4 − 85 = 35`.\n\nTotal 35 - better than 55, so `best` drops to 35.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              states: { 0: "visited", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              caption: "[10] · [20,15,30,20]",
            },
            { kind: "calc", label: "second segment", left: "30 × 4", op: "−", right: "85", result: "35" },
            { kind: "vars", items: [{ name: "best", value: "35", state: "found" }] },
          ],
        },
        {
          title: "One cut, after 20",
          body:
            "Segments `[10,20]` and `[15,30,20]`: the first wastes `20 × 2 − 30 = 10`, the second `30 × 3 − 65 = 25`.\n\n10 + 25 = 35, a tie - `best` stays 35.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "compare" },
              caption: "[10,20] · [15,30,20]",
            },
            { kind: "calc", label: "first", left: "20 × 2", op: "−", right: "30", result: "10" },
            { kind: "calc", label: "second", left: "30 × 3", op: "−", right: "65", result: "25" },
            { kind: "vars", items: [{ name: "total", value: "35" }, { name: "best", value: "35" }] },
          ],
        },
        {
          title: "One cut, after 15",
          body:
            "Segments `[10,20,15]` and `[30,20]`: `20 × 3 − 45 = 15` plus `30 × 2 − 50 = 10`.\n\nTotal 25 - a new best.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              caption: "[10,20,15] · [30,20]",
            },
            { kind: "calc", label: "first", left: "20 × 3", op: "−", right: "45", result: "15" },
            { kind: "calc", label: "second", left: "30 × 2", op: "−", right: "50", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "25" }, { name: "best", value: "25", state: "found" }] },
          ],
        },
        {
          title: "One cut, after 30",
          body:
            "Segments `[10,20,15,30]` and `[20]`: `30 × 4 − 75 = 45` plus 0.\n\n45 is worse than 25, so `best` does not move.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              caption: "[10,20,15,30] · [20]",
            },
            { kind: "calc", left: "30 × 4", op: "−", right: "75", result: "45" },
            { kind: "vars", items: [{ name: "total", value: "45" }, { name: "best", value: "25" }] },
          ],
        },
        {
          title: "Two cuts: [10] · [20,15] · [30,20]",
          body:
            "Three segments: `[10]` wastes 0, `[20,15]` wastes `20 × 2 − 35 = 5`, `[30,20]` wastes `30 × 2 − 50 = 10`.\n\n0 + 5 + 10 = **15** - the official answer, and the new best.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              states: { 0: "visited", 1: "compare", 2: "compare", 3: "active", 4: "active" },
              caption: "three segments, three capacities: 10 · 20 · 30",
            },
            { kind: "calc", label: "middle segment", left: "20 × 2", op: "−", right: "35", result: "5" },
            { kind: "calc", label: "last segment", left: "30 × 2", op: "−", right: "50", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "0 + 5 + 10 = 15" }, { name: "best", value: "15", state: "found" }] },
          ],
        },
        {
          title: "The other two-cut plans are worse",
          body:
            "`[10,20] · [15] · [30,20]` → 10 + 0 + 10 = 20. `[10,20] · [15,30] · [20]` → 10 + 15 + 0 = 25. `[10] · [20,15,30] · [20]` → 0 + 25 + 0 = 25. `[10] · [20] · [15,30,20]` → 0 + 0 + 25 = 25. `[10,20,15] · [30] · [20]` → 15 + 0 + 10 = 25.\n\nNone beats 15, so `best` stays.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "two-cut totals",
              items: [
                { name: "[10,20]|[15]|[30,20]", value: "20" },
                { name: "[10,20]|[15,30]|[20]", value: "25" },
                { name: "[10]|[20,15,30]|[20]", value: "25" },
                { name: "[10]|[20]|[15,30,20]", value: "25" },
                { name: "[10,20,15]|[30]|[20]", value: "25" },
                { name: "best", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "All 11 plans were scored and the smallest total waste is 15.\n\nThe enumeration is correct but its cost grows like `2^n`: useless for `n = 200`. The next approach reuses the work instead of repeating it.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "15", sub: "capacities [10, 20, 20, 30, 30]" },
          ],
        },
      ],
    },
    {
      id: "partition-dp",
      name: "Partition DP",
      tagline: "dp[m][i] = cheapest waste for the first i elements in exactly m segments; precompute each segment's cost.",
      time: "O(k · n²)",
      space: "O(n²)",
      pseudocode: [
        "cost[j][i] = max(nums[j..i]) * (i-j+1) - sum(nums[j..i])",
        "dp[m][i] = cheapest waste for the first i elements in exactly m segments",
        "dp[0][0] = 0, every other dp = infinity",
        "for m in 1..k+1:",
        "    for i in m..n:",
        "        for j in m-1..i-1:              # last segment is nums[j:i]",
        "            dp[m][i] = min(dp[m][i], dp[m-1][j] + cost[j][i-1])",
        "return min(dp[m][n] for m in 1..k+1)",
      ],
      code: `def min_space_wasted(nums, k):
    n = len(nums)
    pref = [0]
    for v in nums:
        pref.append(pref[-1] + v)
    cost = [[0] * n for _ in range(n)]
    for j in range(n):
        mx = 0
        for i in range(j, n):
            mx = max(mx, nums[i])
            cost[j][i] = mx * (i - j + 1) - (pref[i + 1] - pref[j])
    INF = float("inf")
    dp = [[INF] * (n + 1) for _ in range(k + 2)]
    dp[0][0] = 0
    for m in range(1, k + 2):
        for i in range(m, n + 1):
            for j in range(m - 1, i):
                dp[m][i] = min(dp[m][i], dp[m - 1][j] + cost[j][i - 1])
    return min(dp[m][n] for m in range(1, k + 2))`,
      steps: [
        {
          title: "A table of cheapest plans",
          body:
            "`dp[m][i]` is the cheapest waste for the first `i` elements using exactly `m` segments (`m - 1` resizes). More segments never hurt - splitting a segment can only lower the cost - so the answer is `min(dp[m][n])`.\n\nOnly `dp[0][0] = 0` is known; everything else starts at infinity.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "0,0": "active" },
              caption: "rows m = 0..3 segments, columns i = 0..5 elements",
            },
          ],
        },
        {
          title: "Cost of one segment",
          body:
            "If a segment `nums[j..i]` is served by a single capacity, the best capacity is its maximum. Its waste is `max × length − sum`.\n\nExample `[20,15,30]`: `30 × 3 − 65 = 25`.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              window: { from: 1, to: 3 },
              states: { 1: "compare", 2: "compare", 3: "compare" },
              caption: "segment nums[1..3] = [20, 15, 30]",
            },
            { kind: "calc", left: "30 × 3", op: "−", right: "65", result: "25" },
          ],
        },
        {
          title: "Fill the cost table",
          body:
            "For every start `j`, sweep `i` right while carrying the running max - that fills every segment cost in `O(n²)`.\n\nRead it as: row `j`, column `i` = waste of serving `nums[j..i]` with one capacity.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [0, 10, 15, 45, 55],
                ["·", 0, 5, 25, 35],
                ["·", "·", 0, 15, 25],
                ["·", "·", "·", 0, 10],
                ["·", "·", "·", "·", 0],
              ],
              caption: "cost[j][i] for the segment nums[j..i]",
            },
          ],
        },
        {
          title: "One segment: copy the first row",
          body:
            "For `m = 1` the only possible split is `j = 0`: `dp[1][i] = cost[0][i-1]`, giving 0, 10, 15, 45, 55.\n\nThat is exactly the no-cuts row from the brute force.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", 0, 10, 15, 45, 55],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "1,2": "active" },
            },
          ],
        },
        {
          title: "m = 2, i = 2: split after 10",
          body:
            "The last segment must be `nums[1..1] = [20]`, so the only candidate is `dp[1][1] + cost[1][1] = 0 + 0 = 0`.\n\n`dp[2][2] = 0`: two segments, no waste.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", 0, 10, 15, 45, 55],
                ["∞", "∞", 0, "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "2,2": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", left: "0 + 0", op: "=", right: "dp[2][2]", result: "0" },
          ],
        },
        {
          title: "m = 2, i = 3: two candidates",
          body:
            "`j = 1`: `dp[1][1] + cost[1][2] = 0 + 5 = 5`. `j = 2`: `dp[1][2] + cost[2][2] = 10 + 0 = 10`.\n\nKeep the smaller, `dp[2][3] = 5`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", 0, 10, 15, 45, 55],
                ["∞", "∞", 0, 5, "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "2,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "j = 1", value: "0 + 5 = 5", state: "found" },
                { name: "j = 2", value: "10 + 0 = 10" },
                { name: "dp[2][3]", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Finish row m = 2",
          body:
            "`dp[2][4] = min(25, 25, 15) = 15` over `j = 1, 2, 3`. `dp[2][5] = min(35, 35, 25, 45) = 25` over `j = 1..4`.\n\nEach cell only looks left in its own row and up-left in the previous row.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", 0, 10, 15, 45, 55],
                ["∞", "∞", 0, 5, 15, 25],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "2,4": "active", "2,5": "active" },
            },
          ],
        },
        {
          title: "m = 3: the last row",
          body:
            "`dp[3][3] = 0`, `dp[3][4] = min(0 + 15, 5 + 0) = 5`, and `dp[3][5] = min(25, 15, 15) = 15` over `j = 2, 3, 4`.\n\nThe three-segment plan behind 15 is `[10] · [20,15] · [30,20]`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞", "∞", "∞"],
                ["∞", 0, 10, 15, 45, 55],
                ["∞", "∞", 0, 5, 15, 25],
                ["∞", "∞", "∞", 0, 5, 15],
              ],
              states: { "3,5": "active" },
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "The best over the last column is `min(55, 25, 15) = 15`. The table has `(k+2) × (n+1)` cells, each filled in `O(n)` - hence `O(k · n²)` time.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "15", sub: "O(k·n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP, no cost table",
      tagline: "Scan the last segment backwards with a running max and sum - same DP, O(k·n) memory.",
      time: "O(k · n²)",
      space: "O(k · n)",
      pseudocode: [
        "dp[i][m] = cheapest waste for the first i elements in m segments",
        "dp[0][0] = 0, everything else infinity",
        "for i in 1..n:",
        "    total = 0, mx = 0",
        "    for j in i down to 1:              # the last segment is nums[j-1:i]",
        "        total += nums[j-1]",
        "        mx = max(mx, nums[j-1])",
        "        for m in 1..k+1:",
        "            if dp[j-1][m-1] is finite:",
        "                dp[i][m] = min(dp[i][m], dp[j-1][m-1] + mx*(i-j+1) - total)",
        "return dp[n][k+1]",
      ],
      code: `def min_space_wasted(nums, k):
    n = len(nums)
    seg = k + 1
    INF = float("inf")
    dp = [[INF] * (seg + 1) for _ in range(n + 1)]
    dp[0][0] = 0
    for i in range(1, n + 1):
        total = mx = 0
        for j in range(i, 0, -1):
            total += nums[j - 1]
            mx = max(mx, nums[j - 1])
            for m in range(1, seg + 1):
                if dp[j - 1][m - 1] != INF:
                    waste = mx * (i - j + 1) - total
                    dp[i][m] = min(dp[i][m], dp[j - 1][m - 1] + waste)
    return dp[n][seg]`,
      steps: [
        {
          title: "Reuse the running max",
          body:
            "Same DP, different filling order: process prefixes `i = 1..n`, and for each one shrink the last segment from the right (`j = i, i-1, ..., 1`). `total` and `mx` update in `O(1)` as the segment grows, so no cost table is needed.\n\nExactly `k + 1` segments is safe: splitting never increases the waste.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞"],
              ],
              states: { "0,0": "active" },
              caption: "rows i = 0..5 elements, columns m = 0..3 segments",
            },
          ],
        },
        {
          title: "Rows 1..4 are already done",
          body:
            "The outer loop fills prefixes in order, so before `i = 5` the first four rows are complete. Read one row as: cheapest waste for that prefix with `m` segments.\n\nWe now compute row `i = 5`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞"],
                ["∞", 0, "∞", "∞"],
                ["∞", 10, 0, "∞"],
                ["∞", 15, 5, 0],
                ["∞", 45, 15, 5],
                ["∞", "∞", "∞", "∞"],
              ],
              states: { "4,2": "active" },
              caption: "dp[4][2] = 15 will be reused below",
            },
          ],
        },
        {
          title: "j = 5: last segment [20]",
          body:
            "Start at `j = 5`: `total = 20`, `mx = 20`, waste `20 × 1 − 20 = 0`. For `m = 3` the previous prefix is `dp[4][2] = 15`.\n\nCandidate: `15 + 0 = 15`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              window: { from: 4, to: 4 },
              states: { 4: "active" },
              caption: "last segment = nums[4:5]",
            },
            { kind: "calc", left: "20 × 1", op: "−", right: "20", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "dp[4][2]", value: "15" },
                { name: "candidate", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 4: last segment [30,20]",
          body:
            "Extend left: `total = 50`, `mx = 30`, waste `30 × 2 − 50 = 10`. Previous prefix `dp[3][2] = 5`.\n\nCandidate: `5 + 10 = 15` - a tie.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "active" },
            },
            { kind: "calc", left: "30 × 2", op: "−", right: "50", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "dp[3][2]", value: "5" },
                { name: "candidate", value: "15" },
                { name: "best so far", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 3: last segment [15,30,20]",
          body:
            "`total = 65`, `mx = 30`, waste `30 × 3 − 65 = 25`. Previous prefix `dp[2][2] = 0`.\n\nCandidate 25 - worse than 15, ignored.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 15, 30, 20],
              window: { from: 2, to: 4 },
              states: { 2: "active", 3: "active", 4: "active" },
            },
            { kind: "calc", left: "30 × 3", op: "−", right: "65", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "dp[2][2]", value: "0" },
                { name: "candidate", value: "25", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 2 and j = 1: not enough segments",
          body:
            "`j = 2` gives waste 35 and `j = 1` gives waste 55, but they would need `dp[1][2]` and `dp[0][2]` - both infinity. Two segments cannot cover fewer than two elements, so the `!= INF` guard skips them.\n\nWithout that guard the infinity would poison the minimum.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞"],
                ["∞", 0, "∞", "∞"],
                ["∞", 10, 0, "∞"],
                ["∞", 15, 5, 0],
                ["∞", 45, 15, 5],
                ["∞", "∞", "∞", "∞"],
              ],
              states: { "1,2": "out", "0,2": "out" },
              caption: "the ∞ cells are unreachable states",
            },
            {
              kind: "vars",
              items: [
                { name: "j = 2", value: "∞ + 35", state: "muted" },
                { name: "j = 1", value: "∞ + 55", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dp[5][3] = 15",
          body:
            "The candidates were 15, 15, 25 - the minimum is 15, the official answer.\n\nOnly one row of `dp` is ever being written and the rows before it are read - memory is `O(k · n)` instead of `O(n²)`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞", "∞"],
                ["∞", 0, "∞", "∞"],
                ["∞", 10, 0, "∞"],
                ["∞", 15, 5, 0],
                ["∞", 45, 15, 5],
                ["∞", 55, 25, 15],
              ],
              states: { "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "15", sub: "dp[5][3] · O(k·n²) time · O(k·n) space" },
          ],
        },
      ],
    },
  ],
};
