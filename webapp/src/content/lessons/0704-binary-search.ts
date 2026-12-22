import type { Lesson } from "../../lib/types";

export const binarySearch: Lesson = {
  question: 704,
  statement:
    "Given a sorted array of integers `nums` and an integer `target`, return the index of `target` if it exists, otherwise `-1`. The array is sorted ascending and all values are unique.",
  example: {
    input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
    output: "4",
    explanation: "9 sits at index 4 - two comparisons are enough to find it.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the sorted order and compare every cell from left to right.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    if nums[i] == target:",
        "        return i",
        "return -1",
      ],
      code: `def search(nums, target):
    for i, num in enumerate(nums):
        if num == target:
            return i
    return -1`,
      steps: [
        {
          title: "Check every cell from the left",
          body:
            "The simplest idea ignores the sorted order: walk the array and compare each value with `target = 9`.\n\nWith `n = 6` there are at most 6 comparisons.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
            },
            { kind: "vars", items: [{ name: "target", value: "9" }, { name: "n", value: "6" }] },
          ],
        },
        {
          title: "i = 0: -1 == 9?",
          body: "`nums[0] = -1` is not the target, so keep going.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "-1", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "i = 1: 0 == 9?",
          body: "Cell 0 is discarded and `i` moves on. `0` does not match either.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "i = 2: 3 == 9?",
          body: "Still no match - three cells checked, three misses.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "i = 3: 5 == 9?",
          body: "`nums[3] = 5` is not 9 either. Notice we are walking straight past values that already tell us where 9 must be.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "i = 4: 9 == 9 → return 4",
          body:
            "Finally `nums[4] = 9` equals the target, so return `4`.\n\nThe sorted order was never used - that is exactly what binary search fixes.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Sorted but ignored",
            text: "The scan would do the same work on an unsorted array. On 1,000,000 elements it may need 1,000,000 comparisons.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [{ name: "i", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "9",
              op: "==",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "found at index 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "5 comparisons · O(n)" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "Halve the search range at every probe - sorted order makes half the array provably useless.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if nums[mid] == target: return mid",
        "    if nums[mid] < target: left = mid + 1",
        "    else: right = mid - 1",
        "return -1",
      ],
      code: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      steps: [
        {
          title: "Keep a range [left, right]",
          body:
            "Maintain a closed range that could still contain the target. Start with the whole array: `left = 0`, `right = 5`.\n\nEvery probe will throw away half of the remaining range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "9" }] },
          ],
        },
        {
          title: "mid = (0 + 5) // 2 = 2",
          body:
            "Compute the middle index **before** comparing anything: `(0 + 5) // 2 = 2`, holding `nums[2] = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 5)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "3 < 9 → discard [0..2]",
          body:
            "`3 < 9`, and the array is sorted, so every index up to 2 holds a value ≤ 3 - the target cannot be there.\n\nSet `left = mid + 1 = 3`. Half the array is gone.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "9",
              result: "True",
              verdict: "too-small",
              verdictText: "target must be to the right → left = 3",
            },
          ],
        },
        {
          title: "mid = (3 + 5) // 2 = 4",
          body: "The remaining range is `[3, 5]`; its middle is `(3 + 5) // 2 = 4`, holding `nums[4] = 9`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 4, tone: "mint" },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(3 + 5)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "9 == 9 → True",
          body:
            "The equality check comes first: `nums[4] = 9` equals the target.\n\nNo further narrowing is needed - the index is found.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 4: "compare" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "9",
              op: "==",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "target found at 4",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Return `mid = 4`.\n\nTwo probes covered 6 values - each step halves the range, so 1,000,000 values need only about 20 probes.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 4: "found" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
