import type { Lesson } from "../../lib/types";

export const scoreAfterFlippingMatrix: Lesson = {
  question: 861,
  statement:
    "You are given an `m × n` binary matrix `grid`. A move flips every value of one row or one column (0 becomes 1 and 1 becomes 0), and you may make any number of moves. The score of the matrix is the sum of its rows read as binary numbers - row `i` is worth `grid[i][0] · 2^(n-1) + ... + grid[i][n-1] · 2^0`. Return the highest possible score.",
  example: {
    input: "grid = [[0,0,1,1],[1,0,1,0],[1,1,0,0]]",
    output: "39",
    explanation:
      "Flip row 0, then columns 2 and 3: the rows become 1111, 1001 and 1111 → 15 + 9 + 15 = 39.",
  },
  tags: ["Array", "Greedy", "Matrix", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force-masks",
      name: "Brute force over flip masks",
      tagline:
        "A row or column is either flipped or not, so enumerate every combination of row and column masks and keep the best score.",
      time: "O(2^(R+C) · R · C)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for row_mask in 0..2^R-1:",
        "    for col_mask in 0..2^C-1:",
        "        score = 0",
        "        for r in 0..R-1:",
        "            value = 0",
        "            for c in 0..C-1:",
        "                bit = grid[r][c] ^ row_bit ^ col_bit",
        "                value = value * 2 + bit",
        "            score += value",
        "        best = max(best, score)",
        "return best",
      ],
      code: `def matrix_score(grid):
    R, C = len(grid), len(grid[0])
    best = 0
    for row_mask in range(1 << R):
        for col_mask in range(1 << C):
            score = 0
            for r in range(R):
                value = 0
                for c in range(C):
                    bit = grid[r][c] ^ ((row_mask >> r) & 1) ^ ((col_mask >> c) & 1)
                    value = value * 2 + bit
                score += value
            best = max(best, score)
    return best`,
      steps: [
        {
          title: "Only flip parity matters",
          body:
            "Flipping the same line twice restores it, so each row and each column is simply flipped or not. With `R = 3` and `C = 4` that is `2³ × 2⁴ = 8 × 16 = 128` configurations - the brute force tries them all.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "R", value: "3" },
                { name: "C", value: "4" },
                { name: "configurations", value: "2³ × 2⁴ = 128" },
              ],
            },
          ],
        },
        {
          title: "No flips: score = 25",
          body:
            "With both masks 0 the grid is unchanged. Each row is read as a binary number: `0011 = 3`, `1010 = 10`, `1100 = 12`, so the score is `3 + 10 + 12 = 25`.\n\n`best` becomes 25.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              caption: "0011 = 3 · 1010 = 10 · 1100 = 12",
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "25" },
                { name: "best", value: "25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "row_mask = 1: flip row 0",
          body:
            "Setting bit 0 of `row_mask` flips row 0: `0011` becomes `1100`, worth 12 instead of 3. The score rises to `12 + 10 + 12 = 34`.\n\n`best = 34`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row_mask", value: "1" },
                { name: "score", value: "34" },
                { name: "best", value: "34", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Also flip column 3",
          body:
            "With `col_mask = 8` column 3 flips: `000` becomes `111`. The rows are now `1101 = 13`, `1011 = 11`, `1101 = 13` - score 37, a new best.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 1],
                [1, 0, 1, 1],
                [1, 1, 0, 1],
              ],
              states: { "0,3": "found", "1,3": "found", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "col_mask", value: "8" },
                { name: "score", value: "37" },
                { name: "best", value: "37", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Also flip column 2",
          body:
            "Adding bit 2 gives `col_mask = 12`: column 2 flips from `010` to `101`. The rows become `1111 = 15`, `1001 = 9`, `1111 = 15` - score 39.\n\nThat is the maximum; no remaining configuration can beat it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
              caption: "1111 = 15 · 1001 = 9 · 1111 = 15",
            },
            {
              kind: "vars",
              items: [
                { name: "col_mask", value: "12" },
                { name: "score", value: "39" },
                { name: "best", value: "39", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All 128 tried: best = 39",
          body:
            "The double loop visits every row mask and column mask and keeps the largest score. Correct - but 128 scores for a 3 × 4 grid, and the count doubles with every extra row or column.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "best grid",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
            },
            { kind: "answer", label: "return", value: "39", sub: "brute force over all flip masks" },
          ],
        },
      ],
    },
    {
      id: "greedy-rows-then-columns",
      name: "Greedy: rows, then columns",
      tagline:
        "Make column 0 all ones first, then flip any column that has more zeros than ones.",
      time: "O(R · C)",
      space: "O(1)",
      pseudocode: [
        "for r in 0..R-1:",
        "    if grid[r][0] == 0:",
        "        flip row r",
        "for c in 0..C-1:",
        "    ones = count of 1s in column c",
        "    if ones < R - ones:",
        "        flip column c",
        "return sum of rows as binary numbers",
      ],
      code: `def matrix_score(grid):
    R, C = len(grid), len(grid[0])
    for r in range(R):
        if grid[r][0] == 0:
            for c in range(C):
                grid[r][c] ^= 1
    for c in range(C):
        ones = sum(grid[r][c] for r in range(R))
        if ones < R - ones:
            for r in range(R):
                grid[r][c] ^= 1
    return sum(int("".join(map(str, row)), 2) for row in grid)`,
      steps: [
        {
          title: "The leading bit outweighs the rest",
          body:
            "In a 4-bit row the leftmost bit is worth `2³ = 8`, while all remaining bits together are worth at most `4 + 2 + 1 = 7`. So every row should start with 1 - flip exactly the rows whose first bit is 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare" },
              caption: "column 0 decides which rows get flipped",
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "7",
              result: "True",
              verdictText: "the first bit is worth more than the whole rest of the row",
            },
          ],
        },
        {
          title: "Flip row 0: 0011 → 1100",
          body:
            "`grid[0][0] = 0`, so row 0 is flipped: `0011` becomes `1100`, worth 12 instead of 3. Rows 1 and 2 already start with 1 and are left alone.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "1100 = 12" },
                { name: "row 1", value: "1010 = 10" },
                { name: "row 2", value: "1100 = 12" },
              ],
            },
          ],
        },
        {
          title: "Columns 0 and 1 keep their ones",
          body:
            "Now each column is flipped only if it has more zeros than ones. Column 0 is `[1, 1, 1]` - 3 ones vs 0 zeros - keep. Column 1 is `[1, 0, 1]` - 2 ones vs 1 zero - keep as well.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "0,1": "visited", "1,1": "visited", "2,1": "visited" },
            },
            {
              kind: "hash",
              label: "column counts",
              entries: [
                { key: "0", value: "3 ones / 0 zeros · keep" },
                { key: "1", value: "2 ones / 1 zero · keep" },
              ],
            },
          ],
        },
        {
          title: "Column 2: 1 one vs 2 zeros",
          body:
            "Column 2 is `[0, 1, 0]`: `ones = 1` and `zeros = R - ones = 2`. Since `1 < 2`, flipping turns two zeros into ones and only one one into zero - a net gain of one bit.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,2": "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "more zeros than ones → flip column 2",
            },
          ],
        },
        {
          title: "Flip column 2: 010 → 101",
          body:
            "Column 2 becomes `[1, 0, 1]` - two ones instead of one. At weight `2¹ = 2` that is `(2 − 1) × 2 = +2` points.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, 0],
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Column 3: 0 ones vs 3 zeros",
          body:
            "Column 3 is `[0, 0, 0]`: `ones = 0`, zeros = 3. Flipping turns three zeros into ones - clearly worth it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, 0],
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,3": "compare", "1,3": "compare", "2,3": "compare" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "flip column 3",
            },
          ],
        },
        {
          title: "Flip column 3: 000 → 111",
          body:
            "The column becomes `[1, 1, 1]`. Final grid: rows `1111`, `1001`, `1111` - every column now has at least as many ones as zeros.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
              states: { "0,3": "found", "1,3": "found", "2,3": "found" },
            },
          ],
        },
        {
          title: "Score: 15 + 9 + 15 = 39",
          body:
            "Read each row: `1111 = 15`, `1001 = 9`, `1111 = 15`. The total is 39 - the maximum possible score.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "final grid",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "1111 = 15" },
                { name: "row 1", value: "1001 = 9" },
                { name: "row 2", value: "1111 = 15" },
              ],
            },
            { kind: "answer", label: "return", value: "39", sub: "flip rows, then columns" },
          ],
        },
      ],
    },
    {
      id: "count-columns",
      name: "Count columns against column 0",
      tagline:
        "The greedy result can be computed without touching the grid: compare every column with column 0 and take the larger of its ones and zeros.",
      time: "O(R · C)",
      space: "O(1)",
      pseudocode: [
        "R, C = shape of grid",
        "total = 0",
        "for c in 0..C-1:",
        "    ones = 0",
        "    for r in 0..R-1:",
        "        ones += grid[r][c] ^ grid[r][0]",
        "    best_ones = max(ones, R - ones)",
        "    total += best_ones * 2^(C-1-c)",
        "return total",
      ],
      code: `def matrix_score(grid):
    R, C = len(grid), len(grid[0])
    total = 0
    for c in range(C):
        ones = 0
        for r in range(R):
            ones += grid[r][c] ^ grid[r][0]
        best_ones = max(ones, R - ones)
        total += best_ones * 2 ** (C - 1 - c)
    return total`,
      steps: [
        {
          title: "Column 0: always all ones",
          body:
            "Rows are flipped so that column 0 is all ones - the best a row can start with. Column 0 then contributes `R × 2^(C-1) = 3 × 8 = 24`. In the formula `ones = 0` (every cell equals column 0), and `max(0, 3) = 3`.\n\nNothing is modified: the grid is only counted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "column 0 is the reference for every other column",
            },
            {
              kind: "vars",
              items: [
                { name: "R", value: "3" },
                { name: "C", value: "4" },
                { name: "ones", value: "0" },
                { name: "best", value: "max(0, 3) = 3" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "8", result: "24" },
          ],
        },
        {
          title: "Column 1: count the xors",
          body:
            "For column c, `grid[r][c] ^ grid[r][0]` says whether row r's bit differs from its column-0 bit. Column 1: row 0 gives `0 ^ 0 = 0`, row 1 gives `0 ^ 1 = 1`, row 2 gives `1 ^ 1 = 0` - so `ones = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "muted", "0,1": "compare", "1,1": "compare", "2,1": "compare" },
            },
            {
              kind: "hash",
              label: "column 1",
              entries: [
                { key: "row 0", value: "0 ^ 0 = 0" },
                { key: "row 1", value: "0 ^ 1 = 1" },
                { key: "row 2", value: "1 ^ 1 = 0" },
              ],
            },
            { kind: "vars", items: [{ name: "ones", value: "1" }] },
          ],
        },
        {
          title: "Column 1: max(1, 2) = 2 → +8",
          body:
            "Whatever the row flips did to column 1, the whole column may still be flipped - so the best case is the larger of ones and zeros: `max(1, 2) = 2` ones.\n\nContribution: `2 × 2^(4-1-1) = 2 × 4 = 8`. Total 32.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best_ones", value: "max(1, 2) = 2", state: "found" },
                { name: "weight", value: "2² = 4" },
                { name: "total", value: "24 + 8 = 32" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
          ],
        },
        {
          title: "Column 2: count the xors",
          body:
            "Row 0: `1 ^ 0 = 1`. Row 1: `1 ^ 1 = 0`. Row 2: `0 ^ 1 = 1`. So `ones = 2` - one more than column 1 managed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "muted", "0,2": "compare", "1,2": "compare", "2,2": "compare" },
            },
            {
              kind: "hash",
              label: "column 2",
              entries: [
                { key: "row 0", value: "1 ^ 0 = 1" },
                { key: "row 1", value: "1 ^ 1 = 0" },
                { key: "row 2", value: "0 ^ 1 = 1" },
              ],
            },
            { kind: "vars", items: [{ name: "ones", value: "2" }] },
          ],
        },
        {
          title: "Column 2: max(2, 1) = 2 → +4",
          body:
            "`max(2, 1) = 2` ones. Contribution: `2 × 2^(4-1-2) = 2 × 2 = 4`. Total 36.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best_ones", value: "max(2, 1) = 2", state: "found" },
                { name: "weight", value: "2¹ = 2" },
                { name: "total", value: "32 + 4 = 36" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Column 3: count the xors",
          body:
            "Row 0: `1 ^ 0 = 1`. Row 1: `0 ^ 1 = 1`. Row 2: `0 ^ 1 = 1`. `ones = 3` - every row differs from column 0 here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1, 1],
                [1, 0, 1, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "muted", "0,3": "compare", "1,3": "compare", "2,3": "compare" },
            },
            {
              kind: "hash",
              label: "column 3",
              entries: [
                { key: "row 0", value: "1 ^ 0 = 1" },
                { key: "row 1", value: "0 ^ 1 = 1" },
                { key: "row 2", value: "0 ^ 1 = 1" },
              ],
            },
            { kind: "vars", items: [{ name: "ones", value: "3" }] },
          ],
        },
        {
          title: "Column 3: max(3, 0) = 3 → +3",
          body:
            "`max(3, 0) = 3` ones. Contribution: `3 × 2^0 = 3`. Total 39.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best_ones", value: "max(3, 0) = 3", state: "found" },
                { name: "weight", value: "2⁰ = 1" },
                { name: "total", value: "36 + 3 = 39" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
          ],
        },
        {
          title: "Return 39",
          body:
            "The total is `24 + 8 + 4 + 3 = 39`, matching the greedy flips - but this version never modified the grid and used O(1) extra space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "contributions",
              entries: [
                { key: "column 0", value: "3 × 8 = 24" },
                { key: "column 1", value: "2 × 4 = 8" },
                { key: "column 2", value: "2 × 2 = 4" },
                { key: "column 3", value: "3 × 1 = 3" },
              ],
            },
            { kind: "answer", label: "return", value: "39", sub: "O(R · C) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
