import type { Lesson } from "../../lib/types";

export const findPivotIndex: Lesson = {
  question: 724,
  statement:
    "Given an array of integers `nums`, return the leftmost index `i` such that the sum of all numbers strictly to the left of `i` equals the sum of all numbers strictly to the right. If no such index exists, return `-1`. An empty side sums to `0`, so index `0` can be a pivot.",
  example: {
    input: "nums = [1,7,3,6,5,6]",
    output: "3",
    explanation: "Left of index 3: 1 + 7 + 3 = 11. Right of index 3: 5 + 6 = 11. They are equal, and no earlier index works.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, really add the left slice and the right slice, then compare.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(len(nums)):",
        "    left, right = sum(nums[:i]), sum(nums[i+1:])",
        "    if left == right: return i",
        "return -1",
      ],
      code: `def pivot_index(nums):
    for i in range(len(nums)):
        left, right = sum(nums[:i]), sum(nums[i+1:])
        if left == right:
            return i
    return -1`,
      steps: [
        {
          title: "i = 0: sum both slices",
          body:
            "A pivot index needs equal sums on both sides. The literal solution: try every index and actually add the two slices.\n\nAt `i = 0` the left slice is empty (`sum([]) = 0`) and the right slice is everything after index 0: `7 + 3 + 6 + 5 + 6 = 27`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "index 0 is excluded from both sums",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "sum([]) = 0" },
                { name: "right", value: "7+3+6+5+6 = 27" },
              ],
            },
          ],
        },
        {
          title: "0 ≠ 27 → not a pivot",
          body:
            "Compare the two sums: `0 != 27`. Index 0 is not a pivot, so the loop moves on to `i = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "27" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2: still no match",
          body:
            "Same two additions again: at `i = 1`, left = `1` and right = `3+6+5+6 = 20`. At `i = 2`, left = `1+7 = 8` and right = `6+5+6 = 17`.\n\nBoth comparisons fail. Notice the wasted work: every index re-adds almost the whole array - that is why this is O(n²).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i=1: left", value: "1" },
                { name: "i=1: right", value: "20" },
                { name: "i=2: left", value: "8" },
                { name: "i=2: right", value: "17" },
              ],
            },
          ],
        },
        {
          title: "i = 3: left = 1 + 7 + 3",
          body:
            "At `i = 3` the left slice is `[1, 7, 3]`. Add it up first, before comparing anything: `1 + 7 + 3 = 11`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
              caption: "the left slice",
            },
            { kind: "calc", label: "left", left: "1 + 7", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "i = 3: right = 5 + 6",
          body:
            "The right slice is `[5, 6]`, so `5 + 6 = 11`.\n\nBoth sums are now known - only now is it fair to compare them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 4, to: 5 },
              caption: "the right slice",
            },
            { kind: "calc", label: "right", left: "5", op: "+", right: "6", result: "11" },
          ],
        },
        {
          title: "11 == 11 → return 3",
          body:
            "The comparison `left == right` is `11 == 11` - true. Index 3 is a pivot, and because indices are checked left to right it is the leftmost one. Return `3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out", 5: "out" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "left 11 = right 11" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Precompute every prefix once, then each left and right sum is a single lookup.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "prefix = [0] * (n + 1)",
        "for i in range(n):",
        "    prefix[i+1] = prefix[i] + nums[i]",
        "total = prefix[n]",
        "for i in range(n):",
        "    left = prefix[i]",
        "    right = total - prefix[i+1]",
        "    if left == right: return i",
        "return -1",
      ],
      code: `def pivot_index(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i+1] = prefix[i] + nums[i]
    total = prefix[n]
    for i in range(n):
        left = prefix[i]
        right = total - prefix[i+1]
        if left == right:
            return i
    return -1`,
      steps: [
        {
          title: "Build the prefix table",
          body:
            "`prefix[k]` is the sum of the first `k` numbers. Once the table exists, any left sum is one lookup instead of a loop.\n\nEach entry reuses the one before it: `prefix[i+1] = prefix[i] + nums[i]`, one pass over the array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 7, 3, 6, 5, 6] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 8, 11, 17, 22, 28],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "prefix[k] = nums[0] + ... + nums[k-1]",
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "total = prefix[6] = 28",
          body:
            "The last entry is the sum of everything: `28`. The whole array is known before any index is tested.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 8, 11, 17, 22, 28],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 6: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "28" }] },
          ],
        },
        {
          title: "i = 0: right = 28 − 1 = 27",
          body:
            "For index 0: left = `prefix[0] = 0`, and right = `total - prefix[1]` = `28 − 1 = 27`.\n\nOne subtraction replaces the whole right-slice addition. `0 != 27`, so keep going.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right", left: "28", op: "−", right: "1", result: "27" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "27" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 1: right = 28 − 8 = 20",
          body:
            "For index 1: left = `prefix[1] = 1`, right = `28 − prefix[2]` = `28 − 8 = 20`.\n\n`1 != 20` - not a pivot either.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "right", left: "28", op: "−", right: "8", result: "20" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "20" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 2: right = 28 − 11 = 17",
          body:
            "For index 2: left = `prefix[2] = 8`, right = `28 − 11 = 17`.\n\n`8 != 17` - still no pivot.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "right", left: "28", op: "−", right: "11", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "8" },
                { name: "right", value: "17" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 3: right = 28 − 17 = 11",
          body:
            "For index 3: left = `prefix[3] = 11`, right = `28 − 17 = 11`.\n\nBoth sides are computed - and this time they agree.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "right", left: "28", op: "−", right: "17", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "11" },
                { name: "right", value: "11" },
                { name: "left == right", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "`11 == 11`, so the first pivot index is `3`.\n\nThe prefix table took O(n) space to build, but every check after it is O(1) - the whole scan is O(n).",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-sums",
      name: "Two running sums",
      tagline: "Keep one running left sum and derive the right sum from the total. No table needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "left = 0",
        "for i, num in enumerate(nums):",
        "    right = total - left - num",
        "    if left == right: return i",
        "    left += num",
        "return -1",
      ],
      code: `def pivot_index(nums):
    total = sum(nums)
    left = 0
    for i, num in enumerate(nums):
        right = total - left - num
        if left == right:
            return i
        left += num
    return -1`,
      steps: [
        {
          title: "Know the total once",
          body:
            "The prefix table can be thrown away: `right` is just `total` minus everything on the left minus the current number.\n\nCompute `total = 28` once, and start with `left = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 7, 3, 6, 5, 6] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1+7+3+6+5+6 = 28" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: right = 28 − 0 − 1 = 27",
          body:
            "For `i = 0`, num = 1: right = `total - left - num` = `28 − 0 − 1 = 27`.\n\nCompare `0 == 27` → false, so `left` grows by 1 and becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right", left: "28 − 0", op: "−", right: "1", result: "27" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "27" },
                { name: "left == right", value: "false" },
                { name: "left after += 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: right = 28 − 1 − 7 = 20",
          body:
            "For `i = 1`, num = 7: `28 − 1 − 7 = 20`.\n\n`1 != 20` → false; `left` becomes `1 + 7 = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "right", left: "28 − 1", op: "−", right: "7", result: "20" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "20" },
                { name: "left == right", value: "false" },
                { name: "left after += 7", value: "8" },
              ],
            },
          ],
        },
        {
          title: "i = 2: right = 28 − 8 − 3 = 17",
          body:
            "For `i = 2`, num = 3: `28 − 8 − 3 = 17`.\n\n`8 != 17` → false; `left` becomes `8 + 3 = 11`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "right", left: "28 − 8", op: "−", right: "3", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "8" },
                { name: "right", value: "17" },
                { name: "left == right", value: "false" },
                { name: "left after += 3", value: "11" },
              ],
            },
          ],
        },
        {
          title: "i = 3: right = 28 − 11 − 6 = 11",
          body:
            "For `i = 3`, num = 6: `28 − 11 − 6 = 11`.\n\nNow compare: `left == right` is `11 == 11`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "right", left: "28 − 11", op: "−", right: "6", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "11" },
                { name: "right", value: "11" },
                { name: "left == right", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The two sides match, so return `i = 3`.\n\nEvery index is visited once with O(1) arithmetic - O(n) time and O(1) extra space, the best of both worlds.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 3, 6, 5, 6],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
