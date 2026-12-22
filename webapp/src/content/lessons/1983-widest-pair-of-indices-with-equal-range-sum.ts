import type { Lesson } from "../../lib/types";

export const widestPairOfIndicesWithEqualRangeSum: Lesson = {
  question: 1983,
  statement:
    "You are given two 0-indexed binary arrays `nums1` and `nums2` of length `n`. Find the widest pair of indices `(i, j)` with `i <= j` such that `nums1[i] + ... + nums1[j]` equals `nums2[i] + ... + nums2[j]`. The distance of a pair is `j - i + 1`; return the largest distance, or `0` if no pair qualifies.",
  example: {
    input: "nums1 = [1, 1, 0, 1], nums2 = [0, 1, 1, 0]",
    output: "3",
    explanation:
      "For i = 1 and j = 3: nums1[1..3] = 1 + 0 + 1 = 2 and nums2[1..3] = 1 + 1 + 0 = 2, so the distance is 3 − 1 + 1 = 3. The pair (0, 2) ties it.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair (i, j), slice both arrays and compare the sums - the most literal reading of the statement.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums1); best = 0",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        if sum(nums1[i:j+1]) == sum(nums2[i:j+1]):",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def widest_pair(nums1, nums2):
    n = len(nums1)
    best = 0
    for i in range(n):
        for j in range(i, n):
            if sum(nums1[i:j + 1]) == sum(nums2[i:j + 1]):
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Every pair, summed from scratch",
          body:
            "Enumerate every start `i` and every end `j >= i`. For each pair, slice both arrays and add the slices.\n\nThat is the most literal reading of the statement - and it recomputes the same sums again and again.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 0 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 0 } },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "best", value: "0" },
                { name: "wanted", value: "equal range sums" },
              ],
            },
          ],
        },
        {
          title: "(0, 0): 1 vs 0",
          body:
            "A pair of length one: `sum(nums1[0:1]) = 1` against `sum(nums2[0:1]) = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 0 }, states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 0 }, states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1" },
                { name: "sum2", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "(0, 1): 2 vs 1",
          body: "Extend the slices by one cell: `1 + 1 = 2` against `0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 1 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 1 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1 + 1 = 2" },
                { name: "sum2", value: "0 + 1 = 1" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "(0, 2): 2 vs 2",
          body:
            "`1 + 1 + 0 = 2` and `0 + 1 + 1 = 2`. The sums are equal this time - compute the difference before deciding anything: `2 − 2 = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 2 }, states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 2 }, states: { 0: "compare", 1: "compare", 2: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1 + 1 + 0 = 2" },
                { name: "sum2", value: "0 + 1 + 1 = 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdictText: "difference 0" },
          ],
        },
        {
          title: "Equal → best = 3",
          body:
            "A difference of 0 means the range sums match. The distance is `j − i + 1 = 2 − 0 + 1 = 3`, so `best` becomes 3.\n\nKeep scanning - a wider pair might still exist.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 2 }, states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 2 }, states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", left: "2 − 0", op: "+", right: "1", result: "3", verdict: "match", verdictText: "equal sums · distance 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "(0, 3): 3 vs 2",
          body: "The full array: `1 + 1 + 0 + 1 = 3` against `0 + 1 + 1 + 0 = 2` - no match.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 3 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 3 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "3" },
                { name: "sum2", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "(1, 3): 2 vs 2",
          body:
            "With `i = 0` exhausted, start at 1: `nums1[1:4] = 1 + 0 + 1 = 2` and `nums2[1:4] = 1 + 1 + 0 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 1, to: 3 }, states: { 1: "compare", 2: "compare", 3: "compare" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 1, to: 3 }, states: { 1: "compare", 2: "compare", 3: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1 + 0 + 1 = 2" },
                { name: "sum2", value: "1 + 1 + 0 = 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdictText: "difference 0" },
          ],
        },
        {
          title: "Distance 3 again → tie",
          body:
            "Equal sums, but `3 − 1 + 1 = 3` only ties the best - `max(3, 3)` stays 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3 − 1", op: "+", right: "1", result: "3", verdict: "match", verdictText: "tie · best stays 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "No pair beats distance 3, so the answer is 3.\n\nCost: about n² pairs, and each slice costs O(n) - O(n³). Fine for tiny arrays, hopeless for n = 10⁵.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "widest equal-sum range" }],
        },
      ],
    },
    {
      id: "running-sums",
      name: "Running sums",
      tagline: "Fix the start, grow the end, and keep both range sums updated - each pair then costs O(1) instead of O(n).",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    sum1 = sum2 = 0",
        "    for j in range(i, n):",
        "        sum1 += nums1[j]; sum2 += nums2[j]",
        "        if sum1 == sum2:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def widest_pair(nums1, nums2):
    n = len(nums1)
    best = 0
    for i in range(n):
        sum1 = sum2 = 0
        for j in range(i, n):
            sum1 += nums1[j]
            sum2 += nums2[j]
            if sum1 == sum2:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Grow the window instead of re-slicing",
          body:
            "Fix the start `i`. As `j` moves right, the range only gains one element - so keep `sum1` and `sum2` and add the new cell to each.\n\nEach pair then costs O(1) instead of O(n): O(n²) overall, with no extra memory.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }], window: { from: 0, to: 0 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }], window: { from: 0, to: 0 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "0" },
                { name: "sum2", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 1 vs 0",
          body: "Add the first cell to each running sum: `sum1 = 0 + 1 = 1`, `sum2 = 0 + 0 = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }], window: { from: 0, to: 0 }, states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }], window: { from: 0, to: 0 }, states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "0 + 1 = 1" },
                { name: "sum2", value: "0 + 0 = 0" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "i = 0, j = 1: 2 vs 1",
          body: "One more cell: `sum1 = 1 + 1 = 2`, `sum2 = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }], window: { from: 0, to: 1 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }], window: { from: 0, to: 1 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1 + 1 = 2" },
                { name: "sum2", value: "0 + 1 = 1" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "i = 0, j = 2: 2 vs 2",
          body: "`sum1 = 2 + 0 = 2`, `sum2 = 1 + 1 = 2` - the running sums meet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }], window: { from: 0, to: 2 }, states: { 2: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }], window: { from: 0, to: 2 }, states: { 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "2 + 0 = 2" },
                { name: "sum2", value: "1 + 1 = 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdictText: "difference 0" },
          ],
        },
        {
          title: "Equal → best = 3",
          body: "Distance `2 − 0 + 1 = 3` becomes the best so far.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2 − 0", op: "+", right: "1", result: "3", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 0, j = 3: 3 vs 2",
          body: "`sum1 = 2 + 1 = 3`, `sum2 = 2 + 0 = 2` - no match, and `i = 0` is done.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }], window: { from: 0, to: 3 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }], window: { from: 0, to: 3 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "2 + 1 = 3" },
                { name: "sum2", value: "2 + 0 = 2" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "i = 1, j = 3: 2 vs 2",
          body:
            "New start: `sum1 = sum2 = 0` is reset, then the window grows again. At `j = 3`: `sum1 = 1 + 0 + 1 = 2`, `sum2 = 1 + 1 + 0 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }], window: { from: 1, to: 3 } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }], window: { from: 1, to: 3 } },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "1 + 0 + 1 = 2" },
                { name: "sum2", value: "1 + 1 + 0 = 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdictText: "difference 0" },
          ],
        },
        {
          title: "Tie → best stays 3",
          body: "Distance `3 − 1 + 1 = 3` again: `max(3, 3) = 3`, so nothing changes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3 − 1", op: "+", right: "1", result: "3", verdict: "match", verdictText: "tie · best stays 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every start has been tried: the widest equal-sum range has distance 3.\n\nO(n²) time and O(1) extra space - a solid improvement, still too slow for n = 10⁵.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "prefix-difference",
      name: "Prefix difference + first index",
      tagline: "Ranges with equal sums are exactly spans where the running difference nums1 − nums2 returns to an old value - remember where each value first appeared.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "first = {0: -1}; total = best = 0",
        "for i in range(n):",
        "    total += nums1[i] - nums2[i]",
        "    if total in first:",
        "        best = max(best, i - first[total])",
        "    else:",
        "        first[total] = i",
        "return best",
      ],
      code: `def widest_pair(nums1, nums2):
    first = {0: -1}
    total = best = 0
    for i in range(len(nums1)):
        total += nums1[i] - nums2[i]
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i
    return best`,
      steps: [
        {
          title: "Equal range sums = equal prefix difference",
          body:
            "Let `total` be `(sum of nums1 so far) − (sum of nums2 so far)`. A range has equal sums exactly when `total` is the same before and after it - both endpoints share one value.\n\nSo remember the **earliest** index where each `total` appeared: the wider the span, the better. `first[0] = -1` covers ranges that start at index 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1] },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0] },
            { kind: "hash", label: "first · total → earliest index", entries: [{ key: "0", value: "-1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 − 0 = 1",
          body: "Add the first difference to the running total: `1 − 0 = 1`, so `total = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "nums1[0] − nums2[0]" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "total becomes 1" },
          ],
        },
        {
          title: "1 is new → first[1] = 0",
          body: "Look 1 up in the map: it is not there. Store the current index as its earliest occurrence; `best` stays 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "first · total → earliest index", entries: [{ key: "0", value: "-1" }, { key: "1", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 1 − 1 = 0",
          body: "`total = 1 + 0 = 1` - the difference is 0, so the running total does not move.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 1 }], states: { 1: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 1 }], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "nums1[1] − nums2[1]" },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdictText: "total stays 1" },
          ],
        },
        {
          title: "1 seen at 0 → span 1",
          body:
            "`total = 1` already appeared at index 0. The range between those positions - just `[1, 1]` - has equal sums, and its distance is `1 − 0 = 1`. `best` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "first · total → earliest index", entries: [{ key: "0", value: "-1" }, { key: "1", value: "0", state: "found" }] },
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 1, to: 1 }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 1, to: 1 }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "span 1 → best 1" },
          ],
        },
        {
          title: "i = 2: 0 − 1 = −1",
          body: "`total = 1 + (−1) = 0` - the running difference falls back to 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 2 }], states: { 2: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 2 }], states: { 2: "active" } },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "nums1[2] − nums2[2]" },
            { kind: "calc", left: "1", op: "+", right: "−1", result: "0", verdictText: "total becomes 0" },
          ],
        },
        {
          title: "0 seen at −1 → span 3",
          body:
            "`total = 0` was the empty prefix at index −1. So the range `[0, 2]` has equal sums: distance `2 − (−1) = 3`. `best` becomes 3.\n\nThis is the pair (0, 2) that the brute force found.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "first · total → earliest index", entries: [{ key: "0", value: "-1", state: "found" }, { key: "1", value: "0" }] },
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 0, to: 2 }, states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 0, to: 2 }, states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", left: "2", op: "−", right: "−1", result: "3", verdict: "match", verdictText: "span 3 → best 3" },
          ],
        },
        {
          title: "i = 3: 1 − 0 = 1",
          body: "`total = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], pointers: [{ name: "i", index: 3 }], states: { 3: "active" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], pointers: [{ name: "i", index: 3 }], states: { 3: "active" } },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "nums1[3] − nums2[3]" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "total becomes 1" },
          ],
        },
        {
          title: "1 seen at 0 → span 3, tie",
          body:
            "Distance `3 − 0 = 3` - equal to the best, so `best` stays 3. This is the pair (1, 3): nums1[1..3] = 2 and nums2[1..3] = 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "first · total → earliest index", entries: [{ key: "0", value: "-1" }, { key: "1", value: "0", state: "found" }] },
            { kind: "array", label: "nums1", values: [1, 1, 0, 1], window: { from: 1, to: 3 }, states: { 1: "found", 2: "found", 3: "found" } },
            { kind: "array", label: "nums2", values: [0, 1, 1, 0], window: { from: 1, to: 3 }, states: { 1: "found", 2: "found", 3: "found" } },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "tie · best stays 3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass, O(1) work per index and at most O(n) map entries: O(n) time, O(n) space. The answer is 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "first · final", entries: [{ key: "0", value: "-1" }, { key: "1", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
