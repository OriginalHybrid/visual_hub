import type { Lesson } from "../../lib/types";

export const getMaximumInGeneratedArray: Lesson = {
  question: 1646,
  statement:
    "Build the array `nums` of length `n + 1` with `nums[0] = 0` and `nums[1] = 1`. For every `2 <= i <= n`: if `i` is even, `nums[i] = nums[i / 2]`; if `i` is odd, `nums[i] = nums[i / 2] + nums[i / 2 + 1]` (integer division). Return the maximum element of `nums`.",
  example: {
    input: "n = 7",
    output: "3",
    explanation: "nums = [0, 1, 1, 2, 1, 3, 2, 3], and the largest value is 3.",
  },
  tags: ["Array", "Dynamic Programming", "Simulation"],
  approaches: [
    {
      id: "build-then-max",
      name: "Build, then max",
      tagline: "Translate the definition literally: fill every slot, then scan the finished array for the largest value.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if n == 0: return 0",
        "nums = [0] * (n + 1)",
        "nums[1] = 1",
        "for i from 2 to n:",
        "    if i is even:",
        "        nums[i] = nums[i // 2]",
        "    else:",
        "        nums[i] = nums[i // 2] + nums[i // 2 + 1]",
        "return max(nums)",
      ],
      code: `def get_maximum_generated(n):
    if n == 0:
        return 0
    nums = [0] * (n + 1)
    nums[1] = 1
    for i in range(2, n + 1):
        if i % 2 == 0:
            nums[i] = nums[i // 2]
        else:
            nums[i] = nums[i // 2] + nums[i // 2 + 1]
    return max(nums)`,
      steps: [
        {
          title: "Seed the base cases",
          body:
            "`nums[0] = 0` and `nums[1] = 1` are given by definition - every other slot starts at 0 and will be filled by the two rules.\n\nFor `n = 7` the array has `n + 1 = 8` slots. (The early return covers `n = 0`, where slot 1 would not exist.)",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 0, 0, 0, 0, 0],
              states: { 0: "active", 1: "active" },
              caption: "n = 7 → 8 slots, seeded with nums[0] and nums[1]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "size", value: "8" },
              ],
            },
          ],
        },
        {
          title: "i = 2 is even → copy",
          body:
            "Even indexes reuse a value that already exists: `nums[i] = nums[i // 2]`. Here `2 // 2 = 1`, so `nums[2] = nums[1] = 1`.\n\nThe arrow points from the source cell to the new one.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 0, 0, 0, 0, 0],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "i = 3 is odd → add",
          body:
            "Odd indexes combine two neighbours: `nums[i] = nums[i // 2] + nums[i // 2 + 1]`. With `i = 3`, `3 // 2 = 1`, so `nums[3] = nums[1] + nums[2] = 1 + 1 = 2`.\n\nBoth source cells feed the new slot.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 0, 0, 0, 0],
              states: { 1: "active", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [
                { from: 1, to: 3, tone: "amber" },
                { from: 2, to: 3, tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 4 is even → copy",
          body:
            "`4 // 2 = 2`, so `nums[4] = nums[2] = 1`. Even indexes never create new values - they only duplicate an earlier one.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 0, 0, 0],
              states: { 2: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 2, to: 4, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 5 is odd → add",
          body:
            "`5 // 2 = 2`, so `nums[5] = nums[2] + nums[3] = 1 + 2 = 3`. This is the first value bigger than everything before it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 0, 0],
              states: { 2: "active", 3: "active", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [
                { from: 2, to: 5, tone: "amber" },
                { from: 3, to: 5, tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "i = 6 is even → copy",
          body:
            "`6 // 2 = 3`, so `nums[6] = nums[3] = 2`. The slot simply repeats a value from the left half.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 0],
              states: { 3: "active", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [{ from: 3, to: 6, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "6", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "i = 7 is odd → add",
          body:
            "`7 // 2 = 3`, so `nums[7] = nums[3] + nums[4] = 2 + 1 = 3`. The loop is done - every slot is filled.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 3],
              states: { 3: "active", 4: "active", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
              connectors: [
                { from: 3, to: 7, tone: "amber" },
                { from: 4, to: 7, tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Scan for the maximum",
          body:
            "The finished array is `[0, 1, 1, 2, 1, 3, 2, 3]`. The largest value is 3, appearing at indexes 5 and 7, so `max(nums)` returns 3.\n\nOne full build plus one full scan - two passes over the data.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 3],
              states: { 5: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "max(nums) · n = 7" },
          ],
        },
      ],
    },
    {
      id: "build-with-running-max",
      name: "Build with a running max",
      tagline: "Update the best value the moment each slot is created - no second scan needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if n == 0: return 0",
        "nums = [0] * (n + 1)",
        "nums[1] = 1",
        "best = 1",
        "for i from 2 to n:",
        "    if i is even:",
        "        nums[i] = nums[i // 2]",
        "    else:",
        "        nums[i] = nums[i // 2] + nums[i // 2 + 1]",
        "    best = max(best, nums[i])",
        "return best",
      ],
      code: `def get_maximum_generated(n):
    if n == 0:
        return 0
    nums = [0] * (n + 1)
    nums[1] = 1
    best = 1
    for i in range(2, n + 1):
        if i % 2 == 0:
            nums[i] = nums[i // 2]
        else:
            nums[i] = nums[i // 2] + nums[i // 2 + 1]
        best = max(best, nums[i])
    return best`,
      steps: [
        {
          title: "Seed and track the best",
          body:
            "Same base cases, plus one new variable: `best`, the largest value seen so far. It starts at 1 because `nums[1] = 1` is already the biggest seeded slot.\n\nFrom now on, every new value is compared against it immediately.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 0, 0, 0, 0, 0],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2 → nums[2] = 1",
          body:
            "`2 // 2 = 1`, so `nums[2] = nums[1] = 1`. The comparison is `max(best, 1) = max(1, 1) = 1` - no change.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 0, 0, 0, 0, 0],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 3 → best jumps to 2",
          body:
            "`nums[3] = nums[1] + nums[2] = 1 + 1 = 2`. Since `2 > best = 1`, the running maximum rises to 2 right now - no later pass needed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 0, 0, 0, 0],
              states: { 1: "active", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [
                { from: 1, to: 3, tone: "amber" },
                { from: 2, to: 3, tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 4 → nums[4] = 1",
          body:
            "`nums[4] = nums[2] = 1`. The comparison `max(2, 1)` keeps `best = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 0, 0, 0],
              states: { 2: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 2, to: 4, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "4", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 5 → best jumps to 3",
          body:
            "`nums[5] = nums[2] + nums[3] = 1 + 2 = 3`. Because `3 > 2`, `best` becomes 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 0, 0],
              states: { 2: "active", 3: "active", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [
                { from: 2, to: 5, tone: "amber" },
                { from: 3, to: 5, tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 6 → nums[6] = 2",
          body:
            "`nums[6] = nums[3] = 2`. The comparison `max(3, 2) = 3`, so `best` stays put.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 0],
              states: { 3: "active", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [{ from: 3, to: 6, label: "copy", tone: "amber" }],
            },
            { kind: "calc", label: "i // 2", left: "6", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 7 → nums[7] = 3",
          body:
            "`nums[7] = nums[3] + nums[4] = 2 + 1 = 3`. That equals `best`, so the maximum is unchanged - the loop ends with `best = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 3],
              states: { 3: "active", 4: "active", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
              connectors: [
                { from: 3, to: 7, tone: "amber" },
                { from: 4, to: 7, tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best",
          body:
            "Every value was compared the moment it was created, so `best` is already the answer: 3.\n\nOne pass instead of two - the same O(n) time, but half the scanning work.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 2, 1, 3, 2, 3],
              states: { 5: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "one pass · O(n) time, O(n) space" },
          ],
        },
      ],
    },
  ],
};
