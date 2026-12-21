import type { Lesson } from "../../lib/types";

export const searchInsertPosition: Lesson = {
  question: 35,
  statement:
    "Given a sorted array of distinct integers `nums` and a `target`, return the index where the target is found - or, if it is missing, the index where it would be inserted to keep the array sorted. The expected solution runs in O(log n).",
  example: {
    input: "nums = [1, 3, 5, 6], target = 5",
    output: "2",
    explanation: "5 sits at index 2, so that is both the found index and the insertion point.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Return the first index whose value is at least the target.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i, num in enumerate(nums):",
        "    if num >= target:",
        "        return i",
        "return len(nums)",
      ],
      code: `def search_insert(nums, target):
    for i, num in enumerate(nums):
        if num >= target:
            return i
    return len(nums)`,
      steps: [
        {
          title: "The answer is a boundary",
          body:
            "Because `nums` is sorted, every value before the answer is smaller than `target` and every value from the answer on is at least `target`. So the insertion index is simply the **first** index with `nums[i] >= target`.\n\nWalk left to right and stop at the first such element. If none exists, the target belongs after the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "target", value: "5" }] },
          ],
        },
        {
          title: "i = 0: 1 >= 5?",
          body: "Compare the first value with the target. 1 is smaller, so it cannot be the insertion point - keep going.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "1 < 5 → not here",
            },
          ],
        },
        {
          title: "i = 1: 3 >= 5?",
          body: "Still too small. The first cell becomes a passed cell and `i` moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "3 < 5 → not here",
            },
          ],
        },
        {
          title: "i = 2: 5 >= 5?",
          body:
            "Now the condition holds - 5 is equal to the target, and `>=` accepts equality. This index is the boundary we want.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">=",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "first value >= target",
            },
          ],
        },
        {
          title: "Return i = 2",
          body:
            "The answer is 2. Had the target been 7, every comparison would have failed and the loop would fall through to `return len(nums) = 4` - the empty slot after the last element.\n\nOne pass over the array - correct, but O(n).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "nums[2] = 5" },
          ],
        },
      ],
    },
    {
      id: "binary-search-classic",
      name: "Binary search (early exit)",
      tagline: "The textbook search: halve the range, return immediately on an exact match.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target: return mid",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid - 1",
        "return lo",
      ],
      code: `def search_insert(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return lo`,
      steps: [
        {
          title: "Search the whole array",
          body:
            "Keep a closed range `[lo, hi]` that could still contain the target. If the target is found we return at once; if the range empties, `lo` has crossed `hi` and sits exactly at the insertion point.\n\nStart with `lo = 0`, `hi = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "5" }] },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body: "Compute the middle index first: `mid = 1`, holding 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 1: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 3)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "3 == 5? No",
          body: "The middle value is not the target, so the early return does not fire. Nothing is discarded yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 1: "compare" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "==", right: "5", result: "False", verdictText: "not equal" },
          ],
        },
        {
          title: "3 < 5 → lo = 2",
          body:
            "Since 3 is smaller than 5 and the array is sorted, index 1 and index 0 hold only smaller values - the target must be to the right.\n\n`lo = mid + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "too small → move lo right",
            },
          ],
        },
        {
          title: "mid = (2 + 3) // 2 = 2",
          body: "The remaining range is `[2, 3]`; its middle is index 2, holding 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(2 + 3)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 == 5 → return 2",
          body:
            "Exact match - return `mid = 2` immediately. If the value had been missing, the loop would end with `lo > hi` and `return lo` would still give the correct insertion index.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "found at 2",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log n) · range halved every step" },
          ],
        },
      ],
    },
    {
      id: "lower-bound",
      name: "Lower bound",
      tagline: "Never look for equality - just binary search the first index where nums[i] >= target.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums)        # answer lives in [lo, hi]",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid",
        "return lo",
      ],
      code: `def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
      steps: [
        {
          title: "Keep the answer inside [lo, hi]",
          body:
            "This variant treats `hi` as exclusive: the insertion index is guaranteed to lie in `[lo, hi]`. Every probe keeps that invariant true, so when `lo == hi` both pointers are sitting on the answer.\n\nStart with `[0, 4]` - the target could even be inserted after the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "lo", value: "0" },
                { name: "hi", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "The middle of the half-open range is index 2, holding 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 < 5 is false → hi = 2",
          body:
            "`nums[2] = 5` is not smaller than the target, so the first index >= 5 is at or before 2. Keep the left part: `hi = mid = 2`.\n\nIndex 2 is excluded from the range but remains the best candidate.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 2: "compare", 3: "out" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2", state: "active" }] },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body: "Range `[0, 2)`, middle index 1, value 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 1: "active", 3: "out" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "3 < 5 → lo = 2",
          body:
            "3 is smaller than the target, so index 1 and everything before it are out. `lo = mid + 1 = 2`, and now `lo == hi`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 0: "out", 1: "out", 3: "out" },
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "smaller → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "lo", value: "2", state: "active" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "lo == hi == 2 → return 2",
          body:
            "The loop ends and `lo = 2` is the first index whose value is >= 5 - the insertion point, whether or not 5 exists. This is exactly what Python's `bisect_left` computes.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 6],
              states: { 2: "found" },
              pointers: [{ name: "lo = hi", index: 2 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "lower bound of 5" },
          ],
        },
      ],
    },
  ],
};
