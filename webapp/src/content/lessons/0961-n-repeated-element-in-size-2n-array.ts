import type { Lesson } from "../../lib/types";

export const nRepeatedElement: Lesson = {
  question: 961,
  statement:
    "You are given an integer array `nums` of size `2n` that contains `n + 1` unique values, with exactly one of them repeated `n` times. Return the value that is repeated `n` times.",
  example: {
    input: "nums = [1, 2, 3, 3]",
    output: "3",
    explanation: "n = 2: 3 appears twice, while 1 and 2 appear once each.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "count",
      name: "Count occurrences",
      tagline: "Tally every value and return the first one whose count reaches n.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "    if counts[x] == n:",
        "        return x",
      ],
      code: `def repeated_n_times(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
        if counts[x] == len(nums) // 2:
            return x`,
      steps: [
        {
          title: "n = 2: one value appears twice",
          body:
            "`nums` has length `2n`, so here `n = 2`. Exactly one value occurs `n = 2` times - every other value occurs once.\n\nCounting occurrences and stopping at `n` finds it without any cleverness.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "x = 1 → counts[1] = 1",
          body:
            "Take the first value and compute its count: `0 + 1 = 1`. Compare with `n`: `1 == 2` is false, so keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "calc",
              label: "check",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "not repeated enough yet",
            },
          ],
        },
        {
          title: "x = 2 → counts[2] = 1",
          body:
            "The next value is new: `0 + 1 = 1`, and `1 == 2` is still false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "calc",
              label: "check",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "x = 3 → counts[3] = 1",
          body:
            "First 3: `0 + 1 = 1`, compare `1 == 2` - false. Nothing special yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "calc",
              label: "check",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "x = 3 again → counts[3] = 2",
          body:
            "The second 3: its stored count is 1, so the new count is `1 + 1 = 2`. And `2 == n` - the threshold is reached.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "calc",
              label: "check",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "reached n",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The count hit `n`, so return that value. Every element was visited once - `O(n)` time - but the dictionary holds up to `n + 1` values, `O(n)` space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan neighbours",
      tagline: "After sorting, the repeated value is the only adjacent equal pair.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums)",
        "for i in 1 .. len(nums)-1:",
        "    if nums[i] == nums[i-1]:",
        "        return nums[i]",
      ],
      code: `def repeated_n_times(nums):
    nums = sorted(nums)
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            return nums[i]`,
      steps: [
        {
          title: "Unsorted, the 3s are apart",
          body:
            "Take a shuffled input `[3, 1, 3, 2]` (same rules, `n = 2`). The two copies of 3 sit at indexes 0 and 2, so a left-to-right scan of the original order sees nothing adjacent.\n\nSorting fixes that in one move.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 3, 2],
              states: { 0: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "same 3", tone: "amber" }],
            },
          ],
        },
        {
          title: "Sort → duplicates become neighbours",
          body:
            "Sorted: `[1, 2, 3, 3]`. Equal values are now side by side, and because every non-repeated value is unique, the only equal neighbours possible belong to the repeated value.\n\nSo a single scan for `nums[i] == nums[i-1]` is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 2, 3, 3],
              states: { 2: "compare", 3: "compare" },
              caption: "scan compares each cell with the one before it",
            },
          ],
        },
        {
          title: "i = 1: 2 vs 1",
          body: "Compare the current value with its left neighbour: `2 == 1` is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 2, 3, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2: 3 vs 2",
          body: "`3 == 2` is false as well - move on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 2, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 3: 3 == 3 → match",
          body:
            "The first true comparison is the answer: `3 == 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 2, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The repeated value is the only one with a duplicate, so the first adjacent equality is guaranteed to be it.\n\nSorting costs `O(n log n)` and the scan is linear - slower than counting, but no extra dictionary.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 2, 3, 3],
              states: { 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "index-math",
      name: "Index math",
      tagline: "The repeated value must show up within distance 1 or 2 - except one n = 2 layout handled by the fallback.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 2 .. len(nums)-1:",
        "    if nums[i] == nums[i-1] or nums[i] == nums[i-2]:",
        "        return nums[i]",
        "return nums[0]              # n = 2 with copies at both ends",
      ],
      code: `def repeated_n_times(nums):
    for i in range(2, len(nums)):
        if nums[i] == nums[i - 1] or nums[i] == nums[i - 2]:
            return nums[i]
    return nums[0]`,
      steps: [
        {
          title: "Why distance 1 or 2 is enough",
          body:
            "The repeated value `x` fills `n` of the `2n` slots. If every two copies were at distance ≥ 3, `n` copies would need at least `3(n-1) + 1 = 3n - 2` slots - more than `2n` once `n ≥ 3`. So for `n ≥ 3` two copies are always within distance 2.\n\nThe only escape for `n = 2` is `[x, a, b, x]`, with the copies at both ends - and then `nums[0]` is already `x`, which the fallback returns. That is why checking `i-1` and `i-2` is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              pointers: [{ name: "i-2", index: 0, tone: "muted" }, { name: "i-1", index: 1, tone: "muted" }, { name: "i", index: 2 }],
              caption: "at each i, only two neighbours are inspected",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "slots", value: "2n = 4" },
                { name: "extra", value: "O(1)" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 vs 2 at distance 1",
          body:
            "First check the nearest neighbour: `nums[2] == nums[1]`, i.e. `3 == 2` - false. The `or` then moves to the second check.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 2: 3 vs 1 at distance 2",
          body:
            "Second check: `nums[2] == nums[0]`, i.e. `3 == 1` - false too. No match at `i = 2`, advance.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "i-2", index: 0 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 3: 3 == 3 at distance 1",
          body:
            "At `i = 3` the first check already succeeds: `nums[3] == nums[2]`, `3 == 3`. The `or` short-circuits - the second check never runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return 3",
          body:
            "No counting, no sorting, no dictionary: two comparisons per index and constant memory.\n\nOn `[2, 1, 2, 5, 3, 2]` the distance-2 check is what fires: at `i = 2`, `nums[2] == nums[0]` gives `2 == 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3],
              states: { 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
