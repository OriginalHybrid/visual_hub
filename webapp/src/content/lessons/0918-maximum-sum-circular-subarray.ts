import type { Lesson } from "../../lib/types";

export const maximumSumCircularSubarray: Lesson = {
  question: 918,
  statement:
    "Given a circular integer array `nums`, return the maximum possible sum of a non-empty subarray of `nums`. A subarray may wrap around the end of the array back to its beginning, but it may not use any element twice.",
  example: {
    input: "nums = [1,-2,3,-2]",
    output: "3",
    explanation: "The best subarray is [3] with sum 3. The wrapping alternatives only reach 2: [3,-2,1] and [1,-2,3].",
  },
  tags: ["Array", "Dynamic Programming", "Kadane"],
  approaches: [
    {
      id: "try-every-window",
      name: "Try every window",
      tagline: "Every circular subarray is a start plus a length - enumerate them all with modulo indexing.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for start in range(n):",
        "    total = 0",
        "    for length in range(1, n + 1):",
        "        total += nums[(start + length - 1) % n]",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def max_subarray_sum_circular(nums):
    n = len(nums)
    best = -float("inf")
    for start in range(n):
        total = 0
        for length in range(1, n + 1):
            total += nums[(start + length - 1) % n]
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "A window is a start plus a length",
          body:
            "On a circle there are only `n` possible starts, and from each start at most `n` lengths before the window has covered everything. That is every circular subarray there is.\n\nWe grow one window at a time: each new length adds the next element `nums[(start + length - 1) % n]`. The modulo makes index `n` wrap back to 0, so the window continues past the end.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              pointers: [{ name: "start", index: 0 }],
              caption: "a window is nums[start], nums[start+1], ... taken modulo n",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "best", value: "−∞" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "start 0, length 1: 0 + 1 = 1",
          body:
            "The first window is just `[1]`. `total` starts at 0, so `total = 0 + 1 = 1`.\n\nNow compare: `best = max(−∞, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "length 2: 1 + (−2) = −1",
          body:
            "Grow the same window by one: `total = 1 + (−2) = −1`.\n\n`max(best, total) = max(1, −1) = 1`, so `best` stays 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "(−2)", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "−1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "length 3: −1 + 3 = 2",
          body:
            "`total = −1 + 3 = 2`, and `max(1, 2) = 2` - a new best. This window `[1, −2, 3]` is the best non-wrapping subarray.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "−1", op: "+", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "length 4: 2 + (−2) = 0",
          body:
            "The full array sums to 0, so `best` stays 2. Every window starting at 0 has been checked.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "2", op: "+", right: "(−2)", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "start 2 finds the real winner: 3",
          body:
            "The start moves forward and `total` resets to 0 each time. Windows from start 1 all stayed below 2.\n\nAt `start = 2` the length-1 window is `[3]`: `total = 0 + 3 = 3`, and `max(2, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
              pointers: [{ name: "start", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A wrapping window: start 3, length 2",
          body:
            "From `start = 3` the length-2 window is `[−2, 1]` - it wraps past the end. The modulo gives indices 3 and 0: `total = −2 + 1 = −1`.\n\nEvery remaining window is checked the same way, and none beats 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "active", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
              connectors: [{ from: 3, to: 0, label: "mod n", tone: "amber" }],
            },
            { kind: "calc", left: "−2", op: "+", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All 4 starts times at most 4 lengths are done. The maximum circular subarray sum is 3, from the single element `[3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "subarray [3]" },
          ],
        },
      ],
    },
    {
      id: "kadane-both",
      name: "Kadane + total",
      tagline: "Best circular sum is either the best plain subarray, or total minus the worst middle block.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "best_max, cur_max = -inf, 0     # Kadane for the maximum",
        "best_min, cur_min =  inf, 0     # Kadane for the minimum",
        "for num in nums:",
        "    cur_max = max(cur_max + num, num)",
        "    best_max = max(best_max, cur_max)",
        "    cur_min = min(cur_min + num, num)",
        "    best_min = min(best_min, cur_min)",
        "    total += num",
        "if best_max < 0:               # all negative: wrapped sum would be 0",
        "    return best_max",
        "return max(best_max, total - best_min)",
      ],
      code: `def max_subarray_sum_circular(nums):
    total = 0
    best_max, cur_max = -float("inf"), 0
    best_min, cur_min = float("inf"), 0
    for num in nums:
        cur_max = max(cur_max + num, num)
        best_max = max(best_max, cur_max)
        cur_min = min(cur_min + num, num)
        best_min = min(best_min, cur_min)
        total += num
    if best_max < 0:
        return best_max
    return max(best_max, total - best_min)`,
      steps: [
        {
          title: "Two cases: plain or wrapped",
          body:
            "Any circular subarray either **does not wrap** - an ordinary subarray - or it **wraps**, covering a suffix and a prefix. In the wrapped case, the elements it leaves out form one contiguous middle block, so `wrapped = total − (middle block)`.\n\nMaximising the wrapped sum therefore means **minimising** that middle block. So one pass runs Kadane twice: once for the maximum subarray, once for the minimum.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, -2, 3, -2] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best_max", value: "−∞" },
                { name: "cur_max", value: "0" },
                { name: "best_min", value: "∞" },
                { name: "cur_min", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 1: extend or restart?",
          body:
            "Element by element now. For `num = 1` the candidate extensions are `cur_max + num = 0 + 1 = 1` and `cur_min + num = 0 + 1 = 1`.\n\nBoth happen to equal `num` itself, so the choice is a tie - but the extensions are always computed first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", label: "cur_max + num", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "cur_min + num", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "0" },
                { name: "cur_min", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 1: update the four trackers",
          body:
            "Decide: `cur_max = max(1, 1) = 1` and `cur_min = min(1, 1) = 1`. Then fold into the bests: `best_max = max(−∞, 1) = 1`, `best_min = min(∞, 1) = 1`, and `total = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "1" },
                { name: "best_max", value: "1" },
                { name: "cur_min", value: "1" },
                { name: "best_min", value: "1" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = −2: extend 1 by −2",
          body:
            "`cur_max + num = 1 + (−2) = −1` and `cur_min + num = 1 + (−2) = −1`.\n\nEach is compared with `num = −2` before choosing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", label: "cur_max + num", left: "1", op: "+", right: "(−2)", result: "−1" },
            { kind: "calc", label: "cur_min + num", left: "1", op: "+", right: "(−2)", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "1" },
                { name: "cur_min", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = −2: max keeps −1, min drops to −2",
          body:
            "`cur_max = max(−1, −2) = −1` - carrying the running sum is still better. But `cur_min = min(−1, −2) = −2`: the single element −2 is the smaller ending-here sum.\n\nThen `best_max = max(1, −1) = 1`, `best_min = min(1, −2) = −2`, and `total = 1 + (−2) = −1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "−1" },
                { name: "best_max", value: "1" },
                { name: "cur_min", value: "−2" },
                { name: "best_min", value: "−2" },
                { name: "total", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "num = 3: extend −1 by 3",
          body:
            "`cur_max + num = −1 + 3 = 2` and `cur_min + num = −2 + 3 = 1`. Computed - now compare each with `num = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", label: "cur_max + num", left: "−1", op: "+", right: "3", result: "2" },
            { kind: "calc", label: "cur_min + num", left: "−2", op: "+", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "−1" },
                { name: "cur_min", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "num = 3: the max restarts at 3",
          body:
            "`cur_max = max(2, 3) = 3` - 3 alone beats carrying −1 forward, so the best subarray restarts here. Then `best_max = max(1, 3) = 3`.\n\nOn the min side `cur_min = min(1, 3) = 1`, `best_min = min(−2, 1) = −2` stays, and `total = −1 + 3 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "3" },
                { name: "best_max", value: "3" },
                { name: "cur_min", value: "1" },
                { name: "best_min", value: "−2" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "num = −2: extend 3 by −2",
          body:
            "`cur_max + num = 3 + (−2) = 1` and `cur_min + num = 1 + (−2) = −1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", label: "cur_max + num", left: "3", op: "+", right: "(−2)", result: "1" },
            { kind: "calc", label: "cur_min + num", left: "1", op: "+", right: "(−2)", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "3" },
                { name: "cur_min", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = −2: final trackers",
          body:
            "`cur_max = max(1, −2) = 1` and `best_max = max(3, 1) = 3`. `cur_min = min(−1, −2) = −2` and `best_min = min(−2, −2) = −2`. Finally `total = 2 + (−2) = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "1" },
                { name: "best_max", value: "3" },
                { name: "cur_min", value: "−2" },
                { name: "best_min", value: "−2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Wrapped candidate: total − best_min",
          body:
            "The best wrapped subarray is everything except the minimum block: `total − best_min = 0 − (−2) = 2`. Geometrically that is `[3, −2, 1]` - drop the −2 at index 1 and wrap around.\n\n`2 < best_max = 3`, so the plain subarray wins.",
          pseudoLine: 12,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "The all-negative guard",
            text: "If every number is negative, best_max < 0 and total − best_min would be 0 - the empty subarray. The guard `if best_max < 0: return best_max` catches exactly that case.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "active", 1: "out", 2: "active", 3: "active" },
              connectors: [{ from: 3, to: 0, label: "wrap", tone: "amber" }],
              caption: "remove the minimum block at index 1 → [3, -2, 1]",
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "(−2)",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best_max 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best_max", value: "3" },
                { name: "wrapped", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return max(3, 2) = 3",
          body:
            "Neither candidate beats `[3]`, so the answer is 3. One pass over the array, O(1) extra space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, 3, -2],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
