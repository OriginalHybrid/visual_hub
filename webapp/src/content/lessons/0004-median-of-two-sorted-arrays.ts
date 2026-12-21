import type { Lesson } from "../../lib/types";

export const medianOfTwoSortedArrays: Lesson = {
  question: 4,
  statement:
    "Given two sorted arrays `nums1` and `nums2`, return the median of the combined data. The median is the middle value of the sorted merge, or the average of the two middle values when the total length is even. The expected solution runs in O(log(m + n)).",
  example: {
    input: "nums1 = [1, 3], nums2 = [2]",
    output: "2.00000",
    explanation: "Merged and sorted: [1, 2, 3]. With 3 values the median is the middle one, 2.",
  },
  tags: ["Array", "Binary Search", "Divide and Conquer"],
  approaches: [
    {
      id: "concat-sort",
      name: "Merge + sort",
      tagline: "Glue both arrays together, sort, then read the middle element.",
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
      pseudocode: [
        "merged = nums1 + nums2",
        "merged.sort()",
        "mid = len(merged) // 2",
        "if len(merged) % 2 == 1:",
        "    return merged[mid]",
        "return (merged[mid - 1] + merged[mid]) / 2",
      ],
      code: `def find_median_sorted_arrays(nums1, nums2):
    merged = nums1 + nums2
    merged.sort()
    n = len(merged)
    mid = n // 2
    if n % 2 == 1:
        return float(merged[mid])
    return (merged[mid - 1] + merged[mid]) / 2`,
      steps: [
        {
          title: "Concatenate: [1, 3] + [2]",
          body:
            "The most literal way to get the median: ignore that the inputs are already sorted, glue them together, and sort once.\n\n`merged` holds m + n = 2 + 1 = 3 values.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [1, 3], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "nums2", values: [2], states: { 0: "active" } },
            {
              kind: "array",
              label: "merged",
              values: [1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "unsorted - the 2 landed after the 3",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Sort: [1, 2, 3]",
          body:
            "One `sort()` call fixes the order. We already know both inputs were sorted - a real merge could do this in O(m + n) - but `sort` keeps the easy version short.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "fully sorted",
            },
          ],
        },
        {
          title: "mid = 3 // 2 = 1",
          body:
            "The index of the middle element is `n // 2`. For 3 values that is 3 // 2 = 1, pointing straight at the median. For an even count it points at the second of the two middle values.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "3 is odd → use merged[1]",
          body:
            "Check the parity before choosing the formula: `3 % 2 = 1`, so the length is odd and the median is exactly `merged[1]`.\n\nAn even length would fall through to averaging `merged[mid - 1]` and `merged[mid]` - the only extra branch.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "remainder 1 → odd length",
            },
            {
              kind: "array",
              label: "merged",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "mid", index: 1 }],
            },
          ],
        },
        {
          title: "Return 2.0",
          body:
            "`merged[1] = 2`, wrapped in `float(...)` so the return type is always a float: **2.0**.\n\nCorrect - but we sorted 3 values that were already almost sorted. The next approach never merges anything.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [1, 2, 3],
              states: { 1: "found" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "2.00000", sub: "merged[1] = 2" },
          ],
        },
      ],
    },
    {
      id: "binary-search-partition",
      name: "Binary search on the smaller array",
      tagline: "Guess where to split each array, then let the boundary values tell you which way to move.",
      time: "O(log(min(m, n)))",
      space: "O(1)",
      pseudocode: [
        "keep nums1 as the shorter array (swap if needed)",
        "half = (m + n + 1) // 2          # size of the left part",
        "lo, hi = 0, m                    # i ranges over 0..m",
        "while lo <= hi:",
        "    i = (lo + hi) // 2            # how many of nums1 go left",
        "    j = half - i                 # how many of nums2 go left",
        "    left1, right1 = nums1[i-1], nums1[i]    # -inf / +inf at the edges",
        "    left2, right2 = nums2[j-1], nums2[j]    # -inf / +inf at the edges",
        "    if left1 <= right2 and left2 <= right1:",
        "        return median from the four boundary values",
        "    if left1 > right2: hi = i - 1  # too many from nums1 on the left",
        "    else: lo = i + 1              # too few from nums1 on the left",
      ],
      code: `def find_median_sorted_arrays(nums1, nums2):
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    m, n = len(nums1), len(nums2)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        left1 = nums1[i - 1] if i > 0 else float("-inf")
        right1 = nums1[i] if i < m else float("inf")
        left2 = nums2[j - 1] if j > 0 else float("-inf")
        right2 = nums2[j] if j < n else float("inf")
        if left1 <= right2 and left2 <= right1:
            if (m + n) % 2 == 1:
                return float(max(left1, left2))
            return (max(left1, left2) + min(right1, right2)) / 2
        if left1 > right2:
            hi = i - 1
        else:
            lo = i + 1`,
      steps: [
        {
          title: "Search the shorter array",
          body:
            "The loop binary-searches over `i`, the split point inside `nums1`. Making `nums1` the shorter array keeps the search range, and therefore the runtime, at O(log(min(m, n))).\n\nHere len(nums1) = 2 > len(nums2) = 1, so the arrays trade places: nums1 = [2], nums2 = [1, 3].",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1 (after swap)", values: [2] },
            { kind: "array", label: "nums2 (after swap)", values: [1, 3] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "1" },
                { name: "n", value: "2" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "half = (1 + 2 + 1) // 2 = 2",
          body:
            "The left side of the partition must hold `half` values. The `+1` puts the extra element on the left when m + n is odd - that way the median is always the largest left value.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "(1 + 2 + 1)", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "half", value: "2" }] },
          ],
        },
        {
          title: "Probe 1: i = (0 + 1) // 2 = 0",
          body:
            "`i` is how many of nums1's elements go on the left side. Start in the middle of the range [lo, hi] = [0, 1].\n\nWith i = 0, nums1 contributes nothing to the left.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "(0 + 1)", op: "//", right: "2", result: "0" },
            {
              kind: "array",
              label: "nums1",
              values: [2],
              states: { 0: "active" },
              caption: "i = 0 → this cell is on the right side",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 2 − 0 = 2: nums2 gives both",
          body:
            "The left side needs 2 values and nums1 gave none, so nums2 gives j = half - i = 2 - all of it.\n\nThe four boundary values: left1 = -inf (i = 0), right1 = nums1[0] = 2, left2 = nums2[1] = 3, right2 = +inf (j = n). The ±inf sentinels stand in for 'no element on that side'.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2],
              states: { 0: "active" },
              caption: "right side",
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 3],
              states: { 0: "found", 1: "found" },
              caption: "left side",
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "−∞" },
                { name: "right1", value: "2" },
                { name: "left2", value: "3" },
                { name: "right2", value: "+∞" },
              ],
            },
          ],
        },
        {
          title: "Check: 3 <= 2 fails",
          body:
            "A valid split needs every left value <= every right value across the boundary: left1 <= right2 **and** left2 <= right1.\n\nThe first holds trivially. The second is false - the left side holds 3 while nums1's right side starts at 2.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums1", values: [2], states: { 0: "compare" } },
            { kind: "array", label: "nums2", values: [1, 3], states: { 0: "found", 1: "compare" } },
            {
              kind: "calc",
              left: "−∞",
              op: "<=",
              right: "+∞",
              result: "True",
              verdict: "match",
              verdictText: "left1 <= right2",
            },
            {
              kind: "calc",
              left: "3",
              op: "<=",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "left2 > right1",
            },
          ],
        },
        {
          title: "i is too small → lo = 1",
          body:
            "left1 > right2 is false (−∞ is never greater than +∞), so we take the else branch: left2 is too large, meaning nums2 owns too much of the left side. Increase i: lo = i + 1 = 0 + 1 = 1.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1", state: "active" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Probe 2: i = (1 + 1) // 2 = 1",
          body:
            "Next probe. Now nums1's only element moves to the left side of the partition.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "(1 + 1)", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "nums1",
              values: [2],
              states: { 0: "found" },
              caption: "i = 1 → this cell is on the left side",
            },
          ],
        },
        {
          title: "j = 2 − 1 = 1: new boundaries",
          body:
            "j = half - i = 1, so nums2 gives one element to the left. Boundaries: left1 = 2, right1 = +inf (i = m), left2 = 1, right2 = 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums1", values: [2], states: { 0: "found" } },
            {
              kind: "array",
              label: "nums2",
              values: [1, 3],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "2" },
                { name: "right1", value: "+∞" },
                { name: "left2", value: "1" },
                { name: "right2", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Both checks pass → valid split",
          body:
            "2 <= 3 and 1 <= +∞ both hold. The left half {1, 2} and the right half {3} are perfectly ordered - this is the correct partition.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums1", values: [2], states: { 0: "compare" } },
            { kind: "array", label: "nums2", values: [1, 3], states: { 0: "compare", 1: "compare" } },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "left1 <= right2",
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "+∞",
              result: "True",
              verdict: "match",
              verdictText: "left2 <= right1",
            },
          ],
        },
        {
          title: "Odd total → max(2, 1) = 2",
          body:
            "m + n = 3 is odd, so the median is the largest value on the left side: max(left1, left2) = max(2, 1) = 2.\n\nFor an even total the code would average this with min(right1, right2) instead.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "max(2, 1)",
              op: "=",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "the median",
            },
            { kind: "answer", label: "return", value: "2.00000", sub: "max(left1, left2)" },
          ],
        },
      ],
    },
  ],
};
