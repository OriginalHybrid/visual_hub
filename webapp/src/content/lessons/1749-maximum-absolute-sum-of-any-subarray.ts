import type { Lesson } from "../../lib/types";

export const maximumAbsoluteSumOfAnySubarray: Lesson = {
  question: 1749,
  statement:
    "Given an integer array `nums`, return the maximum absolute sum of any (possibly empty) subarray of `nums`. The absolute sum of a subarray is the absolute value of the sum of its elements.",
  example: {
    input: "nums = [1, -3, 2, 3, -4]",
    output: "5",
    explanation: "The subarray [2, 3] sums to 5 - no other subarray has a larger absolute sum.",
  },
  tags: ["Array", "Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "All subarrays",
      tagline: "For every start, extend the end and keep the largest absolute running total.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for start in range(n):",
        "    total = 0",
        "    for end in range(start, n):",
        "        total += nums[end]",
        "        best = max(best, abs(total))",
        "return best",
      ],
      code: `def max_absolute_sum(nums):
    best = 0
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            best = max(best, abs(total))
    return best`,
      steps: [
        {
          title: "Fix a start, grow the end",
          body:
            "Every subarray is a pair `start ≤ end`. For one fixed start we extend the end one cell at a time, adding `nums[end]` to a running `total`.\n\n`best` starts at 0 - the empty subarray already guarantees a sum of 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "First window [1] → best 1",
          body:
            "The first end is the start itself, so the window is just the cell 1. Compute `0 + 1 = 1`, then `|1| = 1` beats `best = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "|1| = 1 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "Extend: 1 + (−3) = −2",
          body:
            "The next end adds −3: `1 + (−3) = −2`. Its absolute value is 2 - a very negative window is just as interesting as a positive one, so `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "−3",
              result: "−2",
              verdict: "match",
              verdictText: "|−2| = 2 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }, { name: "total", value: "−2" }] },
          ],
        },
        {
          title: "Extend: −2 + 2 = 0",
          body:
            "Adding 2 cancels the debt: `−2 + 2 = 0`. `|0| = 0` does not beat 2, so `best` stays 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "−2",
              op: "+",
              right: "2",
              result: "0",
              verdict: "too-small",
              verdictText: "|0| = 0 < best 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Extend: 0 + 3 = 3",
          body:
            "Adding 3 gives `0 + 3 = 3`. Now `|3| = 3` beats 2, so `best` grows to 3.\n\nOne more element, −4, gives total −1 - absolute value 1, no improvement.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "|3| = 3 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "start = 1: totals restart",
          body:
            "Move the start to index 1 and reset `total = 0`. The sweep over the rest gives totals `−3, −1, 2, −2`; the largest absolute value is 3 (the single −3), which only ties `best`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 4 },
              caption: "totals from start 1: −3 −1 2 −2",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "start = 2: 2 + 3 = 5",
          body:
            "Starting at index 2, the window `[2]` gives total 2, and extending by 3 gives `2 + 3 = 5`. That beats 3 - and it is the subarray `[2, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active", 4: "muted" },
              pointers: [
                { name: "start", index: 2 },
                { name: "end", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "|5| = 5 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }, { name: "total", value: "5" }] },
          ],
        },
        {
          title: "No subarray beats 5",
          body:
            "The last start (index 4) only sees −4, absolute value 4. Every subarray has now been checked.\n\nThe maximum absolute sum is 5, from `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted" },
              window: { from: 2, to: 3 },
            },
            { kind: "answer", label: "return", value: "5", sub: "the absolute sum of [2, 3]" },
          ],
        },
      ],
    },
    {
      id: "kadane-max-min",
      name: "Kadane for max and min",
      tagline: "Track the best and worst running sum at once - the answer is the larger of max sum and |min sum|.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cur_max = best_max = 0",
        "cur_min = best_min = 0",
        "for x in nums:",
        "    cur_max = max(x, cur_max + x)",
        "    best_max = max(best_max, cur_max)",
        "    cur_min = min(x, cur_min + x)",
        "    best_min = min(best_min, cur_min)",
        "return max(best_max, -best_min)",
      ],
      code: `def max_absolute_sum(nums):
    cur_max = best_max = 0
    cur_min = best_min = 0
    for x in nums:
        cur_max = max(x, cur_max + x)
        best_max = max(best_max, cur_max)
        cur_min = min(x, cur_min + x)
        best_min = min(best_min, cur_min)
    return max(best_max, -best_min)`,
      steps: [
        {
          title: "Two Kadane scans at once",
          body:
            "A subarray with sum −7 has absolute sum 7, so we cannot only chase the maximum - we need the most extreme sum in both directions.\n\nKadane's rule “extend or start fresh” runs for the maximum and the minimum in the same pass. All four counters start at 0, the empty subarray.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, -3, 2, 3, -4] },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "0" },
                { name: "best_max", value: "0" },
                { name: "cur_min", value: "0" },
                { name: "best_min", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: both sums become 1",
          body:
            "Extend both running sums: `0 + 1 = 1`. The max side keeps `max(1, 1) = 1`, the min side keeps `min(1, 1) = 1`.\n\n`best_max = 1`; `best_min` stays 0 because the empty subarray is still the smallest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "1" },
                { name: "best_max", value: "1", state: "found" },
                { name: "cur_min", value: "1" },
                { name: "best_min", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = −3: min drops to −3",
          body:
            "`1 + (−3) = −2`. The max side takes `max(−3, −2) = −2` - worse than its record 1. The min side takes `min(−3, −2) = −3`, a new record.\n\nThat −3 is the subarray `[−3]`, absolute sum 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "−3", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "−2" },
                { name: "best_max", value: "1" },
                { name: "cur_min", value: "−3", state: "found" },
                { name: "best_min", value: "−3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2: a fresh start wins",
          body:
            "`−2 + 2 = 0`, but starting over at 2 is better: `max(2, 0) = 2`. So `best_max = 2`.\n\nOn the min side `min(2, −1) = −1`, no threat to −3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "−2", op: "+", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "max(2, 0) = 2", state: "found" },
                { name: "best_max", value: "2", state: "found" },
                { name: "cur_min", value: "−1" },
                { name: "best_min", value: "−3" },
              ],
            },
          ],
        },
        {
          title: "x = 3: 2 + 3 = 5",
          body:
            "Extending is clearly better now: `2 + 3 = 5`, and `max(3, 5) = 5`. This running max is exactly the subarray `[2, 3]`.\n\n`best_max = 5`. The min side gets `min(3, 2) = 2`, still far from −3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "active", 4: "muted" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "new best_max 5",
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "5" },
                { name: "best_max", value: "5", state: "found" },
                { name: "cur_min", value: "2" },
                { name: "best_min", value: "−3" },
              ],
            },
          ],
        },
        {
          title: "x = −4: records hold",
          body:
            "`5 + (−4) = 1` and `2 + (−4) = −2`. Neither beats `best_max = 5` nor `best_min = −3`.\n\nThe sweep is over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "5", op: "+", right: "−4", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "1" },
                { name: "best_max", value: "5" },
                { name: "cur_min", value: "−2" },
                { name: "best_min", value: "−3" },
              ],
            },
          ],
        },
        {
          title: "Answer: max(5, 3) = 5",
          body:
            "The largest subarray sum is 5; the most negative is −3, whose absolute value is 3. `max(5, 3) = 5`.\n\nEach element was touched once - O(n) time with four counters, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "best_max", value: "5" },
                { name: "best_min", value: "−3" },
                { name: "−best_min", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-min-max",
      name: "Prefix sums: farthest pair",
      tagline: "Every subarray sum is a difference of two prefix sums - the widest spread between a low and a high prefix is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prefix = 0",
        "min_prefix = max_prefix = 0",
        "for x in nums:",
        "    prefix += x",
        "    max_prefix = max(max_prefix, prefix)",
        "    min_prefix = min(min_prefix, prefix)",
        "return max_prefix - min_prefix",
      ],
      code: `def max_absolute_sum(nums):
    prefix = 0
    min_prefix = max_prefix = 0
    for x in nums:
        prefix += x
        max_prefix = max(max_prefix, prefix)
        min_prefix = min(min_prefix, prefix)
    return max_prefix - min_prefix`,
      steps: [
        {
          title: "Why prefix sums?",
          body:
            "Let `P[k]` be the sum of the first k elements. Then the subarray `nums[i..j]` sums to `P[j+1] - P[i]`. Maximizing the absolute value over all subarrays is the same as finding the **widest spread** between any two prefix sums.\n\nStart with `P[0] = 0`, and both extremes at 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, -3, 2, 3, -4] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0" },
                { name: "max_prefix", value: "0" },
                { name: "min_prefix", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1 → prefix 1",
          body:
            "Add the element to the running prefix: `0 + 1 = 1`. That is higher than every prefix seen, so `max_prefix = 1`.\n\n`min_prefix` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "1" },
                { name: "max_prefix", value: "1", state: "found" },
                { name: "min_prefix", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = −3 → prefix −2",
          body:
            "`1 + (−3) = −2`. This is the lowest prefix so far: `min_prefix = −2`. The maximum stays 1.\n\nRemember: a subarray sum is a difference of two prefixes, so this −2 will later become the left edge of the best subarray.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "−3", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "−2" },
                { name: "max_prefix", value: "1" },
                { name: "min_prefix", value: "−2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → prefix 0",
          body:
            "`−2 + 2 = 0`. Neither extreme changes - 0 sits between −2 and 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "−2", op: "+", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0" },
                { name: "max_prefix", value: "1" },
                { name: "min_prefix", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → prefix 3 (new max)",
          body:
            "`0 + 3 = 3`, the highest prefix yet: `max_prefix = 3`.\n\nThe spread against the lowest prefix is `3 - (−2) = 5` - the subarray `[2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "active", 4: "muted" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "new max_prefix" },
            {
              kind: "calc",
              label: "spread",
              left: "3",
              op: "−",
              right: "−2",
              result: "5",
              verdict: "match",
              verdictText: "the best spread",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "3" },
                { name: "max_prefix", value: "3", state: "found" },
                { name: "min_prefix", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "x = −4 → prefix −1",
          body:
            "`3 + (−4) = −1`. Still above −2, so both extremes hold: `max_prefix = 3`, `min_prefix = −2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "3", op: "+", right: "−4", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "−1" },
                { name: "max_prefix", value: "3" },
                { name: "min_prefix", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "Return max_prefix − min_prefix",
          body:
            "`3 - (−2) = 5`. The widest spread between any two prefix sums is exactly the maximum absolute subarray sum.\n\nWhy absolute? The difference can be read in either direction - a negative subarray sum is just the spread measured from high to low.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -3, 2, 3, -4],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "−2",
              result: "5",
              verdict: "match",
              verdictText: "widest prefix spread",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
