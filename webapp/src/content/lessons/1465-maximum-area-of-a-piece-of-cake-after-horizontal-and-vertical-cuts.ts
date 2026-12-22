import type { Lesson } from "../../lib/types";

export const maximumAreaOfAPieceOfCakeAfterHorizontalAndVerticalCuts: Lesson = {
  question: 1465,
  statement:
    "You are given a rectangular cake of height `h` and width `w`, plus arrays `horizontalCuts` and `verticalCuts` with the positions of full-length cuts. After making every cut, return the maximum area of a piece, modulo `10^9 + 7`.",
  example: {
    input: "h = 5, w = 4, horizontalCuts = [1, 2, 4], verticalCuts = [1, 3]",
    output: "4",
    explanation: "The largest row gap is 4 − 2 = 2 and the largest column gap is 3 − 1 = 2, so the biggest piece is 2 × 2 = 4.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force: every piece",
      tagline: "Build the full grid of pieces and measure each one.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "rows = sorted([0] + horizontalCuts + [h])",
        "cols = sorted([0] + verticalCuts + [w])",
        "best = 0",
        "for i in 0 .. len(rows) - 2:",
        "    for j in 0 .. len(cols) - 2:",
        "        area = (rows[i+1] - rows[i]) * (cols[j+1] - cols[j])",
        "        best = max(best, area)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_area(h, w, horizontal_cuts, vertical_cuts):
    rows = sorted([0] + horizontal_cuts + [h])
    cols = sorted([0] + vertical_cuts + [w])
    best = 0
    for i in range(len(rows) - 1):
        for j in range(len(cols) - 1):
            area = (rows[i+1] - rows[i]) * (cols[j+1] - cols[j])
            best = max(best, area)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Add the cake edges, then sort",
          body:
            "A cut at position `x` only matters relative to the lines next to it - and the cake borders are lines too. So the horizontal boundaries are `[0] + horizontalCuts + [h]`.\n\nSorting gives `[0, 1, 2, 4, 5]`. Two consecutive entries bound one row of pieces, so their difference is that row's height.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "horizontal boundaries",
              values: [0, 1, 2, 4, 5],
              caption: "cake edge 0, the cuts, cake edge h = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "5" },
                { name: "horizontalCuts", value: "[1, 2, 4]" },
              ],
            },
          ],
        },
        {
          title: "Same for the vertical lines",
          body:
            "`[0] + verticalCuts + [w]` sorts to `[0, 1, 3, 4]`. The cake is now a grid: 4 row gaps times 3 column gaps = **12 pieces**.\n\nThe brute force simply measures all of them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "vertical boundaries",
              values: [0, 1, 3, 4],
              caption: "cake edge 0, the cuts, cake edge w = 4",
            },
            { kind: "calc", label: "pieces", left: "4", op: "×", right: "3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "w", value: "4" },
                { name: "verticalCuts", value: "[1, 3]" },
              ],
            },
          ],
        },
        {
          title: "best starts at 0",
          body:
            "`best` keeps the largest area found so far. Before any piece is measured it is 0 - every real piece will beat it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "vars", items: [{ name: "best", value: "0" }] }],
        },
        {
          title: "First piece: 1 × 1 = 1",
          body:
            "`i = 0, j = 0`: the first row gap is `1 - 0 = 1` and the first column gap is `1 - 0 = 1`.\n\nThe shaded window marks the two boundaries of this piece. Area `1 × 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [0, 1, 2, 4, 5],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 3, 4],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "1 beats 0 → best = 1",
          body:
            "`max(0, 1) = 1`, so `best` becomes 1. Then `j` moves on and the next column gap is measured.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "1", state: "new" }] }],
        },
        {
          title: "Next column: 1 × 2 = 2",
          body:
            "With `j = 1` the column gap is `3 - 1 = 2`, while the row gap stays 1.\n\nArea `1 × 2 = 2` - bigger than the current best.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [0, 1, 2, 4, 5],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 3, 4],
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "2 beats 1 → best = 2",
          body:
            "Update: `best = 2`. The first row is done; the loop moves to `i = 1`, whose row gap is also 1, so nothing changes there.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "2", state: "new" }] }],
        },
        {
          title: "The tallest row gap: 2 × 2 = 4",
          body:
            "At `i = 2` the row gap is `4 - 2 = 2`. Combined with the column gap `3 - 1 = 2` that gives `2 × 2 = 4` - bigger than anything seen so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [0, 1, 2, 4, 5],
              states: { 2: "active", 3: "compare" },
              window: { from: 2, to: 3 },
              connectors: [{ from: 2, to: 3, label: "gap 2", tone: "amber" }],
            },
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 3, 4],
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "new best",
            },
          ],
        },
        {
          title: "4 beats 2 → best = 4",
          body:
            "`max(2, 4) = 4`, so `best` becomes 4. The matrix lists every piece - 4 is the largest value in it, so nothing later can raise `best`.\n\nIts rows are the row gaps `[1, 1, 2, 1]` and its columns the column gaps `[1, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "every piece area",
              rows: [
                [1, 2, 1],
                [1, 2, 1],
                [2, 4, 2],
                [1, 2, 1],
              ],
              states: { "2,1": "found" },
              caption: "row gaps [1, 1, 2, 1] × column gaps [1, 2, 1]",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4", state: "found" },
                { name: "pieces checked", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Return 4 % (10^9 + 7)",
          body:
            "The final line takes the best area modulo `10^9 + 7`. Here 4 is far below the modulus, so the answer is simply 4.\n\nThe modulo matters for huge cakes - the area itself can overflow a 32-bit integer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "10^9 + 7", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "largest piece = 2 × 2" },
          ],
        },
      ],
    },
    {
      id: "sort-max-gap",
      name: "Sort + max gap",
      tagline: "The biggest piece is just the biggest row gap times the biggest column gap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rows = sorted([0] + horizontalCuts + [h])",
        "cols = sorted([0] + verticalCuts + [w])",
        "max_h = max consecutive difference in rows",
        "max_w = max consecutive difference in cols",
        "return max_h * max_w % (10**9 + 7)",
      ],
      code: `def max_area(h, w, horizontal_cuts, vertical_cuts):
    rows = sorted([0] + horizontal_cuts + [h])
    cols = sorted([0] + vertical_cuts + [w])
    max_h = max(b - a for a, b in zip(rows, rows[1:]))
    max_w = max(b - a for a, b in zip(cols, cols[1:]))
    return max_h * max_w % (10**9 + 7)`,
      steps: [
        {
          title: "Only the gaps matter",
          body:
            "Every piece is the intersection of one row gap and one column gap, so its area is `row_gap × col_gap`. The two directions are independent - which means the largest piece is exactly `max(row gaps) × max(col gaps)`.\n\nStart by sorting the horizontal boundaries: `[0, 1, 2, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [0, 1, 2, 4, 5],
              caption: "cake edge 0, cuts, cake edge h = 5",
            },
            { kind: "vars", items: [{ name: "h", value: "5" }] },
          ],
        },
        {
          title: "Sort the vertical boundaries too",
          body:
            "`[0] + verticalCuts + [w]` sorted is `[0, 1, 3, 4]`. Consecutive entries are the column gaps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 3, 4],
              caption: "cake edge 0, cuts, cake edge w = 4",
            },
            { kind: "vars", items: [{ name: "w", value: "4" }] },
          ],
        },
        {
          title: "Measure every row gap",
          body:
            "Walk the sorted rows and subtract neighbours: `1-0`, `2-1`, `4-2`, `5-4` → `1, 1, 2, 1`.\n\nThe bars show those gaps - the tallest bar is the tallest row of pieces.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "row gaps",
              values: [1, 1, 2, 1],
              caption: "rows[i+1] − rows[i]",
            },
            { kind: "vars", items: [{ name: "gaps", value: "[1, 1, 2, 1]" }] },
          ],
        },
        {
          title: "max_h = 2",
          body:
            "Taking the maximum of the four gaps gives `max_h = 2` - the biggest height any piece can have.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "row gaps",
              values: [1, 1, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_h", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Measure every column gap",
          body:
            "Same walk over `[0, 1, 3, 4]`: `1-0`, `3-1`, `4-3` → `1, 2, 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "column gaps",
              values: [1, 2, 1],
              caption: "cols[j+1] − cols[j]",
            },
            { kind: "vars", items: [{ name: "gaps", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "max_w = 2",
          body: "The largest column gap is 2, so `max_w = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "column gaps",
              values: [1, 2, 1],
              states: { 1: "found" },
              pointers: [{ name: "max", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_w", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Multiply: 2 × 2 = 4",
          body:
            "The largest possible piece is the product of the two independent maxima: `2 × 2 = 4`.\n\nNo piece can be taller than `max_h` or wider than `max_w`, so none can beat this.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "largest piece",
            },
          ],
        },
        {
          title: "Modulo and return",
          body:
            "`4 % (10^9 + 7) = 4`, so the answer is 4. Sorting dominates: `O(n log n)` for n cuts, versus O(n²) pieces in the brute force.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "10^9 + 7", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "2 × 2 · O(n log n)" },
          ],
        },
      ],
    },
  ],
};
