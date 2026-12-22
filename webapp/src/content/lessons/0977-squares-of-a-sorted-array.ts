import type { Lesson } from "../../lib/types";

export const squaresOfASortedArray: Lesson = {
  question: 977,
  statement:
    "Given an integer array `nums` sorted in non-decreasing order, return an array of the squares of each number, also sorted in non-decreasing order.",
  example: {
    input: "nums = [-4,-1,0,3,10]",
    output: "[0,1,9,16,100]",
    explanation: "The squares are 16, 1, 0, 9, 100; sorted they become 0, 1, 9, 16, 100.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "square-then-sort",
      name: "Square, then sort",
      tagline: "Square every value and let Python's sort repair the order.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "squares = []",
        "for x in nums:",
        "    squares.append(x * x)",
        "sort squares ascending",
        "return squares",
      ],
      code: `def sorted_squares(nums):
    squares = [x * x for x in nums]
    squares.sort()
    return squares`,
      steps: [
        {
          title: "Squaring breaks the order",
          body:
            "The input is sorted, but the squares are not: `-4` is the smallest value and its square `16` is the largest. So the safe first plan is: square everything, then sort.\n\nStart with an empty list of squares.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [-4, -1, 0, 3, 10] },
            { kind: "vars", items: [{ name: "squares", value: "[]" }] },
          ],
        },
        {
          title: "(-4)² = 16",
          body:
            "The first value is `-4`. A negative times a negative is positive: `-4 × -4 = 16`.\n\nThat one number is already larger than most of the list.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [-4, -1, 0, 3, 10], states: { 0: "active" } },
            { kind: "calc", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "vars", items: [{ name: "squares", value: "[16]" }] },
          ],
        },
        {
          title: "(-1)² = 1 and 0² = 0",
          body:
            "Continue: `-1 × -1 = 1` and `0 × 0 = 0`.\n\nThe list is now `[16, 1, 0]` - visibly unsorted.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [-4, -1, 0, 3, 10], states: { 0: "visited", 1: "active", 2: "active" } },
            { kind: "calc", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "calc", left: "0", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "squares", value: "[16, 1, 0]" }] },
          ],
        },
        {
          title: "3² = 9 and 10² = 100",
          body:
            "The last two: `3 × 3 = 9` and `10 × 10 = 100`.\n\nSquaring is finished - the list is `[16, 1, 0, 9, 100]`.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [-4, -1, 0, 3, 10], states: { 3: "active", 4: "active" } },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            { kind: "calc", left: "10", op: "×", right: "10", result: "100" },
            { kind: "array", label: "squares (unsorted)", values: [16, 1, 0, 9, 100] },
          ],
        },
        {
          title: "Sort the squares",
          body:
            "`squares.sort()` reorders the list: `[0, 1, 9, 16, 100]`.\n\nCorrect - but the sort costs O(n log n), and we are ignoring a lot of structure that the sorted input already gives us.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "array", label: "before", values: [16, 1, 0, 9, 100], states: { 0: "active" } },
            { kind: "array", label: "after", values: [0, 1, 9, 16, 100] },
          ],
        },
        {
          title: "Return [0, 1, 9, 16, 100]",
          body: "The sorted squares are the answer.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            { kind: "array", label: "squares", values: [0, 1, 9, 16, 100] },
            { kind: "answer", label: "return", value: "[0, 1, 9, 16, 100]", sub: "O(n log n) time" },
          ],
        },
      ],
    },
    {
      id: "split-and-merge",
      name: "Split at zero + merge",
      tagline: "The negatives squared and the non-negatives squared are two sorted runs - merge them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "right = first index where nums[right] >= 0",
        "left = right - 1",
        "result = []",
        "while left >= 0 or right < n:",
        "    if right == n or (left >= 0 and nums[left]² < nums[right]²):",
        "        result.append(nums[left]²)",
        "        left -= 1",
        "    else:",
        "        result.append(nums[right]²)",
        "        right += 1",
        "return result",
      ],
      code: `import bisect

def sorted_squares(nums):
    right = bisect.bisect_left(nums, 0)
    left = right - 1
    result = []
    while left >= 0 or right < len(nums):
        if right == len(nums) or (left >= 0 and nums[left] ** 2 < nums[right] ** 2):
            result.append(nums[left] ** 2)
            left -= 1
        else:
            result.append(nums[right] ** 2)
            right += 1
    return result`,
      steps: [
        {
          title: "Split at zero: right = 2, left = 1",
          body:
            "`bisect_left(nums, 0)` finds index `2` - the first non-negative value - so `left = 1` sits on the last negative.\n\nFrom the split outward both runs are sorted by square: left gives `1, 16, ...`, right gives `0, 9, 100, ...`. The next smallest square is always at one of the two pointers - a classic merge.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "array", label: "result", values: ["·", "·", "·", "·", "·"], caption: "built left to right" },
          ],
        },
        {
          title: "Compare (-1)² = 1 with 0² = 0",
          body:
            "Before choosing, compute both candidates: `-1 × -1 = 1` and `0 × 0 = 0`.\n\nThe smaller of the two is the next value of the merged result.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "calc", left: "0", op: "×", right: "0", result: "0" },
          ],
        },
        {
          title: "0 is smaller → append 0",
          body: "`0 < 1`, so the right value wins: append `0` and advance `right` to `3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed", left: "0", op: "×", right: "0", result: "0" },
            { kind: "array", label: "result", values: [0, "·", "·", "·", "·"], states: { 0: "found" } },
          ],
        },
        {
          title: "Compare (-1)² = 1 with 3² = 9",
          body: "New right value `3`: compare `3 × 3 = 9` against `-1 × -1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            { kind: "array", label: "result", values: [0, "·", "·", "·", "·"], states: { 0: "found" } },
          ],
        },
        {
          title: "1 is smaller → append 1",
          body: "`1 < 9`, so take the left value: append `1` and move `left` to `0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "array", label: "result", values: [0, 1, "·", "·", "·"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Compare (-4)² = 16 with 3² = 9",
          body: "`-4 × -4 = 16` versus `3 × 3 = 9`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
          ],
        },
        {
          title: "9 is smaller → append 9",
          body: "`9 < 16`: append `9` and advance `right` to `4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed", left: "3", op: "×", right: "3", result: "9" },
            { kind: "array", label: "result", values: [0, 1, 9, "·", "·"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Compare (-4)² = 16 with 10² = 100",
          body: "`-4 × -4 = 16` versus `10 × 10 = 100`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "calc", left: "10", op: "×", right: "10", result: "100" },
          ],
        },
        {
          title: "16 is smaller → append 16",
          body:
            "`16 < 100`: append `16` and move `left` to `-1` - the negative run is now empty.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "out" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "placed", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "array", label: "result", values: [0, 1, 9, 16, "·"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Left run empty → append 10² = 100",
          body:
            "The guard `left >= 0` is false, so the `else` branch runs: `10 × 10 = 100` is appended.\n\nBoth runs are exhausted and the loop ends.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              pointers: [{ name: "right", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "placed", left: "10", op: "×", right: "10", result: "100" },
            {
              kind: "array",
              label: "result",
              values: [0, 1, 9, 16, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return [0, 1, 9, 16, 100]",
          body: "Every element was appended exactly once, in sorted order - one pass, O(n).",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 9, 16, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 1, 9, 16, 100]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-ends",
      name: "Two pointers from the ends",
      tagline: "The biggest square is always at one of the ends - fill the answer from the back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "result = [0] * n",
        "left, right = 0, n - 1",
        "for i from n-1 down to 0:",
        "    lsq, rsq = nums[left]², nums[right]²",
        "    if lsq > rsq:",
        "        result[i] = lsq; left += 1",
        "    else:",
        "        result[i] = rsq; right -= 1",
        "return result",
      ],
      code: `def sorted_squares(nums):
    n = len(nums)
    result = [0] * n
    left, right = 0, n - 1
    for i in range(n - 1, -1, -1):
        lsq, rsq = nums[left] ** 2, nums[right] ** 2
        if lsq > rsq:
            result[i] = lsq
            left += 1
        else:
            result[i] = rsq
            right -= 1
    return result`,
      steps: [
        {
          title: "The largest square is at an end",
          body:
            "In a sorted array, the value with the largest absolute value is always one of the two ends - everything else lies between them.\n\nSo the biggest square is either `nums[left]²` or `nums[right]²`. Fill `result` from the back (`i = 4`) with the biggest square first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", "·"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              caption: "filled right to left",
            },
          ],
        },
        {
          title: "Compare (-4)² and 10²",
          body:
            "Square both ends before deciding anything: `-4 × -4 = 16` and `10 × 10 = 100`.\n\n`100` is the larger one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "calc", left: "10", op: "×", right: "10", result: "100" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", "·"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "100 is larger → result[4] = 100",
          body:
            "Place the larger square in the last free slot: `result[4] = 100`. Then `right` steps inward to `3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 4: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed at index 4", left: "10", op: "×", right: "10", result: "100" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", 100],
              states: { 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "Compare (-4)² and 3²",
          body: "`-4 × -4 = 16` and `3 × 3 = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-4", op: "×", right: "-4", result: "16" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", 100],
              states: { 3: "active", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "16 is larger → result[3] = 16",
          body: "`16 > 9`: `result[3] = 16`, and `left` moves to `1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 0: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed at index 3", left: "-4", op: "×", right: "-4", result: "16" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", 16, 100],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Compare (-1)² and 3²",
          body: "`-1 × -1 = 1` and `3 × 3 = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", 16, 100],
              states: { 2: "active", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "9 is larger → result[2] = 9",
          body: "`9 > 1`: `result[2] = 9`, and `right` moves to `2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed at index 2", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", 9, 16, 100],
              states: { 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "Compare (-1)² and 0²",
          body: "`-1 × -1 = 1` and `0 × 0 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: "×", right: "-1", result: "1" },
            { kind: "calc", left: "0", op: "×", right: "0", result: "0" },
            {
              kind: "array",
              label: "result",
              values: ["·", "·", 9, 16, 100],
              states: { 1: "active", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "1 is larger → result[1] = 1",
          body: "`1 > 0`: `result[1] = 1`, and `left` moves to `2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 1: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed at index 1", left: "-1", op: "×", right: "-1", result: "1" },
            {
              kind: "array",
              label: "result",
              values: ["·", 1, 9, 16, 100],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "left meets right → result[0] = 0",
          body:
            "Both pointers sit on `0`, so `lsq = rsq = 0`. The `else` branch still runs: `result[0] = 0`.\n\nEvery slot is filled.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, 0, 3, 10],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "placed at index 0", left: "0", op: "×", right: "0", result: "0" },
            {
              kind: "array",
              label: "result",
              values: [0, 1, 9, 16, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Return [0, 1, 9, 16, 100]",
          body: "Each element was squared and placed exactly once - O(n) time, O(n) space for the output.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 9, 16, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 1, 9, 16, 100]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
