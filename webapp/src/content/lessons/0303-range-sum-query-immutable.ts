import type { Lesson } from "../../lib/types";

const NUMS = [-2, 0, 3, -5, 2, -1];

export const rangeSumQueryImmutable: Lesson = {
  question: 303,
  statement:
    "Design a class `NumArray`: `NumArray(nums)` initializes the object with the integer array `nums`, and `sumRange(left, right)` returns the sum of `nums[left..right]` inclusive. The array never changes after construction, and many queries will arrive.",
  example: {
    input: "nums = [-2, 0, 3, -5, 2, -1] · sumRange(0, 2), sumRange(2, 5), sumRange(0, 5)",
    output: "[1, -1, -3]",
    explanation: "0..2 → -2 + 0 + 3 = 1 · 2..5 → 3 - 5 + 2 - 1 = -1 · 0..5 → the whole array = -3.",
  },
  tags: ["Array", "Design", "Prefix Sum"],
  approaches: [
    {
      id: "store-and-scan",
      name: "Store and scan",
      tagline: "Keep the array untouched and add up the slice on every query.",
      time: "O(n) per query",
      space: "O(1) extra",
      pseudocode: [
        "__init__(nums): self.nums = nums",
        "sumRange(left, right):",
        "    total = 0",
        "    for i in left..right:",
        "        total += self.nums[i]",
        "    return total",
      ],
      code: `class NumArray:
    def __init__(self, nums):
        self.nums = nums

    def sumRange(self, left, right):
        total = 0
        for i in range(left, right + 1):
            total += self.nums[i]
        return total`,
      steps: [
        {
          title: "Store the array, defer the work",
          body:
            "The constructor keeps `nums` exactly as given - no preprocessing at all. Every `sumRange` call will start from zero and walk the requested slice.\n\nConstruction is free, but each query pays O(n).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            {
              kind: "vars",
              items: [
                { name: "stored", value: "the whole array" },
                { name: "queries", value: "0 so far" },
              ],
            },
          ],
        },
        {
          title: "sumRange(0, 2): total = 0",
          body:
            "First call: `left = 0`, `right = 2`. `total` starts at 0 and `i` starts at `left`.\n\nThe window marks the slice that must be added.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 2 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add -2: 0 + (-2) = -2",
          body:
            "`i = 0` is inside the range, so add `nums[0] = -2` to the running total.\n\nThe calc is exactly what the `+=` does.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 2 },
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "total += nums[0]",
              left: "0",
              op: "+",
              right: "−2",
              result: "−2",
            },
          ],
        },
        {
          title: "Add 0: -2 + 0 = -2",
          body:
            "Move to `i = 1` and add `nums[1] = 0`. The total does not move - but the loop still had to visit the cell.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "total += nums[1]",
              left: "−2",
              op: "+",
              right: "0",
              result: "−2",
            },
          ],
        },
        {
          title: "Add 3: -2 + 3 = 1",
          body:
            "Last index in range: `i = 2`, `nums[2] = 3`, so `total = -2 + 3 = 1`.\n\nAfter this, `i` becomes 3 which is past `right`, so the loop ends.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "total += nums[2]",
              left: "−2",
              op: "+",
              right: "3",
              result: "1",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The loop is done, so return `total = 1`.\n\nThe next query `sumRange(2, 5)` would start again from `total = 0` and re-add four values - nothing is remembered between calls. That repetition is what prefix sums remove.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "q queries of average length n cost O(q·n). On a big array with many queries that is a lot of repeated additions.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "sumRange(0, 2) = -2 + 0 + 3" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Pay O(n) once, then answer every range with one subtraction.",
      time: "O(n) build · O(1) per query",
      space: "O(n)",
      pseudocode: [
        "__init__(nums):",
        "    prefix = [0]",
        "    for num in nums:",
        "        prefix.append(prefix[-1] + num)",
        "sumRange(left, right):",
        "    return prefix[right + 1] - prefix[left]",
      ],
      code: `class NumArray:
    def __init__(self, nums):
        self.prefix = [0]
        for num in nums:
            self.prefix.append(self.prefix[-1] + num)

    def sumRange(self, left, right):
        return self.prefix[right + 1] - self.prefix[left]`,
      steps: [
        {
          title: "prefix[0] = 0 is a sentinel",
          body:
            "Idea: `prefix[i]` stores the sum of the first `i` numbers. `prefix[0] = 0` is the empty prefix, so every later value has something to add to.\n\nThen any range sum collapses to one subtraction: `prefix[right + 1] - prefix[left]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0],
              caption: "prefix[i] = nums[0] + ... + nums[i-1]",
            },
            {
              kind: "vars",
              items: [{ name: "meaning", value: "sum of the first i numbers" }],
            },
          ],
        },
        {
          title: "Add -2: 0 + (-2) = -2",
          body:
            "First number: `prefix[-1]` is 0, so append `0 + (-2) = -2`.\n\n`prefix[1] = -2` is the sum of the first 1 number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "prefix.append(prefix[-1] + num)",
              left: "0",
              op: "+",
              right: "−2",
              result: "−2",
            },
          ],
        },
        {
          title: "Add 0: -2 + 0 = -2",
          body:
            "Adding zero changes nothing, so `prefix[2]` equals `prefix[1] = -2`. That is fine - the array stores running sums, not distinct values.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "prefix.append(prefix[-1] + num)",
              left: "−2",
              op: "+",
              right: "0",
              result: "−2",
            },
          ],
        },
        {
          title: "Add 3: -2 + 3 = 1",
          body:
            "`prefix[3] = 1`. Notice that 1 is already the answer to `sumRange(0, 2)`: the first 3 numbers summed, minus the empty prefix.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2, 1],
              states: { 3: "active" },
            },
            {
              kind: "calc",
              label: "prefix.append(prefix[-1] + num)",
              left: "−2",
              op: "+",
              right: "3",
              result: "1",
            },
          ],
        },
        {
          title: "Finish: -5, 2, -1",
          body:
            "The remaining additions are `1 + (-5) = -4`, `-4 + 2 = -2` and `-2 + (-1) = -3`.\n\nFinal prefix: `[0, -2, -2, 1, -4, -2, -3]` - seven values for six numbers, with `prefix[i]` = sum of the first `i`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2, 1, -4, -2, -3],
              states: { 6: "active" },
            },
            {
              kind: "calc",
              label: "1 + (-5) gives -4, then",
              left: "−4",
              op: "+",
              right: "2",
              result: "−2",
            },
            {
              kind: "calc",
              label: "last one",
              left: "−2",
              op: "+",
              right: "−1",
              result: "−3",
            },
          ],
        },
        {
          title: "sumRange(0, 2): 1 - 0 = 1",
          body:
            "`left = 0`, `right = 2`, so use `prefix[3] - prefix[0]`.\n\nWhy index 3? `prefix[right + 1]` covers `nums[0..2]` and `prefix[left]` covers everything before it - subtracting leaves exactly the requested slice.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2, 1, -4, -2, -3],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right+1", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "prefix[3] − prefix[0]",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "matches -2 + 0 + 3",
            },
          ],
        },
        {
          title: "sumRange(2, 5): -3 - (-2) = -1",
          body:
            "`prefix[6] - prefix[2] = -3 - (-2)`. Subtracting a negative adds: -3 + 2 = -1.\n\nDirect check: 3 - 5 + 2 - 1 = -1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2, 1, -4, -2, -3],
              states: { 2: "compare", 6: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right+1", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "prefix[6] − prefix[2]",
              left: "−3",
              op: "−",
              right: "(−2)",
              result: "−1",
              verdict: "match",
              verdictText: "matches 3 - 5 + 2 - 1",
            },
          ],
        },
        {
          title: "sumRange(0, 5): -3 - 0 = -3",
          body:
            "Full range: `prefix[6] - prefix[0] = -3 - 0 = -3`.\n\nAfter the O(n) build, every query is a single subtraction - no loop, no rescanning.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -2, 1, -4, -2, -3],
              states: { 0: "compare", 6: "compare" },
            },
            {
              kind: "calc",
              label: "prefix[6] − prefix[0]",
              left: "−3",
              op: "−",
              right: "0",
              result: "−3",
              verdict: "match",
              verdictText: "the whole array",
            },
            {
              kind: "answer",
              label: "returns",
              value: "[1, -1, -3]",
              sub: "sumRange(0,2), (2,5), (0,5) · O(1) each",
            },
          ],
        },
      ],
    },
  ],
};
