import type { Lesson } from "../../lib/types";

export const missingElementInSortedArray: Lesson = {
  question: 1060,
  statement:
    "Given a sorted array `nums` of distinct integers and an integer `k`, return the `k`-th missing number starting from `nums[0]`. Count the numbers that are absent from the array, beginning at the leftmost element: with `nums = [4, 7, 9, 10]` the missing numbers are 5, 6, 8, 11, ... so `k = 1` gives 5 and `k = 3` gives 8.",
  example: {
    input: "nums = [4, 7, 9, 10], k = 1",
    output: "5",
    explanation: "4 is present, 5 is the first number after it that is missing.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "count-up",
      name: "Count up from nums[0]",
      tagline: "Put the values in a set, then walk 4, 5, 6, ... and tick off missing numbers until the k-th.",
      time: "O(n + k)",
      space: "O(n)",
      pseudocode: [
        "present = set(nums); x = nums[0]",
        "while True:",
        "    if x not in present:",
        "        k -= 1",
        "        if k == 0: return x",
        "    x += 1",
      ],
      code: `def missing_element(nums, k):
    present = set(nums)
    x = nums[0]
    while True:
        if x not in present:
            k -= 1
            if k == 0:
                return x
        x += 1`,
      steps: [
        {
          title: "Start the walk at 4",
          body:
            "The missing numbers are counted from `nums[0]`, so anything below 4 is irrelevant. Store every value in a set so each membership test costs O(1).\n\n`x = 4` is the first candidate, and `k = 1` means one missing number still has to be found.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "4", value: "✓" },
                { key: "7", value: "✓" },
                { key: "9", value: "✓" },
                { key: "10", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Is 4 in present?",
          body:
            "Check the current candidate against the set: `4` is one of the values, so it is **not** missing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "compare" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "present",
              entries: [{ key: "4", value: "✓", state: "found" }],
              emptyHint: "only 4 checked so far",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "4 in present?", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Present → advance x to 5",
          body:
            "A present number never counts, so `k` stays 1. Move the candidate one step right and ask again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5", state: "active" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Is 5 in present?",
          body:
            "`5` is not in the set - the lookup fails. This is the first candidate that is actually missing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "5 in present?", value: "no", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count it: k = 1 − 1 = 0",
          body:
            "Every missing number consumes one unit of `k`: `k = 1 - 1 = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "compare" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "k = k − 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
          ],
        },
        {
          title: "k = 0 → return 5",
          body:
            "`k` hit zero, so 5 is the 1st missing number. Return it immediately.\n\nWith `k = 3` the walk would keep going: 5 (k=2), 6 (k=1), skip 7, and 8 (k=0) - answer 8.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "It literally enumerates numbers one by one. If k is huge the walk takes k+ steps even though the array holds only 4 values - the sorted order is completely ignored.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "first missing number after 4" },
          ],
        },
      ],
    },
    {
      id: "gap-scan",
      name: "Walk the gaps",
      tagline: "Between two neighbours hide nums[i] - prev - 1 numbers - skip a whole gap at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev = nums[0]",
        "for i in 1..n-1:",
        "    gap = nums[i] - prev - 1",
        "    if k <= gap:",
        "        return prev + k",
        "    k -= gap",
        "    prev = nums[i]",
        "return prev + k",
      ],
      code: `def missing_element(nums, k):
    prev = nums[0]
    for i in range(1, len(nums)):
        gap = nums[i] - prev - 1
        if k <= gap:
            return prev + k
        k -= gap
        prev = nums[i]
    return prev + k`,
      steps: [
        {
          title: "prev = 4, k = 3",
          body:
            "Instead of visiting every integer, jump from value to value. Between `prev` and the next value there are `nums[i] - prev - 1` numbers missing.\n\nWe trace `k = 3` here because it crosses more than one gap. (For `k = 1` the answer 5 falls out of the first gap immediately.)",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Gap between 4 and 7",
          body:
            "Compute the arithmetic first: `7 - 4 = 3`, and both endpoints are present, so `gap = 3 - 1 = 2`. The missing numbers there are 5 and 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "gap", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "7", op: "−", right: "4", result: "3" },
            { kind: "calc", label: "gap = distance − 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "k = 3 > gap = 2 → k = 1",
          body:
            "Three missing numbers are wanted but this gap hides only two. Consume both and keep the remainder: `k = 3 - 2 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "calc", label: "k = k − gap", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1", state: "active" }] },
          ],
        },
        {
          title: "prev moves to 7",
          body:
            "The gap is used up, so continue from the next present value: `prev = 7`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "prev", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "7", state: "active" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Gap between 7 and 9",
          body:
            "`9 - 7 = 2`, minus the endpoint 9 itself → `gap = 1`. Only 8 is missing in this gap.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "gap", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "9", op: "−", right: "7", result: "2" },
            { kind: "calc", label: "gap = distance − 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "k = 1 ≤ gap = 1 → fits",
          body:
            "Compare before returning: one missing number is wanted and this gap holds exactly one, so the k-th missing number is the k-th integer after `prev`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "k ≤ gap?", left: "1", op: "≤", right: "1", result: "True" },
          ],
        },
        {
          title: "Return 7 + 1 = 8",
          body:
            "`prev + k = 7 + 1 = 8` - the 3rd missing number overall (5, 6, 8). Every array value is visited once, so this is O(n).\n\nIf `k` outlived all gaps, the final `return prev + k` handles the tail after the last element.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8", verdict: "match", verdictText: "the 3rd missing number" },
            { kind: "answer", label: "return", value: "8", sub: "k = 3 · O(n) time, O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-missing",
      name: "Binary search on the missing count",
      tagline: "missing(i) never decreases - binary search the last index whose hole count is below k.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    missing = nums[mid] - nums[0] - mid",
        "    if missing < k:",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return nums[hi] + (k - (nums[hi] - nums[0] - hi))",
      ],
      code: `def missing_element(nums, k):
    def missing(i):
        return nums[i] - nums[0] - i
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if missing(mid) < k:
            lo = mid + 1
        else:
            hi = mid - 1
    return nums[hi] + (k - missing(hi))`,
      steps: [
        {
          title: "Count the holes before each index",
          body:
            "`missing(i) = nums[i] - nums[0] - i`: between 4 and `nums[i]` there should be `i` values, but the array jumps ahead. For [4, 7, 9, 10] that is 0, 2, 3, 3.\n\nBecause `missing` never decreases, it can be binary searched - the one thing the sorted order buys us.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              caption: "missing before each index: 0, 2, 3, 3",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "lo = 0, hi = 3",
          body:
            "Invariant: the answer boundary lies inside `[lo..hi]`. Everything left of `lo` is known to have `missing < k`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body: "Compute the middle index first - nothing is compared yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "mid", left: "3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "missing(1) = 7 − 4 − 1 = 2",
          body:
            "Two numbers (5 and 6) are missing before index 1. Compare that count with `k` before deciding anything.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
            { kind: "calc", label: "missing", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "2 ≥ k = 1 → hi = 0",
          body:
            "`missing(1) = 2` is already at least `k = 1`, so the answer boundary is at index 1 or earlier. Discard the right side: `hi = mid - 1 = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "missing < k?", left: "2", op: "<", right: "1", result: "False" },
          ],
        },
        {
          title: "mid = (0 + 0) // 2 = 0",
          body: "The window shrank to a single index. Compute its middle: `0 // 2 = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "mid", left: "0", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "missing(0) = 4 − 4 − 0 = 0",
          body: "Index 0 is `nums[0]` itself - zero holes before it.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "compare" },
              pointers: [{ name: "mid", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "missing", value: "0 − 0 = 0" }] },
          ],
        },
        {
          title: "0 < 1 → lo = 1, loop ends",
          body:
            "`missing(0) = 0` is below `k`, so index 0 cannot be the boundary: `lo = mid + 1 = 1`. Now `lo = 1 > hi = 0`, the window is empty, and the loop stops.\n\n`hi = 0` is the last index whose hole count is below k.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "found", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "Answer: nums[hi] + (k − missing(hi))",
          body:
            "`nums[0] + (1 - 0) = 4 + 1 = 5`. The k-th missing number is k steps past the last value whose hole count is still below k.\n\nEach iteration halves the window: O(log n) time, O(1) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 7, 9, 10],
              states: { 0: "found", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "k-th missing number" },
            { kind: "answer", label: "return", value: "5", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
