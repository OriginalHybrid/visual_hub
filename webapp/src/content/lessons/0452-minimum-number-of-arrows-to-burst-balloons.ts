import type { Lesson } from "../../lib/types";

export const minimumNumberOfArrows: Lesson = {
  question: 452,
  statement:
    "Each balloon is given as `points[i] = [xstart, xend]` - a horizontal span on the x-axis. An arrow shot at position `x` bursts every balloon with `xstart <= x <= xend`. Return the minimum number of arrows that bursts all balloons.",
  example: {
    input: "points = [[10,16],[2,8],[1,6],[7,12]]",
    output: "2",
    explanation:
      "Shoot at x = 6: it bursts [1,6] and [2,8]. A second arrow at x = 12 (11 works too) bursts [7,12] and [10,16].",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "sort-start-merge",
      name: "Sort by start, merge overlaps",
      tagline:
        "Overlapping balloons share a window - its right edge is the smallest end, and one arrow at that edge bursts them all.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "points.sort()                        # by start, then end",
        "arrows, i = 0, 0",
        "while i < n:",
        "    right = points[i].end            # the group's shared window",
        "    j = i + 1",
        "    while j < n and points[j].start <= right:",
        "        right = min(right, points[j].end)",
        "        j += 1",
        "    arrows += 1                      # one arrow at right",
        "    i = j",
        "return arrows",
      ],
      code: `def find_min_arrow_shots(points):
    points.sort()
    arrows, i = 0, 0
    while i < len(points):
        right = points[i][1]
        j = i + 1
        while j < len(points) and points[j][0] <= right:
            right = min(right, points[j][1])
            j += 1
        arrows += 1
        i = j
    return arrows`,
      steps: [
        {
          title: "Sort by start",
          body:
            "Overlap is easiest to see left to right, so order the balloons by their left edge.\n\nThe small number under each cell is the balloon's original position - it plays no role in the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "points (sorted)",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              caption: "original positions below",
            },
            { kind: "vars", items: [{ name: "arrows", value: "0" }] },
          ],
        },
        {
          title: "Open the first group",
          body:
            "`right = points[0][1] = 6` - the tightest right edge seen so far - and `j = 1` scans the rest.\n\nThe invariant: every balloon in the group contains `right`, so one arrow at 6 can burst them all.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "6" },
                { name: "arrows", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Does [2,8] contain 6?",
          body:
            "A balloon joins the group only if it overlaps the window: compute `2 <= 6` first.\n\nTrue - 6 lies between 2 and 8, so an arrow at 6 would burst this balloon too.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 ≤ 6", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "starts inside the window → join",
            },
          ],
        },
        {
          title: "Shrink to min(6, 8) = 6",
          body:
            "The arrow must burst every member, so the window keeps the smallest end: `min(6, 8) = 6` - unchanged, [1,6] is still the tightest.\n\n`j` moves on to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "active", 1: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "min(6, 8) = 6", state: "found" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Does [7,12] contain 6?",
          body:
            "Compute `7 <= 6`.\n\nFalse - [7,12] starts after 6, so the arrow at 6 would miss it. The group is complete.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "6",
              result: "False",
              verdict: "too-big",
              verdictText: "7 > 6 → outside the window",
            },
          ],
        },
        {
          title: "First arrow at x = 6",
          body:
            "`arrows = 1` and `i = j = 2`: the burst balloons are behind us and the scan restarts at [7,12].\n\nOne arrow at 6 is enough because 6 lies inside every balloon of the group.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "arrows", value: "1", state: "new" },
                { name: "arrow", value: "x = 6" },
              ],
            },
          ],
        },
        {
          title: "Open the next group",
          body:
            "`right = points[2][1] = 12` and `j = 3`. The same question repeats for [10,16].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "12" },
                { name: "arrows", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Does [10,16] contain 12?",
          body:
            "Compute `10 <= 12`.\n\nTrue - 12 lies between 10 and 16, so [10,16] joins the group.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "10 ≤ 12", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "≤",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "starts inside the window → join",
            },
          ],
        },
        {
          title: "Shrink to min(12, 16) = 12",
          body:
            "`min(12, 16) = 12` - unchanged. `j` becomes 4, which equals `len(points)`, so the inner loop ends: there are no balloons left to check.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "min(12, 16) = 12", state: "found" },
                { name: "j", value: "4 = n" },
              ],
            },
          ],
        },
        {
          title: "Second arrow at x = 12",
          body:
            "`arrows = 2`, `i = 4` - the outer loop ends as well.\n\nTwo arrows cover all four balloons: 6 bursts [1,6] and [2,8]; 12 bursts [7,12] and [10,16].",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "arrows", value: "2", state: "new" },
                { name: "arrow", value: "x = 12" },
              ],
            },
          ],
        },
        {
          title: "Return arrows = 2",
          body:
            "One sort plus one scan of the points: O(n log n) time and O(1) extra space. The window only ever shrinks, and each balloon is visited once.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "arrows at x = 6 and x = 12" }],
        },
      ],
    },
    {
      id: "sort-end-greedy",
      name: "Sort by end, shoot at each end",
      tagline:
        "The balloon that ends first must be burst - shooting at its end is never worse than any other spot.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "points.sort(key=end)",
        "arrows, last = 0, -inf      # last = position of the last arrow",
        "for start, end in points:",
        "    if start > last:       # not burst by any arrow yet",
        "        arrows += 1",
        "        last = end         # shoot at this balloon's end",
        "return arrows",
      ],
      code: `def find_min_arrow_shots(points):
    points.sort(key=lambda p: p[1])
    arrows, last = 0, float("-inf")
    for start, end in points:
        if start > last:
            arrows += 1
            last = end
    return arrows`,
      steps: [
        {
          title: "Sort by end",
          body:
            "Why by end? The balloon that ends first is the most urgent - whatever arrow bursts it must be at or before its end, so shooting exactly at that end can never be worse.\n\nHere the ends 6 < 8 < 12 < 16 happen to give the same order as the starts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "points (sorted by end)",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              caption: "original positions below",
            },
            {
              kind: "vars",
              items: [
                { name: "arrows", value: "0" },
                { name: "last", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "1 > −∞ → shoot",
          body:
            "`last` is where the most recent arrow was planted; `−∞` means none yet. Compute `1 > −∞`.\n\nTrue - nothing covers [1,6], so a new arrow is needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "1", op: ">", right: "−∞", result: "True", verdict: "match", verdictText: "no arrow yet → shoot" },
          ],
        },
        {
          title: "Shoot at x = 6",
          body:
            "Plant the arrow at the balloon's end: `last = 6`, `arrows = 1`.\n\nShooting at the end is safe: any arrow bursting [1,6] sits at x ≤ 6, and moving it right to 6 only adds balloons it hits - none are lost.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "arrows", value: "1", state: "new" },
                { name: "last", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 > 6 → already burst",
          body:
            "Compute `2 > 6`.\n\nFalse - the arrow at 6 lies inside [2,8] (2 ≤ 6 ≤ 8), so this balloon is already burst. No new arrow.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", left: "2", op: ">", right: "6", result: "False", verdict: "too-small", verdictText: "6 lies inside [2,8] → covered" },
          ],
        },
        {
          title: "7 > 6 → new arrow needed",
          body:
            "Compute `7 > 6`.\n\nTrue - [7,12] starts after the arrow at 6, so nothing shot so far can burst it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 1: "found", 2: "compare" },
            },
            { kind: "calc", left: "7", op: ">", right: "6", result: "True", verdict: "match", verdictText: "starts after the last arrow → shoot" },
          ],
        },
        {
          title: "Shoot at x = 12",
          body:
            "Again at the end of the first unburst balloon: `last = 12`, `arrows = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "arrows", value: "2", state: "new" },
                { name: "last", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "10 > 12 → already burst",
          body:
            "Compute `10 > 12`.\n\nFalse - 12 lies inside [10,16], so the second arrow covers it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1, 6]", "[2, 8]", "[7, 12]", "[10, 16]"],
              indexLabels: ["2", "1", "3", "0"],
              states: { 2: "found", 3: "compare" },
            },
            { kind: "calc", left: "10", op: ">", right: "12", result: "False", verdict: "too-small", verdictText: "12 lies inside [10,16] → covered" },
          ],
        },
        {
          title: "Return arrows = 2",
          body:
            "After one sort, each balloon is checked once: O(n log n) time, O(1) extra space. Always shooting at the earliest end is the greedy choice that makes the count minimal.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "arrows at x = 6 and x = 12" }],
        },
      ],
    },
  ],
};
