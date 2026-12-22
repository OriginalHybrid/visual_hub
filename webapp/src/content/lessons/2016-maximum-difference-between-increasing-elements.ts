import type { Lesson } from "../../lib/types";

export const maximumDifferenceBetweenIncreasingElements: Lesson = {
  question: 2016,
  statement:
    "Given a 0-indexed integer array `nums` of size `n`, find the maximum difference `nums[j] - nums[i]` such that `0 <= i < j < n` and `nums[i] < nums[j]`. Return the maximum difference, or `-1` if no such pair exists.",
  example: {
    input: "nums = [7,1,5,4]",
    output: "4",
    explanation:
      "i = 1 (1) and j = 2 (5) give 5 - 1 = 4. Pairs starting at 7 are negative and 4 - 1 = 3 is smaller, so 4 is the maximum.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force",
      tagline: "Pin i and try every j to its right. Nothing skipped, nothing stored.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if nums[i] < nums[j]:",
        "            best = max(best, nums[j] - nums[i])",
        "return best",
      ],
      code: `def maximum_difference(nums):
    best = -1
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] < nums[j]:
                best = max(best, nums[j] - nums[i])
    return best`,
      steps: [
        {
          title: "Pin i = 0 on 7",
          body:
            "We need `i < j` with `nums[i] < nums[j]`, maximising `nums[j] - nums[i]`. Start with the most literal plan: pin `i` and try every `j` to its right.\n\nFor `n = 4` there are 4·3/2 = 6 pairs in total. `best` starts at -1, the \"no pair\" answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [7, 1, 5, 4], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 1: is 7 < 1?",
          body:
            "Compare the pinned value with its neighbour: `7 < 1` is false, so the difference is never computed and this pair is skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "7 is not smaller → skip",
            },
          ],
        },
        {
          title: "j = 2: is 7 < 5?",
          body: "Same story: `7 < 5` is false. A pair only counts when the left value is strictly smaller.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "7 is not smaller → skip",
            },
          ],
        },
        {
          title: "j = 3: is 7 < 4?",
          body: "`7 < 4` is false too. Every pair starting at 7 is rejected - `i` advances to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "out", 3: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "7 is not smaller → skip",
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 1, j = 2: is 1 < 5?",
          body:
            "Now the left value is small: `1 < 5` is true. Compute the difference: `5 - 1 = 4`, and `best` becomes 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "5 − 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "increasing pair",
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 1, j = 3: is 1 < 4?",
          body:
            "`1 < 4` is true, so compute `4 - 1 = 3`. It is a valid pair, but `3 < 4` - the maximum does not change.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "max(4, 3) = 4" }] },
          ],
        },
        {
          title: "i = 2, j = 3: is 5 < 4?",
          body: "The last pair: `5 < 4` is false. All 6 pairs have now been checked.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "5 is not smaller → skip",
            },
          ],
        },
        {
          title: "Return best = 4",
          body: "No pair beat 4, so return 4. The brute force is correct but pays for every pair: O(n²) comparisons.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "i = 1, j = 2 · O(n²) time",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-maximum",
      name: "Suffix maximum",
      tagline: "Precompute the largest value to the right of every index, then match each i with it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "suffix_max = [0] * n",
        "suffix_max[-1] = nums[-1]",
        "for i from n-2 down to 0:",
        "    suffix_max[i] = max(suffix_max[i + 1], nums[i])",
        "best = -1",
        "for i in range(n - 1):",
        "    if suffix_max[i + 1] > nums[i]:",
        "        best = max(best, suffix_max[i + 1] - nums[i])",
        "return best",
      ],
      code: `def maximum_difference(nums):
    n = len(nums)
    suffix_max = [0] * n
    suffix_max[-1] = nums[-1]
    for i in range(n - 2, -1, -1):
        suffix_max[i] = max(suffix_max[i + 1], nums[i])
    best = -1
    for i in range(n - 1):
        if suffix_max[i + 1] > nums[i]:
            best = max(best, suffix_max[i + 1] - nums[i])
    return best`,
      steps: [
        {
          title: "The best partner is the right-side max",
          body:
            "For a fixed `i`, the largest possible difference uses the largest value to its right. So precompute `suffix_max[i]` = the maximum of `nums[i:]`.\n\nThen each `i` needs only one comparison: does the best value on the right beat `nums[i]`?",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [7, 1, 5, 4] },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Fill suffix_max from the right",
          body:
            "The last cell copies `nums[-1] = 4`. Then walking left: `max(5, 4) = 5`, `max(1, 5) = 5`, `max(7, 5) = 7`.\n\n`suffix_max = [7, 5, 5, 4]` - position 0 is the maximum of the whole array.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [7, 1, 5, 4] },
            {
              kind: "array",
              label: "suffix_max",
              values: [7, 5, 5, 4],
              states: { 0: "found", 1: "active", 2: "active", 3: "active" },
              caption: "suffix_max[i] = max(nums[i:])",
            },
            { kind: "calc", label: "i = 0", left: "7", op: "max", right: "5", result: "7" },
          ],
        },
        {
          title: "i = 0: is 5 > 7?",
          body: "For `i = 0` the best partner is `suffix_max[1] = 5`. Compare `5 > 7` - false, so no pair starting at 7 can be increasing.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "suffix_max",
              values: [7, 5, 5, 4],
              states: { 1: "compare" },
              pointers: [{ name: "i+1", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "7",
              result: "False",
              verdict: "too-small",
              verdictText: "nothing on the right beats 7",
            },
          ],
        },
        {
          title: "i = 1: is 5 > 1?",
          body: "For `i = 1`, `suffix_max[2] = 5`. `5 > 1` is true, so compute the difference `5 - 1 = 4` and set `best = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "suffix_max",
              values: [7, 5, 5, 4],
              states: { 2: "compare" },
              pointers: [{ name: "i+1", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "the right side is bigger",
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 2: is 4 > 5?",
          body:
            "For `i = 2`, `suffix_max[3] = 4`. `4 > 5` is false - the only value to the right is smaller. `i = 3` has nothing right of it, so the loop stops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "suffix_max",
              values: [7, 5, 5, 4],
              states: { 3: "compare" },
              pointers: [{ name: "i+1", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "nothing on the right beats 5",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "`best` never moved below 4, so return it. This version is O(n) time but stores n extra values - when the whole suffix maximum is not needed, keep only the minimum seen so far.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "running-minimum",
      name: "Running minimum",
      tagline: "One pass: for each value, the best earlier partner is just the smallest value seen so far.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "min_so_far = nums[0]",
        "for num in nums[1:]:",
        "    if num > min_so_far:",
        "        best = max(best, num - min_so_far)",
        "    min_so_far = min(min_so_far, num)",
        "return best",
      ],
      code: `def maximum_difference(nums):
    best = -1
    min_so_far = nums[0]
    for num in nums[1:]:
        if num > min_so_far:
            best = max(best, num - min_so_far)
        min_so_far = min(min_so_far, num)
    return best`,
      steps: [
        {
          title: "Seed with the first value",
          body:
            "Scan left to right and keep the smallest value seen so far. For the current `num`, the best partner on its left is exactly that minimum.\n\nStart: `min_so_far = 7`, `best = -1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "min_so_far", value: "7", state: "new" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "num = 1: 1 − 7 = −6",
          body:
            "The difference against the running minimum is `1 - 7 = -6`. Negative means `1` is not greater than anything seen - no valid pair. `1` itself is now the smallest, so `min_so_far` drops to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "7",
              result: "−6",
              verdict: "too-small",
              verdictText: "≤ 0 → not increasing · min becomes 1",
            },
            { kind: "vars", items: [{ name: "min_so_far", value: "1", state: "new" }] },
          ],
        },
        {
          title: "num = 5: 5 − 1 = 4",
          body: "`5 - 1 = 4` is positive and beats -1, so `best = 4`. `5` is larger than the minimum, so `min_so_far` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "min", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "positive → candidate",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "num = 4: 4 − 1 = 3",
          body: "`4 - 1 = 3` is also a valid pair, but 3 is not larger than 4 - `best` stays 4. The minimum is still 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "min", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "max(4, 3) = 4" }] },
          ],
        },
        {
          title: "Why the minimum is enough",
          body:
            "For any `j`, the best `i` is the smallest value before it. If even that minimum is not smaller than `nums[j]`, no earlier value is - so the pair test is exact.\n\nThat is why one running minimum replaces the whole suffix array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 1, 5, 4],
              states: { 1: "found" },
              pointers: [
                { name: "min", index: 1, tone: "mint" },
                { name: "j", index: 3 },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "the minimum is the best partner",
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "One pass, one variable for the minimum: O(n) time, O(1) space - the expected interview solution.\n\nFor `[9, 4, 3, 2]` every value just lowers the minimum, so `best` stays -1, matching the official no-pair example.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
