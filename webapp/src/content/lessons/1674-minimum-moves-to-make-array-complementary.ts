import type { Lesson } from "../../lib/types";

export const minimumMovesToMakeArrayComplementary: Lesson = {
  question: 1674,
  statement:
    "You are given an integer array `nums` of even length `n` and an integer `limit`. In one move you may replace any element with any integer between `1` and `limit`. The array is **complementary** when `nums[i] + nums[n - 1 - i]` is the same for every index `i`. Return the minimum number of moves needed to make it complementary.",
  example: {
    input: "nums = [1,2,4,3], limit = 4",
    output: "1",
    explanation: "Change 4 to 2: [1,2,2,3] has 1+3 = 2+2 = 4. Changing 1 to 3 works as well.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force-totals",
      name: "Brute force over totals",
      tagline: "Try every possible target total and count the moves each mirrored pair needs.",
      time: "O(n · limit)",
      space: "O(1)",
      pseudocode: [
        "best = n",
        "for total in 2 .. 2*limit:",
        "    moves = 0",
        "    for each mirrored pair (a, b):",
        "        if a + b == total: skip",
        "        elif min(a,b)+1 <= total <= max(a,b)+limit: moves += 1",
        "        else: moves += 2",
        "    best = min(best, moves)",
        "return best",
      ],
      code: `def min_moves(nums, limit):
    n = len(nums)
    best = n
    for total in range(2, 2 * limit + 1):
        moves = 0
        for i in range(n // 2):
            a, b = nums[i], nums[n - 1 - i]
            if a + b == total:
                continue
            if min(a, b) + 1 <= total <= max(a, b) + limit:
                moves += 1
            else:
                moves += 2
        best = min(best, moves)
    return best`,
      steps: [
        {
          title: "Mirror the ends into pairs",
          body:
            "Complementary only talks about mirrored pairs: index 0 with n-1, index 1 with n-2, and so on. Here that is (1,3) and (2,4).\n\nStart with `best = n = 4`. Changing every element always works, so 4 is a safe upper bound. The outer loop will try every possible total from 2 to 2·limit = 8.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              connectors: [
                { from: 0, to: 3, label: "1 + 3" },
                { from: 1, to: 2, label: "2 + 4" },
              ],
              caption: "mirrored pairs",
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "2" },
                { name: "best", value: "4" },
                { name: "totals", value: "2 … 8" },
              ],
            },
          ],
        },
        {
          title: "total = 2 · pair (1,3)",
          body:
            "For a pair (a, b), keeping one element and changing the other can reach any total in [min+1, max+limit] - that is every sum available with one move.\n\nPair (1,3): 1 + 3 = 4 ≠ 2, but 2 lies inside [2, 7], so one move is enough.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "1 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 ≠ 2, but 2 ∈ [2, 7] → 1 move",
            },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "total = 2 · pair (2,4)",
          body:
            "Pair (2,4): 2 + 4 = 6 ≠ 2, and its one-move range is [3, 8]. The total 2 is outside, so both elements must change: 2 moves.\n\nTotal 2 now costs 1 + 2 = 3 moves, beating 4 - so `best = 3`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "2 + 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
              verdict: "too-big",
              verdictText: "2 ∉ [3, 8] → 2 moves",
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "3" },
                { name: "best", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "total = 3 · both pairs cost 1",
          body:
            "Total 3 is inside both ranges ([2, 7] and [3, 8]), and neither sum equals 3, so each pair needs exactly one move: moves = 2.\n\nThat beats 3 → `best = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "moves", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "total = 4 · a pair already matches",
          body:
            "Pair (1,3) sums to exactly 4, so it costs 0 moves. Pair (2,4) still costs 1 because 4 ∈ [3, 8].\n\nmoves = 1 → `best = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "found", 3: "found", 1: "active", 2: "compare" },
              connectors: [{ from: 0, to: 3, label: "1 + 3 = 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "already complementary",
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other totals can't beat 1",
          body:
            "Totals 5 to 8 cost 2, 1, 2 and 3 moves. The full cost curve is [3, 2, 1, 2, 1, 2, 3] for totals 2…8.\n\nIt is bumpy and has two equal minima - there is no slope to follow - which is why the smarter approaches below matter.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "bars",
              label: "moves per total",
              values: [3, 2, 1, 2, 1, 2, 3],
              states: { 2: "found", 4: "found" },
              caption: "total = 2, 3, 4, 5, 6, 7, 8",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "One move is enough (total 4 by changing 4 → 2), and 0 is impossible because the two pairs do not already share a total (4 ≠ 6).\n\nThe scan is O(n · limit) - here only 7 totals × 2 pairs, but limit can be huge.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "1 + 3 = 4", tone: "mint" },
                { from: 1, to: 2, label: "2 + 2 = 4", tone: "mint" },
              ],
              caption: "one way to finish: 4 → 2",
            },
            { kind: "answer", label: "return", value: "1", sub: "e.g. change 4 → 2, total 4" },
          ],
        },
      ],
    },
    {
      id: "event-sweep",
      name: "Event sweep",
      tagline: "A pair's cost only changes at four positions - sort those events and sweep.",
      time: "O(n log n + limit)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for each mirrored pair (a, b):",
        "    lo, hi = min(a, b), max(a, b)",
        "    events += (lo+1, -1), (a+b, -1), (a+b+1, +1), (hi+limit+1, +1)",
        "sort events by position",
        "cost = best = n",
        "for total in 2 .. 2*limit:",
        "    apply every event at total: cost += delta",
        "    best = min(best, cost)",
        "return best",
      ],
      code: `def min_moves(nums, limit):
    n = len(nums)
    events = []
    for i in range(n // 2):
        a, b = nums[i], nums[n - 1 - i]
        lo, hi = min(a, b), max(a, b)
        events.append((lo + 1, -1))
        events.append((a + b, -1))
        events.append((a + b + 1, 1))
        events.append((hi + limit + 1, 1))
    events.sort()
    cost, best, e = n, n, 0
    for total in range(2, 2 * limit + 1):
        while e < len(events) and events[e][0] <= total:
            cost += events[e][1]
            e += 1
        best = min(best, cost)
    return best`,
      steps: [
        {
          title: "A pair's cost changes at four points",
          body:
            "A pair (a,b) costs 2 moves outside the band [lo+1, hi+limit], 1 inside it, and 0 exactly at a+b. Instead of recomputing every pair for every total, record only the moments the cost changes.\n\nThe four events are: -1 at lo+1 (enter the band), -1 at a+b (hit the exact sum), +1 at a+b+1 (leave it), +1 at hi+limit+1 (leave the band).",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "pair (1,3)" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
                { name: "a + b", value: "4" },
                { name: "hi + limit + 1", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Pair (1,3): events at 2, 4, 5, 8",
          body:
            "For (1,3): lo = 1 and hi = 3, so the band is [2, 7], and the exact sum is 4.\n\nWalking left to right the cost goes 2 → 1 at 2, 1 → 0 at 4, 0 → 1 at 5, 1 → 2 at 8.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "pair (1,3)", tone: "amber" }],
            },
            {
              kind: "matrix",
              label: "events from (1, 3)",
              rows: [
                ["position", "delta"],
                [2, -1],
                [4, -1],
                [5, 1],
                [8, 1],
              ],
              caption: "cost 2 → 1 → 0 → 1 → 2",
            },
          ],
        },
        {
          title: "Pair (2,4): events at 3, 6, 7, 9",
          body:
            "For (2,4): lo = 2 and hi = 4, band [3, 8], exact sum 6.\n\nPosition 9 = hi+limit+1 is past 2·limit = 8, so that event never fires during the sweep - harmless.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "pair (2,4)", tone: "amber" }],
            },
            {
              kind: "matrix",
              label: "events from (2, 4)",
              rows: [
                ["position", "delta"],
                [3, -1],
                [6, -1],
                [7, 1],
                [9, 1],
              ],
              caption: "cost 2 → 1 → 0 → 1 → 2",
            },
          ],
        },
        {
          title: "Sort all eight events",
          body:
            "Every pair starts at cost 2, so before the sweep cost = 2 · 2 = 4. Sorting the events by position gives one merged timeline to walk through.\n\nWith the events in order, each total is simply: apply its events, then read the cost.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sorted events",
              rows: [
                ["T", "delta"],
                [2, -1],
                [3, -1],
                [4, -1],
                [5, 1],
                [6, -1],
                [7, 1],
                [8, 1],
                [9, 1],
              ],
            },
            { kind: "vars", items: [{ name: "cost", value: "4" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "T = 2: cost = 4 − 1 = 3",
          body:
            "Only the event at 2 fires: cost = 4 − 1 = 3, and `best = 3`.\n\nThat is the same number the brute force got for total 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "sorted events",
              rows: [
                ["T", "delta"],
                [2, -1],
                [3, -1],
                [4, -1],
                [5, 1],
                [6, -1],
                [7, 1],
                [8, 1],
                [9, 1],
              ],
              states: { "1,0": "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "T = 3 and 4: cost falls to 1",
          body:
            "total 3: cost = 3 − 1 = 2. total 4: cost = 2 − 1 = 1, because pair (1,3) has reached its exact sum.\n\n`best` drops to 1.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "T = 3", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "T = 4", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "T = 5..8: cost stays above 1",
          body:
            "The two +1 events push the cost back up: 2, 1, 2 and 3 for totals 5 to 8. `best` remains 1.\n\nEight events and seven totals - the sort is O(n log n) and the walk is O(limit).",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "bars",
              label: "cost per total",
              values: [3, 2, 1, 2, 1, 2, 3],
              states: { 2: "found", 4: "found" },
              caption: "total = 2 … 8",
            },
          ],
        },
        {
          title: "Return best = 1",
          body: "The sweep found the same minimum as the brute force, without ever recomputing a pair's cost from scratch.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n log n + limit)" }],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Difference array",
      tagline: "Bucket the events by total instead of sorting: one array, one pass.",
      time: "O(n + limit)",
      space: "O(limit)",
      pseudocode: [
        "diff = [0] * (2*limit + 2)",
        "for each mirrored pair (a, b):",
        "    lo, hi = min(a, b), max(a, b)",
        "    diff[lo + 1] -= 1",
        "    diff[a + b] -= 1",
        "    diff[a + b + 1] += 1",
        "    diff[hi + limit + 1] += 1",
        "best = moves = n",
        "for total in 2 .. 2*limit:",
        "    moves += diff[total]",
        "    best = min(best, moves)",
        "return best",
      ],
      code: `def min_moves(nums, limit):
    n = len(nums)
    diff = [0] * (2 * limit + 2)
    for i in range(n // 2):
        a, b = nums[i], nums[n - 1 - i]
        lo, hi = min(a, b), max(a, b)
        diff[lo + 1] -= 1
        diff[a + b] -= 1
        diff[a + b + 1] += 1
        diff[hi + limit + 1] += 1
    best = moves = n
    for total in range(2, 2 * limit + 1):
        moves += diff[total]
        best = min(best, moves)
    return best`,
      steps: [
        {
          title: "Bucket the events by total",
          body:
            "Every event position is an integer in [2, 2·limit+1], so sorting is unnecessary: let `diff[p]` hold the net change at position p, then sweep totals in order.\n\nHere diff has 2·limit+2 = 10 slots. Cost starts at n = 4 and best starts at 4.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            { kind: "vars", items: [{ name: "cost", value: "4" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pair (1,3): −1 at 2 and 4, +1 at 5 and 8",
          body:
            "Each event is just an index into diff, so writing them is four single-cell updates.\n\nPair (1,3) leaves diff[2] −= 1, diff[4] −= 1, diff[5] += 1 and diff[8] += 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 3],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "pair (1,3)" }],
            },
            {
              kind: "array",
              label: "diff",
              values: [0, 0, -1, 0, -1, 1, 0, 0, 1, 0],
              states: { 2: "active", 4: "active", 5: "compare", 8: "compare" },
            },
          ],
        },
        {
          title: "Pair (2,4): −1 at 3 and 6, +1 at 7 and 9",
          body:
            "Same four writes for the second pair, and the table is complete: [0, 0, -1, -1, -1, 1, -1, 1, 1, 1].\n\nIndex 0 and 1 never change - no pair can produce an event below 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, -1, -1, -1, 1, -1, 1, 1, 1],
              states: { 3: "active", 6: "active", 7: "compare", 9: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "writes", value: "8" },
                { name: "slots", value: "10" },
              ],
            },
          ],
        },
        {
          title: "T = 2: moves = 4 − 1 = 3",
          body:
            "A prefix walk now does all totals at once: moves starts at 4 and adds diff[total] as total advances.\n\nAt total 2: moves = 4 + (−1) = 3, so best = 3.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, -1, -1, -1, 1, -1, 1, 1, 1],
              states: { 2: "active" },
              pointers: [{ name: "total", index: 2 }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "T = 3: 2, T = 4: 1",
          body:
            "total 3: moves = 3 + (−1) = 2. total 4: moves = 2 + (−1) = 1.\n\nbest is now 1.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "T = 3", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "T = 4", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "T = 5..8: the two +1s push back up",
          body:
            "moves follows 2, 1, 2, 3 for totals 5 to 8 - exactly the bars from the brute force. best stays 1.\n\nBuilding diff is O(n) and the walk is O(limit): this is the optimal approach.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "bars",
              label: "moves per total",
              values: [3, 2, 1, 2, 1, 2, 3],
              states: { 2: "found", 4: "found" },
              caption: "total = 2 … 8",
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The minimum is 1: change 4 → 2 for total 4, or 1 → 3 for total 6.\n\nThe difference array turned the sorted events into direct indexing, removing the sort entirely.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n + limit) time · O(limit) space" }],
        },
      ],
    },
  ],
};
