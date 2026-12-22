import type { Lesson } from "../../lib/types";

export const buildArrayWhereYouCanFindTheMaximumExactlyKComparisons: Lesson = {
  question: 1420,
  statement:
    "You are given three integers `n`, `m` and `k`. Consider the running-maximum scan: `maximum = 0`, and for each value `if maximum < value: maximum = value` and `search_cost += 1`. Count the arrays of length `n` whose values all lie in `[1, m]` and whose final `search_cost` is exactly `k`, modulo `10^9 + 7`.",
  example: {
    input: "n = 2, m = 3, k = 1",
    output: "6",
    explanation:
      "The six arrays are [1,1], [2,1], [2,2], [3,1], [3,2], [3,3] - each has exactly one new maximum. [1,2], [1,3] and [2,3] have two.",
  },
  tags: ["Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate every array",
      tagline: "Generate all mⁿ arrays, replay the scan on each one, and keep the ones whose cost is exactly k.",
      time: "O(n · mⁿ)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for arr in all m^n arrays:",
        "    maximum = cost = 0",
        "    for v in arr:",
        "        if v > maximum:",
        "            maximum = v",
        "            cost += 1",
        "    if cost == k:",
        "        total += 1",
        "return total",
      ],
      code: `from itertools import product
def num_of_arrays(n, m, k):
    total = 0
    for arr in product(range(1, m + 1), repeat=n):
        maximum = cost = 0
        for v in arr:
            if v > maximum:
                maximum = v
                cost += 1
        if cost == k:
            total += 1
    return total`,
      steps: [
        {
          title: "9 arrays to check",
          body:
            "The most literal solution: list every array of length `n = 2` with values in `[1, m] = [1, 3]`, run the scan on each, and count the ones with cost `k = 1`.\n\nThere are `mⁿ = 3² = 9` candidates - small enough to check all of them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "m", value: "3" }, { name: "k", value: "1" }] },
            { kind: "calc", label: "candidates", left: "mⁿ", op: "=", right: "3²", result: "9" },
          ],
        },
        {
          title: "[1,1]: first value beats 0",
          body:
            "Take the first candidate `[1, 1]`. The running maximum starts at 0, so the first value is compared with 0: `1 > 0` is true - a new maximum, and the cost becomes 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1],
              states: { 0: "active" },
              pointers: [{ name: "v", index: 0 }],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "new maximum" },
            { kind: "vars", items: [{ name: "maximum", value: "1" }, { name: "cost", value: "1" }] },
          ],
        },
        {
          title: "[1,1]: second value does not beat 1",
          body:
            "The next value is also 1: `1 > 1` is false, so neither the maximum nor the cost changes. The scan ends with `cost = 1 = k`, so `[1, 1]` is kept.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            { kind: "hash", label: "kept (cost = k)", entries: [{ key: "[1, 1]", value: "cost 1", state: "new" }] },
          ],
        },
        {
          title: "[1,2]: a second record → drop",
          body:
            "Now `[1, 2]`: the 1 sets `maximum = 1, cost = 1`, then `2 > 1` fires again - `maximum = 2, cost = 2`.\n\n`2 ≠ k`, so this array is discarded. Every extra record costs one more frog-scan step, which is exactly what we are counting.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost is the number of records",
            text: "search_cost counts how often the running maximum grows - not how many distinct values appear. [2,1] costs 1 because the 1 never beats 2.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "cost becomes 2 ≠ k" },
            { kind: "vars", items: [{ name: "maximum", value: "2" }, { name: "cost", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "[2,1] and [2,2] are both kept",
          body:
            "`[2, 1]`: 2 beats 0 (cost 1), then 1 does not beat 2 - kept. `[2, 2]`: 2 beats 0 (cost 1), then 2 does not beat 2 - kept too.\n\nOnly the first element of each array can raise the cost once the maximum is already large.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "hash",
              label: "kept (cost = k)",
              entries: [
                { key: "[1, 1]", value: "cost 1" },
                { key: "[2, 1]", value: "cost 1" },
                { key: "[2, 2]", value: "cost 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All 9 checked: 6 kept",
          body:
            "The remaining arrays `[3,1]`, `[3,2]`, `[3,3]` all start with 3, which already sets the maximum to its top value - each costs 1 and is kept. `[1,3]` and `[2,3]` cost 2 and are dropped.\n\nFinal tally: 6 arrays. Correct, but for `n = 50` there would be `100^50` candidates - we need to stop listing arrays.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "all candidates",
              rows: [
                ["array", "cost", "kept"],
                ["[1,1]", "1", "keep"],
                ["[1,2]", "2", "drop"],
                ["[1,3]", "2", "drop"],
                ["[2,1]", "1", "keep"],
                ["[2,2]", "1", "keep"],
                ["[2,3]", "2", "drop"],
                ["[3,1]", "1", "keep"],
                ["[3,2]", "1", "keep"],
                ["[3,3]", "1", "keep"],
              ],
              states: {
                "1,2": "found", "2,2": "muted", "3,2": "muted", "4,2": "found", "5,2": "found",
                "6,2": "muted", "7,2": "found", "8,2": "found", "9,2": "found",
              },
              caption: "6 of the 9 arrays have search_cost exactly 1",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n · mⁿ) time" },
          ],
        },
      ],
    },
    {
      id: "dp-3d",
      name: "DP over length, max, cost",
      tagline: "dp[length][max][cost] counts partial arrays; appending a value either keeps the max or raises it with one more record.",
      time: "O(n · m² · k)",
      space: "O(n · m · k)",
      pseudocode: [
        "dp = zeros (n+1) × (m+1) × (k+1)",
        "for v in 1..m: dp[1][v][1] = 1",
        "for length in 1..n-1:",
        "    for mx in 1..m:",
        "        for cost in 1..k:",
        "            ways = dp[length][mx][cost]",
        "            dp[length+1][mx][cost] += ways * mx     # append v ≤ mx",
        "            if cost < k:",
        "                for v in mx+1..m:                  # append v > mx",
        "                    dp[length+1][v][cost+1] += ways",
        "return sum(dp[n][mx][k]) % MOD",
      ],
      code: `def num_of_arrays(n, m, k):
    MOD = 10**9 + 7
    dp = [[[0] * (k + 1) for _ in range(m + 1)] for _ in range(n + 1)]
    for v in range(1, m + 1):
        dp[1][v][1] = 1
    for length in range(1, n):
        for mx in range(1, m + 1):
            for cost in range(1, k + 1):
                ways = dp[length][mx][cost]
                dp[length + 1][mx][cost] += ways * mx
                if cost < k:
                    for v in range(mx + 1, m + 1):
                        dp[length + 1][v][cost + 1] += ways
    return sum(dp[n][mx][k] for mx in range(1, m + 1)) % MOD`,
      steps: [
        {
          title: "A state for partial arrays",
          body:
            "Build the array one element at a time. For the future, all that matters about a prefix is `(length, current maximum, cost)` - the exact values behind the maximum are irrelevant.\n\n`dp[length][mx][cost]` = number of prefixes of that shape. A prefix of length 1 has maximum `v` and cost 1 for every `v`, which is the base case. The trace uses `k = 2` so that both transitions appear; with `k = 1` the table simply has one cost column.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 1)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "1", "0"],
                ["3", "1", "0"],
              ],
              states: { "1,1": "found", "2,1": "found", "3,1": "found" },
              caption: "one array of length 1 per maximum value",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "m", value: "3" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "mx = 1: append 1 → dp[2][1][1]",
          body:
            "Take `dp[1][1][1] = 1`. Appending a value `v ≤ mx` keeps both the maximum and the cost - and there are `mx = 1` such values (just 1).\n\nSo `dp[2][1][1] += 1 × 1 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "0", "0"],
                ["3", "0", "0"],
              ],
              states: { "1,1": "active" },
              caption: "[1] + 1 = [1,1]",
            },
            { kind: "calc", label: "append v ≤ mx", left: "mx × ways", op: "=", right: "1 × 1", result: "1" },
          ],
        },
        {
          title: "mx = 1: append 2 and 3",
          body:
            "Appending a value `v > mx` makes `v` the new maximum and adds one record: cost becomes `cost + 1`. From `mx = 1` the values 2 and 3 both do this, each in exactly one way.\n\n`dp[2][2][2] += 1` and `dp[2][3][2] += 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "0", "1"],
                ["3", "0", "1"],
              ],
              states: { "2,2": "active", "3,2": "active" },
              caption: "[1] + 2 = [1,2] · [1] + 3 = [1,3]",
            },
            { kind: "calc", label: "v = 2", left: "dp[2][2][2]", op: "+=", right: "1", result: "1" },
            { kind: "calc", label: "v = 3", left: "dp[2][3][2]", op: "+=", right: "1", result: "1" },
          ],
        },
        {
          title: "mx = 2: append 1 or 2 → +2",
          body:
            "Now `dp[1][2][1] = 1`. There are `mx = 2` values that do not beat the maximum (1 and 2), so the staying transition adds `2 × 1 = 2` ways to `dp[2][2][1]`.\n\nThose are the arrays `[2,1]` and `[2,2]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "0", "1"],
              ],
              states: { "2,1": "active" },
              caption: "[2] + 1 = [2,1] · [2] + 2 = [2,2]",
            },
            { kind: "calc", label: "append v ≤ mx", left: "mx × ways", op: "=", right: "2 × 1", result: "2" },
          ],
        },
        {
          title: "mx = 2: append 3 → cost 2",
          body:
            "The only value above 2 is 3, so `dp[2][3][2]` gains one more way - `[2,3]`. It now holds 2 ways: `[1,3]` and `[2,3]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "0", "2"],
              ],
              states: { "3,2": "active" },
              caption: "[2] + 3 = [2,3] joins [1,3]",
            },
            { kind: "calc", label: "v = 3", left: "dp[2][3][2]", op: "+=", right: "1", result: "2" },
          ],
        },
        {
          title: "mx = 3: append anything → +3",
          body:
            "Finally `dp[1][3][1] = 1` and every value is `≤ 3`: `dp[2][3][1] += 3 × 1 = 3` - the arrays `[3,1]`, `[3,2]`, `[3,3]`.\n\nNo `v > 3` exists, so the grow branch has nothing to do.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "3", "2"],
              ],
              states: { "3,1": "active" },
              caption: "the table is complete",
            },
            { kind: "calc", label: "append v ≤ mx", left: "mx × ways", op: "=", right: "3 × 1", result: "3" },
          ],
        },
        {
          title: "Sum the k column: 0 + 1 + 2 = 3",
          body:
            "The answer is the total number of length-2 arrays whose cost is exactly `k = 2`: `dp[2][1][2] + dp[2][2][2] + dp[2][3][2] = 0 + 1 + 2 = 3` - the arrays `[1,2]`, `[1,3]`, `[2,3]`.\n\nSumming column 1 instead gives `1 + 2 + 3 = 6`, the `k = 1` example.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "3", "2"],
              ],
              states: { "1,2": "found", "2,2": "found", "3,2": "found" },
              caption: "column k = 2 sums to 3",
            },
            { kind: "calc", left: "dp[2][1][2] + dp[2][2][2] + dp[2][3][2]", op: "=", right: "0 + 1 + 2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m² · k) time · O(n · m · k) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sum-dp",
      name: "Prefix-sum DP",
      tagline: "The grow transition needs a sum over every smaller max - precompute those sums once per layer and each cell is O(1).",
      time: "O(n · m · k)",
      space: "O(m · k)",
      pseudocode: [
        "dp[v][1] = 1 for every v",
        "for length in 2..n:",
        "    prefix[mx][cost] = sum(dp[1..mx][cost])",
        "    for mx in 1..m:",
        "        for cost in 1..k:",
        "            stay = mx * dp[mx][cost]        # append v ≤ mx",
        "            grow = prefix[mx-1][cost-1]     # append v > mx",
        "            nxt[mx][cost] = stay + grow",
        "    dp = nxt",
        "return sum(dp[mx][k]) % MOD",
      ],
      code: `def num_of_arrays(n, m, k):
    MOD = 10**9 + 7
    dp = [[0] * (k + 1) for _ in range(m + 1)]
    for v in range(1, m + 1):
        dp[v][1] = 1
    for length in range(2, n + 1):
        prefix = [[0] * (k + 1) for _ in range(m + 1)]
        for mx in range(1, m + 1):
            for cost in range(1, k + 1):
                prefix[mx][cost] = (prefix[mx - 1][cost] + dp[mx][cost]) % MOD
        nxt = [[0] * (k + 1) for _ in range(m + 1)]
        for mx in range(1, m + 1):
            for cost in range(1, k + 1):
                stay = mx * dp[mx][cost]
                grow = prefix[mx - 1][cost - 1]
                nxt[mx][cost] = (stay + grow) % MOD
        dp = nxt
    return sum(dp[mx][k] for mx in range(1, m + 1)) % MOD`,
      steps: [
        {
          title: "Keep one layer, not n",
          body:
            "Length `length` only reads length `length - 1`, so a single `(m+1) × (k+1)` table is enough. Start with the base layer: `dp[v][1] = 1` for every maximum `v`.\n\nAgain `k = 2` so the grow term is visible; `k = 1` works the same with one cost column.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp (length = 1)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "1", "0"],
                ["3", "1", "0"],
              ],
              states: { "1,1": "found", "2,1": "found", "3,1": "found" },
              caption: "same base table as before, one layer at a time",
            },
          ],
        },
        {
          title: "Prefix sums over the max",
          body:
            "The grow transition asks for `sum(dp[smaller max][cost-1])`. Instead of adding that up per cell, build `prefix[mx][cost] = dp[1][cost] + ... + dp[mx][cost]` once per layer.\n\nHere `prefix[·][1]` is `1, 2, 3` and `prefix[·][2]` is still all zeros.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "0"],
                ["3", "3", "0"],
              ],
              states: { "2,1": "active" },
              caption: "prefix[2][1] = dp[1][1] + dp[2][1] = 2",
            },
            { kind: "calc", left: "prefix[2][1]", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "mx = 1: 1 × 1 + prefix[0][1] = 1",
          body:
            "For `mx = 1, cost = 1`: `stay = 1 × dp[1][1] = 1` and `grow = prefix[0][1] = 0` (nothing is smaller than 1). So `nxt[1][1] = 1`; `nxt[1][2] = 1 × 0 + prefix[0][1] = 0`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "nxt (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "0", "0"],
                ["3", "0", "0"],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", label: "stay", left: "mx × dp[1][1]", op: "=", right: "1 × 1", result: "1" },
            { kind: "calc", label: "grow", left: "prefix[0][1]", op: "=", right: "0", result: "0" },
          ],
        },
        {
          title: "mx = 2: stay = 2",
          body:
            "The staying transition is just a multiplication: `stay = 2 × dp[2][1] = 2 × 1 = 2`, because two values (1 and 2) do not beat a maximum of 2.\n\nSo `nxt[2][1] = 2` so far.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "nxt (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "0"],
                ["3", "0", "0"],
              ],
              states: { "2,1": "active" },
            },
            { kind: "calc", left: "mx × dp[2][1]", op: "=", right: "2 × 1", result: "2" },
          ],
        },
        {
          title: "mx = 2: grow = prefix[1][1] = 1",
          body:
            "Any value above 2 starts a new record at cost 2. The number of ways is the prefix sum over maxima below 2: `prefix[1][1] = 1` (only `[1]`).\n\nSo `nxt[2][2] = 0 + 1 = 1`: the array `[1,2]`.",
          pseudoLine: 7,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why prefix sums are enough",
            text: "Every existing max below v contributes, regardless of its value - exactly what a prefix sum aggregates in one number.",
          },
          visual: [
            {
              kind: "matrix",
              label: "nxt (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "0", "0"],
              ],
              states: { "2,2": "active" },
            },
            { kind: "calc", left: "prefix[1][1]", op: "=", right: "dp[1][1]", result: "1" },
          ],
        },
        {
          title: "mx = 3: each cost reads its own prefix",
          body:
            "Cost 1: `stay = 3 × 1 = 3`, `grow = prefix[2][0] = 0` → `nxt[3][1] = 3`.\n\nCost 2: `stay = 3 × 0 = 0`, `grow = prefix[2][1] = 2` → `nxt[3][2] = 2`. The two costs are filled independently - each `cost` cell only reads the `cost - 1` prefix.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "nxt (length = 2)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "3", "2"],
              ],
              states: { "3,1": "active", "3,2": "active" },
              caption: "the full second layer",
            },
            { kind: "calc", label: "cost 1", left: "3 × 1 + prefix[2][0]", op: "=", right: "3 + 0", result: "3" },
            { kind: "calc", label: "cost 2", left: "3 × 0 + prefix[2][1]", op: "=", right: "0 + 2", result: "2" },
          ],
        },
        {
          title: "Sum cost k = 2: 3",
          body:
            "The final answer sums the last layer over all maxima for `cost = k`: `0 + 1 + 2 = 3`.\n\nEach layer is `O(m · k)` cells and there are `n` layers - `O(n · m · k)` time with only `O(m · k)` memory.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["max \\ cost", "1", "2"],
                ["1", "1", "0"],
                ["2", "2", "1"],
                ["3", "3", "2"],
              ],
              states: { "1,2": "found", "2,2": "found", "3,2": "found" },
              caption: "column 2 sums to 3",
            },
            { kind: "calc", left: "dp[1][2] + dp[2][2] + dp[3][2]", op: "=", right: "0 + 1 + 2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m · k) time · O(m · k) space" },
          ],
        },
      ],
    },
  ],
};
