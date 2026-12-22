import type { Lesson } from "../../lib/types";

export const minDifferenceBetweenHighestAndLowest: Lesson = {
  question: 1984,
  statement:
    "You are given an integer array `nums` and an integer `k`. Choose exactly `k` elements from `nums` (each index at most once); the score of a choice is the difference between its largest and smallest value. Return the smallest possible score.",
  example: {
    input: "nums = [9, 4, 1, 7], k = 2",
    output: "2",
    explanation: "Choose 7 and 9: 9 - 7 = 2. Every other pair is at least 3 apart.",
  },
  tags: ["Array", "Sorting", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every group of k numbers and keep the tightest range.",
      time: "O(C(n, k) · k)",
      space: "O(k)",
      pseudocode: [
        "best = infinity",
        "for each group of k numbers:",
        "    diff = max(group) - min(group)",
        "    best = min(best, diff)",
        "return best",
      ],
      code: `from itertools import combinations

def minimum_difference(nums, k):
    best = float("inf")
    for group in combinations(nums, k):
        best = min(best, max(group) - min(group))
    return best`,
      steps: [
        {
          title: "Six groups to try",
          body:
            "Choosing `k = 2` of the 4 numbers gives `C(4, 2) = 6` groups. For each group only two values matter: its maximum and its minimum.\n\nStart with `best = infinity` and let every group try to beat it.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "groups", value: "6" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "(9, 4) → 9 − 4 = 5",
          body:
            "First group: the values at indexes 0 and 1. Its range is `9 - 4 = 5`, which beats infinity.\n\nSo `best = 5` - every later group must be strictly smaller to replace it.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 1, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "(9, 1) → 8, best stays 5",
          body:
            "Next group: indexes 0 and 2. `9 - 1 = 8`, which is not better than 5.\n\n`best` is only replaced by a smaller range, so it keeps its value.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "(9, 7) → 2, best = 2",
          body:
            "Indexes 0 and 3: `9 - 7 = 2`. That beats 5, so `best` drops to 2.\n\nThis is the pair that will win - but the loop still checks the rest.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "7", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "(4, 1) → 3, best stays 2",
          body:
            "Indexes 1 and 2: `4 - 1 = 3`. Close, but 3 does not beat 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "muted", 1: "active", 2: "active", 3: "muted" },
              connectors: [{ from: 1, to: 2, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "(4, 7) → 3, best stays 2",
          body:
            "Indexes 1 and 3: `7 - 4 = 3`. Still not better than 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "(1, 7) → 6, best stays 2",
          body:
            "Last group: indexes 2 and 3. `7 - 1 = 6`.\n\nAll six groups are checked and 2 survived - no group is tighter.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "max − min", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Return the best range",
          body:
            "The minimum over all six groups is 2, achieved by the pair `(7, 9)`.\n\nThis is correct but expensive: with `n = 1000` and `k = 500` the number of groups is astronomical.",
          visual: [{ kind: "answer", label: "return", value: "2", sub: "pair (7, 9)" }],
        },
      ],
    },
    {
      id: "sort-sliding-window",
      name: "Sort + sliding window",
      tagline: "Sort once, then only k consecutive values can be optimal - slide a window of size k.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "best = infinity",
        "for i from k-1 to n-1:",
        "    diff = nums[i] - nums[i-k+1]",
        "    best = min(best, diff)",
        "return best",
      ],
      code: `def minimum_difference(nums, k):
    nums.sort()
    best = float("inf")
    for i in range(k - 1, len(nums)):
        diff = nums[i] - nums[i - k + 1]
        best = min(best, diff)
    return best`,
      steps: [
        {
          title: "Sort first",
          body:
            "A group's score only depends on its smallest and largest value, so order inside the group is irrelevant. Sorting puts close values next to each other.\n\nAfter sorting, the best group can always be assumed to be `k` consecutive values: if a group spans a wider range, the `k` consecutive values inside that span are no worse.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 4, 1, 7],
            },
            {
              kind: "array",
              label: "sorted",
              values: [1, 4, 7, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "best", value: "∞" }] },
          ],
        },
        {
          title: "i = 1: window [1, 4] → 3",
          body:
            "The first window of `k = 2` consecutive values is `[1, 4]`. Its range is just the last value minus the first: `4 - 1 = 3`.\n\n`best` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 4, 7, 9],
              window: { from: 0, to: 1 },
              pointers: [
                { name: "i−k+1", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 2: window [4, 7] → 3",
          body:
            "Slide the window one step right: `[4, 7]`. `7 - 4 = 3`, the same as before, so `best` stays 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 4, 7, 9],
              window: { from: 1, to: 2 },
              pointers: [
                { name: "i−k+1", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "i = 3: window [7, 9] → 2",
          body:
            "Last window: `[7, 9]`. `9 - 7 = 2` beats 3, so `best` drops to 2.\n\nThe window has reached the end of the array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [1, 4, 7, 9],
              window: { from: 2, to: 3 },
              pointers: [
                { name: "i−k+1", index: 2, tone: "mint" },
                { name: "i", index: 3 },
              ],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "9", op: "−", right: "7", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Window ranges: [3, 3, 2]",
          body:
            "Every window contributed one range: 3, 3, then 2. The smallest is 2, so the answer is the window `[7, 9]`.\n\nOnly `n - k + 1` windows are checked - with sorting that is the whole cost.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "range per window",
              values: [3, 3, 2],
              states: { 0: "muted", 1: "muted", 2: "found" },
              indexLabels: ["[1,4]", "[4,7]", "[7,9]"],
              caption: "the smallest range wins",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The minimum difference is 2, reached by choosing 7 and 9.\n\nSorting dominates the runtime: `O(n log n)` instead of trying every group.",
          visual: [{ kind: "answer", label: "return", value: "2", sub: "choose 7 and 9" }],
        },
      ],
    },
  ],
};
