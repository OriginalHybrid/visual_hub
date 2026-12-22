import type { Lesson } from "../../lib/types";

export const setIntersectionSizeAtLeastTwo: Lesson = {
  question: 757,
  statement:
    "You are given a 2D integer array `intervals` where `intervals[i] = [start_i, end_i]` represents every integer from `start_i` to `end_i` inclusive. Return the minimum size of a set of integers `S` such that every interval contains at least two integers of `S`.",
  example: {
    input: "intervals = [[1,3],[3,7],[8,9],[4,9]]",
    output: "5",
    explanation:
      "One minimal set is {2, 3, 7, 8, 9}: [1,3] holds 2,3 · [3,7] holds 3,7 · [8,9] holds 8,9 · [4,9] holds 7,8,9.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force-subsets",
      name: "Try every subset",
      tagline:
        "Enumerate point sets by increasing size and return the first one that satisfies every interval.",
      time: "O(2^m · n · m)",
      space: "O(m + n)",
      pseudocode: [
        "points = every integer from min(start) to max(end)",
        "for size from 2 to len(points):",
        "    for chosen in combinations(points, size):",
        "        if every interval holds at least 2 points of chosen:",
        "            return size",
      ],
      code: `from itertools import combinations

def intersection_size_two(intervals):
    lo = min(l for l, _ in intervals)
    hi = max(r for _, r in intervals)
    points = range(lo, hi + 1)
    for size in range(2, len(points) + 1):
        for chosen in combinations(points, size):
            if all(sum(l <= p <= r for p in chosen) >= 2
                   for l, r in intervals):
                return size`,
      steps: [
        {
          title: "What exactly are we choosing?",
          body:
            "The task is not to cover the intervals - it is to pick a set `S` of integers so that **each** interval contains at least two members of `S`. The most literal solution tries every possible set, smallest first, and returns the first one that satisfies all intervals.\n\nPoints outside every interval would be useless, so the universe is just the integers from the smallest start to the largest end - here 1 through 9.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              caption: "every interval must hold at least 2 chosen integers",
            },
            {
              kind: "array",
              label: "universe of candidate points",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "all integers covered by at least one interval",
            },
            {
              kind: "vars",
              items: [
                { name: "intervals", value: "4" },
                { name: "universe size", value: "9" },
              ],
            },
          ],
        },
        {
          title: "At least 4 points are forced",
          body:
            "Before trying anything, a lower bound: [1,3] and [8,9] share no integer, yet each needs two points of its own. So every valid set has at least `2 + 2 = 4` points - every candidate of size 2 or 3 fails.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "1,1": "active", "2,1": "active" },
              caption: "these two intervals are disjoint",
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "too-small", verdictText: "sizes 2 and 3 are too small" },
          ],
        },
        {
          title: "Size 4 has a forced shape - and fails",
          body:
            "With exactly 4 points, [8,9] forces both 8 and 9, and [1,3] forces two of {1,2,3} - nothing is left over. But [3,7] can then contain at most one chosen point (only 3), never two.\n\nFor the candidate {1,3,8,9} the count inside [3,7] is just 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [1, 3, 8, 9],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              caption: "2 points for [1,3] + both points for [8,9]",
            },
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "2,1": "active" },
              caption: "row 2 is the interval being checked",
            },
            {
              kind: "calc",
              label: "points of chosen inside [3,7]",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "only 3 lies inside → reject size 4",
            },
          ],
        },
        {
          title: "Size 5: {1,3,4,8,9} passes",
          body:
            "Enumerating size-5 sets in lexicographic order, the first candidate that satisfies every interval is {1,3,4,8,9}.\n\nCount points inside each interval: [1,3] → 2, [3,7] → 2, [8,9] → 2, [4,9] → 3. All are at least 2, so the check succeeds.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [1, 3, 4, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "matrix",
              label: "points inside each interval",
              rows: [
                ["interval", "inside", "need"],
                ["[1,3]", "2", "✓"],
                ["[3,7]", "2", "✓"],
                ["[8,9]", "2", "✓"],
                ["[4,9]", "3", "✓"],
              ],
              states: { "1,2": "found", "2,2": "found", "3,2": "found", "4,2": "found" },
              caption: "every row holds at least 2 points",
            },
          ],
        },
        {
          title: "Return 5 - and see why it explodes",
          body:
            "The first passing size is 5, so `return size` gives 5. But look at the cost: coordinates can reach 10^8, so the universe can be 100 million wide, and the number of subsets doubles with every candidate point - hopeless.\n\nThe next two approaches replace search with a greedy argument.",
          pseudoLine: 5,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Exponential",
            text: "C(9,4) = 126 and C(9,5) = 126 tries for this tiny example; a real input with m distinct coordinates needs up to 2^m checks.",
          },
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "{1,3,4,8,9} or {2,3,7,8,9}" },
          ],
        },
      ],
    },
    {
      id: "fill-deficits-from-right",
      name: "Sort by start, fill from the right",
      tagline:
        "Pop the interval with the largest start and place its missing points at its left edge, crediting every interval that still reaches them.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort intervals by (start, -end)",
        "need = [2] * len(intervals)",
        "total = 0",
        "while intervals:",
        "    start, cnt = intervals.pop()[0], need.pop()",
        "    for p in range(start, start + cnt):",
        "        for i in range(len(intervals)):",
        "            if need[i] and p <= intervals[i][1]:",
        "                need[i] -= 1",
        "    total += cnt",
        "return total",
      ],
      code: `def intersection_size_two(intervals):
    intervals.sort(key=lambda iv: (iv[0], -iv[1]))
    need = [2] * len(intervals)
    total = 0
    while intervals:
        start, cnt = intervals.pop()[0], need.pop()
        for p in range(start, start + cnt):
            for i in range(len(intervals)):
                if need[i] and p <= intervals[i][1]:
                    need[i] -= 1
        total += cnt
    return total`,
      steps: [
        {
          title: "Sort by start, work from the right",
          body:
            "Each interval needs exactly two points, no more. Sort by start (longer interval first on ties) and pop the **largest start** each time.\n\nPlacing its points at `start`, `start+1` keeps them as far left as possible while still inside - and every remaining interval starts at or left of `start`, so for them a point only needs `p <= end` to be inside. `need[i]` counts what interval `i` still misses; the matrix is shown top = next to pop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "2"],
                ["3", "[4,9]", "9", "2"],
                ["1", "[3,7]", "7", "2"],
                ["0", "[1,3]", "3", "2"],
              ],
              caption: "first data row = top of the stack = largest start",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "need", value: "[2, 2, 2, 2]" },
              ],
            },
          ],
        },
        {
          title: "Pop [8,9] - it needs 2",
          body:
            "The top interval is [8,9] and its `need` is 2, so `cnt = 2`: we are about to place points 8 and 9.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "2"],
                ["1", "[3,7]", "7", "2"],
                ["0", "[1,3]", "3", "2"],
              ],
              states: { "1,1": "active", "1,2": "active" },
              caption: "popped interval: its need has been taken out",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "8" },
                { name: "cnt", value: "2", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "p = 8: who still reaches it?",
          body:
            "Place `p = 8`. A remaining interval contains it iff `p <= end`, since all their starts are at most 8. The ends are 3, 7 and 9: compute `8 <= 3` False, `8 <= 7` False, `8 <= 9` True.\n\nOnly [4,9] contains 8, so only its need drops: 2 → 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "1"],
                ["1", "[3,7]", "7", "2"],
                ["0", "[1,3]", "3", "2"],
              ],
              states: { "1,1": "out", "2,1": "compare", "2,3": "found" },
              caption: "8 reaches only the end 9",
            },
            {
              kind: "calc",
              label: "p = 8 against [4,9]",
              left: "8",
              op: "≤",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "8 ≤ 3 and 8 ≤ 7 are both False",
            },
          ],
        },
        {
          title: "p = 9: [4,9] drops to 0",
          body:
            "Place `p = 9`: again only [4,9] reaches it (`9 <= 9` True; `9 <= 3` and `9 <= 7` are False), so its need goes 1 → 0.\n\nBoth points of [8,9] are placed: `total = 0 + 2 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "0"],
                ["1", "[3,7]", "7", "2"],
                ["0", "[1,3]", "3", "2"],
              ],
              states: { "2,1": "compare", "2,3": "found" },
              caption: "[4,9] is now fully satisfied",
            },
            {
              kind: "calc",
              label: "p = 9 against [4,9]",
              left: "9",
              op: "≤",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "9 ≤ 3 and 9 ≤ 7 are both False",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 + 2 = 2", state: "new" },
                { name: "need", value: "[2, 2, 0]" },
              ],
            },
          ],
        },
        {
          title: "Pop [4,9] - already covered",
          body:
            "The next top is [4,9] and its need is now 0. `cnt = 0` means the inner loops place nothing and `total` does not change.\n\nThat is the whole point of `need`: an interval satisfied by points placed for another interval costs nothing extra.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "–"],
                ["1", "[3,7]", "7", "2"],
                ["0", "[1,3]", "3", "2"],
              ],
              states: { "2,1": "out", "3,1": "active" },
              caption: "cnt = 0 → no new points",
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "0", state: "muted" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop [3,7]: p = 3 hits, p = 4 misses",
          body:
            "Need is 2, so place 3 then 4. For `p = 3` the only remaining end is 3: `3 <= 3` True → [1,3] drops 2 → 1. For `p = 4`: `4 <= 3` False → nothing changes.\n\n`total = 2 + 2 = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "–"],
                ["1", "[3,7]", "7", "–"],
                ["0", "[1,3]", "3", "1"],
              ],
              states: { "3,1": "out", "4,1": "compare", "4,3": "found" },
              caption: "only [1,3] still reaches 3",
            },
            {
              kind: "calc",
              label: "p = 3 against [1,3]",
              left: "3",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "3 lies inside → need 2 → 1",
            },
            {
              kind: "calc",
              label: "p = 4 against [1,3]",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "4 lies outside → no change",
            },
          ],
        },
        {
          title: "Pop [1,3]: one point left to place",
          body:
            "Its need is 1, so the loop places only `p = 1`. No intervals remain, so nothing is credited - but [1,3] is now satisfied. `total = 4 + 1 = 5`.\n\nThe placed points were 8, 9, 3, 4, 1 - the set {1,3,4,8,9}.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals (top first)",
              rows: [
                ["#", "interval", "end", "need"],
                ["2", "[8,9]", "9", "–"],
                ["3", "[4,9]", "9", "–"],
                ["1", "[3,7]", "7", "–"],
                ["0", "[1,3]", "3", "–"],
              ],
              states: { "4,1": "active" },
              caption: "stack is empty after this pop",
            },
            {
              kind: "array",
              label: "points placed",
              values: [1, 3, 4, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "in placement order: 8, 9, 3, 4, 1",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4 + 1 = 5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return total = 5",
          body:
            "One sort plus one pass over the intervals and the points placed inside them: O(n log n) time, O(n) space. The count matches the brute force.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "{1,3,4,8,9} · O(n log n) time",
            },
          ],
        },
      ],
    },
    {
      id: "greedy-by-interval-end",
      name: "Greedy by interval end",
      tagline:
        "Satisfy the earliest-ending interval first at its right edge - then only the last two points can ever matter.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort intervals by end",
        "points = []",
        "for start, end in intervals:",
        "    inside = how many of points[-2:] lie in [start, end]",
        "    if inside == 0:",
        "        points += [end - 1, end]",
        "    elif inside == 1:",
        "        points.append(end)",
        "return len(points)",
      ],
      code: `def intersection_size_two(intervals):
    intervals.sort(key=lambda iv: iv[1])
    points = []
    for start, end in intervals:
        inside = sum(start <= p <= end for p in points[-2:])
        if inside == 0:
            points += [end - 1, end]
        elif inside == 1:
            points.append(end)
    return len(points)`,
      steps: [
        {
          title: "Sort by end, keep the points",
          body:
            "The exchange argument: take the interval with the **smallest end** `e`. Any solution has two points inside it, and those two can be slid right to `e-1` and `e` without leaving any interval - every other interval ends at or after `e`.\n\nSo satisfy the earliest-ending interval first, at its right edge, and remember the points placed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by end)",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              caption: "original index in the first column",
            },
            {
              kind: "vars",
              items: [
                { name: "points", value: "[]" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "[1,3]: nothing inside → add 2 and 3",
          body:
            "`points` is empty, so `inside = 0`. The branch adds `end - 1 = 2` and `end = 3` - the two rightmost values of [1,3].\n\nBoth lie inside it, and being as far right as possible maximizes the chance they help later intervals.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by end)",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "1,1": "active" },
              caption: "current interval",
            },
            {
              kind: "calc",
              label: "end − 1",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            {
              kind: "array",
              label: "points",
              values: [2, 3],
              states: { 0: "found", 1: "found" },
              caption: "inside = 0 → two new points",
            },
          ],
        },
        {
          title: "[3,7]: one of the last two is inside",
          body:
            "Last two points are 2 and 3. Check them against [3,7]: `2 >= 3` False, `3 >= 3` True - so `inside = 1` and the branch adds just `end = 7`.\n\nOne more point, not two: the interval already holds 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by end)",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "2,1": "active" },
              caption: "current interval",
            },
            {
              kind: "array",
              label: "points (last two only)",
              values: [2, 3],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "calc",
              label: "check 2",
              left: "2",
              op: "≥",
              right: "3",
              result: "False",
            },
            {
              kind: "calc",
              label: "check 3",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "inside → inside = 1",
            },
            {
              kind: "array",
              label: "points after",
              values: [2, 3, 7],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
          ],
        },
        {
          title: "[8,9]: neither 3 nor 7 is inside",
          body:
            "Last two are 3 and 7, both below 8 - `inside = 0`. Add `9 - 1 = 8` and 9.\n\nThe new points are the largest so far; points only ever grow, which is why the last two are the only ones that can matter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by end)",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "3,1": "active" },
              caption: "current interval",
            },
            {
              kind: "calc",
              label: "end − 1",
              left: "9",
              op: "−",
              right: "1",
              result: "8",
            },
            {
              kind: "array",
              label: "points",
              values: [2, 3, 7, 8, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
              caption: "inside = 0 → two new points",
            },
          ],
        },
        {
          title: "[4,9]: both 8 and 9 inside → stop",
          body:
            "Last two are 8 and 9; both lie in [4,9] (`8 >= 4`, `9 >= 4`), so `inside = 2` and nothing is added: 2 needed − 2 already there = 0.\n\nWhy is looking at only two points enough? Points are added in nondecreasing order, so every older point is at most the second-to-last. If the second-to-last is below `start`, all older ones are too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by end)",
              rows: [
                ["#", "interval", "start", "end"],
                ["0", "[1,3]", "1", "3"],
                ["1", "[3,7]", "3", "7"],
                ["2", "[8,9]", "8", "9"],
                ["3", "[4,9]", "4", "9"],
              ],
              states: { "4,1": "active" },
              caption: "last interval",
            },
            {
              kind: "array",
              label: "points",
              values: [2, 3, 7, 8, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
              caption: "last two = 8, 9",
            },
            {
              kind: "calc",
              label: "points still missing",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "already satisfied",
            },
          ],
        },
        {
          title: "Return 5 points",
          body:
            "`len(points) = 5` - the same minimum the brute force found, with a much better set of witnesses. One sort and one linear pass: O(n log n) time, O(n) space for the points.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "{2,3,7,8,9} · O(n log n) time" },
          ],
        },
      ],
    },
  ],
};
