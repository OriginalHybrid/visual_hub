import type { CellState, Lesson } from "../../lib/types";

const grid = [
  [7, 1, 4, 5, 6],
  [2, 5, 1, 6, 4],
  [1, 5, 4, 3, 2],
  [1, 2, 7, 3, 4],
];

/** 2D prefix table: P[r][c] = sum of grid[0..r-1][0..c-1]. */
const prefix2d = [
  [0, 0, 0, 0, 0, 0],
  [0, 7, 8, 12, 17, 23],
  [0, 9, 15, 20, 31, 41],
  [0, 10, 21, 30, 44, 56],
  [0, 11, 24, 40, 57, 73],
];

/** Per-row prefix sums: prefixRow[i][j] = sum of grid[i][0..j-1]. */
const prefixRow = [
  [0, 7, 8, 12, 17, 23],
  [0, 2, 7, 8, 14, 18],
  [0, 1, 6, 10, 13, 15],
  [0, 1, 3, 10, 13, 17],
];

/** Per-column prefix sums: prefixCol[j][i] = sum of grid[0..i-1][j]. */
const prefixCol = [
  [0, 7, 9, 10, 11],
  [0, 1, 6, 11, 13],
  [0, 4, 5, 9, 16],
  [0, 5, 11, 14, 17],
  [0, 6, 10, 12, 16],
];

type Cell = [number, number];

function mark(cells: Cell[], state: CellState): Record<string, CellState> {
  const states: Record<string, CellState> = {};
  for (const [r, c] of cells) states[`${r},${c}`] = state;
  return states;
}

function block(i: number, j: number, k: number): Cell[] {
  const cells: Cell[] = [];
  for (let r = i; r < i + k; r += 1) {
    for (let c = j; c < j + k; c += 1) cells.push([r, c]);
  }
  return cells;
}

function rowCells(r: number, j: number, k: number): Cell[] {
  return Array.from({ length: k }, (_, d) => [r, j + d] as Cell);
}

function colCells(c: number, i: number, k: number): Cell[] {
  return Array.from({ length: k }, (_, d) => [i + d, c] as Cell);
}

function diagCells(i: number, j: number, k: number): Cell[] {
  return Array.from({ length: k }, (_, d) => [i + d, j + d] as Cell);
}

function antiCells(i: number, j: number, k: number): Cell[] {
  return Array.from({ length: k }, (_, d) => [i + d, j + k - 1 - d] as Cell);
}

export const largestMagicSquare: Lesson = {
  question: 1895,
  statement:
    "A `k x k` magic square is a `k x k` grid where every row sum, every column sum and both diagonal sums are all equal (the values do not need to be distinct). Given an `m x n` integer `grid`, return the side length `k` of the largest magic square found inside it. Every `1 x 1` grid is trivially magic.",
  example: {
    input: "grid = [[7,1,4,5,6],[2,5,1,6,4],[1,5,4,3,2],[1,2,7,3,4]]",
    output: "3",
    explanation: "The 3 x 3 at rows 1-3, columns 1-3 has every row, column and diagonal equal to 12.",
  },
  tags: ["Array", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every square size from biggest to smallest and add every line by hand.",
      time: "O(m·n·min(m, n)³)",
      space: "O(1)",
      pseudocode: [
        "for k from min(m, n) down to 1:",
        "    for each top-left (i, j) where a k×k square fits:",
        "        target = sum of the first row",
        "        if any row sum != target: reject",
        "        if any column sum != target: reject",
        "        if a diagonal sum != target: reject",
        "        return k    # found the largest",
        "return 1",
      ],
      code: `def largest_magic_square(grid):
    m, n = len(grid), len(grid[0])
    for k in range(min(m, n), 0, -1):
        for i in range(m - k + 1):
            for j in range(n - k + 1):
                target = sum(grid[i][j:j + k])
                if not all(sum(grid[r][j:j + k]) == target
                           for r in range(i, i + k)):
                    continue
                if not all(sum(grid[r][c] for r in range(i, i + k)) == target
                           for c in range(j, j + k)):
                    continue
                diag = sum(grid[i + d][j + d] for d in range(k))
                anti = sum(grid[i + d][j + k - 1 - d] for d in range(k))
                if diag == target and anti == target:
                    return k
    return 1`,
      steps: [
        {
          title: "Biggest square first",
          body:
            "A magic square must fit inside the grid, so the largest size worth trying is `min(m, n) = min(4, 5) = 4`.\n\nSizes are tried from big to small: the first square that passes is automatically the answer, so once a size works nothing smaller needs to be examined.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              caption: "4 × 5 grid - a 4 × 4 square fits in two places",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "5" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "(0,0): first row sets 17",
          body:
            "Take the 4 × 4 window at the top-left corner. Its first row is `7 + 1 + 4 + 5 = 17`, and that becomes the target: every other row, every column and both diagonals must also equal 17.\n\nNothing has been verified yet - 17 is only the number to test against.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...mark(block(0, 0, 4), "visited"), ...mark(rowCells(0, 0, 4), "active") },
              caption: "the 4 × 4 at (0,0) - first row in focus",
            },
            { kind: "calc", label: "target = row 0", left: "7", op: "+", right: "1 + 4 + 5", result: "17" },
          ],
        },
        {
          title: "Row 1: 14 ≠ 17 → reject",
          body:
            "Add the next row of the same window: `2 + 5 + 1 + 6 = 14`, which is not 17.\n\nOne bad row is enough. `all(...)` is False, `continue` fires, and rows 2-3, every column and both diagonals are never even summed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...mark(block(0, 0, 4), "visited"), ...mark(rowCells(1, 0, 4), "compare") },
              caption: "row 1 of the same window",
            },
            { kind: "calc", label: "row 1", left: "2", op: "+", right: "5 + 1 + 6", result: "14", verdictText: "14 ≠ target 17 → reject" },
          ],
        },
        {
          title: "(0,1): rows 16, 16, 14",
          body:
            "Shift the 4 × 4 one column right. This time two rows agree - `1+4+5+6 = 16` and `5+1+6+4 = 16` - but the third breaks the pattern: `5+4+3+2 = 14`.\n\nRejected as well, so no 4 × 4 square is magic.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(0, 1, 4), "visited"),
                ...mark(rowCells(0, 1, 4), "found"),
                ...mark(rowCells(1, 1, 4), "found"),
                ...mark(rowCells(2, 1, 4), "compare"),
              },
              caption: "the 4 × 4 at (0,1)",
            },
            { kind: "calc", label: "row 2", left: "5", op: "+", right: "4 + 3 + 2", result: "14", verdictText: "third row ≠ 16 → reject" },
          ],
        },
        {
          title: "No 4 × 4 works → k = 3",
          body:
            "Both placements failed, so the outer loop drops to `k = 3`. Now `2 × 3 = 6` placements fit - more windows, but each one is smaller and cheaper to check.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              caption: "no 4 × 4 is magic - shrink to 3 × 3",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3", state: "new" },
                { name: "3 × 3 placements", value: "6" },
              ],
            },
          ],
        },
        {
          title: "(0,0): 12, then 8 → reject",
          body:
            "First 3 × 3 at the corner: the target is `7 + 1 + 4 = 12`, but the next row is `2 + 5 + 1 = 8`.\n\nRejected on the second row - again without finishing the square.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...mark(block(0, 0, 3), "visited"), ...mark(rowCells(1, 0, 3), "compare") },
              caption: "the 3 × 3 at (0,0)",
            },
            { kind: "calc", label: "row 1", left: "2", op: "+", right: "5 + 1", result: "8", verdictText: "8 ≠ target 12 → reject" },
          ],
        },
        {
          title: "Three more placements fail",
          body:
            "The same check runs at (0,1), (0,2) and (1,0). Each first row sets its own target and the second row breaks it.\n\nEvery entry below is a computed row sum, not a guess.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              caption: "still hunting for a 3 × 3",
            },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "(0,1)", value: "rows 10, 12 → reject", state: "muted" },
                { key: "(0,2)", value: "rows 15, 11 → reject", state: "muted" },
                { key: "(1,0)", value: "rows 8, 10 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,1): rows 12, 12, 12",
          body:
            "The window in the middle: target `5 + 1 + 6 = 12`, then `5 + 4 + 3 = 12` and `2 + 7 + 3 = 12`.\n\nThe row check finally passes, so the code moves on to columns.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(rowCells(1, 1, 3), "found"),
                ...mark(rowCells(2, 1, 3), "found"),
                ...mark(rowCells(3, 1, 3), "found"),
              },
              caption: "the 3 × 3 at (1,1)",
            },
            { kind: "calc", label: "row 0", left: "5", op: "+", right: "1 + 6", result: "12" },
            { kind: "calc", label: "row 1", left: "5", op: "+", right: "4 + 3", result: "12" },
            { kind: "calc", label: "row 2", left: "2", op: "+", right: "7 + 3", result: "12" },
          ],
        },
        {
          title: "Columns: 12, 12, 12",
          body:
            "Columns are summed exactly the same way: `5+5+2`, `1+4+7`, `6+3+3` - all three equal 12.\n\nSix lines agree so far. Only the diagonals are left.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(colCells(1, 1, 3), "active"),
                ...mark(colCells(2, 1, 3), "active"),
                ...mark(colCells(3, 1, 3), "active"),
              },
            },
            { kind: "calc", label: "col 0", left: "5", op: "+", right: "5 + 2", result: "12" },
            { kind: "calc", label: "col 1", left: "1", op: "+", right: "4 + 7", result: "12" },
            { kind: "calc", label: "col 2", left: "6", op: "+", right: "3 + 3", result: "12" },
          ],
        },
        {
          title: "Diagonals: 12 and 12",
          body:
            "Main diagonal `5+4+3 = 12`; anti-diagonal `6+4+2 = 12`.\n\nBoth equal the target, so the last gate passes as well.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(diagCells(1, 1, 3), "found"),
                ...mark(antiCells(1, 1, 3), "compare"),
              },
              caption: "both diagonals of the 3 × 3",
            },
            { kind: "calc", label: "main diagonal", left: "5", op: "+", right: "4 + 3", result: "12", verdict: "match" },
            { kind: "calc", label: "anti-diagonal", left: "6", op: "+", right: "4 + 2", result: "12", verdict: "match" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every line equals 12, so this square is magic and `return k` fires immediately with `k = 3`.\n\nSizes 2 and 1 are never examined - 3 is the largest answer still possible.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: mark(block(1, 1, 3), "found"),
              caption: "the largest magic square",
            },
            { kind: "answer", label: "return", value: "3", sub: "every line of the 3 × 3 is 12" },
          ],
        },
      ],
    },
    {
      id: "prefix-2d",
      name: "2D prefix sums",
      tagline: "Precompute every corner-total once, then any row or column is four lookups.",
      time: "O(m·n·min(m, n)²)",
      space: "O(m·n)",
      pseudocode: [
        "P[r][c] = sum of grid[0..r-1][0..c-1]",
        "rect(r1, c1, r2, c2) = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]",
        "for k from min(m, n) down to 1:",
        "    for each top-left (i, j):",
        "        diag, anti = the two diagonal sums",
        "        if diag != anti: reject",
        "        if any row rect-sum != diag: reject",
        "        if any column rect-sum != diag: reject",
        "        return k",
        "return 1",
      ],
      code: `def largest_magic_square(grid):
    m, n = len(grid), len(grid[0])
    P = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            P[i+1][j+1] = grid[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]
    def rect(r1, c1, r2, c2):
        return P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]
    for k in range(min(m, n), 0, -1):
        for i in range(m - k + 1):
            for j in range(n - k + 1):
                diag = sum(grid[i+d][j+d] for d in range(k))
                anti = sum(grid[i+d][j+k-1-d] for d in range(k))
                if diag != anti:
                    continue
                rows = [rect(r, j, r, j+k-1) for r in range(i, i+k)]
                cols = [rect(i, c, i+k-1, c) for c in range(j, j+k)]
                if all(x == diag for x in rows + cols):
                    return k
    return 1`,
      steps: [
        {
          title: "Build the 2D prefix table",
          body:
            "`P[r][c]` holds the sum of everything above and left of `(r, c)` - the rectangle from the grid's corner. Each entry comes from three known neighbours: `P[i+1][j+1] = grid[i][j] + P[i][j+1] + P[i+1][j] − P[i][j]`.\n\nFor example `P[1][2] = 1 + 0 + 7 − 0 = 8`: the first two cells of row 0 are `7, 1`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "P (2D prefix)",
              rows: prefix2d,
              states: { "1,2": "active", "1,1": "found", "0,2": "muted", "0,1": "muted" },
              caption: "P[1][2] is built from its top, left and top-left neighbours",
            },
            { kind: "calc", label: "P[1][2]", left: "1", op: "+", right: "0 + 7 − 0", result: "8" },
          ],
        },
        {
          title: "Any rectangle: four lookups",
          body:
            "`rect(r1, c1, r2, c2) = P[r2+1][c2+1] − P[r1][c2+1] − P[r2+1][c1] + P[r1][c1]` - the bottom-right corner, minus the strips above and left, plus the corner that was subtracted twice.\n\nRow 1 of the 3 × 3 at (1,1) is `31 − 17 − 9 + 7 = 12`, matching `5 + 1 + 6`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: mark(rowCells(1, 1, 3), "active"),
              caption: "row 1, columns 1-3",
            },
            {
              kind: "vars",
              items: [
                { name: "P[2][4]", value: "31" },
                { name: "P[1][4]", value: "17" },
                { name: "P[2][1]", value: "9" },
                { name: "P[1][1]", value: "7" },
              ],
            },
            { kind: "calc", label: "rect(1,1,1,3)", left: "31", op: "−", right: "17 − 9 + 7", result: "12", verdict: "match", verdictText: "5 + 1 + 6 = 12" },
          ],
        },
        {
          title: "k = 4 at (0,0): diagonals first",
          body:
            "Every candidate is tested diagonals-first, because those two sums are cheap and often disagree. Main: `7+5+4+3 = 19`. Anti: `5+1+5+1 = 12`.\n\n19 ≠ 12, so `continue` skips this placement before a single row or column query runs.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(0, 0, 4), "visited"),
                ...mark(diagCells(0, 0, 4), "active"),
                ...mark(antiCells(0, 0, 4), "compare"),
              },
              caption: "4 × 4 at (0,0): both diagonals",
            },
            { kind: "calc", label: "main", left: "7", op: "+", right: "5 + 4 + 3", result: "19" },
            { kind: "calc", label: "anti", left: "5", op: "+", right: "1 + 5 + 1", result: "12" },
          ],
        },
        {
          title: "k = 4 at (0,1): 9 vs 18",
          body:
            "The second (and last) 4 × 4 placement. Main `1+1+3+4 = 9`, anti `6+6+4+2 = 18`.\n\nRejected again, so `k` drops to 3.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(0, 1, 4), "visited"),
                ...mark(diagCells(0, 1, 4), "active"),
                ...mark(antiCells(0, 1, 4), "compare"),
              },
              caption: "4 × 4 at (0,1)",
            },
            { kind: "calc", label: "main", left: "1", op: "+", right: "1 + 3 + 4", result: "9" },
            { kind: "calc", label: "anti", left: "6", op: "+", right: "6 + 4 + 2", result: "18" },
            { kind: "vars", items: [{ name: "k", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Sweep the 3 × 3 diagonals",
          body:
            "Six 3 × 3 placements fit. Each one gets the two diagonal sums first: four are thrown away on the spot, and the middle window is the first one whose diagonals agree.\n\nEvery entry below is a computed pair of sums.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              caption: "diagonals decide most windows instantly",
            },
            {
              kind: "hash",
              label: "diag vs anti",
              entries: [
                { key: "(0,0)", value: "16 ≠ 10", state: "muted" },
                { key: "(0,1)", value: "5 ≠ 11", state: "muted" },
                { key: "(0,2)", value: "12 ≠ 16", state: "muted" },
                { key: "(1,0)", value: "14 ≠ 7", state: "muted" },
                { key: "(1,1)", value: "12 = 12 → keep", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(1,1): diagonals agree at 12",
          body:
            "Main `5+4+3 = 12` and anti `6+4+2 = 12` are equal, so this is the first window that survives to the row queries.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(diagCells(1, 1, 3), "found"),
                ...mark(antiCells(1, 1, 3), "found"),
              },
            },
            { kind: "calc", label: "main", left: "5", op: "+", right: "4 + 3", result: "12", verdict: "match" },
            { kind: "calc", label: "anti", left: "6", op: "+", right: "4 + 2", result: "12", verdict: "match" },
          ],
        },
        {
          title: "Rows: 12, 12, 12",
          body:
            "Three rectangle queries, one per row, across columns 1-3.\n\n`31−17−9+7`, `44−31−10+9` and `57−44−11+10` - each one is 12.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(rowCells(1, 1, 3), "active"),
                ...mark(rowCells(2, 1, 3), "active"),
                ...mark(rowCells(3, 1, 3), "active"),
              },
            },
            { kind: "calc", label: "row 1", left: "31", op: "−", right: "17 − 9 + 7", result: "12" },
            { kind: "calc", label: "row 2", left: "44", op: "−", right: "31 − 10 + 9", result: "12" },
            { kind: "calc", label: "row 3", left: "57", op: "−", right: "44 − 11 + 10", result: "12" },
          ],
        },
        {
          title: "Columns: 12, 12, 12",
          body:
            "Columns are the same query with the corners swapped: `24−8−11+7`, `40−12−24+8`, `57−17−40+12`.\n\nAll three equal 12 as well.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(colCells(1, 1, 3), "active"),
                ...mark(colCells(2, 1, 3), "active"),
                ...mark(colCells(3, 1, 3), "active"),
              },
            },
            { kind: "calc", label: "col 1", left: "24", op: "−", right: "8 − 11 + 7", result: "12" },
            { kind: "calc", label: "col 2", left: "40", op: "−", right: "12 − 24 + 8", result: "12" },
            { kind: "calc", label: "col 3", left: "57", op: "−", right: "17 − 40 + 12", result: "12" },
          ],
        },
        {
          title: "Every line is 12 → return 3",
          body:
            "`diag == anti` and all six row/column sums equal it, so `return k` fires with 3.\n\nEach line cost four lookups no matter how big the square - that is the whole point of prefix sums.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: mark(block(1, 1, 3), "found"),
              caption: "the largest magic square",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) prefix table · O(1) per line" },
          ],
        },
      ],
    },
    {
      id: "row-col-prefix",
      name: "Row + column prefixes",
      tagline: "Two skinny prefix arrays instead of a full table - O(m + n) memory.",
      time: "O(m·n·min(m, n)²)",
      space: "O(m + n)",
      pseudocode: [
        "prow[i] = prefix sums of row i",
        "pcol[j] = prefix sums of column j",
        "for k from min(m, n) down to 1:",
        "    for each top-left (i, j):",
        "        diag, anti = the two diagonal sums",
        "        if diag != anti: reject",
        "        if any prow[r][j+k] - prow[r][j] != diag: reject",
        "        if any pcol[c][i+k] - pcol[c][i] != diag: reject",
        "        return k",
        "return 1",
      ],
      code: `def largest_magic_square(grid):
    m, n = len(grid), len(grid[0])
    prow = [[0] * (n + 1) for _ in range(m)]
    pcol = [[0] * (m + 1) for _ in range(n)]
    for i in range(m):
        for j in range(n):
            prow[i][j + 1] = prow[i][j] + grid[i][j]
            pcol[j][i + 1] = pcol[j][i] + grid[i][j]
    for k in range(min(m, n), 0, -1):
        for i in range(m - k + 1):
            for j in range(n - k + 1):
                diag = sum(grid[i+d][j+d] for d in range(k))
                anti = sum(grid[i+d][j+k-1-d] for d in range(k))
                if diag != anti:
                    continue
                rows = [prow[r][j+k] - prow[r][j] for r in range(i, i+k)]
                cols = [pcol[c][i+k] - pcol[c][i] for c in range(j, j+k)]
                if all(x == diag for x in rows + cols):
                    return k
    return 1`,
      steps: [
        {
          title: "Row prefixes, one row at a time",
          body:
            "`prow[i][j]` is the sum of the first `j` cells of row `i`, so any slice `a..b-1` of that row is `prow[i][b] - prow[i][a]`.\n\nRow 1 is `[2, 5, 1, 6, 4]`, which builds `[0, 2, 7, 8, 14, 18]`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "prow",
              rows: prefixRow,
              states: { "1,1": "muted", "1,4": "active" },
              caption: "prow[1][4] = 2 + 5 + 1 + 6 = 14",
            },
            { kind: "calc", label: "row 1 total", left: "2", op: "+", right: "5 + 1 + 6 + 4", result: "18" },
          ],
        },
        {
          title: "Column prefixes",
          body:
            "The same idea down each column: `pcol[j][i]` is the sum of the first `i` cells of column `j`.\n\nColumn 1 is `1, 5, 5, 2`, giving `[0, 1, 6, 11, 13]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pcol",
              rows: prefixCol,
              states: { "1,0": "muted", "1,4": "active" },
              caption: "pcol[1] = [0, 1, 6, 11, 13]",
            },
            { kind: "calc", label: "column 1 total", left: "1", op: "+", right: "5 + 5 + 2", result: "13" },
          ],
        },
        {
          title: "One subtraction per line",
          body:
            "Row 1 of the 3 × 3 at (1,1) is columns 1-3: `prow[1][4] − prow[1][1] = 14 − 2 = 12`, which matches `5 + 1 + 6`.\n\nNo loop over the cells - just two lookups and a subtraction.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...mark(block(1, 1, 3), "visited"), ...mark(rowCells(1, 1, 3), "active") },
              caption: "row 1 of the 3 × 3 at (1,1)",
            },
            { kind: "calc", label: "prow[1][4] − prow[1][1]", left: "14", op: "−", right: "2", result: "12", verdict: "match", verdictText: "5 + 1 + 6 = 12" },
          ],
        },
        {
          title: "k = 4 at (0,0): 19 vs 12",
          body:
            "Diagonals first, as always. Main `7+5+4+3 = 19`, anti `5+1+5+1 = 12`.\n\nThey disagree, so no prefix lookup happens for this window.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(0, 0, 4), "visited"),
                ...mark(diagCells(0, 0, 4), "active"),
                ...mark(antiCells(0, 0, 4), "compare"),
              },
            },
            { kind: "calc", label: "main", left: "7", op: "+", right: "5 + 4 + 3", result: "19" },
            { kind: "calc", label: "anti", left: "5", op: "+", right: "1 + 5 + 1", result: "12" },
          ],
        },
        {
          title: "k = 4 at (0,1): 9 vs 18",
          body:
            "The last 4 × 4 placement: main `1+1+3+4 = 9`, anti `6+6+4+2 = 18`. Rejected, so `k` drops to 3.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(0, 1, 4), "visited"),
                ...mark(diagCells(0, 1, 4), "active"),
                ...mark(antiCells(0, 1, 4), "compare"),
              },
            },
            { kind: "calc", label: "main", left: "1", op: "+", right: "1 + 3 + 4", result: "9" },
            { kind: "calc", label: "anti", left: "6", op: "+", right: "6 + 4 + 2", result: "18" },
            { kind: "vars", items: [{ name: "k", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Sweep the 3 × 3 diagonals",
          body:
            "Six windows fit. The diagonal sums reject four of them immediately, and the middle window is the first with `diag == anti`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, caption: "diagonals decide most windows instantly" },
            {
              kind: "hash",
              label: "diag vs anti",
              entries: [
                { key: "(0,0)", value: "16 ≠ 10", state: "muted" },
                { key: "(0,1)", value: "5 ≠ 11", state: "muted" },
                { key: "(0,2)", value: "12 ≠ 16", state: "muted" },
                { key: "(1,0)", value: "14 ≠ 7", state: "muted" },
                { key: "(1,1)", value: "12 = 12 → keep", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Rows via prefix: 12, 12, 12",
          body:
            "Three windows of `prow`: `14−2`, `13−1`, `13−1` - all 12.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(rowCells(1, 1, 3), "active"),
                ...mark(rowCells(2, 1, 3), "active"),
                ...mark(rowCells(3, 1, 3), "active"),
              },
            },
            { kind: "calc", label: "row 1", left: "14", op: "−", right: "2", result: "12" },
            { kind: "calc", label: "row 2", left: "13", op: "−", right: "1", result: "12" },
            { kind: "calc", label: "row 3", left: "13", op: "−", right: "1", result: "12" },
          ],
        },
        {
          title: "Columns via prefix: 12, 12, 12",
          body:
            "Same subtraction down `pcol`: `13−1`, `16−4`, `17−5`.\n\nEvery row and column agrees with the diagonal 12.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...mark(block(1, 1, 3), "visited"),
                ...mark(colCells(1, 1, 3), "active"),
                ...mark(colCells(2, 1, 3), "active"),
                ...mark(colCells(3, 1, 3), "active"),
              },
            },
            { kind: "calc", label: "col 1", left: "13", op: "−", right: "1", result: "12" },
            { kind: "calc", label: "col 2", left: "16", op: "−", right: "4", result: "12" },
            { kind: "calc", label: "col 3", left: "17", op: "−", right: "5", result: "12" },
          ],
        },
        {
          title: "Return 3",
          body:
            "All lines are 12, so the answer is `k = 3`.\n\nThe full 2D table is not needed - one prefix per row and per column is enough for every query this problem makes.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: mark(block(1, 1, 3), "found"),
              caption: "the largest magic square",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m + n) memory · O(1) per row or column" },
          ],
        },
      ],
    },
  ],
};
