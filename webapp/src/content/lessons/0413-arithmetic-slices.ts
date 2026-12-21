import type { Lesson } from "../../lib/types";

export const arithmeticSlices: Lesson = {
  question: 413,
  statement:
    "An arithmetic slice is a contiguous subarray of length at least 3 whose consecutive differences are all equal. Given an integer array `nums`, return the number of arithmetic slices in it.",
  example: {
    input: "nums = [1, 2, 3, 4]",
    output: "3",
    explanation: "The slices are [1, 2, 3], [2, 3, 4] and [1, 2, 3, 4].",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "check-every-slice",
      name: "Check every slice",
      tagline: "Enumerate every start and end, then verify that all inner gaps match the first one.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0 .. n-3:",
        "    for j in i+2 .. n-1:",
        "        d = nums[i+1] - nums[i]",
        "        if every gap in nums[i..j] equals d:",
        "            total += 1",
        "return total",
      ],
      code: `def number_of_arithmetic_slices(nums):
    n, total = len(nums), 0
    for i in range(n - 2):
        for j in range(i + 2, n):
            d = nums[i + 1] - nums[i]
            if all(nums[k + 1] - nums[k] == d for k in range(i + 1, j)):
                total += 1
    return total`,
      steps: [
        {
          title: "Every start and end",
          body:
            "A slice is fixed by a start `i` and an end `j` with `j >= i + 2` (at least 3 elements).\n\nFor n = 4 the candidates are (0,2), (0,3) and (1,3) - three slices to verify.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "candidates", value: "3" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 0, j = 2: base gap d",
          body:
            "First compute the gap we will insist on: `d = nums[1] - nums[0] = 2 - 1 = 1`.\n\nThen every other gap inside `nums[0..2]` must equal it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "d = nums[i+1] − nums[i]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "[1, 2, 3] passes → total = 1",
          body:
            "The only inner gap is `3 - 2 = 1`, which equals d. Every gap matches, so `total += 1`.\n\nThe slice [1, 2, 3] is arithmetic.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "3 − 2", value: "1" }, { name: "equals d?", value: "yes", state: "found" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 0, j = 3: base gap d",
          body:
            "The next candidate is the whole array. Again `d = nums[1] - nums[0] = 1`.\n\nNow three gaps have to agree with it: 2−1, 3−2 and 4−3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "d = nums[i+1] − nums[i]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "[1, 2, 3, 4] passes → total = 2",
          body:
            "Gaps: `2−1 = 1`, `3−2 = 1`, `4−3 = 1`. All equal d, so the full array is arithmetic too - `total` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "gaps", value: "1, 1, 1" }, { name: "all equal d?", value: "yes", state: "found" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 3: base gap d",
          body:
            "Last candidate: `nums[1..3]`. The base gap is now `d = nums[2] - nums[1] = 3 - 2 = 1`.\n\nInner gaps to check: 3−2 and 4−3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "d = nums[i+1] − nums[i]", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "[2, 3, 4] passes → total = 3",
          body:
            "Both gaps are 1 = d, so the third candidate also counts. `total = 3`.\n\nNote that each candidate re-checks gaps it has already seen - that is the waste the next approaches remove.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For each of ~n²/2 slices we scan up to n gaps → O(n³). On n = 1000 that is up to a billion subtractions.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "found", 2: "found", 3: "found" },
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "All three candidate slices turned out to be arithmetic, so the answer is 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n³) time · O(1) space" }],
        },
      ],
    },
    {
      id: "dp-ending-here",
      name: "DP: slices ending at i",
      tagline: "If the two newest gaps agree, every slice ending at i-1 extends - plus one brand new slice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * n   # arithmetic slices ending at i",
        "total = 0",
        "for i in 2 .. n-1:",
        "    d1 = nums[i] - nums[i-1]",
        "    d2 = nums[i-1] - nums[i-2]",
        "    if d1 == d2:",
        "        dp[i] = dp[i-1] + 1",
        "        total += dp[i]",
        "return total",
      ],
      code: `def number_of_arithmetic_slices(nums):
    n = len(nums)
    dp, total = [0] * n, 0
    for i in range(2, n):
        d1 = nums[i] - nums[i - 1]
        d2 = nums[i - 1] - nums[i - 2]
        if d1 == d2:
            dp[i] = dp[i - 1] + 1
            total += dp[i]
    return total`,
      steps: [
        {
          title: "Count slices by where they end",
          body:
            "Every slice ends at some index `i`. If we know how many end at `i - 1`, the ones ending at `i` are easy: they are those slices with `nums[i]` appended - but only if the two newest gaps agree.\n\n`dp[i]` stores that count; `total` sums it over all i.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            { kind: "array", label: "dp", values: [0, 0, 0, 0], caption: "slices ending at each index - none yet" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: compute both gaps",
          body:
            "Before deciding anything, compute the two gaps around index 2: `d1 = nums[2] - nums[1] = 3 - 2 = 1` and `d2 = nums[1] - nums[0] = 2 - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "d1 = nums[2] − nums[1]", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "d2 = nums[1] − nums[0]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 == 1 → dp[2] = 1, total = 1",
          body:
            "The gaps are equal, so [1, 2, 3] is arithmetic: `dp[2] = dp[1] + 1 = 0 + 1 = 1`, and `total` grows by 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 1, 0], states: { 2: "found" } },
            {
              kind: "calc",
              label: "dp[2] = dp[1] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "d1 == d2 = 1",
            },
            { kind: "vars", items: [{ name: "total", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: compute both gaps",
          body:
            "Move the window one step right: `d1 = nums[3] - nums[2] = 4 - 3 = 1`, `d2 = nums[2] - nums[1] = 3 - 2 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "d1 = nums[3] − nums[2]", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "d2 = nums[2] − nums[1]", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "1 == 1 → dp[3] = 2, total = 3",
          body:
            "Equal again: `dp[3] = dp[2] + 1 = 1 + 1 = 2`, and `total = 1 + 2 = 3`.\n\nThose 2 slices are [2, 3, 4] (new) and [1, 2, 3, 4] (the one ending at 2, extended).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 1, 2], states: { 2: "visited", 3: "found" } },
            {
              kind: "calc",
              label: "dp[3] = dp[2] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "d1 == d2 = 1",
            },
            { kind: "vars", items: [{ name: "total", value: "1 + 2 = 3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loop ends, `total = 3`. Each index is processed once with O(1) work - the whole problem collapses to comparing two differences.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "slices by end index", entries: [{ key: "i = 2", value: "1 · [1,2,3]" }, { key: "i = 3", value: "2 · [2,3,4], [1,2,3,4]" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-run",
      name: "Running run length",
      tagline: "dp[i] is just the length of the current equal-gap streak - keep it in one variable.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = run = 0",
        "for i in 2 .. n-1:",
        "    if nums[i]-nums[i-1] == nums[i-1]-nums[i-2]:",
        "        run += 1",
        "        total += run",
        "    else:",
        "        run = 0",
        "return total",
      ],
      code: `def number_of_arithmetic_slices(nums):
    total, run = 0, 0
    for i in range(2, len(nums)):
        if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
            run += 1
            total += run
        else:
            run = 0
    return total`,
      steps: [
        {
          title: "One variable remembers the streak",
          body:
            "In the DP table, `dp[i]` only ever depends on `dp[i-1]`. So drop the table: `run` holds the streak of consecutive equal-gap triples, and each step adds `run` to `total`.\n\nWhen a gap breaks the streak, `run` resets to 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "run", value: "0" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: compare the gaps",
          body:
            "Compute both differences before deciding: `3 - 2 = 1` and `2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "nums[2] − nums[1]", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "nums[1] − nums[0]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Equal → run = 1, total = 1",
          body:
            "1 == 1, so the streak continues: `run = 0 + 1 = 1`, then `total = 0 + 1 = 1`.\n\nThe one slice is [1, 2, 3].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found" }, window: { from: 0, to: 2 } },
            {
              kind: "calc",
              label: "run = run + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "equal gaps",
            },
            { kind: "vars", items: [{ name: "run", value: "1" }, { name: "total", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: compare again",
          body: "Slide one step: `4 - 3 = 1` and `3 - 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "nums[3] − nums[2]", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "nums[2] − nums[1]", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "Equal → run = 2, total = 3",
          body:
            "`run = 1 + 1 = 2` and `total = 1 + 2 = 3`.\n\nThe streak of 2 means two slices end at index 3: [2, 3, 4] and [1, 2, 3, 4].",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "When a gap breaks",
            text: "For nums = [1, 2, 4]: 4 − 2 = 2 but 2 − 1 = 1, so the run resets to 0 and no slice is counted - the streak starts over at the next equal pair.",
          },
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 1: "found", 2: "found", 3: "found" }, window: { from: 1, to: 3 } },
            {
              kind: "calc",
              label: "run = run + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equal gaps",
            },
            { kind: "vars", items: [{ name: "run", value: "2" }, { name: "total", value: "1 + 2 = 3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "The answer is the same as the DP version, but with two integers instead of an n-element table.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
