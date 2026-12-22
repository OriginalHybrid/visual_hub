import type { Lesson } from "../../lib/types";

export const findTheMiddleIndexInArray: Lesson = {
  question: 1991,
  statement:
    "Given a 0-indexed integer array `nums`, return the leftmost `middleIndex` where the sum of all elements to its left equals the sum of all elements to its right. An empty side sums to `0`, so index `0` and the last index can both qualify. Return `-1` if no such index exists.",
  example: {
    input: "nums = [2,3,-1,8,4]",
    output: "3",
    explanation: "Left of index 3: 2 + 3 + (-1) = 4. Right of index 3: 4. They match, and no earlier index does.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, add the left slice and the right slice from scratch.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(len(nums)):",
        "    left, right = sum(nums[:i]), sum(nums[i+1:])",
        "    if left == right:",
        "        return i",
        "return -1",
      ],
      code: `def find_middle_index(nums):
    for i in range(len(nums)):
        left, right = sum(nums[:i]), sum(nums[i + 1:])
        if left == right:
            return i
    return -1`,
      steps: [
        {
          title: "i = 0: add both slices",
          body:
            "A middle index needs equal sums on both sides. The most literal plan: try every index and actually add the two slices.\n\nAt `i = 0` the left slice is empty, so `left = 0`. The right slice is everything after index 0: `3 + (-1) + 8 + 4 = 14`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 0 }],
              caption: "index 0 belongs to neither side",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "sum([]) = 0" },
                { name: "right", value: "3 + (−1) + 8 + 4 = 14" },
              ],
            },
          ],
        },
        {
          title: "0 ≠ 14 → not the middle",
          body:
            "Compare the two sums: `0 != 14`. Index 0 is rejected and the loop moves on to `i = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "14" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 vs 11",
          body:
            "Now the left slice is `[2]` and the right slice is `[-1, 8, 4]`.\n\n`left = 2`, `right = (-1) + 8 + 4 = 11`. Again `2 != 11`, so index 1 is rejected too.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "(−1) + 8 + 4 = 11" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 5 vs 12",
          body:
            "At `i = 2`: `left = 2 + 3 = 5` and `right = 8 + 4 = 12`.\n\n`5 != 12` - and note how much is re-added for every index. That repetition is why this approach is O(n²).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2 + 3 = 5" },
                { name: "right", value: "8 + 4 = 12" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 3: left = 2 + 3 + (−1)",
          body:
            "At `i = 3` the left slice is `[2, 3, -1]`. Add it before comparing anything: `2 + 3 = 5`, then `5 + (-1) = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
              caption: "the left slice",
            },
            { kind: "calc", label: "left", left: "2 + 3", op: "+", right: "(−1)", result: "4" },
          ],
        },
        {
          title: "i = 3: right = 4",
          body:
            "The right slice is just `[4]`, so `right = 4`.\n\nBoth sums are now known: `left = 4`, `right = 4`. Only now is it fair to compare them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 4, to: 4 },
              caption: "the right slice",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 == 4 → return 3",
          body:
            "The comparison `left == right` is `4 == 4` - true. Because indices were checked left to right, 3 is the leftmost middle index: return `3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "left 4 = right 4" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Precompute every prefix once, then each side is a single lookup.",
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
      code: `def find_middle_index(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + nums[i]
    total = prefix[n]
    for i in range(n):
        left = prefix[i]
        right = total - prefix[i + 1]
        if left == right:
            return i
    return -1`,
      steps: [
        {
          title: "Build the prefix table",
          body:
            "`prefix[k]` is the sum of the first `k` numbers. Each entry reuses its predecessor: `prefix[i+1] = prefix[i] + nums[i]`.\n\nOne pass turns the array into every left-side sum we might need: `[0, 2, 5, 4, 12, 16]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [2, 3, -1, 8, 4] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "prefix[k] = nums[0] + ... + nums[k−1]",
            },
          ],
        },
        {
          title: "total = prefix[5] = 16",
          body:
            "The last entry is the sum of everything: `16`. The right-hand side of any index is now just a subtraction away.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "16" }] },
          ],
        },
        {
          title: "i = 0: right = 16 − 2 = 14",
          body:
            "For index 0: `left = prefix[0] = 0`, and the right side is `total - prefix[1] = 16 - 2 = 14`.\n\n`0 != 14`, keep going.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              caption: "left = prefix[0], right = total − prefix[1]",
            },
            { kind: "calc", label: "right", left: "16", op: "−", right: "2", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 1: right = 16 − 5 = 11",
          body:
            "For index 1: `left = prefix[1] = 2`, `right = 16 - prefix[2] = 16 - 5 = 11`.\n\n`2 != 11` - still no.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", label: "right", left: "16", op: "−", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 2: right = 16 − 4 = 12",
          body:
            "For index 2: `left = prefix[2] = 5`, `right = 16 - prefix[3] = 16 - 4 = 12`.\n\n`5 != 12` - not this one either.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "active", 3: "compare" },
            },
            { kind: "calc", label: "right", left: "16", op: "−", right: "4", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "left == right", value: "false" },
              ],
            },
          ],
        },
        {
          title: "i = 3: right = 16 − 12 = 4",
          body:
            "For index 3: `left = prefix[3] = 4`, `right = 16 - prefix[4] = 16 - 12 = 4`.\n\nThis time both sides land on the same number: `4 == 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 4, 12, 16],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "active", 4: "compare" },
            },
            { kind: "calc", label: "right", left: "16", op: "−", right: "12", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 == 4 → return 3",
          body:
            "The `if` fires and returns `3`.\n\nThe table cost O(n) space, but every check after it is O(1) - the whole scan is O(n) time.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-sums",
      name: "Two running sums",
      tagline: "Keep one running left sum; the right side is total − left − current.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "left = 0",
        "for i, x in enumerate(nums):",
        "    right = total - left - x",
        "    if left == right: return i",
        "    left += x",
        "return -1",
      ],
      code: `def find_middle_index(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        right = total - left - x
        if left == right:
            return i
        left += x
    return -1`,
      steps: [
        {
          title: "Know the total once",
          body:
            "No table needed: the right side is `total` minus the left side minus the current element itself.\n\nCompute `total = 2 + 3 + (-1) + 8 + 4 = 16` once, and start with `left = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [2, 3, -1, 8, 4] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2+3+(−1)+8+4 = 16" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: right = 16 − 0 − 2 = 14",
          body:
            "At `i = 0`, `x = 2`: `right = 16 - 0 - 2 = 14`.\n\n`0 != 14`, so `left` absorbs the 2 and becomes `2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right", left: "16 − 0", op: "−", right: "2", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "14" },
                { name: "left == right", value: "false" },
                { name: "left after += 2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: right = 16 − 2 − 3 = 11",
          body:
            "Now `left = 2`, `x = 3`: `right = 16 - 2 - 3 = 11`.\n\n`2 != 11`, so `left` becomes `2 + 3 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "right", left: "16 − 2", op: "−", right: "3", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "11" },
                { name: "left == right", value: "false" },
                { name: "left after += 3", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 2: right = 16 − 5 − (−1) = 12",
          body:
            "`left = 5`, `x = -1`: `right = 16 - 5 - (-1) = 12`.\n\n`5 != 12`, so `left` becomes `5 + (-1) = 4`. A negative number simply shrinks the left sum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "right", left: "16 − 5", op: "−", right: "(−1)", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "12" },
                { name: "left == right", value: "false" },
                { name: "left after += (−1)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 3: right = 16 − 4 − 8 = 4",
          body:
            "`left = 4`, `x = 8`: `right = 16 - 4 - 8 = 4`.\n\nBoth sides are computed - and this time `4 == 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "right", left: "16 − 4", op: "−", right: "8", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "4" },
                { name: "left == right", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The `if` fires and returns `i = 3`.\n\nEach index costs one subtraction and one comparison with two integers of state - O(n) time, O(1) space. That is optimal.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -1, 8, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
