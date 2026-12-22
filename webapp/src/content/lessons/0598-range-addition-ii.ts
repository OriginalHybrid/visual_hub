import type { Lesson } from "../../lib/types";

export const rangeAdditionII: Lesson = {
  question: 598,
  statement:
    "You are given an `m x n` matrix initially filled with zeros and a list of operations `ops`, where `ops[i] = [a, b]` adds 1 to every cell `M[x][y]` with `0 <= x < a` and `0 <= y < b`. After running every operation, return how many cells contain the maximum value.",
  example: {
    input: "m = 3, n = 3, ops = [[2,2],[3,3]]",
    output: "4",
    explanation:
      "After [2,2] the top-left 2×2 block is 1. After [3,3] every cell gains one more: [[2,2,1],[2,2,1],[1,1,1]]. The maximum is 2 and four cells hold it.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the grid",
      tagline: "Build the matrix, run every operation cell by cell, then count the maximum.",
      time: "O(p·m·n)",
      space: "O(m·n)",
      pseudocode: [
        "grid = m x n matrix of zeros",
        "for each op [a, b]:",
        "    for r in 0..a-1:",
        "        for c in 0..b-1:",
        "            grid[r][c] += 1",
        "best = maximum cell value",
        "return number of cells equal to best",
      ],
      code: `def max_count(m, n, ops):
    grid = [[0] * n for _ in range(m)]
    for a, b in ops:
        for r in range(a):
            for c in range(b):
                grid[r][c] += 1
    best = max(max(row) for row in grid)
    return sum(cell == best for row in grid for cell in row)`,
      steps: [
        {
          title: "Start with a 3×3 grid of zeros",
          body:
            "The most literal solution: build the matrix the problem describes and actually run every operation on it.\n\n`m = 3` rows by `n = 3` columns gives 9 cells, all starting at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "m = 3 rows · n = 3 columns",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "ops", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Op [2,2]: how many cells?",
          body:
            "Each op `[a, b]` increments the top-left rectangle of `a` rows and `b` columns. For `[2,2]` that is rows 0-1 and columns 0-1.\n\nCount before touching anything: `2 × 2 = 4` cells.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "rows 0-1 × columns 0-1",
            },
            { kind: "calc", label: "a × b", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Add 1 to those 4 cells",
          body:
            "The nested loops visit exactly that rectangle and run `grid[r][c] += 1` on each visit.\n\nTouched cells go from 0 to 1; everything else stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [1, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "4 increments done",
            },
            { kind: "calc", label: "each touched cell", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Op [3,3]: the whole grid",
          body:
            "The second op is `[3,3]`: `a = 3` rows and `b = 3` columns - every cell. Compute `3 × 3 = 9` first.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [1, 1, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "all 9 cells are inside [3,3]",
            },
            { kind: "calc", label: "a × b", left: "3", op: "×", right: "3", result: "9" },
          ],
        },
        {
          title: "Add 1 everywhere",
          body:
            "Every cell gains one. The four cells that were already 1 become 2, the other five become 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
                [1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "after both operations",
            },
            {
              kind: "vars",
              items: [{ name: "increments done", value: "4 + 9 = 13" }],
            },
          ],
        },
        {
          title: "Maximum cell value = 2",
          body:
            "Scan the rows: `max([2,2,1]) = 2` for each row, so the overall maximum is 2.\n\nOnly the top-left 2×2 block holds it - those cells are highlighted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "best = 2",
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "2 is the maximum",
            },
          ],
        },
        {
          title: "Count cells equal to 2 → 4",
          body:
            "One last pass counts the cells that equal the maximum: four of them.\n\nCorrect answer - but we performed 13 increments to get it. The next approaches count without simulating the grid.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "cells holding the maximum 2" },
          ],
        },
      ],
    },
    {
      id: "coverage-counters",
      name: "Row/column counters",
      tagline: "Count how many ops touch each row and column, then multiply the fully covered ones.",
      time: "O(p + m + n)",
      space: "O(m + n)",
      pseudocode: [
        "rows = [0]*m, cols = [0]*n",
        "for each op [a, b]:",
        "    rows[0..a-1] += 1",
        "    cols[0..b-1] += 1",
        "total = number of ops",
        "full_rows = rows equal to total",
        "full_cols = cols equal to total",
        "return full_rows * full_cols",
      ],
      code: `def max_count(m, n, ops):
    rows = [0] * m
    cols = [0] * n
    for a, b in ops:
        for r in range(a):
            rows[r] += 1
        for c in range(b):
            cols[c] += 1
    total = len(ops)
    full_rows = sum(count == total for count in rows)
    full_cols = sum(count == total for count in cols)
    return full_rows * full_cols`,
      steps: [
        {
          title: "Row and column counters",
          body:
            "Instead of remembering every cell, count how many ops touch each row and each column. A cell `(r, c)` is covered by an op exactly when the op covers row `r` and column `c`.\n\nSo a cell is covered by every op only when both of its counters equal the number of ops.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "rows (ops touching each row)", values: [0, 0, 0] },
            { kind: "array", label: "cols (ops touching each column)", values: [0, 0, 0] },
          ],
        },
        {
          title: "Op [2,2] → rows 0-1 gain 1",
          body:
            "`a = 2` touches rows 0 and 1. Each of their counters goes from 0 to 1: `0 + 1 = 1`.\n\nRow 2 is untouched and stays 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [1, 1, 0],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "calc", label: "rows[0], rows[1]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Op [2,2] → cols 0-1 gain 1",
          body:
            "`b = 2` touches columns 0 and 1 in exactly the same way: `0 + 1 = 1` for each.\n\nColumn 2 stays 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [1, 1, 0],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "calc", label: "cols[0], cols[1]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Op [3,3] → rows 0-2 gain 1",
          body:
            "`a = 3` now touches all three rows: `1 + 1 = 2` twice and `0 + 1 = 1` once.\n\nThe row array becomes `[2, 2, 1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [2, 2, 1],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", label: "rows[0], rows[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Op [3,3] → cols 0-2 gain 1",
          body:
            "Same for the columns: `[1, 1, 0]` becomes `[2, 2, 1]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [2, 2, 1],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", label: "cols[0], cols[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "total = len(ops) = 2",
          body:
            "The largest cell value is the number of ops, because cell (0,0) sits inside every rectangle. So a row or column is fully covered exactly when its counter equals `total = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "rows", value: "[2, 2, 1]" },
                { name: "cols", value: "[2, 2, 1]" },
              ],
            },
          ],
        },
        {
          title: "Rows equal to 2: two",
          body:
            "Compare each counter with the target: rows 0 and 1 are `2 == 2` (True), row 2 is `1 == 2` (False).\n\nSo `full_rows = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "rows",
              values: [2, 2, 1],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "row 2 is not covered by every op",
            },
          ],
        },
        {
          title: "Cols equal to 2: two",
          body:
            "The same comparison for the columns: `[2, 2, 1]` has two entries equal to 2, so `full_cols = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [2, 2, 1],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "column 2 is not covered by every op",
            },
          ],
        },
        {
          title: "Multiply: 2 × 2 = 4",
          body:
            "Each fully covered row pairs with each fully covered column, so the maximal cells number `full_rows × full_cols = 2 × 2 = 4`.\n\nSame answer, but we only ever updated counters - never the individual cells.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "4 maximal cells",
            },
            { kind: "answer", label: "return", value: "4", sub: "2 full rows × 2 full columns" },
          ],
        },
      ],
    },
    {
      id: "min-bounds",
      name: "Min row/col bounds",
      tagline: "The overlap is just the smallest height and width seen in any op - multiply them.",
      time: "O(p)",
      space: "O(1)",
      pseudocode: [
        "for each op [a, b]:",
        "    m = min(m, a)",
        "    n = min(n, b)",
        "return m * n",
      ],
      code: `def max_count(m, n, ops):
    for a, b in ops:
        m = min(m, a)
        n = min(n, b)
    return m * n`,
      steps: [
        {
          title: "The overlap sits in the top-left corner",
          body:
            "Cell (0,0) is inside every op's rectangle, so it always ends with the maximum value. The maximal cells are exactly the cells covered by every op - the intersection of all rectangles.\n\nStart with `m = 3` rows and `n = 3` columns: the intersection is the whole grid, and each op can only shrink it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "overlap so far",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "found" },
              caption: "every op contains (0,0)",
            },
            {
              kind: "vars",
              items: [
                { name: "m (rows)", value: "3" },
                { name: "n (cols)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Op [2,2] → min(3, 2) rows",
          body:
            "The first op is only 2 rows tall, so the overlap can be at most 2 rows. Compute `min(3, 2) = 2` first, then shrink `m`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "overlap so far",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
              caption: "row 2 is outside [2,2]",
            },
            {
              kind: "calc",
              label: "m = min(m, a)",
              left: "3",
              op: "min",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "3 > 2 → keep 2",
            },
          ],
        },
        {
          title: "Op [2,2] → min(3, 2) cols",
          body:
            "The op is 2 columns wide too: `min(3, 2) = 2`. The intersection is now the 2×2 block in the corner.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "overlap so far",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "out",
                "1,2": "out",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
              caption: "the overlap is now 2×2",
            },
            {
              kind: "calc",
              label: "n = min(n, b)",
              left: "3",
              op: "min",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "3 > 2 → keep 2",
            },
          ],
        },
        {
          title: "Op [3,3] → min(2, 3) rows",
          body:
            "The second op is 3 rows tall - wider than the current overlap. Compute `min(2, 3) = 2`: nothing changes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "overlap so far",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "out",
                "1,2": "out",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
            },
            {
              kind: "calc",
              label: "m = min(m, a)",
              left: "2",
              op: "min",
              right: "3",
              result: "2",
              verdictText: "3 is wider → keep 2",
            },
          ],
        },
        {
          title: "Op [3,3] → min(2, 3) cols",
          body:
            "Same for the columns: `min(2, 3) = 2`. After every op the overlap is still 2 rows by 2 columns.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "overlap so far",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "out",
                "1,2": "out",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
            },
            {
              kind: "calc",
              label: "n = min(n, b)",
              left: "2",
              op: "min",
              right: "3",
              result: "2",
              verdictText: "3 is wider → keep 2",
            },
          ],
        },
        {
          title: "m × n = 2 × 2 = 4",
          body:
            "Multiply the final bounds: `2 × 2 = 4` cells receive the maximum value.\n\nOne pass over the ops - O(p) time, O(1) space. If `ops` were empty the answer would simply be `m × n`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "counts after both ops",
              rows: [
                [2, 2, 1],
                [2, 2, 1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "0,2": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "the 2×2 overlap holds the maximum",
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "4 maximal cells",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(p) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
