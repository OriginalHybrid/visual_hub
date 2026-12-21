import type { Lesson } from "../../lib/types";

export const findMinimumInRotatedSortedArrayII: Lesson = {
  question: 154,
  statement:
    "A sorted array of `n` integers was rotated between 1 and `n` times, and it may contain duplicates. Given the rotated `nums`, return its minimum element - ideally in far fewer than `n` steps.",
  example: {
    input: "nums = [1,3,5]",
    output: "1",
    explanation:
      "Rotated 3 times it comes back as [1,3,5], so the minimum is 1. Duplicates are the hard part: [2,2,2,0,1] -> 0.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the rotation entirely: walk the array and keep the smallest value seen.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = nums[0]",
        "for x in nums:",
        "    if x < best:",
        "        best = x",
        "return best",
      ],
      code: `def find_min(nums):
    best = nums[0]
    for x in nums:
        if x < best:
            best = x
    return best`,
      steps: [
        {
          title: "Seed best with nums[0]",
          body:
            "The most literal solution ignores the rotation: the minimum is simply the smallest value, so look at every element.\n\nStart with `best = nums[0] = 2` and let `i` walk from left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 1: is 2 < 2?",
          body:
            "Compute the comparison for the next value: `x = nums[1] = 2`, and `2 < 2` is False - equal is not smaller.\n\nSo `best` stays 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 2: 2 < 2 again",
          body: "The duplicate at index 2 gives the same answer: False. Nothing changes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 3: 0 < 2 → True",
          body:
            "Now the value drops: `x = 0`, and `0 < 2` is True. This is the first comparison that passes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Update best = 0",
          body:
            "Because the test passed, assign `best = x = 0`. Every later value now has to be smaller than 0 to matter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 4: 1 < 0? No",
          body: "The last value cannot beat 0: `1 < 0` is False, so `best` keeps its value.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return best = 0",
          body:
            "Five values, five comparisons - O(n) time, O(1) space. It is correct on every input, duplicates or not, but it never exploits the sorted-rotated order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "0", sub: "the minimum of [2,2,2,0,1]" },
          ],
        },
      ],
    },
    {
      id: "binary-search-left-end",
      name: "Binary search vs left end",
      tagline: "While the window's ends are out of order, compare mid with the left end: tie drops left, smaller keeps the left half, bigger drops it.",
      time: "O(log n) average, O(n) worst",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right and nums[left] >= nums[right]:",
        "    mid = (left + right) // 2",
        "    if nums[mid] == nums[left]:",
        "        left += 1",
        "    elif nums[mid] < nums[left]:",
        "        right = mid",
        "    else:",
        "        left = mid + 1",
        "return nums[left]",
      ],
      code: `def find_min(nums):
    left, right = 0, len(nums) - 1
    while left < right and nums[left] >= nums[right]:
        mid = left + (right - left) // 2
        if nums[mid] == nums[left]:
            left += 1
        elif nums[mid] < nums[left]:
            right = mid
        else:
            left = mid + 1
    return nums[left]`,
      steps: [
        {
          title: "Window over the whole array",
          body:
            "The array is sorted, then rotated, so it contains one dip - the minimum - somewhere inside. Keep a window `[left..right]` that is guaranteed to contain it.\n\nWhile `nums[left] >= nums[right]` the window is still rotated (or all equal) and must shrink. When the ends are in order, the window is sorted and `nums[left]` is the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Ends: 2 >= 1 → keep going",
          body:
            "Compare the window ends: `nums[left] = 2` and `nums[right] = 1`. Since `2 >= 1`, the window is not sorted ascending - the rotation hides inside - so the loop continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "2", op: ">=", right: "1", result: "True" },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Cut the window in half. `nums[2] = 2` is the element we compare next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "0 + 4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "2 == 2 → ambiguous",
          body:
            "Compute the comparison: `nums[mid] = 2` equals `nums[left] = 2`. With equal values we cannot tell whether the dip is left or right of `mid`.\n\nThe safe move: one of those equal cells can be discarded.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
          ],
        },
        {
          title: "Tie → left = 1",
          body:
            "If `nums[left]` were the minimum, then `nums[mid]` would hold the same value - so throwing away `nums[left]` cannot lose the minimum. Set `left = left + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
          ],
        },
        {
          title: "Tie again → left = 2",
          body:
            "Ends: `2 >= 1` still true. `mid = (1 + 4) // 2 = 2`, and again `nums[2] = 2 == nums[left] = 2` - discard the left end once more. Each tie throws away exactly one element, which is why duplicates degrade this to O(n) worst case.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "mid", left: "1 + 4", op: "//", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
          ],
        },
        {
          title: "mid = 3: 0 < 2 → right = 3",
          body:
            "Ends: `2 >= 1`. `mid = (2 + 4) // 2 = 3` and now `nums[3] = 0` is smaller than `nums[left] = 2`.\n\nA value below `nums[left]` means the dip lies between `left` and `mid`, so everything right of `mid` is useless: `right = mid = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "out", 2: "compare", 3: "active", 4: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "mid", left: "2 + 4", op: "//", right: "2", result: "3" },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Tie → left = 3, window closed",
          body:
            "Ends: `nums[2] = 2 >= nums[3] = 0`. `mid = (2 + 3) // 2 = 2` and `nums[2] == nums[left]` - the tie branch fires one last time. `left` becomes 3, equal to `right`, so the loop exits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
          ],
        },
        {
          title: "Return nums[3] = 0",
          body:
            "One index left: `nums[3] = 0` is the minimum. Every discarded cell was compared against a kept equal value, so nothing was lost.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "0", sub: "O(log n) average · O(n) worst" },
          ],
        },
      ],
    },
    {
      id: "binary-search-right-end",
      name: "Binary search vs right end",
      tagline: "Compare mid with the right end: smaller keeps the left half, bigger drops it, equal drops one right cell.",
      time: "O(log n) average, O(n) worst",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    if nums[mid] < nums[right]:",
        "        right = mid",
        "    elif nums[mid] > nums[right]:",
        "        left = mid + 1",
        "    else:",
        "        right -= 1",
        "return nums[left]",
      ],
      code: `def find_min(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] < nums[right]:
            right = mid
        elif nums[mid] > nums[right]:
            left = mid + 1
        else:
            right -= 1
    return nums[left]`,
      steps: [
        {
          title: "Invariant: the minimum is inside",
          body:
            "Keep `[left..right]` always containing the minimum. At each cut, compare `nums[mid]` with `nums[right]` - the right end is the reliable anchor because `[mid..right]` is a piece of the sorted cycle.\n\nTrace the duplicate trap `[2,1,2,2,2]` (a rotation of `[1,2,2,2,2]`).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Compute the cut index first: `mid = 2`, pointing at value 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "0 + 4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Compare 2 with 2",
          body:
            "`nums[mid] = 2` and `nums[right] = 2`. Check both branches: `2 < 2` is False and `2 > 2` is False - neither holds, so the values are equal.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "Equal → right = 3",
          body:
            "`nums[right]` duplicates `nums[mid]`, and `mid` is strictly left of `right`. Even if that value were the minimum, index 2 still holds a copy - so drop one cell: `right -= 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 2: "active", 4: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
          ],
        },
        {
          title: "mid = 1: 1 < 2 → right = 1",
          body:
            "`mid = (0 + 3) // 2 = 1`, `nums[1] = 1` is smaller than `nums[3] = 2`. Then `[mid..right] = [1, 2]` is sorted, so its minimum is at `mid` - the minimum can be at `mid` or to its left, never to its right. Set `right = mid = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 1: "active", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "mid", left: "0 + 3", op: "//", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "mid = 0: 2 > 1 → left = 1",
          body:
            "`mid = (0 + 1) // 2 = 0`, `nums[0] = 2` is bigger than `nums[1] = 1`. A value above `nums[right]` cannot be the minimum - the dip is to its right. Set `left = mid + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 0: "out", 1: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "left == right → return 1",
          body:
            "The window collapsed to a single index, and the invariant says the minimum is inside it: `nums[1] = 1`.\n\nAverage O(log n); with long runs of equal values the equal branch only trims one cell, so the worst case is O(n).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2, 2, 2],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "minimum of [2,1,2,2,2]" },
          ],
        },
      ],
    },
  ],
};
