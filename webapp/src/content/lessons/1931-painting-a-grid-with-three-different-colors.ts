import type { Lesson } from "../../lib/types";

export const paintingAGridWithThreeDifferentColors: Lesson = {
  question: 1931,
  statement:
    "You are given two integers `m` and `n`. Paint every cell of an `m × n` grid red, green, or blue so that no two adjacent cells (sharing an edge) have the same color. Return the number of valid colorings, modulo `10^9 + 7`.",
  example: {
    input: "m = 1, n = 2",
    output: "6",
    explanation: "One row of two cells: 3 choices for the first cell, 2 for the second → 6.",
  },
  tags: ["Dynamic Programming", "Graph Coloring"],
  approaches: [
    {
      id: "brute-force-backtracking",
      name: "Brute force backtracking",
      tagline: "Paint cell by cell, trying all three colors and pruning only when a neighbor already has that color.",
      time: "O(3^(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "count = 0",
        "def ok(r, c): return no filled neighbor shares grid[r][c]",
        "def fill(pos):",
        "    if pos == m*n: count += 1; return",
        "    r, c = divmod(pos, n)",
        "    for color in \"RGB\":",
        "        grid[r][c] = color",
        "        if ok(r, c): fill(pos+1)",
        "    grid[r][c] = \".\"",
        "fill(0)",
        "return count",
      ],
      code: `def color_the_grid(m, n):
    grid = [["."] * n for _ in range(m)]
    count = 0

    def ok(r, c):
        for nr, nc in ((r - 1, c), (r, c - 1)):
            if nr >= 0 and nc >= 0 and grid[nr][nc] == grid[r][c]:
                return False
        return True

    def fill(pos):
        nonlocal count
        if pos == m * n:
            count += 1
            return
        r, c = divmod(pos, n)
        for color in "RGB":
            grid[r][c] = color
            if ok(r, c):
                fill(pos + 1)
        grid[r][c] = "."

    fill(0)
    return count`,
      steps: [
        {
          title: "Fill cells in order",
          body:
            "There are `m · n` cells. Visit them row by row and try all three colors at each cell, recursing only when the new color differs from the filled neighbor on the left and above.\n\nEvery complete grid reached this way is valid, so `count` is the answer.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "grid (m = 1, n = 2)", rows: [["." , "."]] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "fill", args: "pos = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "First cell: red",
          body:
            "`pos = 0` gives `r, c = 0, 0`. Nothing is filled around it, so red is always allowed and we recurse to `pos = 1`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: [["R", "."]], states: { "0,0": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fill", args: "pos = 1", state: "active" },
                { name: "fill", args: "pos = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Red beside red: rejected",
          body:
            "At `pos = 1` (`r, c = 0, 1`) the only filled neighbor is the left cell, already red. `ok` compares them: red = red, so this branch is skipped and nothing recurses.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["R", "R"]],
              states: { "0,0": "active", "0,1": "compare" },
              caption: "left neighbor R equals the new R",
            },
            {
              kind: "vars",
              items: [
                { name: "try", value: "R" },
                { name: "left", value: "R" },
                { name: "ok", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Green fits: count = 1",
          body:
            "The next color is green. Red ≠ green, so `ok` passes and `fill(2)` runs. `pos == m·n` is the base case: the grid is complete and valid, so `count += 1`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: [["R", "G"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Blue fits too: count = 2",
          body:
            "Back at `pos = 1`, the last color is blue. Red ≠ blue, so it also reaches the base case and `count` becomes 2.\n\nThe red first cell is now exhausted.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: [["R", "B"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Backtrack: next color is green",
          body:
            "Line 21 resets the second cell to `.`, and the loop on the first cell moves from red to green. The whole second-cell subtree repeats under green.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "grid", rows: [["G", "."]], states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Under green: red and blue → 4",
          body:
            "Green is followed by red (valid) and blue (valid); green beside green is rejected. Two more complete grids, so `count = 4`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: [["G", "R"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "matrix", label: "grid", rows: [["G", "B"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "vars", items: [{ name: "count", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Under blue: red and green → 6",
          body:
            "Blue is followed by red and green. That is the last branch: every first color has exactly two partners, so `count = 6`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: [["B", "R"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "matrix", label: "grid", rows: [["B", "G"]], states: { "0,0": "visited", "0,1": "found" } },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Nine colorings were attempted (`3 × 3`), six survived the neighbor check. Exponential, but correct for every `m` and `n`.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "3 first-cell colors × 2 valid partners",
            },
            { kind: "answer", label: "return", value: "6", sub: "brute force · O(3^(m·n))" },
          ],
        },
      ],
    },
    {
      id: "column-state-dp",
      name: "Column-state DP",
      tagline: "Enumerate every legal column once, then count how many column sequences chain together.",
      time: "O(n · 4^m)",
      space: "O(3^m)",
      pseudocode: [
        "patterns = every column with no equal vertical neighbors",
        "fits(a, b) = a and b differ in every row",
        "dp = {pattern: 1}                # one column, each pattern once",
        "repeat n-1 times:",
        "    nxt = {pattern: 0}",
        "    for prev in dp:",
        "        for cur in patterns:",
        "            if fits(prev, cur):",
        "                nxt[cur] += dp[prev]",
        "    dp = nxt",
        "return sum(dp.values()) % MOD",
      ],
      code: `def color_the_grid(m, n):
    MOD = 10**9 + 7
    colors = "RGB"
    patterns = []
    for mask in range(3 ** m):
        col = tuple(colors[(mask // 3**i) % 3] for i in range(m))
        if all(col[i] != col[i + 1] for i in range(m - 1)):
            patterns.append(col)

    def fits(a, b):
        return all(x != y for x, y in zip(a, b))

    dp = {p: 1 for p in patterns}
    for _ in range(n - 1):
        nxt = {p: 0 for p in patterns}
        for prev, ways in dp.items():
            for cur in patterns:
                if fits(prev, cur):
                    nxt[cur] = (nxt[cur] + ways) % MOD
        dp = nxt
    return sum(dp.values()) % MOD`,
      steps: [
        {
          title: "A column is the unit",
          body:
            "Paint whole columns instead of cells. A column has `m` cells, so it is a base-3 mask: `0 → R`, `1 → G`, `2 → B`. With `m = 1` there are only 3 masks.\n\nThe check `col[i] != col[i+1]` looks at vertical neighbors inside the column - vacuous for one row - so all 3 patterns are legal.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid (m = 1, n = 2)", rows: [["." , "."]] },
            {
              kind: "array",
              label: "patterns",
              values: ["R", "G", "B"],
              indexLabels: [0, 1, 2],
              caption: "every legal column (mask R=0, G=1, B=2)",
            },
            { kind: "vars", items: [{ name: "m", value: "1" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "First column: one way each",
          body:
            "`dp[p]` counts colorings of the columns painted so far that end in pattern `p`. For column 0 every pattern is used exactly once.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "R", value: "1" },
                { key: "G", value: "1" },
                { key: "B", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Can R be followed by R?",
          body:
            "For the next column, try every pair `(prev, cur)` and require `fits` - different colors in every row. For `prev = R`, `cur = R` both cells are red: same color in row 0, so it is skipped.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "prev | cur",
              rows: [["R", "R"]],
              states: { "0,0": "active", "0,1": "compare" },
              caption: "row 0: R = R → reject",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "R", value: "1" },
                { key: "G", value: "1" },
                { key: "B", value: "1" },
              ],
            },
          ],
        },
        {
          title: "R feeds G and B",
          body:
            "`R → G` and `R → B` differ in row 0, so R's 1 way is added to each of them in the next column: `nxt[G] = 1`, `nxt[B] = 1`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "prev | cur",
              rows: [["R", "G"]],
              states: { "0,0": "active", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "G", value: "1", state: "new" },
                { key: "B", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "G feeds R and B",
          body:
            "From green the fitting partners are red and blue. `nxt[R]` becomes 1 and `nxt[B]` grows to 2.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "prev | cur",
              rows: [["G", "B"]],
              states: { "0,0": "active", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "R", value: "1" },
                { key: "G", value: "1" },
                { key: "B", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "B feeds R and G",
          body:
            "From blue, red and green fit. `nxt[R]` and `nxt[G]` each become 2, so `nxt = {R: 2, G: 2, B: 2}`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "prev | cur",
              rows: [["B", "G"]],
              states: { "0,0": "active", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "R", value: "2" },
                { key: "G", value: "2" },
                { key: "B", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Roll dp forward",
          body:
            "After the single transition (`n = 2`), `dp = nxt`: every pattern ends 2 colorings. Together they are the 6 valid 1 × 2 grids.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "R", value: "2" },
                { key: "G", value: "2" },
                { key: "B", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Sum the last column",
          body:
            "The answer is the total over the last column's patterns: `2 + 2 + 2 = 6` - equivalently 3 patterns × 2 successors each.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "3 patterns × 2 successors",
            },
            { kind: "answer", label: "return", value: "6", sub: "column DP · O(n · 4^m)" },
          ],
        },
      ],
    },
    {
      id: "matrix-exponentiation",
      name: "Matrix exponentiation",
      tagline: "The column transitions form a matrix - raise it to n−1 with binary exponentiation and n barely matters.",
      time: "O(k³ log n), k = 3·2^(m−1)",
      space: "O(k²)",
      pseudocode: [
        "patterns = every column with no equal vertical neighbors",
        "T[i][j] = 1 if patterns[j] can follow patterns[i]",
        "M = identity, e = n - 1",
        "while e > 0:",
        "    if e is odd: M = M × T",
        "    T = T × T",
        "    e = e // 2",
        "return sum of all entries of M",
      ],
      code: `def color_the_grid(m, n):
    MOD = 10**9 + 7
    colors = "RGB"
    patterns = []
    for mask in range(3 ** m):
        col = tuple(colors[(mask // 3**i) % 3] for i in range(m))
        if all(col[i] != col[i + 1] for i in range(m - 1)):
            patterns.append(col)
    k = len(patterns)
    T = [[int(all(a[i] != b[i] for i in range(m))) for b in patterns] for a in patterns]

    def mul(A, B):
        return [[sum(A[i][t] * B[t][j] for t in range(k)) % MOD
                 for j in range(k)] for i in range(k)]

    M, e = [[int(i == j) for j in range(k)] for i in range(k)], n - 1
    while e:
        if e & 1:
            M = mul(M, T)
        T, e = mul(T, T), e >> 1
    return sum(map(sum, M)) % MOD`,
      steps: [
        {
          title: "Same patterns, now states",
          body:
            "The legal columns from the previous approach become the states of a small graph. An edge `i → j` means pattern `j` may sit directly to the right of pattern `i`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [{ kind: "array", label: "patterns", values: ["R", "G", "B"] }],
        },
        {
          title: "Build the transfer matrix",
          body:
            "`T[i][j] = 1` when `patterns[i]` and `patterns[j]` differ in every row. For `m = 1` that is 0 on the diagonal and 1 everywhere else.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "T (rows/cols: R, G, B)", rows: [[0, 1, 1], [1, 0, 1], [1, 1, 0]] },
          ],
        },
        {
          title: "M = I, exponent = n − 1 = 1",
          body:
            "`M` accumulates the power while `e` is the remaining exponent. Since `n = 2`, a single multiplication is needed.\n\nColumn 0 contributes one way per pattern - an all-ones start vector - so the answer is the sum of every entry of `M`.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "M", rows: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
            {
              kind: "array",
              label: "dp for column 0",
              values: [1, 1, 1],
              indexLabels: ["R", "G", "B"],
            },
            { kind: "vars", items: [{ name: "e", value: "1" }] },
          ],
        },
        {
          title: "e is odd → M = M × T",
          body:
            "The low bit of `e = 1` is set, so `M = M × T`. With `M = I` this simply stores `T`.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "M = T", rows: [[0, 1, 1], [1, 0, 1], [1, 1, 0]] },
          ],
        },
        {
          title: "Square T, halve e",
          body:
            "`T = T × T` and `e = 1 >> 1 = 0`, so the loop ends. The square is computed but never used - no exponent bits remain.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "T = T²", rows: [[2, 1, 1], [1, 2, 1], [1, 1, 2]] },
            { kind: "vars", items: [{ name: "e", value: "0" }] },
          ],
        },
        {
          title: "Sum all entries of M",
          body:
            "The total is `ones · M · ones`, i.e. the sum of every entry of `M`. Each row of T sums to 2 and there are 3 rows: 6.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "3 rows × row sum 2",
            },
            { kind: "answer", label: "return", value: "6", sub: "matrix power · O(k³ log n)" },
          ],
        },
      ],
    },
  ],
};
