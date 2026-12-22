import type { Lesson } from "../../lib/types";

export const minimizeMaximumPairSumInArray: Lesson = {
  question: 1877,
  statement:
    "You are given an array `nums` of even length `n`. Pair up all the elements into `n / 2` pairs. The **pair sum** of a pair `(a, b)` is `a + b`, and the **maximum pair sum** is the largest pair sum among the pairs. Return the smallest possible maximum pair sum.",
  example: {
    input: "nums = [3, 5, 2, 3]",
    output: "7",
    explanation: "Pair (2, 5) and (3, 3): the pair sums are 7 and 6, so the maximum pair sum is 7.",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every pairing",
      tagline: "A pairing is a permutation read two cells at a time - test them all.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = inf",
        "for perm in permutations(nums):",
        "    worst = 0",
        "    for i = 0, 2, 4, ...:",
        "        worst = max(worst, perm[i] + perm[i+1])",
        "    best = min(best, worst)",
        "return best",
      ],
      code: `from itertools import permutations

def min_pair_sum(nums):
    best = float("inf")
    for perm in permutations(nums):
        worst = 0
        for i in range(0, len(perm), 2):
            worst = max(worst, perm[i] + perm[i + 1])
        best = min(best, worst)
    return best`,
      steps: [
        {
          title: "A pairing is just an order",
          body:
            "Every way to split `nums` into pairs shows up as adjacent pairs in some permutation. With `n = 4` each ordering contains two pairs, and there are `4! = 24` orderings to check.\n\nWe try each ordering, measure its largest pair sum, and keep the smallest one seen.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 5, 2, 3],
              connectors: [
                { from: 0, to: 1, label: "pair", tone: "accent" },
                { from: 2, to: 3, label: "pair", tone: "mint" },
              ],
              caption: "adjacent cells form the pairs",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs", value: "2" },
                { name: "best", value: "inf" },
              ],
            },
          ],
        },
        {
          title: "First pair: 3 + 5",
          body:
            "`i = 0` grabs `perm[0]` and `perm[1]` and adds them: `3 + 5 = 8`.\n\n`worst = max(0, 8) = 8` - the largest pair sum in this ordering so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 5, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "3 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            { kind: "vars", items: [{ name: "worst", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Second pair: 2 + 3",
          body:
            "`i` jumps to 2, pairing the last two cells: `2 + 3 = 5`.\n\n`max(8, 5) = 8`, so the worst pair sum of this ordering stays 8.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 5, 2, 3],
              states: { 0: "found", 1: "found", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+1", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < 8 → worst unchanged",
            },
            { kind: "vars", items: [{ name: "worst", value: "8" }] },
          ],
        },
        {
          title: "best = 8",
          body:
            "This ordering's maximum pair sum is 8, so `best = min(inf, 8) = 8`.\n\nThe next ordering can only improve on this by having an even smaller worst pair.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 5, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "worst", value: "8" },
                { name: "best", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next ordering: 2 5 3 3",
          body:
            "Take `perm = [2, 5, 3, 3]`. Its first pair is `2 + 5 = 7`, so `worst = 7` - already smaller than 8.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 5, 3, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            { kind: "vars", items: [{ name: "worst", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Second pair: 3 + 3",
          body:
            "The remaining pair is `3 + 3 = 6`. `max(7, 6) = 7`, so this ordering's worst pair sum is 7.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 5, 3, 3],
              states: { 0: "found", 1: "found", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+1", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "3 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < 7 → worst unchanged",
            },
            { kind: "vars", items: [{ name: "worst", value: "7" }] },
          ],
        },
        {
          title: "best drops to 7",
          body:
            "`best = min(8, 7) = 7`.\n\nNo ordering can do better: 5 must pair with something at least 2, so some pair sum is always at least `5 + 2 = 7`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 5, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "worst", value: "7" },
                { name: "best", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the best",
          body:
            "After all 24 orderings the smallest maximum pair sum is 7, achieved by the pairs `(2, 5)` and `(3, 3)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "winning pairs",
              values: [2, 5, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "2 + 5 = 7", tone: "mint" },
                { from: 2, to: 3, label: "3 + 3 = 6", tone: "mint" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "7",
              sub: "smallest possible maximum pair sum",
            },
          ],
        },
      ],
    },
    {
      id: "sort-pair-ends",
      name: "Sort + pair the ends",
      tagline: "Sort once, then always pair the smallest remaining value with the largest.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "worst = 0",
        "for i in range(n // 2):",
        "    pair = nums[i] + nums[n - 1 - i]",
        "    worst = max(worst, pair)",
        "return worst",
      ],
      code: `def min_pair_sum(nums):
    nums.sort()
    worst = 0
    n = len(nums)
    for i in range(n // 2):
        pair = nums[i] + nums[n - 1 - i]
        worst = max(worst, pair)
    return worst`,
      steps: [
        {
          title: "Sort first",
          body:
            "Sorting turns the array into a lineup: `[3, 5, 2, 3]` becomes `[2, 3, 3, 5]`.\n\nNow the two ends are the smallest and the largest value - exactly the two numbers whose sum we want to control.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (before)",
              values: [3, 5, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3, 5],
            },
          ],
        },
        {
          title: "Pointers at both ends",
          body:
            "`i = 0` points at the smallest value and `n - 1 - i = 3` at the largest.\n\n`worst` starts at 0, ready to record the biggest pair sum we meet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [2, 3, 3, 5],
              pointers: [
                { name: "i", index: 0 },
                { name: "n-1-i", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "i", value: "0" },
                { name: "worst", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair the ends: 2 + 5",
          body:
            "Add the two cells the pointers sit on: `nums[0] + nums[3] = 2 + 5 = 7`.\n\nNothing else happens yet - we just compute the sum.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [2, 3, 3, 5],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "n-1-i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "2 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "worst = 7",
          body:
            "`worst = max(0, 7) = 7`. This is the first pair, so it sets the bar: this pairing's maximum can never be below 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "pair", value: "7" },
                { name: "worst", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next pair: 3 + 3",
          body:
            "Move both pointers inward: `i = 1`, so the pair is `nums[1] + nums[2] = 3 + 3 = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [2, 3, 3, 5],
              states: { 0: "out", 1: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "n-1-i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "worst stays 7",
          body:
            "`max(7, 6) = 7`. The second pair is smaller, so the maximum pair sum is still 7 - and all pairs have been used.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: [2, 3, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "6" },
                { name: "worst", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Why the ends must pair",
          body:
            "Suppose 2 paired with 3 and the other 3 paired with 5: the sums would be 5 and 8 - a maximum of 8, worse than 7.\n\nFor `a <= b <= c <= d`, any pairing that is not `(a, d), (b, c)` can be swapped into it without increasing the maximum. So pairing smallest with largest is never wrong.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Exchange argument",
            text:
              "If a is paired with y and d with x, re-pair as (a, d) and (x, y). Then a + d <= x + d and x + y <= x + d, so the maximum pair sum cannot grow.",
          },
          visual: [
            {
              kind: "array",
              label: "the worse pairing",
              values: [2, 3, 3, 5],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 1, label: "2 + 3", tone: "muted" },
                { from: 2, to: 3, label: "3 + 5", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > 7 · the ends pairing wins",
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "Every value has been paired and `worst = 7` is the minimized maximum pair sum.\n\nSorting dominates the runtime: `O(n log n)` time and `O(1)` extra space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "7",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
