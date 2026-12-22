import type { Lesson } from "../../lib/types";

export const minimumSkipsToArriveOnTime: Lesson = {
  question: 1883,
  statement:
    "You drive the roads in `dist` at `speed` km/h, starting at hour 0, and must reach the meeting within `hoursBefore` hours. After every road except the last you rest until the next whole hour - but you may skip a rest. Return the minimum number of rests you must skip to arrive on time, or `-1` if even skipping every rest is not enough.",
  example: {
    input: "dist = [1, 3, 2], speed = 4, hoursBefore = 2",
    output: "1",
    explanation:
      "No skips: 0.25 h → rest to 1 h, 1.75 h → rest to 2 h, then 2.5 h - too late. Skipping the first rest keeps you at 0.25 h, the second road ends at exactly 1 h, and the last road finishes at 1.5 h ≤ 2 h.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force over skip masks",
      tagline: "Try every combination of rests to skip, simulate the trip, keep the cheapest one that arrives on time.",
      time: "O(n · 2ⁿ)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for mask in range(1 << (n - 1)):      # one bit per rest",
        "    t = 0",
        "    for i, d in enumerate(dist):",
        "        t += d / speed",
        "        if i < n - 1 and not bit i of mask:",
        "            t = ceil(t)               # take the rest",
        "    if t <= hours_before:",
        "        skips = popcount(mask)",
        "        if best == -1 or skips < best:",
        "            best = skips",
        "return best",
      ],
      code: `import math
def min_skips(dist, speed, hours_before):
    n = len(dist)
    best = -1
    for mask in range(1 << max(n - 1, 0)):
        t = 0.0
        for i, d in enumerate(dist):
            t += d / speed
            if i < n - 1 and not (mask >> i) & 1:
                t = math.ceil(t - 1e-9)
        if t <= hours_before + 1e-9:
            skips = bin(mask).count("1")
            if best == -1 or skips < best:
                best = skips
    return best`,
      steps: [
        {
          title: "Every rest is a switch",
          body:
            "With `n = 3` roads there are `n - 1 = 2` rests, and each can be taken or skipped - only `2² = 4` combinations. A mask encodes one combination: bit `i` set means “skip the rest after road `i`”.\n\nFor each mask we simulate the trip and keep the smallest skip count that arrives by hour 2. First, convert the roads to hours: `1/4`, `3/4` and `2/4`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dist (km)",
              values: [1, 3, 2],
            },
            {
              kind: "array",
              label: "hours = dist ÷ speed",
              values: [0.25, 0.75, 0.5],
              caption: "the same roads, measured in hours at speed 4",
            },
            {
              kind: "vars",
              items: [
                { name: "speed", value: "4" },
                { name: "hoursBefore", value: "2" },
                { name: "masks", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Mask 0 · rest after every road",
          body:
            "Road 1 ends at `0.25` h, so we wait until hour 1. Road 2 ends at `1.75` h, so we wait until hour 2. The last road has no rest: `2 + 0.5 = 2.5` h.\n\n`2.5 > 2` - this mask misses the meeting.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [0.25, 0.75, 0.5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "rest 1", value: "taken" },
                { name: "rest 2", value: "taken" },
                { name: "t", value: "2.5 h" },
              ],
            },
            { kind: "calc", left: "0.25", op: "+", right: "0.75", result: "1" },
            { kind: "calc", left: "1 + 0.75", op: "→", right: "ceil", result: "2" },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "0.5",
              result: "2.5",
              verdict: "too-big",
              verdictText: "2.5 h > 2 h",
            },
          ],
        },
        {
          title: "Mask 1 · skip the first rest",
          body:
            "Bit 0 is set, so no wait after road 1: `0.25 + 0.75 = 1` h. Road 2 still gets its rest, but the clock is already whole, so rounding changes nothing. Last road: `1 + 0.5 = 1.5` h.\n\n`1.5 ≤ 2` - on time with 1 skip, so `best = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [0.25, 0.75, 0.5],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "rest 1", value: "skipped", state: "muted" },
                { name: "rest 2", value: "taken" },
                { name: "t", value: "1.5 h" },
                { name: "best", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "0.25", op: "+", right: "0.75", result: "1" },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0.5",
              result: "1.5",
              verdict: "match",
              verdictText: "1.5 h ≤ 2 h",
            },
          ],
        },
        {
          title: "Mask 2 · skip only the second rest",
          body:
            "Bit 0 is clear, so road 1 still ends with a wait to hour 1. Bit 1 is set, so no wait after road 2: `1 + 0.75 = 1.75` h. Last road: `1.75 + 0.5 = 2.25` h.\n\n`2.25 > 2` - rejected, even though one rest was skipped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [0.25, 0.75, 0.5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "rest 1", value: "taken" },
                { name: "rest 2", value: "skipped", state: "muted" },
                { name: "t", value: "2.25 h" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0.75", result: "1.75" },
            {
              kind: "calc",
              left: "1.75",
              op: "+",
              right: "0.5",
              result: "2.25",
              verdict: "too-big",
              verdictText: "2.25 h > 2 h",
            },
          ],
        },
        {
          title: "Mask 3 · skip both rests",
          body:
            "Skipping everything gives `0.25 + 0.75 + 0.5 = 1.5` h - on time. But it uses 2 skips while mask 1 already arrived with 1, so the minimum does not change.\n\n`best` stays `1`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [0.25, 0.75, 0.5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "skips", value: "2" },
                { name: "best", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0.5",
              result: "1.5",
              verdict: "match",
              verdictText: "on time, but 2 skips > best 1",
            },
          ],
        },
        {
          title: "Answer: 1",
          body:
            "All 4 masks were simulated; the fewest skips that still arrives by hour 2 is 1.\n\nThe work is `2^(n-1)` masks × `n` roads, so this only scales to tiny inputs - the DP approach fixes that.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [0.25, 0.75, 0.5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "skip one rest · arrive at 1.5 h",
            },
          ],
        },
      ],
    },
    {
      id: "dp-on-skips",
      name: "DP on skips",
      tagline: "Sweep the roads once, keeping the best time for every possible number of skipped rests.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * n                      # dp[j]: best time*speed with at most j skips",
        "for i, d in enumerate(dist):",
        "    for j from n-1 down to 0:      # backwards: dp[j-1] is still last round's",
        "        dp[j] += d",
        "        if i < n - 1:             # rest after this road",
        "            dp[j] = ceil(dp[j] / speed) * speed",
        "        if j > 0:                 # or skip this rest",
        "            dp[j] = min(dp[j], dp[j-1] + d)",
        "limit = hours_before * speed",
        "for j in 0 .. n-1:",
        "    if dp[j] <= limit: return j",
        "return -1",
      ],
      code: `def min_skips(dist, speed, hours_before):
    n = len(dist)
    dp = [0] * n                      # dp[j]: best time*speed with at most j skips
    for i, d in enumerate(dist):
        for j in range(n - 1, -1, -1):
            dp[j] += d
            if i < n - 1:             # not the last road: rest
                dp[j] = -(-dp[j] // speed) * speed
            if j > 0:                 # or skip the rest
                dp[j] = min(dp[j], dp[j - 1] + d)
    limit = hours_before * speed
    for j in range(n):
        if dp[j] <= limit:
            return j
    return -1`,
      steps: [
        {
          title: "dp[j] = best time with at most j skips",
          body:
            "Work in time × speed so every value stays an integer: a road of length `d` adds exactly `d`, and resting rounds up to the next multiple of `speed` (the next full hour). With `speed = 4`, one unit is `0.25` h and `4` units is `1` h.\n\n`dp[j]` is the best time after the roads so far when you may skip up to `j` rests. Before any road: `dp = [0, 0, 0]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [0, 0, 0],
              caption: "index j = how many rests may be skipped · 4 units = 1 h",
            },
            {
              kind: "vars",
              items: [
                { name: "speed", value: "4" },
                { name: "hoursBefore", value: "2" },
                { name: "limit", value: "8 units" },
              ],
            },
          ],
        },
        {
          title: "Road 1 · j = 0: round 1 up to 4",
          body:
            "`dp[0] = 0 + 1 = 1` unit. Road 1 is not the last, so we rest: the next multiple of 4 is 4 units (`1` h).\n\nSo after road 1, `dp[0] = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [4, "·", "·"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "rest fills up to the next hour", left: "1", op: "+", right: "3 (wait)", result: "4" },
          ],
        },
        {
          title: "Road 1 · j = 1: skipping keeps 1",
          body:
            "With one skip allowed, compare both choices: take the rest (`4` units) or skip it (`0 + 1 = 1` unit). Keep the minimum: `dp[1] = 1`.\n\n`j = 2` repeats the same numbers - an unused extra skip is free - so `dp = [4, 1, 1]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [4, 1, 1],
              states: { 1: "active", 2: "active" },
            },
            { kind: "calc", left: "4", op: "vs", right: "0 + 1 = 1", result: "1", verdictText: "keep the smaller" },
          ],
        },
        {
          title: "Road 2 · j = 0 rounds to 8",
          body:
            "`dp[0] = 4 + 3 = 7`, and we rest again: round up to 8 units (`2` h).\n\nFor `j = 1` there is no wait to absorb: `dp[1] = 1 + 3 = 4` is already a multiple of 4, and skipping would give `dp[0] + 3 = 7`, so `dp[1]` stays 4. The array is now `[8, 4, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why j runs backwards",
            text: "When j = 1 reads dp[0] for the skip option, dp[0] must still hold the value from the previous road. Counting j down guarantees the smaller index has not been overwritten yet.",
          },
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [8, 4, 4],
              states: { 0: "active" },
            },
            { kind: "calc", label: "j = 0 · rest", left: "7", op: "+", right: "1 (wait)", result: "8" },
          ],
        },
        {
          title: "Road 3 (last) · no rest at all",
          body:
            "`i = 2` is the last road, so line 5 is false and nothing is rounded: `dp[j] = dp[j] + 2`, then the skip option `min(dp[j], dp[j-1] + 2)`.\n\nj = 2: min(4+2, 4+2) = 6 · j = 1: min(4+2, 8+2) = 6 · j = 0: 8+2 = 10 → `[10, 6, 6]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [10, 6, 6],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "calc", label: "j = 1 · take the best", left: "4 + 2", op: "vs", right: "8 + 2", result: "6" },
          ],
        },
        {
          title: "First j that fits: 1",
          body:
            "The limit is `hoursBefore × speed = 2 × 4 = 8` units. `dp[0] = 10 > 8`, but `dp[1] = 6 ≤ 8` - one skip is enough. Return 1.\n\nEvery road scans at most `n` skip counts: O(n²) time with a single array of `n` values, O(n) space.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp (time × speed = 4)",
              values: [10, 6, 6],
              states: { 0: "out", 1: "found" },
              caption: "6 units = 1.5 h ≤ 2 h",
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
