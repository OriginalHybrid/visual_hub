import type { Lesson } from "../../lib/types";

export const cellsWithOddValues: Lesson = {
  question: 1252,
  statement:
    "There is an `m × n` matrix that starts filled with zeros. Each `indices[i] = [ri, ci]` means: add 1 to every cell of row `ri` and every cell of column `ci`. After all operations, return how many cells hold an odd value.",
  example: {
    input: "m = 2, n = 3, indices = [[0,1],[1,1]]",
    output: "6",
    explanation: "The final matrix is [[1,3,1],[1,3,1]] - all six cells are odd.",
  },
  tags: ["Array", "Math", "Simulation"],
  approaches: [
    {
      id: "simulate-matrix",
      name: "Simulate the matrix",
      tagline: "Do exactly what the statement says: build the grid, apply every increment, count odd cells.",
      time: "O(k(m + n) + mn)",
      space: "O(mn)",
      pseudocode: [
        "grid = [[0] * n for _ in range(m)]",
        "for r, c in indices:",
        "    for j in range(n):",
        "        grid[r][j] += 1",
        "    for i in range(m):",
        "        grid[i][c] += 1",
        "return sum of grid[i][j] % 2 over all cells",
      ],
      code: `def odd_cells(m, n, indices):
    grid = [[0] * n for _ in range(m)]
    for r, c in indices:
        for j in range(n):
            grid[r][j] += 1
        for i in range(m):
            grid[i][c] += 1
    return sum(grid[i][j] % 2 for i in range(m) for j in range(n))`,
      steps: [
        {
          title: "Start from a 2 × 3 zero grid",
          body:
            "The most literal solution does exactly what the statement says: allocate the matrix, apply every row and column increment, then count odd values.\n\n`m = 2` rows, `n = 3` columns, all zeros.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "matrix", label: "grid", rows: [[0, 0, 0], [0, 0, 0]] }],
        },
        {
          title: "Index [0, 1]: bump row 0",
          body:
            "The first pair says: add 1 to every cell of row 0. The whole first row goes from 0 to 1 - the highlighted cells.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 1, 1], [0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "vars", items: [{ name: "index", value: "[0, 1]", state: "active" }, { name: "phase", value: "row" }] },
          ],
        },
        {
          title: "Then bump column 1",
          body:
            "Same index, second loop: add 1 to every cell of column 1. The middle column becomes 2 in row 0 and 1 in row 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2, 1], [0, 1, 0]],
              states: { "0,1": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "index", value: "[0, 1]" }, { name: "phase", value: "column", state: "active" }] },
          ],
        },
        {
          title: "Index [1, 1]: bump row 1",
          body: "The second pair starts with row 1: every cell in the bottom row gains 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 2, 1], [1, 2, 1]],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "index", value: "[1, 1]", state: "active" }, { name: "phase", value: "row" }] },
          ],
        },
        {
          title: "Then bump column 1 again",
          body:
            "Column 1 receives its second increment: the values 2 and 2 become 3 and 3. This is the final matrix.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 3, 1], [1, 3, 1]],
              states: { "0,1": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "index", value: "[1, 1]" }, { name: "phase", value: "column", state: "active" }] },
          ],
        },
        {
          title: "Reduce every cell mod 2",
          body:
            "A cell counts when it is odd, i.e. `value % 2 == 1`. Compute it for the busy cell: `3 % 2 = 1`. Every other cell is 1, and `1 % 2 = 1` too.\n\nThe parity grid is all ones.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid % 2", rows: [[1, 1, 1], [1, 1, 1]], caption: "1 = odd, 0 = even" },
            { kind: "calc", left: "3", op: "mod", right: "2", result: "1", verdict: "match", verdictText: "odd" },
          ],
        },
        {
          title: "Count the odd cells → 6",
          body: "Six cells hold a 1 in the parity grid: `3 + 3 = 6`. Every index touched m + n cells, which is why simulation is the slowest approach.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 3, 1], [1, 3, 1]],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "answer", label: "return", value: "6" },
          ],
        },
      ],
    },
    {
      id: "row-col-counters",
      name: "Row and column counters",
      tagline: "A cell only cares how many times its row and its column were hit - value = row[i] + col[j].",
      time: "O(k + mn)",
      space: "O(m + n)",
      pseudocode: [
        "row = [0] * m",
        "col = [0] * n",
        "for r, c in indices:",
        "    row[r] += 1",
        "    col[c] += 1",
        "count = 0",
        "for i in range(m):",
        "    for j in range(n):",
        "        if (row[i] + col[j]) % 2 == 1:",
        "            count += 1",
        "return count",
      ],
      code: `def odd_cells(m, n, indices):
    row = [0] * m
    col = [0] * n
    for r, c in indices:
        row[r] += 1
        col[c] += 1
    count = 0
    for i in range(m):
        for j in range(n):
            if (row[i] + col[j]) % 2 == 1:
                count += 1
    return count`,
      steps: [
        {
          title: "Count hits per row and column",
          body:
            "Increments repeat a lot: row `r` gets the same +1 on all `n` cells. So store two counters instead of the grid - `row[r]` and `col[c]`.\n\nA cell's value is then simply `row[i] + col[j]`: every hit on its row, plus every hit on its column.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "row", value: "[0, 0]" },
                { name: "col", value: "[0, 0, 0]" },
              ],
            },
            { kind: "matrix", label: "grid", rows: [[0, 0, 0], [0, 0, 0]], caption: "each cell = row[i] + col[j]" },
          ],
        },
        {
          title: "Index [0, 1]: row[0] += 1",
          body: "First index: count one hit on row 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: ["[0, 1]", "[1, 1]"],
              pointers: [{ name: "k", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 0]", state: "active" },
                { name: "col", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "…and col[1] += 1",
          body: "The same index also counts one hit on column 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: ["[0, 1]", "[1, 1]"],
              pointers: [{ name: "k", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 0]" },
                { name: "col", value: "[0, 1, 0]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Index [1, 1]: row[1] += 1",
          body: "Second index: row 1 gets its first hit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: ["[0, 1]", "[1, 1]"],
              pointers: [{ name: "k", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 1]", state: "active" },
                { name: "col", value: "[0, 1, 0]" },
              ],
            },
          ],
        },
        {
          title: "…and col[1] += 1 again",
          body:
            "Column 1 is hit a second time: `1 + 1 = 2`. Even counts cancel out - this column will contribute nothing to the parity of any cell.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "col[1] += 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 1]" },
                { name: "col", value: "[0, 2, 0]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 0: add the counters",
          body:
            "Now every cell is just a sum. Row 0 with `row[0] = 1`: `1 + 0 = 1`, `1 + 2 = 3`, `1 + 0 = 1`.\n\nAll three are odd, so the row contributes 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 3, 1], [1, 3, 1]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Row 1: same sums",
          body:
            "`row[1] = 1` as well, so row 1 gives the same sums `1, 3, 1` - three more odd cells.\n\nThe grid was never stored: only 2 + 3 counters were needed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [[1, 3, 1], [1, 3, 1]],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Count all cells whose sum is odd: 6. Time is O(k + mn) - we still look at every cell once, but no increment loop is repeated.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(k + mn) time" }],
        },
      ],
    },
    {
      id: "parity-counts",
      name: "Parity counts + formula",
      tagline: "Track only odd/even per row and column, then count cells with exactly one odd side.",
      time: "O(k + m + n)",
      space: "O(m + n)",
      pseudocode: [
        "row = [0] * m",
        "col = [0] * n",
        "for r, c in indices:",
        "    row[r] ^= 1",
        "    col[c] ^= 1",
        "R = sum(row)",
        "C = sum(col)",
        "return R * (n - C) + C * (m - R)",
      ],
      code: `def odd_cells(m, n, indices):
    row = [0] * m
    col = [0] * n
    for r, c in indices:
        row[r] ^= 1
        col[c] ^= 1
    R = sum(row)
    C = sum(col)
    return R * (n - C) + C * (m - R)`,
      steps: [
        {
          title: "Only parity matters",
          body:
            "A cell is odd iff `(row[i] + col[j])` is odd, so the exact counts are irrelevant - only their parity. Toggling with `^= 1` keeps that: adding 1 twice is even, the same as adding 0.\n\nStart both parity arrays at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "row", value: "[0, 0]" },
                { name: "col", value: "[0, 0, 0]" },
              ],
            },
          ],
          note: {
            kind: "tip",
            title: "Why toggling works",
            text: "x % 2 after k increments equals k % 2, and k % 2 flips on every increment - exactly what x ^= 1 does.",
          },
        },
        {
          title: "[0, 1]: row[0] ^= 1",
          body: "Row 0 flips from even to odd: `0 xor 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "row[0] ^= 1", left: "0", op: "xor", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 0]", state: "active" },
                { name: "col", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "[0, 1]: col[1] ^= 1",
          body: "Column 1 flips as well: `0 xor 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "col[1] ^= 1", left: "0", op: "xor", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 0]" },
                { name: "col", value: "[0, 1, 0]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "[1, 1]: row[1] ^= 1",
          body: "Second index: row 1 flips to odd.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "row[1] ^= 1", left: "0", op: "xor", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 1]", state: "active" },
                { name: "col", value: "[0, 1, 0]" },
              ],
            },
          ],
        },
        {
          title: "[1, 1]: col[1] ^= 1 back to 0",
          body:
            "Column 1 is hit twice, so the second toggle cancels the first: `1 xor 1 = 0`. Column 1 ends even.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "col[1] ^= 1", left: "1", op: "xor", right: "1", result: "0", verdict: "match", verdictText: "even again" },
            {
              kind: "vars",
              items: [
                { name: "row", value: "[1, 1]" },
                { name: "col", value: "[0, 0, 0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "R = sum(row) = 2",
          body:
            "Count the odd rows by summing the row parities: `1 + 1 = 2`.\n\nA cell is odd iff **exactly one** of its row and column is odd, so this single number already does most of the work.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "R = sum(row)", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "R", value: "2", state: "found" }] },
          ],
        },
        {
          title: "C = sum(col) = 0",
          body:
            "Sum the column parities: `0 + 0 + 0 = 0`. No column is odd, so only the odd-row case can produce odd cells.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "C = sum(col)", left: "0", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "R", value: "2" }, { name: "C", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Odd row × even column: 2 × (3 − 0)",
          body:
            "First case: row odd, column even. There are `R = 2` odd rows and `n - C = 3 - 0 = 3` even columns, so `2 × 3 = 6` cells.\n\nCompute the inner term first, exactly as the code does.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "6 cells" },
            { kind: "vars", items: [{ name: "R × (n − C)", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Odd column × even row: 0 × (2 − 2) → total 6",
          body:
            "Second case: column odd, row even: `C × (m - R) = 0 × (2 - 2) = 0`. Add both cases: `6 + 0 = 6`.\n\nNo cell was ever visited - the whole answer comes from four numbers.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "×", right: "0", result: "0" },
            { kind: "calc", left: "6", op: "+", right: "0", result: "6", verdict: "match", verdictText: "answer" },
            { kind: "answer", label: "return", value: "6", sub: "O(k + m + n) time" },
          ],
        },
      ],
    },
  ],
};
