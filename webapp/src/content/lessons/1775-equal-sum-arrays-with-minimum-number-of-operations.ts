import type { Lesson } from "../../lib/types";

export const equalSumArraysWithMinimumNumberOfOperations: Lesson = {
  question: 1775,
  statement:
    "You are given two integer arrays `nums1` and `nums2`, possibly of different lengths, whose values are all between 1 and 6. In one operation you may change any single value in either array to any value between 1 and 6. Return the minimum number of operations that makes the two array sums equal, or `-1` if that is impossible.",
  example: {
    input: "nums1 = [1,2,3,4,5,6], nums2 = [1,1,2,2,2,2]",
    output: "3",
    explanation:
      "sum(nums1) = 21 and sum(nums2) = 10, a gap of 11. One change closes at most 5 (1 -> 6 or 6 -> 1), and 5 + 5 = 10 < 11, so at least 3 changes are needed. Three are enough because the last change can be capped to land exactly on the target sum.",
  },
  tags: ["Array", "Greedy", "Counting"],
  approaches: [
    {
      id: "one-change-at-a-time",
      name: "Greedy, one change at a time",
      tagline: "Close the gap with the single best change, recompute the sums, and repeat.",
      time: "O(n²) worst case",
      space: "O(1)",
      pseudocode: [
        "if len(nums1) * 6 < len(nums2) or len(nums2) * 6 < len(nums1): return -1",
        "ops = 0",
        "while sum(nums1) != sum(nums2):",
        "    a, b = the lower-sum array, the higher-sum array",
        "    gap = sum(b) - sum(a)",
        "    best = the change with the largest gain: raise a[k] by 6 - a[k], or lower b[k] by b[k] - 1",
        "    apply it, capped at gap: a[k] += min(gain, gap)",
        "    ops += 1",
        "return ops",
      ],
      code: `def min_operations(nums1, nums2):
    if len(nums1) * 6 < len(nums2) or len(nums2) * 6 < len(nums1):
        return -1
    nums1, nums2 = nums1[:], nums2[:]
    ops = 0
    while sum(nums1) != sum(nums2):
        a, b = (nums1, nums2) if sum(nums1) < sum(nums2) else (nums2, nums1)
        gap = sum(b) - sum(a)
        gain, target, index, value = 0, None, -1, 0
        for k, v in enumerate(a):
            if 6 - v > gain:
                gain, target, index, value = 6 - v, a, k, v + min(6 - v, gap)
        for k, v in enumerate(b):
            if v - 1 > gain:
                gain, target, index, value = v - 1, b, k, v - min(v - 1, gap)
        target[index] = value
        ops += 1
    return ops`,
      steps: [
        {
          title: "Two sums, one gap",
          body:
            "The loop first asks whether the sums already match. `sum(nums1) = 21` and `sum(nums2) = 10` - they do not, so we enter.\n\nEach value is between 1 and 6, so with 6 numbers each array can reach any sum from 6 to 36. The ranges overlap, which is exactly what makes a common sum possible.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2, 3, 4, 5, 6] },
            { kind: "array", label: "nums2", values: [1, 1, 2, 2, 2, 2] },
            {
              kind: "vars",
              items: [
                { name: "sum(nums1)", value: "21" },
                { name: "sum(nums2)", value: "10" },
                { name: "reachable", value: "6 .. 36 each" },
              ],
            },
          ],
        },
        {
          title: "The gap is 11",
          body:
            "`nums2` has the smaller sum, so it becomes `a` - the array that must grow - and `nums1` becomes `b`, the array that must shrink.\n\nThe gap `21 - 10 = 11` is how much of a sum we have to move from one side to the other.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1 (b)", values: [1, 2, 3, 4, 5, 6] },
            { kind: "array", label: "nums2 (a)", values: [1, 1, 2, 2, 2, 2] },
            { kind: "calc", label: "gap = sum(b) - sum(a)", left: "21", op: "−", right: "10", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "nums2" },
                { name: "b", value: "nums1" },
              ],
            },
          ],
        },
        {
          title: "Best change: 1 → 6",
          body:
            "For every element we know how much one change would close: raising `a[k]` gains `6 - a[k]`, lowering `b[k]` gains `b[k] - 1`.\n\nThe maximum here is 5 - the `1` in `nums2` (1 → 6) or the `6` in `nums1` (6 → 1). The scan keeps the first one it meets, `nums2[0]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1 (b)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 5: "compare" },
            },
            {
              kind: "array",
              label: "nums2 (a)",
              values: [1, 1, 2, 2, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "best", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "gain", value: "5", state: "new" },
                { name: "change", value: "nums2[0]: 1 → 6" },
              ],
            },
          ],
        },
        {
          title: "Apply: nums2[0] = 6",
          body:
            "The change is capped at the gap, but 5 is smaller than 11, so it applies in full: `nums2[0] = 6`.\n\n`nums2` now sums to 15, and the gap drops to `21 - 15 = 6`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums2 (a)",
              values: [6, 1, 2, 2, 2, 2],
              states: { 0: "found" },
            },
            { kind: "calc", label: "new gap", left: "21", op: "−", right: "15", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "1", state: "new" },
                { name: "sum(nums2)", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Gap 6: gain 5 again",
          body:
            "Rescan with the new sums. `nums2` still holds a `1` (gain 5) and `nums1` still holds its `6` (gain 5); the first found wins, `nums2[1]`.\n\nThe gap is still larger than 5, so the change applies in full.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums2 (a)",
              values: [6, 1, 2, 2, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "best", index: 1 }],
            },
            { kind: "calc", label: "gap", left: "21", op: "−", right: "15", result: "6" },
            { kind: "vars", items: [{ name: "gain", value: "5" }] },
          ],
        },
        {
          title: "Apply: nums2[1] = 6",
          body:
            "`nums2` becomes `[6, 6, 2, 2, 2, 2]` with sum 20. The gap is now only `21 - 20 = 1`.\n\nTwo operations done.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums2 (a)",
              values: [6, 6, 2, 2, 2, 2],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "calc", label: "new gap", left: "21", op: "−", right: "20", result: "1" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Last change is capped: 6 → 5",
          body:
            "Scanning again, the largest gain is the `6` in `nums1` (gain 5) - but the gap is only 1. The change is capped: `6 - 1 = 5`, not 1.\n\nBoth sums are now 20 and the loop stops. Capping matters: without it the sums would cross and never become equal.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums1 (b)",
              values: [1, 2, 3, 4, 5, 5],
              states: { 5: "found" },
            },
            {
              kind: "array",
              label: "nums2 (a)",
              values: [6, 6, 2, 2, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            {
              kind: "calc",
              label: "sums now",
              left: "20",
              op: "−",
              right: "20",
              result: "0",
              verdict: "match",
              verdictText: "equal - stop",
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every operation closes at least one unit of gap, but the loop can run O(n) times and each pass scans O(n) elements - O(n²) in the worst case.\n\nThe next approach sorts all the gains once instead of rescanning.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "greedy · one change at a time" }],
        },
      ],
    },
    {
      id: "sort-gains",
      name: "Sort the gains",
      tagline: "Write down every possible gain, sort them descending, and spend the biggest ones first.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if sum(nums1) == sum(nums2): return 0",
        "low, high = the lower-sum array, the higher-sum array",
        "gap = abs(sum(nums1) - sum(nums2))",
        "gains = [6 - v for v in low] + [v - 1 for v in high]",
        "gains.sort(reverse=True)",
        "for ops, gain in enumerate(gains, 1):",
        "    gap -= gain",
        "    if gap <= 0: return ops",
        "return -1",
      ],
      code: `def min_operations(nums1, nums2):
    s1, s2 = sum(nums1), sum(nums2)
    if s1 == s2:
        return 0
    low, high = (nums1, nums2) if s1 < s2 else (nums2, nums1)
    gap = abs(s1 - s2)
    gains = [6 - v for v in low] + [v - 1 for v in high]
    gains.sort(reverse=True)
    for ops, gain in enumerate(gains, 1):
        gap -= gain
        if gap <= 0:
            return ops
    return -1`,
      steps: [
        {
          title: "Sums first: gap 11",
          body:
            "`sum(nums1) = 21`, `sum(nums2) = 10`, so `low = nums2` (it can grow) and `high = nums1` (it can shrink).\n\nThe gap is `abs(21 - 10) = 11`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1 (high)", values: [1, 2, 3, 4, 5, 6] },
            { kind: "array", label: "nums2 (low)", values: [1, 1, 2, 2, 2, 2] },
            { kind: "calc", left: "21", op: "−", right: "10", result: "11", label: "gap" },
            { kind: "vars", items: [{ name: "low", value: "nums2" }, { name: "high", value: "nums1" }] },
          ],
        },
        {
          title: "Every gain in one list",
          body:
            "`low` can only grow: `6 - v` gives 5, 5, 4, 4, 4, 4. `high` can only shrink: `v - 1` gives 0, 1, 2, 3, 4, 5.\n\nConcatenated: 12 numbers, each the amount one operation could close.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gains",
              values: [5, 5, 4, 4, 4, 4, 0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "first 6 gains raise nums2, last 6 lower nums1",
            },
          ],
        },
        {
          title: "Sort descending",
          body:
            "The order in which gains are spent does not matter for correctness, but taking the largest first uses as few operations as possible.\n\nSorted: 5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "gains (sorted)",
              values: [5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Spend the first 5",
          body:
            "`gap = 11 - 5 = 6` after one operation.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "gains (sorted)",
              values: [5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
              states: { 0: "out" },
              pointers: [{ name: "take", index: 1 }],
            },
            { kind: "calc", left: "11", op: "−", right: "5", result: "6", label: "new gap" },
            { kind: "vars", items: [{ name: "ops", value: "1" }, { name: "gap", value: "6" }] },
          ],
        },
        {
          title: "Spend the second 5",
          body:
            "`gap = 6 - 5 = 1` after two operations. One more unit is all that is missing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "gains (sorted)",
              values: [5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "take", index: 2 }],
            },
            { kind: "calc", left: "6", op: "−", right: "5", result: "1", label: "new gap" },
            { kind: "vars", items: [{ name: "ops", value: "2" }, { name: "gap", value: "1" }] },
          ],
        },
        {
          title: "Third 5 covers it → 3",
          body:
            "`1 - 5 = -4 <= 0`, so the gap is covered and we return 3.\n\nThe third gain was 5 (a `6` could drop all the way to 1), but only 1 was needed - the real last change is `6 → 5`. Any value between 1 and 6 is allowed, so the overshoot is harmless.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "gains (sorted)",
              values: [5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "1", op: "−", right: "5", result: "−4" },
            { kind: "vars", items: [{ name: "gap", value: "−4", state: "found" }, { name: "ops", value: "3" }] },
            { kind: "answer", label: "return", value: "3", sub: "sort the gains · O(n log n)" },
          ],
        },
      ],
    },
    {
      id: "count-gains",
      name: "Count the gains",
      tagline: "Gains are only 1..5 - bucket them in a size-6 array and skip sorting entirely.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if len(nums1) * 6 < len(nums2) or len(nums2) * 6 < len(nums1): return -1",
        "low, high = the lower-sum array, the higher-sum array",
        "gap = abs(sum(nums1) - sum(nums2))",
        "count = [0] * 6            # count[g] = how many changes are worth g",
        "for v in low: count[6 - v] += 1",
        "for v in high: count[v - 1] += 1",
        "ops = 0",
        "for gain in 5, 4, 3, 2, 1:",
        "    take = min(count[gain], ceil(gap / gain))",
        "    ops += take",
        "    gap -= take * gain",
        "    if gap <= 0: break",
        "return ops",
      ],
      code: `def min_operations(nums1, nums2):
    if len(nums1) * 6 < len(nums2) or len(nums2) * 6 < len(nums1):
        return -1
    s1, s2 = sum(nums1), sum(nums2)
    low, high = (nums1, nums2) if s1 < s2 else (nums2, nums1)
    gap = abs(s1 - s2)
    count = [0] * 6
    for v in low:
        count[6 - v] += 1
    for v in high:
        count[v - 1] += 1
    ops = 0
    for gain in range(5, 0, -1):
        take = min(count[gain], (gap + gain - 1) // gain)
        ops += take
        gap -= take * gain
        if gap <= 0:
            break
    return ops`,
      steps: [
        {
          title: "Feasible? Check the ranges",
          body:
            "With 6 numbers per array the reachable sums are 6..36 on both sides, so they overlap - a common sum exists.\n\nIn general, `nums1` can reach at most `6 * len(nums1)` and `nums2` at least `len(nums2)`; if one array's whole range sits below the other's, the answer is `-1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(nums1)", value: "6" },
                { name: "len(nums2)", value: "6" },
                { name: "range nums1", value: "6 .. 36" },
                { name: "range nums2", value: "6 .. 36" },
              ],
            },
            { kind: "array", label: "nums1", values: [1, 2, 3, 4, 5, 6] },
            { kind: "array", label: "nums2", values: [1, 1, 2, 2, 2, 2] },
          ],
        },
        {
          title: "Gap 11, buckets empty",
          body:
            "`low = nums2` and `high = nums1`, and the gap is 11.\n\nThe six buckets `count[0..5]` start at zero - each will hold how many changes are worth that many units of sum.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "21", op: "−", right: "10", result: "11", label: "gap" },
            {
              kind: "hash",
              label: "count[gain]",
              entries: [
                { key: "5", value: "0" },
                { key: "4", value: "0" },
                { key: "3", value: "0" },
                { key: "2", value: "0" },
                { key: "1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bucket the gains of nums2",
          body:
            "`low` can grow: `nums2` is `[1, 1, 2, 2, 2, 2]`, so `6 - v` gives 5, 5, 4, 4, 4, 4.\n\nThat puts two changes in bucket 5 and four in bucket 4.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums2 (low)", values: [1, 1, 2, 2, 2, 2] },
            {
              kind: "hash",
              label: "count[gain]",
              entries: [
                { key: "5", value: "2", state: "new" },
                { key: "4", value: "4", state: "new" },
                { key: "3", value: "0" },
                { key: "2", value: "0" },
                { key: "1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bucket the gains of nums1",
          body:
            "`high` can shrink: `nums1` is `[1, 2, 3, 4, 5, 6]`, so `v - 1` gives 0, 1, 2, 3, 4, 5.\n\nNow `count[5] = 3`, `count[4] = 5`, and buckets 3, 2, 1 hold one change each.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums1 (high)", values: [1, 2, 3, 4, 5, 6] },
            {
              kind: "hash",
              label: "count[gain]",
              entries: [
                { key: "5", value: "3", state: "active" },
                { key: "4", value: "5", state: "active" },
                { key: "3", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Largest bucket: how many?",
          body:
            "Start at gain 5. The gap is 11 and each change closes 5, so we need `ceil(11 / 5) = 3` of them - and exactly 3 exist.\n\n`take = min(3, 3) = 3`. The code computes the ceiling with integer division: `(11 + 5 - 1) // 5 = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count[gain]",
              entries: [
                { key: "5", value: "3", state: "active" },
                { key: "4", value: "5", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "ceil(gap / gain)", left: "(11 + 4)", op: "//", right: "5", result: "3" },
            { kind: "calc", label: "take", left: "min(3, 3)", op: "→", right: "take", result: "3" },
          ],
        },
        {
          title: "gap = 11 − 3×5 = −4 → stop",
          body:
            "Three operations close 15 units, more than the 11 needed: `gap = -4 <= 0`, so the loop breaks.\n\nOvershooting is fine - the last change can be smaller (6 → 5 instead of 6 → 1).",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "count[gain]",
              entries: [
                { key: "5", value: "3", state: "found" },
                { key: "4", value: "5", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "11", op: "−", right: "3 × 5", result: "−4" },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "3", state: "found" },
                { name: "gap", value: "−4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass to bucket the gains, one pass over the 5 buckets: O(n) time and O(1) extra space - the buckets are always size 6.\n\nThat is the best possible, since every element must be read at least once.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "count the gains · O(n)" }],
        },
      ],
    },
  ],
};
