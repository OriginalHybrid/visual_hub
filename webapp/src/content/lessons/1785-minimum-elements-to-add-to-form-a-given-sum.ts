import type { Lesson } from "../../lib/types";

export const minimumElementsToAddToFormAGivenSum: Lesson = {
  question: 1785,
  statement:
    "You are given an integer array `nums`, an integer `limit`, and an integer `goal`. You may append any number of elements to `nums`, each with absolute value at most `limit`. Return the minimum number of elements needed so the array sums to exactly `goal`.",
  example: {
    input: "nums = [1,-1,1,-1,1], limit = 3, goal = -4",
    output: "2",
    explanation:
      "The array sums to 1. Adding -3 and -2 (both |x| ≤ 3) gives 1 - 5 = -4. One element can change the sum by at most 3, so 2 is the minimum.",
  },
  tags: ["Array", "Math", "Greedy"],
  approaches: [
    {
      id: "simulate",
      name: "Add one element at a time",
      tagline: "Keep subtracting the largest allowed element from the gap until nothing is left.",
      time: "O(n + |gap| / limit)",
      space: "O(1)",
      pseudocode: [
        "gap = abs(sum(nums) - goal)",
        "count = 0",
        "while gap > 0:",
        "    gap -= limit",
        "    count += 1",
        "return count",
      ],
      code: `def min_elements(nums, limit, goal):
    gap = abs(sum(nums) - goal)
    count = 0
    while gap > 0:
        gap -= limit
        count += 1
    return count`,
      steps: [
        {
          title: "First, the array total",
          body:
            "Before touching the goal, fold `nums` into one number: `1 + (-1) + 1 + (-1) + 1 = 1`.\n\nFrom now on the whole array is just this total - only the distance to `goal` matters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 1, -1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "every element is summed into one total",
            },
            { kind: "vars", items: [{ name: "sum(nums)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Measure the gap",
          body:
            "The goal is `-4` and we sit at `1`, so the sum still has to change by `|1 - (-4)| = 5`.\n\nDirection is irrelevant: an added element can move the sum up or down, so only the size of the gap matters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "gap = |sum − goal|",
              left: "1",
              op: "−",
              right: "(-4)",
              result: "5",
            },
            {
              kind: "vars",
              items: [
                { name: "goal", value: "-4" },
                { name: "limit", value: "3" },
                { name: "gap", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 1: spend one limit",
          body:
            "One element can change the sum by at most `limit = 3`, so take the full 3: `gap = 5 - 3 = 2`, and one element is spent.\n\nConcretely, adding `-3` moves the sum from 1 to -2 - still 2 short of -4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2", state: "active" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 2: spend another",
          body:
            "`gap = 2` is still positive, so subtract the limit again: `2 - 3 = -1` and `count = 2`.\n\nThe second element only had to cover 2, so a value of `-2` is enough - the loop overshoots on purpose because subtracting the full limit keeps it branch-free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "3", result: "-1" },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "-1", state: "found" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "gap ≤ 0 → stop",
          body:
            "The loop condition `-1 > 0` is false, so the loop ends. The overshoot is harmless: two elements of size at most 3 cover up to 6, which is enough for 5 - while one element covers only 3.\n\nSo 2 is exactly the minimum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "capacity of 2 elements",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "6 ≥ 5 → 2 elements suffice",
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "-1", state: "found" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Pick `-3` and `-2`: the array becomes `[1,-1,1,-1,1,-3,-2]` with sum `-4`.\n\nEach loop iteration spends one element, so a gap of 10¹¹ would need billions of iterations - that is what the next approaches fix.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums + added",
              values: [1, -1, 1, -1, 1, -3, -2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "found" },
              caption: "the two added elements bring the sum to -4",
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "5",
              result: "-4",
              verdict: "match",
              verdictText: "sum + added = goal",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + gap/limit) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "ceil-float",
      name: "Ceiling with floats",
      tagline: "One division answers it: how many chunks of size limit fit in the gap, rounded up.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: ["gap = abs(sum(nums) - goal)", "return math.ceil(gap / limit)"],
      code: `import math
def min_elements(nums, limit, goal):
    gap = abs(sum(nums) - goal)
    return math.ceil(gap / limit)`,
      steps: [
        {
          title: "Start from the total",
          body:
            "Same first move: the array only matters through `sum(nums) = 1`.\n\nEverything else is a function of that one number, `goal`, and `limit`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 1, -1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "sum(nums)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Gap = 5",
          body:
            "`|1 - (-4)| = 5` - the sum must move 5 units, no matter which direction.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "gap = |sum − goal|", left: "1", op: "−", right: "(-4)", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "goal", value: "-4" },
                { name: "limit", value: "3" },
                { name: "gap", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Divide: 5 / 3 = 1.666…",
          body:
            "One element covers 3 units, so ask how many 3s fit into 5: `5 / 3 = 1.666…`.\n\nThe quotient says at least 1 element is needed, with 2 units left over.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "5", op: "/", right: "3", result: "1.666…" },
            { kind: "vars", items: [{ name: "left over", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Ceil rounds up to 2",
          body:
            "The leftover 2 still needs a second element, so round the quotient **up**: `ceil(1.666…) = 2`.\n\nFloor would give 1, which covers only 3 of the 5 units.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "ceil(5 / 3)", value: "2", state: "found" }] },
            { kind: "calc", label: "floor would give", left: "1", op: "×", right: "3", result: "3", verdict: "too-small", verdictText: "3 < 5 → not enough" },
          ],
        },
        {
          title: "Sanity-check the rounding",
          body:
            "Lower bound: one element gives at most 3 < 5. Upper bound: two elements give at most 6 ≥ 5.\n\nBoth checks hold, so the ceiling of 2 is exactly right.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "1 element", left: "1", op: "×", right: "3", result: "3", verdict: "too-small", verdictText: "3 < 5" },
            { kind: "calc", label: "2 elements", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5" },
          ],
        },
        {
          title: "Return 2",
          body:
            "The division replaces the loop entirely: one pass to sum the array, then one operation.\n\nBut `gap / limit` is a float. For enormous values its rounding could push a true k + tiny fraction down to k - and the next approach avoids floats completely.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Floats are exact enough here - but not in general",
            text: "Ceil of an inexact float can be off by one when the true quotient is extremely close to an integer. Integer arithmetic has no such failure mode.",
          },
          visual: [
            {
              kind: "array",
              label: "nums + added",
              values: [1, -1, 1, -1, 1, -3, -2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "integer-ceil",
      name: "Integer ceiling",
      tagline: "Round up with pure integer arithmetic: (gap + limit - 1) // limit.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: ["gap = abs(sum(nums) - goal)", "return (gap + limit - 1) // limit"],
      code: `def min_elements(nums, limit, goal):
    gap = abs(sum(nums) - goal)
    return (gap + limit - 1) // limit`,
      steps: [
        {
          title: "Total = 1",
          body: "The sum of the array is `1` - the only thing the elements contribute.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 1, -1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "sum(nums)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Gap = 5",
          body: "`|1 - (-4)| = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "gap = |sum − goal|", left: "1", op: "−", right: "(-4)", result: "5" },
            { kind: "vars", items: [{ name: "limit", value: "3" }, { name: "gap", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Add limit − 1 to the gap",
          body:
            "`limit - 1 = 2`, so the numerator becomes `5 + 2 = 7`.\n\nThe padding is what turns floor division into a ceiling: it is just enough to push any non-zero remainder over the next multiple.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "gap + (limit − 1)", left: "5", op: "+", right: "2", result: "7" },
            { kind: "vars", items: [{ name: "limit − 1", value: "2" }] },
          ],
        },
        {
          title: "Floor divide: 7 // 3 = 2",
          body:
            "`7 // 3 = 2` - the same answer as the float ceiling, computed with integers only.\n\nRead it as: 7 is more than 2·3 = 6, so 2 chunks of 3 are needed (and 6 covers the original 5).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "7", op: "//", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "elements", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Exact multiples stay exact",
          body:
            "Why not over-count? If the gap were `6`, the numerator is `6 + 2 = 8` and `8 // 3 = 2` - still exactly `6 / 3`.\n\nThe added 2 never pushes a multiple of 3 over the next one, because it is smaller than 3 itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "gap = 6", left: "8", op: "//", right: "3", result: "2", verdict: "match", verdictText: "same as 6 / 3 = 2" },
            { kind: "vars", items: [{ name: "gap", value: "6" }, { name: "numerator", value: "8" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "One sum pass plus two arithmetic operations: `O(n)` time, `O(1)` extra space. No loop over the gap, no floats.\n\nThis is the reference solution, just written out.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums + added",
              values: [1, -1, 1, -1, 1, -3, -2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "(5 + 3 - 1) // 3 = 2" },
          ],
        },
      ],
    },
  ],
};
