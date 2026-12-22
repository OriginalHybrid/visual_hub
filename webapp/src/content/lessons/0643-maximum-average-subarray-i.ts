import type { Lesson } from "../../lib/types";

export const maximumAverageSubarrayI: Lesson = {
  question: 643,
  statement:
    "Given an integer array `nums` and an integer `k`, find a contiguous subarray of length exactly `k` with the maximum average value and return that value.",
  example: {
    input: "nums = [1,12,-5,-6,50,3], k = 4",
    output: "12.75",
    explanation: "The window [12,-5,-6,50] sums to 51 and 51 / 4 = 12.75 - the best average among all 4-length windows.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Every k-length window, summed from scratch - nothing is reused.",
      time: "O(n·k)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for i in 0..n-k:",
        "    total = 0",
        "    for j in i..i+k-1:",
        "        total += nums[j]",
        "    best = max(best, total / k)",
        "return best",
      ],
      code: `def find_max_average(nums, k):
    best = float("-inf")
    for i in range(len(nums) - k + 1):
        total = 0
        for j in range(i, i + k):
            total += nums[j]
        best = max(best, total / k)
    return best`,
      steps: [
        {
          title: "Reset the running sum",
          body:
            "The outer loop has pinned the window's left edge at `i = 0`. Before summing this window, `total` must start from 0 again - the previous window's sum is not reused here.\n\n`best` begins at `-inf`, so even a negative average will replace it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
              caption: "window [0..3] · k = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best", value: "-inf" },
              ],
            },
          ],
        },
        {
          title: "Add the window: 1 + 12 − 5 − 6",
          body:
            "The inner loop visits the four cells of the window and adds each one to `total`: `1 + 12 = 13`, `13 − 5 = 8`, `8 − 6 = 2`.\n\nSame arithmetic grouped: `(1 + 12) − (5 + 6) = 13 − 11 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1+12", op: "−", right: "5+6", result: "2" },
          ],
        },
        {
          title: "Average: 2 / 4 = 0.5",
          body:
            "Divide the window sum by `k`: `2 / 4 = 0.5`. Compare it with `best = -inf` - 0.5 is bigger, so `best` becomes 0.5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "/",
              right: "4",
              result: "0.5",
              verdict: "match",
              verdictText: "0.5 > -inf → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "i = 1: 12 − 5 − 6 + 50",
          body:
            "Slide the window one cell right and sum it again from zero: `12 − 5 − 6 + 50`. Grouped: `(12 + 50) − (5 + 6) = 62 − 11 = 51`.\n\nMuch larger than the first window - but the average is what counts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "12+50", op: "−", right: "5+6", result: "51" },
          ],
        },
        {
          title: "Average: 51 / 4 = 12.75",
          body:
            "`51 / 4 = 12.75`, and `12.75 > 0.5`, so `best` jumps to 12.75. This is already the window the example promises.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "51",
              op: "/",
              right: "4",
              result: "12.75",
              verdict: "match",
              verdictText: "12.75 > 0.5 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "12.75", state: "found" }] },
          ],
        },
        {
          title: "i = 2: −5 − 6 + 50 + 3",
          body:
            "The last window: `(50 + 3) − (5 + 6) = 53 − 11 = 42`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 5 },
            },
            { kind: "calc", left: "50+3", op: "−", right: "5+6", result: "42" },
          ],
        },
        {
          title: "Average: 42 / 4 = 10.5 → no change",
          body:
            "`42 / 4 = 10.5`, which is below `best = 12.75`. The `max` keeps the old value - the best window does not have to be the last one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 2, to: 5 },
            },
            {
              kind: "calc",
              left: "42",
              op: "/",
              right: "4",
              result: "10.5",
              verdict: "too-small",
              verdictText: "10.5 < 12.75 → keep best",
            },
            { kind: "vars", items: [{ name: "best", value: "12.75" }] },
          ],
        },
        {
          title: "Return best = 12.75",
          body:
            "All n − k + 1 windows were tried and `best` holds the largest average. Correct - but each window re-added k numbers, which is the waste the next approaches remove.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "12.75", sub: "O(n·k) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Precompute running totals so any window sum becomes one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "best = -inf",
        "for i in 0..n-k:",
        "    total = prefix[i+k] - prefix[i]",
        "    best = max(best, total / k)",
        "return best",
      ],
      code: `def find_max_average(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = float("-inf")
    for i in range(len(nums) - k + 1):
        total = prefix[i + k] - prefix[i]
        best = max(best, total / k)
    return best`,
      steps: [
        {
          title: "Build the prefix array",
          body:
            "`prefix[j]` is the sum of the first `j` numbers, so `prefix[0] = 0` and every next entry adds one element. The sum of `nums[i..i+k-1]` then equals `prefix[i+k] - prefix[i]` - one subtraction instead of a loop.\n\nWith nums = [1,12,-5,-6,50,3]: 0, 1, 13, 8, 2, 52, 55.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 13, 8, 2, 52, 55],
              caption: "prefix[j] = sum of the first j numbers",
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "i = 0: total = prefix[4] − prefix[0]",
          body:
            "For the window starting at 0, the sum is `prefix[0+4] - prefix[0] = 2 - 0 = 2`.\n\nBoth prefix cells are highlighted: the right end minus the left end covers exactly the four window numbers.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 13, 8, 2, 52, 55],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+k", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Average 2 / 4 = 0.5 → best = 0.5",
          body:
            "Divide the window sum by `k` and compare with `best = -inf`: `2 / 4 = 0.5` wins.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "/",
              right: "4",
              result: "0.5",
              verdict: "match",
              verdictText: "0.5 > -inf → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "i = 1: total = prefix[5] − prefix[1]",
          body:
            "Slide the left index: `prefix[5] - prefix[1] = 52 - 1 = 51`. Same four numbers as before, one subtraction.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 13, 8, 2, 52, 55],
              states: { 0: "muted", 1: "active", 5: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i+k", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "52", op: "−", right: "1", result: "51" },
          ],
        },
        {
          title: "Average 51 / 4 = 12.75 → new best",
          body: "`51 / 4 = 12.75 > 0.5`, so `best` becomes 12.75.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "51",
              op: "/",
              right: "4",
              result: "12.75",
              verdict: "match",
              verdictText: "12.75 > 0.5 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "12.75", state: "found" }] },
          ],
        },
        {
          title: "i = 2: total = prefix[6] − prefix[2]",
          body:
            "`prefix[6] - prefix[2] = 55 - 13 = 42` - the sum of the last window.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 13, 8, 2, 52, 55],
              states: { 1: "muted", 2: "active", 6: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+k", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "55", op: "−", right: "13", result: "42" },
          ],
        },
        {
          title: "Average 42 / 4 = 10.5 → no change",
          body:
            "`10.5 < 12.75`, so `best` keeps its value. The loop is done.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "42",
              op: "/",
              right: "4",
              result: "10.5",
              verdict: "too-small",
              verdictText: "10.5 < 12.75 → keep best",
            },
            { kind: "vars", items: [{ name: "best", value: "12.75" }] },
          ],
        },
        {
          title: "Return 12.75",
          body:
            "Every window sum cost O(1) after the O(n) preprocessing, so the whole scan is O(n) - but the prefix array costs O(n) extra memory. The sliding window will reach the same speed with O(1) space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 13, 8, 2, 52, 55],
              states: { 1: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "12.75", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Reuse the previous sum: one add and one subtract per slide.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums[:k])",
        "best = total",
        "for i in k..n-1:",
        "    total += nums[i] - nums[i-k]",
        "    best = max(best, total)",
        "return best / k",
      ],
      code: `def find_max_average(nums, k):
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best / k`,
      steps: [
        {
          title: "First window: 1 + 12 − 5 − 6 = 2",
          body:
            "Sum the first `k` numbers once to seed the window: `(1 + 12) − (5 + 6) = 13 − 11 = 2`.\n\nFrom here on the window slides one cell at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1+12", op: "−", right: "5+6", result: "2" },
          ],
        },
        {
          title: "best = total = 2",
          body:
            "With one window computed, `best` simply copies it: the largest sum found so far is 2. (We track sums, not averages - dividing by the same k at the end cannot change which window is largest.)",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 4: add 50, remove 1",
          body:
            "The window moves from [0..3] to [1..4]. Instead of re-adding four numbers, reuse the old sum: add the entering `nums[4] = 50` and subtract the leaving `nums[0] = 1`.\n\n`2 + 50 − 1 = 51`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4, tone: "mint" }],
              window: { from: 1, to: 4 },
              connectors: [{ from: 0, to: 4, label: "−1 +50", tone: "amber" }],
            },
            { kind: "calc", left: "2 + 50", op: "−", right: "1", result: "51" },
          ],
        },
        {
          title: "best = max(2, 51) = 51",
          body: "The new window sum beats the old best, so `best` becomes 51.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 1, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "51", state: "found" }] },
          ],
        },
        {
          title: "i = 5: add 3, remove 12",
          body:
            "Slide again: enter `nums[5] = 3`, leave `nums[1] = 12`. `51 + 3 − 12 = 42`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5, tone: "mint" }],
              window: { from: 2, to: 5 },
              connectors: [{ from: 1, to: 5, label: "−12 +3", tone: "amber" }],
            },
            { kind: "calc", left: "51 + 3", op: "−", right: "12", result: "42" },
          ],
        },
        {
          title: "best = max(51, 42) = 51",
          body:
            "`42 < 51`, so the best sum stays 51. The loop has no more windows - the maximum average is one division away.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "total", value: "42" }, { name: "best", value: "51" }] },
          ],
        },
        {
          title: "Return 51 / 4 = 12.75",
          body:
            "Each slide touches exactly two numbers, so the scan is O(n) with O(1) extra space - the optimal solution.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "51",
              op: "/",
              right: "4",
              result: "12.75",
              verdict: "match",
              verdictText: "the maximum average",
            },
            { kind: "answer", label: "return", value: "12.75", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
