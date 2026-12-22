import type { Lesson } from "../../lib/types";

export const maximumWidthRamp: Lesson = {
  question: 962,
  statement:
    "A ramp in an array `nums` is a pair of indices `(i, j)` with `i < j` and `nums[i] <= nums[j]`. The width of such a ramp is `j - i`. Return the maximum width of a ramp in `nums`, or `0` if no ramp exists.",
  example: {
    input: "nums = [6, 0, 8, 2, 1, 5]",
    output: "4",
    explanation: "The widest ramp is i = 1, j = 5: nums[1] = 0 <= nums[5] = 5, width 5 - 1 = 4.",
  },
  tags: ["Array", "Two Pointers", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair (i, j) and keep the widest one where nums[i] <= nums[j].",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if nums[i] <= nums[j]:",
        "            best = max(best, j - i)",
        "return best",
      ],
      code: `def max_width_ramp(nums):
    best = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] <= nums[j]:
                best = max(best, j - i)
    return best`,
      steps: [
        {
          title: "Every pair is a candidate",
          body:
            "A ramp is exactly a pair `i < j` with `nums[i] <= nums[j]`. The literal solution pins `i` and sweeps `j` over everything to its right, so no pair is ever missed.\n\n`best` starts at 0 - the value returned when no ramp exists.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 1: compute 6 ≤ 0",
          body:
            "Take the two values the pointers sit on: `nums[0] = 6` and `nums[1] = 0`. The comparison `6 ≤ 0` is false, so this pair is not a ramp and `best` stays 0.\n\n`j` then advances to the next index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "6 vs 0", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "≤", right: "0", result: "false" },
          ],
        },
        {
          title: "j = 2: compute 6 ≤ 8",
          body:
            "Next pair: `6 ≤ 8` is true - this is a real ramp. The pair `(0, 2)` is highlighted, with an arc between the two cells.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "6 ≤ 8", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "≤", right: "8", result: "true" },
          ],
        },
        {
          title: "Width = 2 − 0 = 2",
          body:
            "A ramp's width is `j - i`: here `2 - 0 = 2`. That beats `best = 0`, so record `best = 2`.\n\nEvery later pair is judged the same way - only a wider ramp can replace it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "width 2", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 5: compute 0 ≤ 5",
          body:
            "Once `i = 0` is exhausted, `i` moves to 1, where the value is 0 - the smallest so far. At `j = 5` we get `0 ≤ 5`, true again.\n\nPairs in between are checked too; we jump to the one that can set a record.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 5, label: "0 ≤ 5", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "≤", right: "5", result: "true" },
          ],
        },
        {
          title: "Width = 5 − 1 = 4",
          body:
            "`5 - 1 = 4` beats 2, so `best = 4`. No ramp can be wider than the distance to the last index, and every start has now been considered.\n\nThe double loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "out", 1: "found", 5: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 5, label: "width 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "The loops finish and `best` holds the maximum width: 4, from the ramp `(1, 5)` where `0 <= 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 1: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "ramp (1, 5): 0 ≤ 5" },
          ],
        },
      ],
    },
    {
      id: "sort-min-index",
      name: "Sort + min index",
      tagline: "Sort (value, index) pairs, then the best left end is just the smallest index seen so far.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "min_index = n            # smallest index seen so far",
        "for value, index in pairs sorted by value:",
        "    best = max(best, index - min_index)",
        "    min_index = min(min_index, index)",
        "return best",
      ],
      code: `def max_width_ramp(nums):
    best = 0
    min_index = len(nums)
    for value, index in sorted((v, i) for i, v in enumerate(nums)):
        best = max(best, index - min_index)
        min_index = min(min_index, index)
    return best`,
      steps: [
        {
          title: "Sort the pairs by value",
          body:
            "Any ramp `(i, j)` has `nums[i] <= nums[j]`. Sort every `(value, index)` pair by value: while walking left to right, **everything already seen is ≤ the current value**.\n\nSo for the current pair, the ideal left end is simply the smallest index seen so far - `min_index`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              caption: "the small label under each cell is its original index",
            },
            {
              kind: "vars",
              items: [
                { name: "min_index", value: "6 (= n)" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair: index 1, value 0",
          body:
            "Compute `index - min_index = 1 - 6 = -5`. Negative, so it cannot beat `best = 0` - no ramp yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "pair", index: 0 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "1",
              op: "−",
              right: "6",
              result: "−5",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "min_index = min(6, 1) = 1",
          body:
            "Index 1 is the earliest index seen so far, so `min_index` becomes 1. From now on every later value can pair with index 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pair", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "min_index", value: "1", state: "new" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Value 1 at index 4: 4 − 1 = 3",
          body:
            "`4 - 1 = 3` is positive, so `(1, 4)` is a valid ramp of width 3. `best` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "pair", index: 1 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "vars",
              items: [
                { name: "min_index", value: "1" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Value 2 at index 3: 3 − 1 = 2",
          body:
            "`3 - 1 = 2` is a valid ramp too, but 2 < 3 - `best` stays 3. Notice `min_index` never changes: index 1 is still the earliest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "pair", index: 2 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Value 5 at index 5: 5 − 1 = 4",
          body:
            "`5 - 1 = 4` beats 3 - a new best. The ramp is `(1, 5)`: value 0 on the left, value 5 on the right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "visited", 3: "found" },
              pointers: [{ name: "pair", index: 3 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Value 6 at index 0: 0 − 1 = −1",
          body:
            "The value 6 comes from index 0, which is *earlier* than `min_index`. Compute `0 - 1 = -1`: no ramp can end at index 0, so `best` stays 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 0: "visited", 4: "active" },
              pointers: [{ name: "pair", index: 4 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "min_index = min(1, 0) = 0",
          body:
            "Index 0 is even earlier, so `min_index` drops to 0. It now represents value 6 - still ≤ everything processed later.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "pair", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "min_index", value: "0", state: "new" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Value 8 at index 2: 2 − 0 = 2",
          body:
            "`2 - 0 = 2` does not beat 4. All pairs are processed and the answer is locked in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [0, 1, 2, 5, 6, 8],
              indexLabels: [1, 4, 3, 5, 0, 2],
              states: { 5: "active" },
              pointers: [{ name: "pair", index: 5 }],
            },
            {
              kind: "calc",
              label: "index − min_index",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "One sort plus one linear pass - `O(n log n)` time. The answer is 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 1: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "decreasing-stack",
      name: "Decreasing stack",
      tagline: "Keep only indices that are new minima, then sweep from the right and pop while they fit.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                    # indices with decreasing values",
        "for i, v in enumerate(nums):",
        "    if stack is empty or nums[stack[-1]] > v:",
        "        stack.append(i)",
        "best = 0",
        "for j from n-1 down to 0:",
        "    while stack and nums[stack[-1]] <= nums[j]:",
        "        best = max(best, j - stack.pop())",
        "return best",
      ],
      code: `def max_width_ramp(nums):
    stack = []
    for i, v in enumerate(nums):
        if not stack or nums[stack[-1]] > v:
            stack.append(i)
    best = 0
    for j in range(len(nums) - 1, -1, -1):
        while stack and nums[stack[-1]] <= nums[j]:
            best = max(best, j - stack.pop())
    return best`,
      steps: [
        {
          title: "Only new minima can start a ramp",
          body:
            "The left end of a wide ramp should be as early and as small as possible. So build a stack of indices whose values keep **strictly decreasing** - each one is a new minimum.\n\nAt `i = 0` the stack is empty, so push index 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: compute 6 > 0",
          body:
            "Compare the new value with the value on top: `nums[0] = 6 > nums[1] = 0` is true, so 0 is a new minimum - push index 1.\n\nThat is the whole build rule: a value bigger than the smallest seen so far can never be the left end of a wider ramp.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "6", op: ">", right: "0", result: "true" },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 6" }, { value: "1 · 0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 2: compute 8 < 0?",
          body:
            "The top value is 0. Is the new value smaller? `8 < 0` is false - skip index 2. Index 1 is both earlier and smaller, so any ramp starting at 2 can be widened by starting at 1 instead.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "8", op: "<", right: "0", result: "false" },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6" }, { value: "1 · 0" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 3..5: still not smaller",
          body:
            "The same test for 2, 1 and 5: each is larger than 0, so nothing is pushed. The stack stays `[0, 1]` - exactly the only left ends worth considering.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6" }, { value: "1 · 0" }], topLabel: "top" },
          ],
        },
        {
          title: "Scan from the right: j = 5",
          body:
            "Now sweep `j` from the last index down. The while loop pops while the top value is `<= nums[j]`. Compute first: `nums[1] = 0 <= 5` is true - index 1 can pair with j = 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 1: "compare", 5: "active" },
              pointers: [{ name: "j", index: 5 }],
              connectors: [{ from: 1, to: 5, label: "0 ≤ 5", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "≤", right: "5", result: "true" },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 6" }, { value: "1 · 0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop and record width 5 − 1 = 4",
          body:
            "Pop index 1 and measure `5 - 1 = 4`. That is the widest ramp ending at j = 5, so `best = 4`.\n\nPopping is safe: this index can never give a wider ramp with a smaller `j`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 1: "found", 5: "found" },
              pointers: [{ name: "j", index: 5 }],
              connectors: [{ from: 1, to: 5, label: "width 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Next top: compute 6 ≤ 5",
          body:
            "The while loop re-tests the new top: `6 <= 5` is false, so it stops. `j` then moves to 4 and 3, where `6 <= 1` and `6 <= 2` are also false.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "compare", 5: "active" },
              pointers: [{ name: "j", index: 5 }],
            },
            { kind: "calc", left: "6", op: "≤", right: "5", result: "false" },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "j = 2: compute 6 ≤ 8",
          body:
            "At `j = 2` the value is 8: `6 <= 8` is true, so the while body runs again - this time for index 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "6 ≤ 8", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "≤", right: "8", result: "true" },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 6", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Width 2 − 0 = 2, best stays 4",
          body:
            "`2 - 0 = 2` is smaller than 4, so `best` does not change. The stack is now empty - no index can be a left end anymore.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 0: "found", 2: "found" },
              pointers: [{ name: "j", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "width 2", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 4",
            },
            { kind: "stack", label: "stack (index · value)", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "With the stack empty the rest of the sweep does nothing. `best = 4`, from the ramp `(1, 5)`.\n\nEach index is pushed once and popped once - two linear passes in total.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 0, 8, 2, 1, 5],
              states: { 1: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "ramp (1, 5): 0 ≤ 5 · O(n)" },
          ],
        },
      ],
    },
  ],
};
