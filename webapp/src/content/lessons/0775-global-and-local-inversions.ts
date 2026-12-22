import type { Lesson } from "../../lib/types";

export const globalAndLocalInversions: Lesson = {
  question: 775,
  statement:
    "You are given an integer array `nums` of length `n` that is a permutation of `0 .. n - 1`. A **global inversion** is a pair `(i, j)` with `0 <= i < j < n` and `nums[i] > nums[j]`; a **local inversion** is an index `i` with `0 <= i < n - 1` and `nums[i] > nums[i + 1]`. Return `true` if the number of global inversions equals the number of local inversions.",
  example: {
    input: "nums = [1, 0, 2]",
    output: "true",
    explanation:
      "The only inversion pair is (0, 1): 1 > 0. It is adjacent, so it counts as both global and local - 1 = 1.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "count-every-pair",
      name: "Count every pair",
      tagline: "Count all inversions with a double loop and the adjacent ones separately, then compare.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "global = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if nums[i] > nums[j]:",
        "            global += 1",
        "local = 0",
        "for i in 0..n-2:",
        "    if nums[i] > nums[i+1]:",
        "        local += 1",
        "return global == local",
      ],
      code: `def is_ideal_permutation(nums):
    n = len(nums)
    global_ = 0
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] > nums[j]:
                global_ += 1
    local = 0
    for i in range(n - 1):
        if nums[i] > nums[i + 1]:
            local += 1
    return global_ == local`,
      steps: [
        {
          title: "Every pair vs every neighbor",
          body:
            "A global inversion is any pair `i < j` with `nums[i] > nums[j]`; a local one is only the adjacent case `j = i + 1`. The literal plan: count both with loops and compare.\n\nWith `n = 3` there are just 3 pairs, so `[1, 2, 0]` is quick to trace by hand. Both counters start at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              pointers: [{ name: "i", index: 0 }],
              caption: "3 pairs to check: (0,1), (0,2), (1,2)",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "global_", value: "0" },
                { name: "local", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,1): is 1 > 2?",
          body:
            "Take the first pair - the two cells connected by the arc - and compare: `1 > 2` is False.\n\nSo the `if` body is skipped and `global_` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False", verdictText: "not an inversion" },
            { kind: "vars", items: [{ name: "global_", value: "0" }] },
          ],
        },
        {
          title: "Pair (0,2): is 1 > 0?",
          body:
            "Next pair: `i = 0`, `j = 2`. This time `1 > 0` is True, so the counter increments: `global_ = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 > 0", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdictText: "inversion → global_ = 1" },
            { kind: "vars", items: [{ name: "global_", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pair (1,2): is 2 > 0?",
          body:
            "Last pair: `i = 1`, `j = 2`. `2 > 0` is True again, so `global_ = 2`.\n\nThe double loop is done - all 3 pairs were checked.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 > 0", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True", verdictText: "inversion → global_ = 2" },
            { kind: "vars", items: [{ name: "global_", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Local i = 0: is 1 > 2?",
          body:
            "The adjacent loop compares only neighbors. At `i = 0`: `nums[0] > nums[1]` is `1 > 2` - False.\n\n`local` stays 0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "1 > 2", tone: "muted" }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False", verdictText: "not local" },
            { kind: "vars", items: [{ name: "local", value: "0" }] },
          ],
        },
        {
          title: "Local i = 1: is 2 > 0?",
          body:
            "At `i = 1`: `2 > 0` is True, so `local = 1`.\n\nOnly this adjacent descent counts as local - the pair (0, 2) from before does not, even though it was a global inversion.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "2 > 0", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True", verdictText: "local inversion → local = 1" },
            { kind: "vars", items: [{ name: "local", value: "1", state: "found" }] },
          ],
        },
        {
          title: "2 ≠ 1 → return False",
          body:
            "Compare the counters: `global_ = 2`, `local = 1`. They differ, so return `False`.\n\nIndeed `[1, 2, 0]` has the inversion (0, 2) - 1 over 0 - which is global but not local. The other example `[1, 0, 2]` has exactly one of each and returns True.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "=", right: "1", result: "False", verdictText: "counts differ → return False" },
            {
              kind: "vars",
              items: [
                { name: "global_", value: "2" },
                { name: "local", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "[1, 2, 0] · global 2 ≠ local 1" },
          ],
        },
      ],
    },
    {
      id: "merge-sort-count",
      name: "Count inversions with merge sort",
      tagline: "A merge step knows exactly how many inversions cross the split - count them all in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "merge_sort(a):                  # returns (sorted, inversions)",
        "    if len(a) <= 1: return a, 0",
        "    left,  inv_l = merge_sort(a[:mid])",
        "    right, inv_r = merge_sort(a[mid:])",
        "    while both halves nonempty:",
        "        if left[i] <= right[j]: take left[i]",
        "        else: take right[j]; split += len(left) - i",
        "    return merged, inv_l + inv_r + split",
        "global = merge_sort(nums) inversions",
        "local = count adjacent descents",
        "return global == local",
      ],
      code: `def is_ideal_permutation(nums):
    _, global_ = count_sort(nums)
    local = sum(nums[i] > nums[i + 1] for i in range(len(nums) - 1))
    return global_ == local

def count_sort(a):
    if len(a) <= 1:
        return a, 0
    mid = len(a) // 2
    left, inv_l = count_sort(a[:mid])
    right, inv_r = count_sort(a[mid:])
    merged, split, i, j = [], 0, 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
            split += len(left) - i
    merged += left[i:] + right[j:]
    return merged, inv_l + inv_r + split`,
      steps: [
        {
          title: "Split until single elements",
          body:
            "Merge sort halves the array: `[1, 2, 0]` → `[1]` and `[2, 0]`, then `[2, 0]` → `[2]` and `[0]`. A one-element list is sorted and has 0 inversions - that is the base case.\n\nInversions are counted on the way back **up**, while merging.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              caption: "left half [1] · right half [2, 0]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_sort([2, 0])", state: "active" },
                { name: "count_sort([1, 2, 0])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge [2] + [0]: is 2 ≤ 0?",
          body:
            "Inside `count_sort([2, 0])`: left = `[2]`, right = `[0]`. The merge compares the fronts: `2 ≤ 0` is False.\n\nSo 0 is the smaller front and must be taken first.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "merging [2] + [0]",
              values: [2, 0],
              indexLabels: ["left", "right"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "≤", right: "0", result: "False", verdictText: "take right[0] = 0" },
          ],
        },
        {
          title: "Take 0: split += 1 − 0 = 1",
          body:
            "When the right front wins, it is smaller than **every** remaining element of the left half - here just the one element 2. So the crossing inversions are `len(left) − i = 1 − 0 = 1`.\n\nAfter 2 is taken as well, `[2, 0]` becomes `[0, 2]` with 1 inversion.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "len(left) − i", op: "=", right: "1 − 0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "split (inner)", value: "1", state: "found" },
                { name: "merged", value: "[0, 2]" },
              ],
            },
            { kind: "array", label: "merged", values: [0, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Top merge: is 1 ≤ 0?",
          body:
            "Back at the top level: left = `[1]` (already sorted) and right = `[0, 2]` (sorted, 1 inversion inside). Compare the fronts: `1 ≤ 0` is False.\n\nSo 0 is taken first - it beats the whole left half.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "merging [1] + [0, 2]",
              values: [1, 0, 2],
              indexLabels: ["left", "right", "right"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "0", result: "False", verdictText: "take right[0] = 0" },
          ],
        },
        {
          title: "Take 0, then 1 ≤ 2 → take 1, 2",
          body:
            "0 wins again, so `split += len(left) − i = 1`. Now the fronts are 1 and 2: `1 ≤ 2` is True, so the rest is taken in order.\n\nThe top merge added exactly 1 crossing inversion.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "len(left) − i", op: "=", right: "1 − 0", result: "1" },
            { kind: "calc", left: "1", op: "≤", right: "2", result: "True", verdictText: "take left: 1" },
            {
              kind: "vars",
              items: [
                { name: "split (top)", value: "1", state: "found" },
                { name: "merged", value: "[0, 1, 2]" },
              ],
            },
          ],
        },
        {
          title: "Global inversions: 0 + 1 + 1 = 2",
          body:
            "Add the three sources: 0 inversions inside `[1]`, 1 inside `[2, 0]`, and 1 crossing during the top merge - `global_ = 2`.\n\nEvery inversion is counted exactly once, at the merge where its two elements first meet.",
          pseudoLine: 8,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "Why the merge count is exact",
            text: "An inversion pair lives in one of three places: both in the left half, both in the right half, or one on each side. The recursion counts the first two; the merge counts exactly the third.",
          },
          visual: [
            { kind: "calc", label: "inv_r + split", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "inv_l", value: "0" },
                { name: "inv_r", value: "1" },
                { name: "global_", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Local pass: 2 > 0 → 1",
          body:
            "Local inversions are just adjacent descents, one loop: `1 > 2` no, `2 > 0` yes - `local = 1`.",
          pseudoLine: 10,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "visited", 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "2 > 0", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True", verdictText: "local inversion" },
            { kind: "vars", items: [{ name: "local", value: "1", state: "found" }] },
          ],
        },
        {
          title: "2 ≠ 1 → return False",
          body:
            "Global 2, local 1 - not equal, so the answer is `False`.\n\nMerge sort counted every inversion in O(n log n), where the naive pair loop needed O(n²).",
          pseudoLine: 11,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "[1, 2, 0] · global 2 ≠ local 1" }],
        },
      ],
    },
    {
      id: "position-check",
      name: "Every value near its home",
      tagline: "Equality holds exactly when no value sits two or more positions from where it belongs.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i, v in enumerate(nums):",
        "    gap = abs(v - i)",
        "    if gap > 1:",
        "        return False",
        "return True",
      ],
      code: `def is_ideal_permutation(nums):
    for i, v in enumerate(nums):
        if abs(v - i) > 1:
            return False
    return True`,
      steps: [
        {
          title: "Local inversions are a subset",
          body:
            "Every local inversion - an adjacent descent `nums[i] > nums[i+1]` - is also a global inversion, because `i < i+1` is a valid pair. So the two counts are equal exactly when **no global inversion spans a distance of 2 or more**.\n\nThat means we never need to count anything: just detect one long inversion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              pointers: [{ name: "i", index: 0 }],
              caption: "local pairs are the adjacent ones · global pairs are all of them",
            },
            { kind: "vars", items: [{ name: "need", value: "no inversion with j − i ≥ 2" }] },
          ],
        },
        {
          title: "A value v belongs at index v",
          body:
            "In a permutation of `0 .. n-1`, value `v` is at home when it sits at index `v`. If `v` ends up 2+ positions away it jumped over something at distance 2+ - a non-local inversion.\n\nConversely, a non-local inversion forces some value at least 2 steps from home. So checking `|v − i| ≤ 1` for every element decides the question in one scan.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              indexLabels: ["v=0 home", "v=1 home", "v=2 home"],
              caption: "value v belongs at index v",
            },
          ],
        },
        {
          title: "i = 0, v = 1: gap = |1 − 0|",
          body:
            "Check the first element: `|1 − 0| = 1`. A gap of 1 is allowed - value 1 is only one step left of home.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 0], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "|1 − 0|", op: "=", right: "1", result: "1", verdict: "match", verdictText: "1 ≤ 1 → continue" },
          ],
        },
        {
          title: "i = 1, v = 2: gap = |2 − 1|",
          body: "Second element: `|2 − 1| = 1` - still allowed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 0], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "|2 − 1|", op: "=", right: "1", result: "1", verdict: "match", verdictText: "1 ≤ 1 → continue" },
          ],
        },
        {
          title: "i = 2, v = 0: gap = |0 − 2|",
          body:
            "Third element: `|0 − 2| = 2`. That is more than 1 - value 0 sits two positions right of home, so something crossed it non-adjacently.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 0],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "1 > 0 · distance 2", tone: "amber" }],
            },
            { kind: "calc", left: "|0 − 2|", op: "=", right: "2", result: "2", verdict: "too-big", verdictText: "2 > 1" },
          ],
        },
        {
          title: "Return False",
          body:
            "The check `gap > 1` is True, so return `False`.\n\nCompare `[1, 0, 2]`: the gaps are `|1 − 0| = 1`, `|0 − 1| = 1`, `|2 − 2| = 0` - all ≤ 1, so it returns True. One linear scan, O(1) space.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "contrast: [1, 0, 2]",
              values: [1, 0, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "gaps 1, 1, 0 → every value within one step → true",
            },
            { kind: "answer", label: "return", value: "false", sub: "[1, 2, 0] · one gap of 2 is enough" },
          ],
        },
      ],
    },
  ],
};
