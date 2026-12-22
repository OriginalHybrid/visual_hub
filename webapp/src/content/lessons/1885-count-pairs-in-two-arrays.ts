import type { Lesson } from "../../lib/types";

export const countPairsInTwoArrays: Lesson = {
  question: 1885,
  statement:
    "Given two integer arrays `nums1` and `nums2` of length `n`, count the pairs of indices `(i, j)` such that `i < j` and `nums1[i] + nums1[j] > nums2[i] + nums2[j]`. Return the number of pairs satisfying the condition.",
  example: {
    input: "nums1 = [2,1,2,1], nums2 = [1,2,1,2]",
    output: "1",
    explanation: "Only the pair (0, 2) counts: 2 + 2 > 1 + 1.",
  },
  tags: ["Array", "Binary Search", "Sorting", "Two Pointers"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Check every pair (i, j) with i < j and compare the two sums directly.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "answer = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if nums1[i] + nums1[j] > nums2[i] + nums2[j]:",
        "            answer += 1",
        "return answer",
      ],
      code: `def count_pairs(nums1, nums2):
    answer = 0
    for i in range(len(nums1)):
        for j in range(i + 1, len(nums1)):
            if nums1[i] + nums1[j] > nums2[i] + nums2[j]:
                answer += 1
    return answer`,
      steps: [
        {
          title: "Every pair, checked by hand",
          body:
            "Only pairs with `i < j` count, so for `n = 4` there are 4·3/2 = **6 pairs**. Pin `i = 0` and let `j` sweep every index to its right.\n\nThe canonical example is `nums1 = [2,1,2,1]` and `nums2 = [1,2,1,2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "0" },
                { name: "pairs to check", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 1): 2 + 1 vs 1 + 2",
          body:
            "Add the two cells under the pointers on each array: `nums1` gives `2 + 1 = 3`, `nums2` gives `1 + 2 = 3`.\n\nThe condition is strict, and `3 > 3` is false - this pair does not count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 1 = 3", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 2 = 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "not strictly greater" },
          ],
        },
        {
          title: "Pair (0, 2): 2 + 2 vs 1 + 1",
          body:
            "`j` advances: the cells are `nums1[0] = 2, nums1[2] = 2` against `nums2[0] = 1, nums2[2] = 1`.\n\n`4 > 2` is true - this pair satisfies the condition.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 + 2 = 4", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 1 = 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: ">", right: "2", result: "True", verdict: "match", verdictText: "4 > 2 → count it" },
          ],
        },
        {
          title: "Count it: answer = 1",
          body:
            "The `if` was true, so `answer += 1`. The two contributing cells are marked on both arrays.\n\nNothing else changes - `j` will now move on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 + 2", tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 3): 2 + 1 vs 1 + 2",
          body:
            "The last partner of `i = 0`: `3` versus `3`, not greater again.\n\n`j` is exhausted, so the outer loop advances to `i = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "2 + 1 = 3", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 2 = 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "equal sums do not count" },
          ],
        },
        {
          title: "Pair (1, 2): 1 + 2 vs 2 + 1",
          body:
            "With `i = 1`, the first partner is `j = 2`: `nums1` gives `1 + 2 = 3`, `nums2` gives `2 + 1 = 3`.\n\nStill equal - not counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 + 2 = 3", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 + 1 = 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "Pair (1, 3): 1 + 1 vs 2 + 2",
          body:
            "Now `2` against `4` - the left sum is smaller, so the pair fails again.\n\n`i` moves on to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "1 + 1 = 2", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "2 + 2 = 4", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False", verdict: "too-small", verdictText: "2 is not greater than 4" },
          ],
        },
        {
          title: "Pair (2, 3): the last one",
          body:
            "`2 + 1 = 3` against `1 + 2 = 3` - the final pair also fails. All 6 pairs have now been checked.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 1, 2, 1],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 + 1 = 3", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 1, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "1 + 2 = 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "Return answer",
          body:
            "Exactly one pair passed, so `count_pairs` returns `1`.\n\nThe brute force is correct but checks every pair - about n²/2 additions, which is too slow once n reaches 10⁵.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "1", sub: "only the pair (0, 2) counted" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Compress each pair into one difference, sort them, then binary search for a positive partner.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "diff = sorted(nums1[k] - nums2[k] for every k)",
        "answer = 0",
        "for each d at index i:",
        "    j = bisect_right(diff, -d, i + 1)",
        "    answer += n - j",
        "return answer",
      ],
      code: `from bisect import bisect_right

def count_pairs(nums1, nums2):
    diff = sorted(a - b for a, b in zip(nums1, nums2))
    answer = 0
    for i, d in enumerate(diff):
        j = bisect_right(diff, -d, i + 1)
        answer += len(diff) - j
    return answer`,
      steps: [
        {
          title: "One difference array replaces two arrays",
          body:
            "Regroup the pair test: `nums1[i] + nums1[j] > nums2[i] + nums2[j]` is the same as `(nums1[i] - nums2[i]) + (nums1[j] - nums2[j]) > 0`.\n\nSo define `diff[k] = nums1[k] - nums2[k]` - here `[1, -1, 1, -1]` - and the question becomes: **how many pairs have a positive sum?**",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, 2, 1], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [1, 2, 1, 2], states: { 0: "active" } },
            {
              kind: "array",
              label: "diff = nums1 - nums2",
              values: [1, -1, 1, -1],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "compare" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "cell 0: 2 - 1 = 1" },
          ],
        },
        {
          title: "Sort the differences",
          body:
            "Sorting forgets which index each value came from - that is fine, because we only need the **count**, not the pairs themselves.\n\n`[-1, -1, 1, 1]`: a pair sums positive only when a small value finds a large enough partner.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "same four numbers, ordered",
            },
          ],
        },
        {
          title: "i = 0: partner must exceed 1",
          body:
            "For each `d` we need some `diff[j] > -d` with `j > i`. At `i = 0`, `-d = 1`, so the partner must be **strictly greater** than 1.\n\n`bisect_right` searches only the right side, starting at `i + 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "-1" },
                { name: "need", value: "> 1" },
              ],
            },
          ],
        },
        {
          title: "No value is > 1 → 0 partners",
          body:
            "`bisect_right` returns `4` - past the end - because neither 1 is strictly greater than 1. Then `n - j = 4 - 4 = 0`.\n\nThe same happens for `i = 1`: another -1 with no partner, so `answer` stays 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "4 (none)" },
                { name: "partners", value: "0", state: "muted" },
                { name: "answer", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: first partner at 3",
          body:
            "Now `d = 1`, so `-d = -1`. Starting at index 3, the first value greater than -1 is `diff[3] = 1`, so `j = 3`.\n\nEvery index from `j` to the end pairs with `i = 2` - that is `n - j = 1` partner.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out", 2: "active", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "1 + 1 > 0", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "j", value: "3", state: "found" },
                { name: "answer", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: nothing to the right",
          body:
            "The last index has no `j > i`, so `bisect_right(..., 4)` returns 4 and adds `0`.\n\nTotal: `answer = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out", 2: "found", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Sorting costs `O(n log n)`; then each of the n values does one binary search over the rest - also `O(log n)` each. Total `O(n log n)`, much better than `O(n²)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one pair with a positive difference sum" }],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sorted differences plus two pointers: each sum either counts a whole block or discards one value.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "diff = sorted(nums1[k] - nums2[k] for every k)",
        "answer = 0",
        "left, right = 0, n - 1",
        "while left < right:",
        "    if diff[left] + diff[right] > 0:",
        "        answer += right - left",
        "        right -= 1",
        "    else:",
        "        left += 1",
        "return answer",
      ],
      code: `def count_pairs(nums1, nums2):
    diff = sorted(a - b for a, b in zip(nums1, nums2))
    answer = 0
    left, right = 0, len(diff) - 1
    while left < right:
        if diff[left] + diff[right] > 0:
            answer += right - left
            right -= 1
        else:
            left += 1
    return answer`,
      steps: [
        {
          title: "Start with the sorted differences",
          body:
            "Same reduction as before: `diff = [-1, -1, 1, 1]`. Put one pointer at each end - the smallest and the largest remaining value.\n\nAt every moment the window `left..right` holds the values not yet classified.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "answer", value: "0" }] },
          ],
        },
        {
          title: "Add the ends: -1 + 1 = 0",
          body:
            "Always compute the sum of the two values under the pointers first.\n\n`-1 + 1 = 0` - exactly zero, not greater than zero.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "-1 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "-1", op: "+", right: "1", result: "0", verdictText: "not > 0" },
          ],
        },
        {
          title: "0 is not positive → drop left",
          body:
            "The value on the right is the **largest** remaining. If `left` cannot make a positive sum with it, it cannot with anything - so `-1` is useless and `left += 1`.\n\nIts cell is marked out: it can never appear in a valid pair.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "new" }, { name: "right", value: "3" }] },
          ],
        },
        {
          title: "Add again: -1 + 1 = 0",
          body:
            "The new left value is also -1 and the largest is still 1.\n\n`-1 + 1 = 0`, still not positive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "-1 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "-1", op: "+", right: "1", result: "0", verdictText: "not > 0" },
          ],
        },
        {
          title: "Drop left again → left = 2",
          body:
            "Same argument, so the second -1 is discarded too.\n\nNow `left = 2` and `right = 3`: only two candidates remain.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "new" }, { name: "right", value: "3" }] },
          ],
        },
        {
          title: "Add: 1 + 1 = 2 > 0",
          body:
            "`1 + 1 = 2` is positive. Because the array is sorted, `diff[right]` pairs with **every** value from `left` to `right - 1` - all of them are at least 1.\n\nSo all those pairs can be counted at once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "1 + 1", tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > 0 → block counts" },
          ],
        },
        {
          title: "Count 1 pair → answer = 1",
          body:
            "`answer += right - left` adds 1 pair, then `right -= 1` becomes 2.\n\nNow `left == right`, so the loop stops - there is no second index left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted diff",
              values: [-1, -1, 1, 1],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }, { name: "right", value: "2" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Each pointer moves at most n times, so the scan after sorting is `O(n)` - the sort dominates: `O(n log n)` time.\n\nAnd it uses only two pointers on top of the sorted array - the cleanest optimal solution.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space for the sorted copy" }],
        },
      ],
    },
  ],
};
