import type { Lesson } from "../../lib/types";

export const minimumDifferenceBetweenLargestAndSmallestValueInThreeMoves: Lesson = {
  question: 1509,
  statement:
    "Given an integer array `nums`, in one move you may change one element to any value. Return the minimum difference between the largest and smallest value of `nums` after performing at most three moves.",
  example: {
    input: "nums = [1, 5, 0, 10, 14]",
    output: "1",
    explanation:
      "Sorted: [0, 1, 5, 10, 14]. Change 5, 10 and 14 into 1 → [0, 1, 1, 1, 1], whose largest − smallest difference is 1.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sort-four-windows",
      name: "Sort + four windows",
      tagline: "Sort, then try the only four ways to spend three moves on the extremes.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 4: return 0        # every element can be changed",
        "nums.sort()",
        "best = infinity",
        "for i in 0..3:            # i smallest raised, 3-i largest lowered",
        "    best = min(best, nums[n-4+i] - nums[i])",
        "return best",
      ],
      code: `def min_difference(nums):
    n = len(nums)
    if n <= 4:
        return 0
    nums.sort()
    best = float("inf")
    for i in range(4):
        best = min(best, nums[n - 4 + i] - nums[i])
    return best`,
      steps: [
        {
          title: "n = 5 · moves matter",
          body:
            "Each move can set one element to any value. If `n <= 4`, three moves rewrite the whole array to a single value and the answer is 0.\n\nHere `n = 5`, so at least two original values survive - the extremes can be pulled together, but not erased.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 5, 0, 10, 14] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "moves", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Sort: [0, 1, 5, 10, 14]",
          body:
            "The difference only cares about the extremes, so sort first. A middle element can never be the min or max while a smaller or larger one exists.\n\nAfter sorting, the only sensible plan changes a prefix upward and/or a suffix downward.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "array", label: "nums (sorted)", values: [0, 1, 5, 10, 14] }],
        },
        {
          title: "Four ways to spend three moves",
          body:
            "Changing a middle element is pointless - only extremes move the answer. So choose `i` = how many of the smallest values to raise; the remaining `3 - i` moves lower the largest values. `i` runs 0..3: four candidates.\n\nWhatever is left untouched is the window `nums[i .. n-4+i]`, and the final range is just its two ends.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 5, 10, 14],
              window: { from: 0, to: 1 },
              states: { 0: "active" },
              caption: "i = 0 shown: raise none, lower the three largest",
            },
            { kind: "vars", items: [{ name: "i", value: "0..3" }, { name: "best", value: "inf" }] },
          ],
        },
        {
          title: "i = 0 · lower the three largest",
          body:
            "Change 14, 10 and 5 into 1 - the smallest survivor: [0, 1, 1, 1, 1]. Range = 1 − 0 = 1.\n\nIndex view: `nums[n-4+0] - nums[0] = nums[1] - nums[0]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 5, 10, 14],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · raise one, lower two",
          body:
            "Raise 0 to 1 and lower 14, 10 to 5: [1, 1, 5, 5, 5]. Range = 5 − 1 = 4.\n\n`nums[2] - nums[1] = 4`, worse than 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 5, 10, 14],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "active", 3: "out", 4: "out" },
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 2 · raise two, lower one",
          body:
            "Raise 0, 1 to 5 and lower 14 to 10: [5, 5, 5, 10, 10]. Range = 10 − 5 = 5 - the worst candidate.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 5, 10, 14],
              window: { from: 2, to: 3 },
              states: { 0: "out", 1: "out", 2: "active", 3: "active", 4: "out" },
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 3 · raise the three smallest",
          body:
            "Raise 0, 1, 5 to 10: [10, 10, 10, 10, 14]. Range = 14 − 10 = 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [0, 1, 5, 10, 14],
              window: { from: 3, to: 4 },
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active" },
            },
            { kind: "calc", left: "14", op: "−", right: "10", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Best is 1",
          body:
            "The four candidates are 1, 4, 5, 4 - the minimum is 1, achieved by lowering the three largest values.\n\nSorting costs O(n log n); the four checks are constant work.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "candidates",
              rows: [
                ["i", "raise", "lower", "range"],
                [0, 0, 3, 1],
                [1, 1, 2, 4],
                [2, 2, 1, 5],
                [3, 3, 0, 4],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found", "1,3": "found" },
              caption: "row i = 0 wins",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "heaps-of-four",
      name: "Heaps of four",
      tagline: "Only the 4 smallest and 4 largest values can ever be an extreme - keep just those.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 4: return 0",
        "small = 4 smallest values, ascending",
        "large = 4 largest values, descending",
        "return min(large[3-i] - small[i] for i in 0..3)",
      ],
      code: `import heapq

def min_difference(nums):
    if len(nums) <= 4:
        return 0
    small = heapq.nsmallest(4, nums)
    large = heapq.nlargest(4, nums)
    return min(large[3 - i] - small[i] for i in range(4))`,
      steps: [
        {
          title: "Only 8 values can matter",
          body:
            "Three moves touch at most three elements. Whatever the plan, the final minimum is one of the 4 smallest originals and the final maximum is one of the 4 largest - anything strictly in between can never become an extreme.\n\nSo a full sort is overkill: find just those 8 values.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (for reference, sorted)",
              values: [0, 1, 5, 10, 14],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "4 smallest = indices 0..3 · 4 largest = indices 1..4",
            },
          ],
        },
        {
          title: "small = [0, 1, 5, 10]",
          body:
            "`nsmallest(4)` keeps a max-heap of size 4 while scanning: 1 → [1]; 5 → [1, 5]; 0 → [0, 1, 5]; 10 → [0, 1, 5, 10]; 14 is larger than the worst kept value, so it is rejected.\n\nResult ascending: [0, 1, 5, 10].",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "small (ascending)", values: [0, 1, 5, 10] },
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 5, 10, 14],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out" },
            },
          ],
        },
        {
          title: "large = [14, 10, 5, 1]",
          body:
            "`nlargest(4)` is the mirror: a min-heap of size 4. Kept: 14, 10, 5, 1; 0 is smaller than the worst kept value, so it is rejected.\n\nResult descending: [14, 10, 5, 1].",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "large (descending)", values: [14, 10, 5, 1] },
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 5, 10, 14],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
          ],
        },
        {
          title: "Pair 0 with 1: 1 − 0 = 1",
          body:
            "Pair `small[i]` with `large[3-i]`: raising `i` smallest and lowering `3-i` largest leaves exactly these two values as the final extremes.\n\nFirst pair: `large[3] - small[0] = 1 - 0 = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "small",
              values: [0, 1, 5, 10],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "large",
              values: [14, 10, 5, 1],
              states: { 3: "active" },
              pointers: [{ name: "3-i", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "The other three pairs",
          body:
            "i = 1: 5 − 1 = 4. i = 2: 10 − 5 = 5. i = 3: 14 − 10 = 4.\n\nExactly the four candidates from the sorting approach - without ever sorting.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i = 0", value: "1" },
                { name: "i = 1", value: "4" },
                { name: "i = 2", value: "5" },
                { name: "i = 3", value: "4" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Answer 1",
          body:
            "The minimum pairing gives 1. Each heap stays at size 4, so `nsmallest` and `nlargest` run in O(n log 4) = O(n) time using O(1) extra space.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "minimum over the four pairings" },
          ],
        },
      ],
    },
  ],
};
