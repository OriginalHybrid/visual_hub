import type { CellState, Lesson } from "../../lib/types";

const grid = [
  [4, 3, 8, 4],
  [9, 5, 1, 9],
  [2, 7, 6, 2],
];

/** Highlight the 3x3 window whose top-left corner is (r0, c0). */
function highlightWindow(r0: number, c0: number, state: CellState = "visited"): Record<string, CellState> {
  const states: Record<string, CellState> = {};
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      states[`${r0 + r},${c0 + c}`] = state;
    }
  }
  return states;
}

export const magicSquaresInGrid: Lesson = {
  question: 840,
  statement:
    "A 3 x 3 magic square is a 3 x 3 grid filled with distinct numbers from 1 to 9 so that every row, every column and both diagonals sum to the same value. Given an `m x n` grid, count how many 3 x 3 subgrids are magic squares. The surrounding grid may hold values outside 1..9.",
  example: {
    input: "grid = [[4,3,8,4],[9,5,1,9],[2,7,6,2]]",
    output: "1",
    explanation: "The window at (0,0) has every line equal to 15. The window at (0,1) fails on a diagonal.",
  },
  tags: ["Array", "Matrix", "Math"],
  approaches: [
    {
      id: "check-every-window",
      name: "Check every 3x3",
      tagline: "Copy each window, verify the digits, then verify all eight line sums.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for every 3x3 window with top-left (r, c):",
        "    vals = the nine cells, flattened",
        "    if sorted(vals) != 1..9: skip",
        "    if all 3 rows, 3 columns and 2 diagonals sum to 15:",
        "        count += 1",
        "return count",
      ],
      code: `def num_magic_squares(grid):
    m, n = len(grid), len(grid[0])
    count = 0
    for r in range(m - 2):
        for c in range(n - 2):
            vals = [grid[r+i][c+j] for i in range(3) for j in range(3)]
            if sorted(vals) != list(range(1, 10)):
                continue
            rows = [grid[r+i][c:c+3] for i in range(3)]
            cols = [[grid[r+i][c+j] for i in range(3)] for j in range(3)]
            diags = [[grid[r+i][c+i] for i in range(3)],
                     [grid[r+i][c+2-i] for i in range(3)]]
            if all(sum(line) == 15 for line in rows + cols + diags):
                count += 1
    return count`,
      steps: [
        {
          title: "How many windows fit?",
          body:
            "A 3x3 window is placed by its top-left corner. With `m = 3` rows and `n = 4` columns there are `(3-3+1) × (4-3+1) = 2` placements: (0,0) and (0,1).\n\nEach window is checked on its own, and magic ones are counted.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, caption: "3 × 4 grid - two windows fit" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "4" },
                { name: "windows", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Window (0,0): gather nine cells",
          body:
            "Read the block row by row: `4, 3, 8, 9, 5, 1, 2, 7, 6`.\n\nNothing is decided yet - every later check looks at exactly these nine numbers, so collect them first.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: highlightWindow(0, 0),
              caption: "the window at (0,0)",
            },
            { kind: "array", label: "vals", values: [4, 3, 8, 9, 5, 1, 2, 7, 6] },
          ],
        },
        {
          title: "Sorted equals 1..9 → digits pass",
          body:
            "Sorting gives `[1,2,3,4,5,6,7,8,9]`: nine distinct values, all inside 1..9. A repeat or a value like 12 would break the equality, and `continue` would skip the window.\n\nThis window keeps going.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "sorted(vals)", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
            {
              kind: "calc",
              left: "sorted(vals)",
              op: "==",
              right: "1..9",
              result: "True",
              verdict: "match",
              verdictText: "nine distinct digits",
            },
          ],
        },
        {
          title: "Rows: 15, 15, 15",
          body:
            "Now the sums. Top to bottom: `4+3+8`, `9+5+1`, `2+7+6` - all three rows land on 15.\n\nRows alone are not enough to call it magic, so keep going.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0) },
            { kind: "calc", label: "row 0", left: "4", op: "+", right: "3 + 8", result: "15" },
            { kind: "calc", label: "row 1", left: "9", op: "+", right: "5 + 1", result: "15" },
            { kind: "calc", label: "row 2", left: "2", op: "+", right: "7 + 6", result: "15" },
          ],
        },
        {
          title: "Columns: 15, 15, 15",
          body:
            "Left to right: `4+9+2`, `3+5+7`, `8+1+6` - 15 again.\n\nSix lines agree already, but plenty of non-magic grids have equal rows and columns.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0) },
            { kind: "calc", label: "col 0", left: "4", op: "+", right: "9 + 2", result: "15" },
            { kind: "calc", label: "col 1", left: "3", op: "+", right: "5 + 7", result: "15" },
            { kind: "calc", label: "col 2", left: "8", op: "+", right: "1 + 6", result: "15" },
          ],
        },
        {
          title: "Diagonals seal it",
          body:
            "Main diagonal `4+5+6 = 15`, anti-diagonal `8+5+2 = 15`.\n\nAll eight lines equal 15 and the digits were exactly 1..9, so `all(...)` is True for this window.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: highlightWindow(0, 0, "found"),
              caption: "every line of this window is 15",
            },
            { kind: "calc", label: "main diagonal", left: "4", op: "+", right: "5 + 6", result: "15", verdict: "match" },
            { kind: "calc", label: "anti-diagonal", left: "8", op: "+", right: "5 + 2", result: "15", verdict: "match" },
          ],
        },
        {
          title: "count = 1",
          body:
            "The condition held, so `count += 1` makes it 1. The loops move on to the window at (0,1).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0, "found") },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window (0,1): digits pass again",
          body:
            "The second window holds `3, 8, 4, 5, 1, 9, 7, 6, 2` - sorted, that is again exactly 1..9, so the digit check passes.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 1) },
            { kind: "array", label: "sorted(vals)", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
            {
              kind: "calc",
              left: "sorted(vals)",
              op: "==",
              right: "1..9",
              result: "True",
              verdict: "match",
              verdictText: "nine distinct digits",
            },
          ],
        },
        {
          title: "Window (0,1): a diagonal fails",
          body:
            "Rows (`3+8+4`, `5+1+9`, `7+6+2`) and columns (`3+5+7`, `8+1+6`, `4+9+2`) all hit 15 - a careless check would accept this window. The diagonals do not: `3+1+2 = 6` and `4+1+7 = 12`.\n\n`all(...)` is False, so nothing is counted.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 1, "out") },
            {
              kind: "calc",
              label: "main diagonal",
              left: "3",
              op: "+",
              right: "1 + 2",
              result: "6",
              verdict: "too-small",
              verdictText: "6 ≠ 15",
            },
            {
              kind: "calc",
              label: "anti-diagonal",
              left: "4",
              op: "+",
              right: "1 + 7",
              result: "12",
              verdict: "too-small",
              verdictText: "12 ≠ 15",
            },
          ],
        },
        {
          title: "Return count = 1",
          body: "Both windows are done; only the first was magic. The function returns 1.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0, "found") },
            { kind: "answer", label: "return", value: "1", sub: "one magic square, at (0,0)" },
          ],
        },
      ],
    },
    {
      id: "center-digits-first",
      name: "Center and digits first",
      tagline: "The center of a magic square is always 5 - reject with that before adding anything.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for every 3x3 window with top-left (r, c):",
        "    if center != 5: skip",
        "    if the nine cells are not exactly 1..9: skip",
        "    if all 8 lines sum to 15: count += 1",
        "return count",
      ],
      code: `def num_magic_squares(grid):
    m, n = len(grid), len(grid[0])
    count = 0
    for r in range(m - 2):
        for c in range(n - 2):
            if grid[r + 1][c + 1] != 5:
                continue
            vals = {grid[r + i][c + j] for i in range(3) for j in range(3)}
            if vals != set(range(1, 10)):
                continue
            lines = [sum(grid[r + i][c:c + 3]) for i in range(3)]
            lines += [sum(grid[r + i][c + j] for i in range(3))
                      for j in range(3)]
            lines += [sum(grid[r + i][c + i] for i in range(3)),
                      sum(grid[r + i][c + 2 - i] for i in range(3))]
            if all(total == 15 for total in lines):
                count += 1
    return count`,
      steps: [
        {
          title: "The center is forced to 5",
          body:
            "In a magic square every line is 15. The four lines through the middle - row 1, column 1, both diagonals - cover all nine cells, and the center is counted four times: `4 × 15 = 60` while the nine digits total 45.\n\nSo `60 = 45 + 3 × center`, giving `(60 − 45) / 3 = 5`. For this window `grid[1][1] = 5`, so it passes.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...highlightWindow(0, 0), "1,1": "active" },
              caption: "the center sits on all four middle lines",
            },
            { kind: "calc", label: "center", left: "(60 − 45)", op: "÷", right: "3", result: "5" },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "center passes" },
          ],
        },
        {
          title: "Nine cells, nine digits",
          body:
            "Collect the window into a set: nine cells give `{1,2,3,4,5,6,7,8,9}` - no repeats - and comparing with `1..9` rules out values outside the range.\n\nThe code does both with one set comparison.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0) },
            { kind: "array", label: "sorted(vals)", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
            { kind: "calc", left: "vals", op: "==", right: "1..9", result: "True", verdict: "match", verdictText: "9 distinct digits" },
          ],
        },
        {
          title: "All eight lines are 15",
          body:
            "Sum every line of the window: rows `4+3+8`, `9+5+1`, `2+7+6`; columns `4+9+2`, `3+5+7`, `8+1+6`; diagonals `4+5+6`, `8+5+2`.\n\nEach expression equals 15, so `all(total == 15 ...)` is True.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0) },
            {
              kind: "hash",
              label: "lines",
              entries: [
                { key: "row 0", value: "4+3+8 = 15", state: "found" },
                { key: "row 1", value: "9+5+1 = 15", state: "found" },
                { key: "row 2", value: "2+7+6 = 15", state: "found" },
                { key: "col 0", value: "4+9+2 = 15", state: "found" },
                { key: "col 1", value: "3+5+7 = 15", state: "found" },
                { key: "col 2", value: "8+1+6 = 15", state: "found" },
                { key: "diag", value: "4+5+6 = 15", state: "found" },
                { key: "anti", value: "8+5+2 = 15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count = 1",
          body: "All three gates passed, so `count` becomes 1.\n\nNext window: top-left (0,1).",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0, "found") },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window (0,1): center is 1 → skip",
          body:
            "`grid[1][2] = 1`, and `1 != 5`, so `continue` drops this window before a single sum is computed. The center test is the cheapest filter in this approach.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...highlightWindow(0, 1), "1,2": "active" },
              caption: "the center of the second window",
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "5",
              result: "False",
              verdictText: "not 5 → skip the window",
            },
          ],
        },
        {
          title: "Return 1",
          body: "Only the first window survived. Return `count = 1`.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "second window rejected at the center check" }],
        },
      ],
    },
    {
      id: "opposite-pairs",
      name: "Opposite pairs around 5",
      tagline: "Every mirrored pair sums to 10 - then two line checks prove the remaining six.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for every 3x3 window with top-left (r, c):",
        "    if the nine cells are not exactly 1..9: skip",
        "    if any opposite pair around the center is not 10: skip",
        "    if top row == 15 and left column == 15: count += 1",
        "return count",
      ],
      code: `def num_magic_squares(grid):
    m, n = len(grid), len(grid[0])
    count = 0
    for r in range(m - 2):
        for c in range(n - 2):
            vals = {grid[r + i][c + j] for i in range(3) for j in range(3)}
            if vals != set(range(1, 10)):
                continue
            pairs = [(grid[r][c], grid[r + 2][c + 2]),
                     (grid[r][c + 2], grid[r + 2][c]),
                     (grid[r][c + 1], grid[r + 2][c + 1]),
                     (grid[r + 1][c], grid[r + 1][c + 2])]
            if any(a + b != 10 for a, b in pairs):
                continue
            if grid[r][c] + grid[r][c + 1] + grid[r][c + 2] == 15 and \\
               grid[r][c] + grid[r + 1][c] + grid[r + 2][c] == 15:
                count += 1
    return count`,
      steps: [
        {
          title: "Mirrored pairs sum to 10",
          body:
            "Assume the digits are 1..9 - window (0,0) passes that check. Each of the four lines through the center must be 15, and each line is `5 + pair`, so every mirrored pair sums to 10.\n\nThe eight outer cells then total `4 × 10 = 40`, and since all nine digits total 45 the center is forced to `45 − 40 = 5`. No separate center check is needed.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...highlightWindow(0, 0, "visited"),
                "0,0": "active",
                "2,2": "active",
                "0,2": "compare",
                "2,0": "compare",
                "1,1": "found",
              },
              caption: "each colour pair is mirrored through the center",
            },
            { kind: "calc", label: "center", left: "45", op: "−", right: "40", result: "5", verdictText: "the center comes out free" },
          ],
        },
        {
          title: "All four pairs: 10, 10, 10, 10",
          body:
            "Compute each mirrored pair: `4+6`, `8+2`, `3+7`, `9+1`.\n\nAll four equal 10, so row 1, column 1 and both diagonals are automatically `10 + 5 = 15`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...highlightWindow(0, 0, "visited"),
                "0,0": "active",
                "2,2": "active",
                "0,2": "compare",
                "2,0": "compare",
                "1,1": "found",
              },
            },
            { kind: "calc", label: "main diagonal", left: "4", op: "+", right: "6", result: "10", verdict: "match" },
            { kind: "calc", label: "anti-diagonal", left: "8", op: "+", right: "2", result: "10", verdict: "match" },
            { kind: "calc", label: "top/bottom middle", left: "3", op: "+", right: "7", result: "10", verdict: "match" },
            { kind: "calc", label: "left/right middle", left: "9", op: "+", right: "1", result: "10", verdict: "match" },
          ],
        },
        {
          title: "Two more lines to check",
          body:
            "Only rows 0, 2 and columns 0, 2 miss the center. Rows 0 and 2 together hold every cell except row 1 (which sums to 15), so their total is `45 − 15 = 30` - if row 0 is 15 then row 2 is `30 − 15 = 15`. The same holds for columns.\n\nSo check just the top row and left column: `4+3+8` and `4+9+2`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { ...highlightWindow(0, 0, "visited"), "1,1": "found" },
            },
            { kind: "calc", label: "top row", left: "4", op: "+", right: "3 + 8", result: "15", verdict: "match" },
            { kind: "calc", label: "left column", left: "4", op: "+", right: "9 + 2", result: "15", verdict: "match" },
          ],
        },
        {
          title: "count = 1",
          body:
            "Both checks hold, so the window is counted. The pairs and digits already guaranteed the other six lines.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: highlightWindow(0, 0, "found") },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window (0,1): a pair breaks",
          body:
            "The second window also holds exactly 1..9, so the pair check runs. Mirrored pairs: `3+2`, `4+7`, `8+6`, `5+9`.\n\n`any(...)` stops at the first bad one: `3+2 = 5`, not 10.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: {
                ...highlightWindow(0, 1, "visited"),
                "0,1": "active",
                "2,3": "active",
                "0,3": "compare",
                "2,1": "compare",
                "1,2": "found",
              },
            },
            {
              kind: "hash",
              label: "pair sums",
              entries: [
                { key: "3 + 2", value: "5", state: "found" },
                { key: "4 + 7", value: "11" },
                { key: "8 + 6", value: "14" },
                { key: "5 + 9", value: "14" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-small",
              verdictText: "≠ 10 → skip",
            },
          ],
        },
        {
          title: "Return 1",
          body: "Only the first window is counted. Return 1.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "second window failed the pair check" }],
        },
      ],
    },
  ],
};
