import type { Lesson } from "../../lib/types";

export const minimumAbsoluteSumDifference: Lesson = {
  question: 1818,
  statement:
    "Given two positive integer arrays `nums1` and `nums2` of length `n`, the absolute sum difference is the sum of `|nums1[i] - nums2[i]|` over all indices. You may replace at most one element of `nums1` with any other element of `nums1`. Return the minimum possible absolute sum difference, modulo `10^9 + 7`.",
  example: {
    input: "nums1 = [1,7,5], nums2 = [2,3,5]",
    output: "3",
    explanation: "Replace nums1[1] = 7 with 5: |1-2| + |5-3| + |5-5| = 1 + 2 + 0 = 3.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every index with every replacement value and keep the smallest sum.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = sum(|a−b| for a, b in zip(nums1, nums2))",
        "best = total",
        "for i in range(n):",
        "    diff = |nums1[i] − nums2[i]|",
        "    for j in range(n):",
        "        candidate = total − diff + |nums1[j] − nums2[i]|",
        "        best = min(best, candidate)",
        "return best % (10**9 + 7)",
      ],
      code: `def min_absolute_sum_diff(nums1, nums2):
    n = len(nums1)
    total = sum(abs(a - b) for a, b in zip(nums1, nums2))
    best = total
    for i in range(n):
        diff = abs(nums1[i] - nums2[i])
        for j in range(n):
            candidate = total - diff + abs(nums1[j] - nums2[i])
            best = min(best, candidate)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Original sum: 1 + 4 + 0 = 5",
          body:
            "Pair each `nums1[i]` with `nums2[i]` and add the distances: `|1 − 2| + |7 − 3| + |5 − 5| = 1 + 4 + 0 = 5`.\n\nThat is the sum before any replacement - our starting point.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 5] },
            { kind: "array", label: "nums2", values: [2, 3, 5] },
            {
              kind: "array",
              label: "|nums1 − nums2|",
              values: [1, 4, 0],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "best starts at 5",
          body:
            "A replacement can only help if it makes the sum smaller, so `best` starts at the original total.\n\nEvery `(i, j)` pair will produce a candidate and `best` keeps the minimum.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "|nums1 − nums2|", values: [1, 4, 0] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "best", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · diff = 1",
          body:
            "Fix `i = 0`. Its current mismatch is `|1 − 2| = 1` - the term we would remove if we replaced `nums1[0]`.\n\nThe inner loop now tries every value `nums1[j]` as the replacement.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [2, 3, 5], states: { 0: "compare" } },
            { kind: "calc", label: "diff = |nums1[0] − nums2[0]|", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "j = 0 · replace with 1",
          body:
            "Replacing `nums1[0]` with `nums1[0]` changes nothing: `candidate = 5 − 1 + |1 − 2| = 4 + 1 = 5`.\n\n`best` stays 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "candidate = (5 − 1) + |1 − 2|", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "j = 1 · replace with 7",
          body:
            "Now the replacement value is 7: `candidate = 5 − 1 + |7 − 2| = 4 + 5 = 9`.\n\nThat is worse than 5, so `best` does not move.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "replace", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "candidate = (5 − 1) + |7 − 2|",
              left: "4",
              op: "+",
              right: "5",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > best 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "j = 2 · replace with 5",
          body:
            "`candidate = 5 − 1 + |5 − 2| = 4 + 3 = 7` - still worse than 5.\n\nThe best replacement for index 0 was the original value itself. Next `i` advances.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 0, label: "replace", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "candidate = (5 − 1) + |5 − 2|",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-big",
              verdictText: "7 > best 5",
            },
          ],
        },
        {
          title: "i = 1 · diff = 4",
          body:
            "`i = 1` is the big mismatch: `|7 − 3| = 4`. Removing it leaves `total − diff = 5 − 4 = 1`, so almost any replacement will beat 5.\n\nLet us try them.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "nums2", values: [2, 3, 5], states: { 1: "compare" } },
            { kind: "calc", label: "diff = |nums1[1] − nums2[1]|", left: "7", op: "−", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total − diff", value: "1" }] },
          ],
        },
        {
          title: "j = 0 · replace 7 with 1",
          body:
            "`candidate = 5 − 4 + |1 − 3| = 1 + 2 = 3`.\n\nThat beats 5, so `best` becomes 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "replace", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "candidate = (5 − 4) + |1 − 3|",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "new best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "j = 1 · replace with 7",
          body:
            "The no-op replacement: `candidate = 5 − 4 + |7 − 3| = 1 + 4 = 5`.\n\nIt ties the original sum and loses to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "candidate = (5 − 4) + |7 − 3|", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "j = 2 · replace with 5",
          body:
            "`candidate = 5 − 4 + |5 − 3| = 1 + 2 = 3` - it ties the best. This is exactly the replacement LeetCode's example uses (7 → 5).\n\n`best` stays 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 2: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "replace", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "candidate = (5 − 4) + |5 − 3|",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "ties best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 2 · diff = 0 → nothing to gain",
          body:
            "`|5 − 5| = 0`, so `total − diff = 5` and every candidate is at least 5. The last index cannot improve the answer.\n\nThe minimum over all pairs is **3**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "nums2", values: [2, 3, 5], states: { 2: "compare" } },
            { kind: "calc", label: "diff = |nums1[2] − nums2[2]|", left: "5", op: "−", right: "5", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "`3 % (10^9 + 7) = 3`. The modulo only matters when the sum is huge - the minimization itself always compares the raw values.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums1 after the best replacement",
              values: [1, 5, 5],
              states: { 1: "found" },
              caption: "7 was replaced by 5",
            },
            { kind: "answer", label: "return", value: "3", sub: "minimum absolute sum difference" },
          ],
        },
      ],
    },
    {
      id: "closest-by-scan",
      name: "Closest value by scan",
      tagline: "For each index, scan nums1 for the closest value and bank the biggest improvement.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = sum(|a−b| for a, b in zip(nums1, nums2))",
        "best_gain = 0",
        "for i, target in enumerate(nums2):",
        "    closest = nums1[0]",
        "    for v in nums1:",
        "        if |v − target| < |closest − target|:",
        "            closest = v",
        "    gain = |nums1[i] − target| − |closest − target|",
        "    best_gain = max(best_gain, gain)",
        "return (total − best_gain) % (10**9 + 7)",
      ],
      code: `def min_absolute_sum_diff(nums1, nums2):
    total = sum(abs(a - b) for a, b in zip(nums1, nums2))
    best_gain = 0
    for i, target in enumerate(nums2):
        closest = nums1[0]
        for v in nums1:
            if abs(v - target) < abs(closest - target):
                closest = v
        gain = abs(nums1[i] - target) - abs(closest - target)
        best_gain = max(best_gain, gain)
    return (total - best_gain) % (10**9 + 7)`,
      steps: [
        {
          title: "Start from the total",
          body:
            "The final answer always looks like `total − gain`, where `gain` is how much one replacement saves.\n\nSo first compute `total = 1 + 4 + 0 = 5`; then the job is to find the largest possible gain.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 5] },
            { kind: "array", label: "nums2", values: [2, 3, 5] },
            { kind: "array", label: "|diff|", values: [1, 4, 0] },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "best_gain = 0",
          body:
            "Replacing nothing is allowed, so a gain of 0 is always achievable. We only ever raise this number.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "best_gain", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · target = 2 · closest = 1",
          body:
            "For index 0 we must match `target = nums2[0] = 2`. The first value of `nums1` is 1, so `closest` starts there.\n\nNow scan every value and keep whichever is nearest to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active" },
              pointers: [{ name: "closest", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [2, 3, 5], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Scan all values for the closest",
          body:
            "Distances to 2: `|1 − 2| = 1`, `|7 − 2| = 5`, `|5 − 2| = 3`. The strict `<` comparison keeps 1 - no value is closer.\n\nSo `closest` stays `nums1[0] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "closest", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1 − 2|", value: "1" },
                { name: "|7 − 2|", value: "5" },
                { name: "|5 − 2|", value: "3" },
              ],
            },
          ],
        },
        {
          title: "gain = 1 − 1 = 0",
          body:
            "The current diff is `|nums1[0] − 2| = 1` and the best replacement distance is also 1.\n\n`gain = 0`, so `best_gain` stays 0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "gain = diff − closest distance", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "best_gain", value: "0" }] },
          ],
        },
        {
          title: "i = 1 · target = 3 · scan keeps 1",
          body:
            "Now `target = 3`. Distances: `|1 − 3| = 2`, `|7 − 3| = 4`, `|5 − 3| = 2`.\n\nNo value is strictly closer than 2, so `closest` remains 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 1: "active", 0: "compare", 2: "compare" },
              pointers: [{ name: "closest", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1 − 3|", value: "2" },
                { name: "|7 − 3|", value: "4" },
                { name: "|5 − 3|", value: "2" },
              ],
            },
          ],
        },
        {
          title: "gain = 4 − 2 = 2 → best_gain = 2",
          body:
            "The current diff is 4, and replacing 7 with 1 leaves only distance 2.\n\n`gain = 4 − 2 = 2` - the best improvement so far.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "gain = diff − closest distance",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "new best gain",
            },
            { kind: "vars", items: [{ name: "best_gain", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2 · target = 5 · 5 is exact",
          body:
            "`target = 5`: `|1 − 5| = 4`, then `|7 − 5| = 2 < 4` moves `closest` to 7, and `|5 − 5| = 0 < 2` moves it to 5.\n\nAn exact match means the diff can be reduced to 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 2: "active" },
              pointers: [{ name: "closest", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1 − 5|", value: "4", state: "muted" },
                { name: "|7 − 5|", value: "2", state: "muted" },
                { name: "|5 − 5|", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "gain = 0 − 0 = 0",
          body:
            "The current diff was already 0, so there is nothing to gain at this index.\n\n`best_gain` remains 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "gain = diff − closest distance", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "best_gain", value: "2" }] },
          ],
        },
        {
          title: "Return 5 − 2 = 3",
          body:
            "With the best gain banked, the answer is `total − best_gain = 5 − 2 = 3`, taken modulo `10^9 + 7`.\n\nWe never recomputed the whole sum - only the one position that changed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1 after replacing 7 with 1",
              values: [1, 1, 5],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "5 − 2" },
          ],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort + binary search",
      tagline: "Sort nums1 once; bisect finds the only two values that can be the closest.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "total = sum(|a−b| for a, b in zip(nums1, nums2))",
        "sorted1 = sorted(nums1)",
        "best_gain = 0",
        "for i, target in enumerate(nums2):",
        "    diff = |nums1[i] − target|",
        "    j = bisect_left(sorted1, target)",
        "    for k in (j − 1, j):              # the two closest values",
        "        if 0 ≤ k < n:",
        "            best_gain = max(best_gain, diff − |sorted1[k] − target|)",
        "return (total − best_gain) % (10**9 + 7)",
      ],
      code: `import bisect

def min_absolute_sum_diff(nums1, nums2):
    MOD = 10**9 + 7
    total = sum(abs(a - b) for a, b in zip(nums1, nums2))
    sorted1 = sorted(nums1)
    best_gain = 0
    for i, target in enumerate(nums2):
        diff = abs(nums1[i] - target)
        j = bisect.bisect_left(sorted1, target)
        for k in (j - 1, j):
            if 0 <= k < len(sorted1):
                best_gain = max(best_gain, diff - abs(sorted1[k] - target))
    return (total - best_gain) % MOD`,
      steps: [
        {
          title: "Total first: 5",
          body:
            "Exactly as before, `total = |1 − 2| + |7 − 3| + |5 − 5| = 5`.\n\nAny replacement at index `i` changes only the `i`-th term, so the rest of the sum stays fixed.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 5] },
            { kind: "array", label: "nums2", values: [2, 3, 5] },
            { kind: "array", label: "|diff|", values: [1, 4, 0] },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Sort a copy: [1, 5, 7]",
          body:
            "Sorting unlocks binary search. Keep `nums1` untouched (index `i` still refers to the original order) and sort a copy.\n\nNow the closest value to any target sits right next to the position where the target would be inserted.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1 (original order)", values: [1, 7, 5], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "array", label: "sorted1", values: [1, 5, 7] },
          ],
        },
        {
          title: "best_gain = 0",
          body: "No replacement means no gain, so start at 0 and only raise it.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "best_gain", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · diff = |1 − 2| = 1",
          body:
            "For index 0 the current term is `|nums1[0] − nums2[0]| = |1 − 2| = 1`.\n\nIf some value of `nums1` is closer to 2 than 1 is, replacing saves the difference.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [2, 3, 5], states: { 0: "compare" } },
            { kind: "calc", label: "diff = |1 − 2|", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "bisect_left([1, 5, 7], 2) = 1",
          body:
            "Where would 2 be inserted in the sorted array? Between 1 and 5 - position `j = 1`.\n\nThat is the whole trick: the closest value must be `sorted1[j − 1] = 1` or `sorted1[j] = 5`. Nothing farther away can win.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              caption: "target 2 would be inserted here - neighbours are the candidates",
            },
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "j", value: "1" }] },
          ],
        },
        {
          title: "k = 0 · value 1: gain = 1 − 1 = 0",
          body:
            "Try the left neighbour: `|1 − 2| = 1`, exactly the current diff, so the gain is 0.\n\n`best_gain` stays 0.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "gain = diff − |1 − target|", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "best_gain", value: "0" }] },
          ],
        },
        {
          title: "k = 1 · value 5: gain = 1 − 3 = −2",
          body:
            "The right neighbour: `|5 − 2| = 3`, which is farther than the original 1. The gain is negative - this replacement would hurt.\n\n`best_gain` stays 0.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "gain = diff − |5 − target|", left: "1", op: "−", right: "3", result: "−2" },
            { kind: "vars", items: [{ name: "best_gain", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "i = 1 · diff = |7 − 3| = 4",
          body:
            "The biggest mismatch is 4. `bisect_left([1, 5, 7], 3) = 1` again, so the candidates are 1 and 5 - both distance 2 from 3.\n\nEither one would cut this term from 4 down to 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 7, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "diff = |7 − 3|", left: "7", op: "−", right: "3", result: "4" },
          ],
        },
        {
          title: "k = 0 · value 1: gain = 4 − 2 = 2",
          body:
            "`|1 − 3| = 2`, so replacing 7 with 1 saves `4 − 2 = 2`.\n\nThat is a new best gain.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "calc",
              label: "gain = diff − |1 − target|",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "new best gain",
            },
            { kind: "vars", items: [{ name: "best_gain", value: "2", state: "new" }] },
          ],
        },
        {
          title: "k = 1 · value 5: gain = 4 − 2 = 2",
          body:
            "`|5 − 3| = 2` as well - the gain ties. `best_gain` stays 2, but we now know 7 → 5 also reaches the answer 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "gain = diff − |5 − target|", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best_gain", value: "2" }] },
          ],
        },
        {
          title: "i = 2 · diff = 0 → no gain left",
          body:
            "For target 5, `j = 2` (an exact hit). The candidates are 5 and 7: gains `0 − 0 = 0` and `0 − 2 = −2`.\n\nNo index can improve on `best_gain = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted1",
              values: [1, 5, 7],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "k = 1 · value 5", left: "0", op: "−", right: "0", result: "0" },
            { kind: "calc", label: "k = 2 · value 7", left: "0", op: "−", right: "2", result: "−2" },
          ],
        },
        {
          title: "Return (5 − 2) % MOD = 3",
          body:
            "`total − best_gain = 5 − 2 = 3`, and the modulo leaves it unchanged.\n\nOne sort plus one binary search per index: `O(n log n)` time, the expected interview solution.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums1 after replacing 7 with 5",
              values: [1, 5, 5],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
