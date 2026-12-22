import type { Lesson } from "../../lib/types";

export const maximumBuildingHeight: Lesson = {
  question: 1840,
  statement:
    "You are building `n` buildings in a line, numbered 1 to `n`. Building 1 must be 0 tall, neighbouring buildings may differ in height by at most 1, and every `[id, maxHeight]` in `restrictions` caps that building. Return the maximum possible height of the tallest building.",
  example: {
    input: "n = 5, restrictions = [[2,1],[4,1]]",
    output: "2",
    explanation: "Heights [0,1,2,1,2] obey every rule, and no building can exceed 2.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "check-every-building",
      name: "Check every building",
      tagline: "For each building, take the tightest cap from building 1 and from every restriction.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 1..n:",
        "    h = i - 1                    # building 1 is height 0",
        "    for (idx, cap) in restrictions:",
        "        h = min(h, cap + abs(i - idx))",
        "    best = max(best, h)",
        "return best",
      ],
      code: `def max_height(n, restrictions):
    best = 0
    for i in range(1, n + 1):
        h = i - 1
        for idx, cap in restrictions:
            h = min(h, cap + abs(i - idx))
        best = max(best, h)
    return best`,
      steps: [
        {
          title: "Every restriction casts a shadow",
          body:
            "A restriction `[idx, cap]` does more than cap building `idx`: neighbours differ by at most 1, so building `i` can never exceed `cap + |i - idx|` - walking away from `idx` costs one height per step.\n\nBuilding 1 is fixed at 0, so building `i` is also capped by `i - 1`. The brute force takes the minimum of all these caps for every building.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "n = 5 · tallest skyline with no restrictions",
              values: [0, 1, 2, 3, 4],
              caption: "building i can climb to i - 1",
            },
            {
              kind: "matrix",
              label: "restrictions",
              rows: [
                ["building", "cap"],
                [2, 1],
                [4, 1],
              ],
            },
          ],
          note: {
            kind: "tip",
            title: "Sanity check",
            text: "With no restrictions, n = 6 allows [0,1,2,3,4,5], so the answer is 5 - that is Example 2 on LeetCode.",
          },
        },
        {
          title: "Building 1 is pinned to 0",
          body:
            "Start at `i = 1`. The baseline is `i - 1 = 0` and no restriction sits on building 1, so `h = 0`. `best` starts at 0 as well.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "max height per building",
              values: [0, "·", "·", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Building 2: capped at 1",
          body:
            "`i = 2` starts at `2 - 1 = 1`. The restriction `[2,1]` is distance 0 away, so it allows `1 + 0 = 1`. Nothing is tighter, so `h = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max height per building",
              values: [0, 1, "·", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "matrix",
              label: "restrictions",
              rows: [
                ["building", "cap"],
                [2, 1],
                [4, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "from [2,1]", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Building 3: everyone agrees on 2",
          body:
            "`i = 3` starts at 2. From `[2,1]`: `1 + 1 = 2`; from `[4,1]`: `1 + 1 = 2`. Every cap agrees, so `h = 2` - and `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max height per building",
              values: [0, 1, 2, "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "from [4,1] · distance 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "h", value: "2", state: "found" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Building 4: [4,1] cuts to 1",
          body:
            "`i = 4` starts at 3 from the left, but the restriction sits on this very building: `1 + 0 = 1`. One tight cap is enough - `h = 1`, and `best` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max height per building",
              values: [0, 1, 2, 1, "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "matrix",
              label: "restrictions",
              rows: [
                ["building", "cap"],
                [2, 1],
                [4, 1],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "from [4,1]",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 3 → h = 1",
            },
          ],
        },
        {
          title: "Building 5: back up to 2",
          body:
            "`i = 5` starts at 4, but `[4,1]` is one step away: `1 + 1 = 2`. So `h = 2`, `best` stays 2, and the loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max height per building",
              values: [0, 1, 2, 1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "from [4,1] · distance 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 4 → h = 2",
            },
          ],
        },
        {
          title: "The tallest building is 2",
          body:
            "The maximum over all buildings is 2. The skyline `[0,1,2,1,2]` touches both restrictions exactly, and every pair of neighbours differs by at most 1.\n\nThis is correct but costs `O(n · m)` - with `n` up to 10^9 it is far too slow.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "final skyline",
              values: [0, 1, 2, 1, 2],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · m) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "two-sweeps",
      name: "Two sweeps over the skyline",
      tagline: "Start as tall as possible, stamp the caps, then shave the skyline from the left and from the right.",
      time: "O(n + m)",
      space: "O(n)",
      pseudocode: [
        "h = [0, 1, 2, ..., n-1]",
        "for (idx, cap) in restrictions:",
        "    h[idx] = min(h[idx], cap)",
        "for i in 2..n:                    # left to right",
        "    h[i] = min(h[i], h[i-1] + 1)",
        "for i in n-1 down to 1:           # right to left",
        "    h[i] = min(h[i], h[i+1] + 1)",
        "return max(h)",
      ],
      code: `def max_height(n, restrictions):
    h = list(range(n))              # h[i] is building i + 1
    for idx, cap in restrictions:
        h[idx - 1] = min(h[idx - 1], cap)
    for i in range(1, n):
        h[i] = min(h[i], h[i - 1] + 1)
    for i in range(n - 2, -1, -1):
        h[i] = min(h[i], h[i + 1] + 1)
    return max(h)`,
      steps: [
        {
          title: "Start from the unconstrained skyline",
          body:
            "Ignore the restrictions for a moment. Building 1 is 0 and each next building may be one taller, so `h = [0, 1, 2, ..., n-1]`.\n\nWe will shave this skyline down until it obeys every rule.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "h · n = 10",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            },
            {
              kind: "matrix",
              label: "restrictions",
              rows: [
                ["building", "cap"],
                [5, 3],
                [2, 5],
                [7, 4],
                [10, 3],
              ],
            },
          ],
        },
        {
          title: "Stamp the restrictions",
          body:
            "Write each cap straight into `h`: building 5 becomes 3, building 7 becomes 4, building 10 becomes 3, while `[2,5]` is looser than the baseline 1 and changes nothing.\n\nNow `h = [0,1,2,3,3,5,4,7,8,3]`. Look at buildings 6-8: `5, 4, 7` jumps by 3 - no real skyline can do that.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 3, 5, 4, 7, 8, 3],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 1: "muted", 4: "active", 6: "active", 9: "active" },
            },
            {
              kind: "matrix",
              label: "restrictions",
              rows: [
                ["building", "cap"],
                [5, 3],
                [2, 5],
                [7, 4],
                [10, 3],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "muted", "2,1": "muted", "3,0": "active", "3,1": "active", "4,0": "active", "4,1": "active" },
            },
          ],
        },
        {
          title: "Left sweep: building 6 drops to 4",
          body:
            "Scan left to right applying `h[i] = min(h[i], h[i-1] + 1)`. Building 5 is 3, so building 6 can be at most `3 + 1 = 4`, not 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 3, 5, 4, 7, 8, 3],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 4: "found", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "5 > 4 → h[6] = 4",
            },
          ],
        },
        {
          title: "Left sweep: building 8 drops to 5",
          body: "Building 7 is 4, so building 8 is `min(7, 4 + 1) = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 3, 4, 4, 7, 8, 3],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 6: "found", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "too-small",
              verdictText: "7 > 5 → h[8] = 5",
            },
          ],
        },
        {
          title: "Left sweep: building 9 drops to 6",
          body:
            "Building 8 is now 5, so building 9 is `min(8, 5 + 1) = 6`. Building 10 keeps its cap 3 - the left sweep never raises anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 3, 4, 4, 5, 8, 3],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "found", 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "too-small",
              verdictText: "8 > 6 → h[9] = 6",
            },
          ],
        },
        {
          title: "Right sweep: building 9 drops to 4",
          body:
            "Now the same rule mirrored: `h[i] = min(h[i], h[i+1] + 1)`, scanning right to left. Building 10 is 3, so building 9 is `min(6, 3 + 1) = 4`.\n\nThe rest already fit - 5 next to 4, 4 next to 5 - so the skyline is final.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 3, 4, 4, 5, 4, 3],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 8: "compare", 9: "found" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "6 > 4 → h[9] = 4",
            },
          ],
        },
        {
          title: "Answer: 5 at building 8",
          body:
            "The tallest building is the largest value: 5 at building 8. Both sweeps are `O(n + m)` - but the array has `n` cells and `n` can be 10^9, so the next approach keeps only the restricted points.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "final skyline",
              values: [0, 1, 2, 3, 3, 4, 4, 5, 4, 3],
              states: { 7: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n + m) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pass-restrictions",
      name: "Two-pass caps + tent formula",
      tagline: "Keep only the restricted points, cap them from both sides, and compute each gap's peak in O(1).",
      time: "O(m log m)",
      space: "O(m)",
      pseudocode: [
        "pts = restrictions + [[1, 0], [n, n-1]]",
        "pts.sort()",
        "for i from len-2 down to 0:           # cap from the right",
        "    gap = pts[i+1].id - pts[i].id",
        "    pts[i].h = min(pts[i].h, pts[i+1].h + gap)",
        "best = 0",
        "for i from 1 to len-1:                # cap from the left, then peak",
        "    gap = pts[i].id - pts[i-1].id",
        "    pts[i].h = min(pts[i].h, pts[i-1].h + gap)",
        "    best = max(best, (h1 + h2 + gap) // 2)",
        "return best",
      ],
      code: `def max_height(n, restrictions):
    pts = [[1, 0], [n, n - 1]] + restrictions
    pts.sort()
    for i in range(len(pts) - 2, -1, -1):
        gap = pts[i + 1][0] - pts[i][0]
        pts[i][1] = min(pts[i][1], pts[i + 1][1] + gap)
    best = 0
    for i in range(1, len(pts)):
        gap = pts[i][0] - pts[i - 1][0]
        pts[i][1] = min(pts[i][1], pts[i - 1][1] + gap)
        h1, h2 = pts[i - 1][1], pts[i][1]
        best = max(best, (h1 + h2 + gap) // 2)
    return best`,
      steps: [
        {
          title: "Anchor both ends",
          body:
            "Two facts are always true: building 1 is 0, and building `n` is at most `n - 1` (it starts at 0 and climbs at most one per step). Represent them as two extra restrictions, `[1,0]` and `[5,4]`.\n\nEvery building between two known points is now a simple tent.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [2, 1],
                [4, 1],
                [1, 0],
                [5, 4],
              ],
              states: { "3,0": "found", "3,1": "found", "4,0": "found", "4,1": "found" },
              caption: "the last two rows are the anchors",
            },
          ],
        },
        {
          title: "Sort by building id",
          body:
            "Sorting puts the points in walking order: `[1,0], [2,1], [4,1], [5,4]`. Only neighbours matter from here on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 4],
              ],
            },
          ],
        },
        {
          title: "Right pass: [4,1] vs [5,4]",
          body:
            "Walking from the right, each point is capped by the next one plus the gap: `pts[i].h = min(pts[i].h, pts[i+1].h + gap)`. For building 4: `min(1, 4 + 1) = 1` - no change, because 1 is already far below 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 4],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "building 4 from building 5", left: "4", op: "+", right: "1", result: "5", verdictText: "min(1, 5) = 1" },
          ],
        },
        {
          title: "Right pass: [2,1] and [1,0]",
          body:
            "Building 2: `min(1, 1 + 2) = 1`. Building 1: `min(0, 1 + 1) = 0`. Nothing changes - this example's caps already fall fast enough from right to left.\n\nOn other inputs this pass is what stops a tall point sitting left of a low one from lying.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 4],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "compare", "2,1": "compare" },
            },
            { kind: "calc", label: "building 2 from building 4", left: "1", op: "+", right: "2", result: "3", verdictText: "min(1, 3) = 1" },
            { kind: "calc", label: "building 1 from building 2", left: "1", op: "+", right: "1", result: "2", verdictText: "min(0, 2) = 0" },
          ],
        },
        {
          title: "Left pass: building 2",
          body:
            "Now walk left to right: `pts[i].h = min(pts[i].h, pts[i-1].h + gap)`. Building 2 is `min(1, 0 + 1) = 1` - unchanged.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 4],
              ],
              states: { "1,0": "found", "1,1": "found", "2,0": "active", "2,1": "active" },
            },
            { kind: "calc", label: "cap building 2", left: "0", op: "+", right: "1", result: "1", verdictText: "min(1, 1) = 1" },
          ],
        },
        {
          title: "Tent between 1 and 2",
          body:
            "Between two capped points `h1` and `h2` with gap `d`, the tallest building that fits is `(h1 + h2 + d) // 2`: climb from one end, descend to the other, split the total height in half.\n\nFor `[1,0]` and `[2,1]`: `(0 + 1 + 1) // 2 = 1`, so `best = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "peak between 1 and 2", left: "0 + 1 + 1", op: "//", right: "2", result: "1" },
            {
              kind: "bars",
              label: "buildings 1..2",
              values: [0, 1],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Left pass: building 4",
          body:
            "Building 4: `min(1, 1 + 2) = 1` - still unchanged, because building 2 is only 1 tall.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 4],
              ],
              states: { "2,0": "found", "2,1": "found", "3,0": "active", "3,1": "active" },
            },
            { kind: "calc", label: "cap building 4", left: "1", op: "+", right: "2", result: "3", verdictText: "min(1, 3) = 1" },
          ],
        },
        {
          title: "Tent between 2 and 4",
          body:
            "`(1 + 1 + 2) // 2 = 2`. The gap of 2 lets the skyline rise to 2 at building 3 and come back down. `best` becomes 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "peak between 2 and 4", left: "1 + 1 + 2", op: "//", right: "2", result: "2" },
            {
              kind: "bars",
              label: "buildings 2..4",
              values: [1, 2, 1],
              states: { 1: "found" },
              caption: "the tallest point sits in the middle of the gap",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Left pass: building 5",
          body:
            "Last point: `min(4, 1 + 1) = 2`. The sentinel `[5,4]` was too optimistic - building 5 can only be 2 once building 4 is 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                ["building", "cap"],
                [1, 0],
                [2, 1],
                [4, 1],
                [5, 2],
              ],
              states: { "3,0": "found", "3,1": "found", "4,0": "active", "4,1": "active" },
            },
            {
              kind: "calc",
              label: "cap building 5",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "4 > 2 → h = 2",
            },
          ],
        },
        {
          title: "Tent between 4 and 5",
          body:
            "`(1 + 2 + 1) // 2 = 2` - the peak is at building 5 itself. `best` stays 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "peak between 4 and 5", left: "1 + 2 + 1", op: "//", right: "2", result: "2" },
            {
              kind: "bars",
              label: "buildings 4..5",
              values: [1, 2],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Answer: 2",
          body:
            "Only the restricted points were processed - 4 points instead of 5 buildings, and on real inputs `m` is at most 10^5 while `n` can be 10^9. Sorting dominates: `O(m log m)`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "final skyline",
              values: [0, 1, 2, 1, 2],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m log m) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
