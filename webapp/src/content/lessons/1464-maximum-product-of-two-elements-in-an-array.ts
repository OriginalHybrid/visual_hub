import type { Lesson } from "../../lib/types";

export const maxProductOfTwoElements: Lesson = {
  question: 1464,
  statement:
    "Given the array of integers `nums`, choose two different indices `i` and `j`. Return the maximum value of `(nums[i] - 1) * (nums[j] - 1)`.",
  example: {
    input: "nums = [3, 4, 5, 2]",
    output: "12",
    explanation: "Picking 5 and 4: (5 - 1) * (4 - 1) = 4 * 3 = 12.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "all-pairs",
      name: "All pairs",
      tagline: "Try every pair of indices and keep the largest product.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(len(nums)):",
        "    for j in range(i + 1, len(nums)):",
        "        product = (nums[i] - 1) * (nums[j] - 1)",
        "        best = max(best, product)",
        "return best",
      ],
      code: `def max_product(nums):
    best = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            product = (nums[i] - 1) * (nums[j] - 1)
            best = max(best, product)
    return best`,
      steps: [
        {
          title: "Every pair is a candidate",
          body:
            "`nums = [3, 4, 5, 2]` and `best = 0`. For each pair of different indices we compute `(nums[i] - 1) * (nums[j] - 1)` and keep the maximum.\n\nWith 4 numbers there are 4·3/2 = **6 pairs** to check.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 5, 2] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pair (3, 4): 2 × 3 = 6",
          body: "`(3 - 1) * (4 - 1) = 2 * 3 = 6`. First pair, so `best = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 − 1)", op: "×", right: "(4 − 1)", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Pair (3, 5): 2 × 4 = 8",
          body: "`(3 - 1) * (5 - 1) = 2 * 4 = 8`, and `8 > 6` → `best = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 − 1)", op: "×", right: "(5 − 1)", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Pair (3, 2): 2 × 1 = 2",
          body: "`(3 - 1) * (2 - 1) = 2 * 1 = 2`, smaller than 8 → `best` stays 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 − 1)", op: "×", right: "(2 − 1)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Pair (4, 5): 3 × 4 = 12",
          body: "`(4 - 1) * (5 - 1) = 3 * 4 = 12`, and `12 > 8` → new best, `best = 12`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(4 − 1)", op: "×", right: "(5 − 1)", result: "12" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Pair (4, 2): 3 × 1 = 3",
          body: "`(4 - 1) * (2 - 1) = 3 * 1 = 3` → `best` stays 12.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(4 − 1)", op: "×", right: "(2 − 1)", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Pair (5, 2): 4 × 1 = 4",
          body:
            "`(5 - 1) * (2 - 1) = 4 * 1 = 4` → `best` stays 12. That was the last pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(5 − 1)", op: "×", right: "(2 − 1)", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body: "All 6 pairs were checked. The maximum is `(5 - 1) * (4 - 1) = 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "12", sub: "nums[2] = 5 and nums[1] = 4" },
          ],
        },
      ],
    },
    {
      id: "sort",
      name: "Sort",
      tagline: "The product grows with both values, so just sort and take the two largest.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: ["nums.sort(reverse=True)", "return (nums[0] - 1) * (nums[1] - 1)"],
      code: `def max_product(nums):
    nums.sort(reverse=True)
    return (nums[0] - 1) * (nums[1] - 1)`,
      steps: [
        {
          title: "The product grows with both values",
          body:
            "`(a - 1) * (b - 1)` is non-decreasing in `a` and in `b` (every value is at least 1). So the best pair must be the two largest numbers.\n\nInstead of checking all pairs, sort once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 5, 2] },
          ],
        },
        {
          title: "Sort descending: [5, 4, 3, 2]",
          body:
            "After `nums.sort(reverse=True)` the biggest value sits at index 0 and the runner-up at index 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 3, 2],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Take nums[0] = 5 and nums[1] = 4",
          body: "These are the two largest values, so they must give the largest product.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 3, 2],
              pointers: [
                { name: "nums[0]", index: 0 },
                { name: "nums[1]", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "5", state: "found" },
                { name: "second", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check the next best pair: (5, 3)",
          body:
            "For comparison, the runner-up pair gives `(5 - 1) * (3 - 1) = 4 * 2 = 8`, clearly below the top pair. Every other pair is even smaller.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 3, 2],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "nums[0]", index: 0 },
                { name: "nums[2]", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(5 − 1)", op: "×", right: "(3 − 1)", result: "8" },
          ],
        },
        {
          title: "Multiply the best two: 4 × 3",
          body: "`(5 - 1) * (4 - 1)`: the two factors are 4 and 3, so the product is 12.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "(5 − 1)", op: "×", right: "(4 − 1)", result: "12" },
          ],
        },
        {
          title: "Return 12",
          body: "Sorting costs O(n log n) time and the final multiplication is constant work.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "12",
              sub: "O(n log n) time · one sort, then two reads",
            },
          ],
        },
      ],
    },
    {
      id: "two-largest",
      name: "Two largest in one pass",
      tagline: "Track the biggest and the runner-up while walking the array once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "first = second = 0",
        "for num in nums:",
        "    if num > first:",
        "        first, second = num, first",
        "    elif num > second:",
        "        second = num",
        "return (first - 1) * (second - 1)",
      ],
      code: `def max_product(nums):
    first = second = 0
    for num in nums:
        if num > first:
            first, second = num, first
        elif num > second:
            second = num
    return (first - 1) * (second - 1)`,
      steps: [
        {
          title: "Two slots: first and second",
          body:
            "`first` holds the largest value seen so far, `second` the runner-up. Both start at 0, smaller than any value.\n\nOne pass, no sorting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 5, 2] },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "second", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 3: 3 > 0 → shift",
          body:
            "`3` beats `first`. The old `first` (0) slides into `second`, and 3 becomes the new `first`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 > 0", value: "True" },
                { name: "first", value: "3" },
                { name: "second", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 4: 4 > 3 → shift",
          body: "Again a new maximum: `first, second = 4, 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "4 > 3", value: "True" },
                { name: "first", value: "4" },
                { name: "second", value: "3" },
              ],
            },
          ],
        },
        {
          title: "num = 5: 5 > 4 → shift",
          body: "`first, second = 5, 4` - the top two values of the whole array are already in place.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "5 > 4", value: "True" },
                { name: "first", value: "5", state: "found" },
                { name: "second", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num = 2: neither slot improves",
          body:
            "`2 > 5` is false, so we fall to the `elif`: `2 > 4` is false too. Nothing changes - 2 is not even the runner-up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 > 5", value: "False" },
                { name: "2 > 4", value: "False" },
                { name: "first", value: "5" },
                { name: "second", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return (5 − 1) × (4 − 1) = 12",
          body:
            "The two largest values are found in a single pass: O(n) time and O(1) extra space - better than sorting.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "(5 − 1)", op: "×", right: "(4 − 1)", result: "12" },
            { kind: "answer", label: "return", value: "12", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
