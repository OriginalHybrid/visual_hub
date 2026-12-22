import type { Lesson } from "../../lib/types";

export const diagonalTraverse: Lesson = {
  question: 498,
  statement:
    "Given an `m × n` matrix `mat`, return all its elements in diagonal order: start at the top-left cell, walk up-right to the edge, then down-left, then up-right again, alternating until every cell is read. The path never leaves the matrix.",
  example: {
    input: "mat = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "[1,2,4,7,5,3,6,8,9]",
    explanation:
      "Diagonals by index i + j: d0 = [1], d1 = [2,4], d2 = [3,5,7] (reversed), d3 = [6,8], d4 = [9].",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "bucket-diagonals",
      name: "Bucket by diagonal",
      tagline: "Every cell belongs to diagonal i + j. Collect the buckets, reverse the even ones, splice.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "diagonals = m+n-1 empty lists",
        "for every cell (i, j):",
        "    diagonals[i + j].append(mat[i][j])",
        "result = []",
        "for d, cells in enumerate(diagonals):",
        "    if d is even: cells.reverse()",
        "    result.extend(cells)",
        "return result",
      ],
      code: `def find_diagonal_order(mat):
    m, n = len(mat), len(mat[0])
    diagonals = [[] for _ in range(m + n - 1)]
    for i in range(m):
        for j in range(n):
            diagonals[i + j].append(mat[i][j])
    result = []
    for d, cells in enumerate(diagonals):
        if d % 2 == 0:                 # up-right: collected top-down
            cells.reverse()
        result.extend(cells)
    return result`,
      steps: [
        {
          title: "Every cell knows its diagonal",
          body:
            "Moving up-right changes `(i, j)` to `(i−1, j+1)` - the sum `i + j` stays the same. Moving down-left also keeps `i + j`. So `d = i + j` labels each diagonal.\n\nA 3×3 matrix has `m + n − 1 = 5` diagonals, indexed 0..4. The most literal solution groups the cells first and worries about order later.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
              caption: "d = i + j runs from 0 (top-left) to m+n-2 = 4 (bottom-right)",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }, { name: "diagonals", value: "5" }] },
          ],
        },
        {
          title: "(0,0): 0 + 0 = 0 → bucket 0",
          body:
            "Visit cells row by row. For `(0,0)` compute the index first: `0 + 0 = 0`, then append 1 to bucket 0.\n\nThe computation decides the bucket - never the other way around.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "diagonal of (0,0)", left: "0", op: "+", right: "0", result: "0" },
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "active" } },
            { kind: "hash", label: "diagonals", entries: [{ key: "d 0", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "(0,1) and (1,0) both give d = 1",
          body:
            "`0 + 1 = 1` and `1 + 0 = 1`: two different cells, same diagonal. Bucket 1 collects them **in scan order**, so it becomes `[2, 4]` - top-right first, bottom-left second.\n\nThat order is down-left, i.e. the reverse of how the traversal should read odd diagonals.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "diagonal of (0,1)", left: "0", op: "+", right: "1", result: "1" },
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "active", "1,0": "active" }, caption: "both cells have i + j = 1" },
            { kind: "hash", label: "diagonals", entries: [{ key: "d 0", value: "[1]" }, { key: "d 1", value: "[2, 4]", state: "new" }] },
          ],
        },
        {
          title: "All five buckets filled",
          body:
            "Scanning every cell gives `d0 = [1]`, `d1 = [2,4]`, `d2 = [3,5,7]`, `d3 = [6,8]`, `d4 = [9]`. Each bucket holds exactly the cells of its diagonal, but in top-down order.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "visited" } },
            {
              kind: "hash",
              label: "diagonals",
              entries: [
                { key: "d 0", value: "[1]" },
                { key: "d 1", value: "[2, 4]" },
                { key: "d 2", value: "[3, 5, 7]" },
                { key: "d 3", value: "[6, 8]" },
                { key: "d 4", value: "[9]" },
              ],
            },
          ],
        },
        {
          title: "Reverse the even buckets",
          body:
            "Traversal starts going **up-right**, so even diagonals must read bottom-left → top-right - the reverse of scan order. Odd diagonals already read top-right → bottom-left and stay as they are.\n\nCompute the parity first: `0 % 2 = 0` → reverse (no-op for one cell), `2 % 2 = 0` → `[3,5,7]` becomes `[7,5,3]`, `4 % 2 = 0` → no-op.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "d = 2", left: "2", op: "%", right: "2", result: "0", verdictText: "even → reverse" },
            { kind: "hash", label: "diagonals after reversing evens", entries: [{ key: "d 0", value: "[1]", state: "found" }, { key: "d 1", value: "[2, 4]" }, { key: "d 2", value: "[7, 5, 3]", state: "found" }, { key: "d 3", value: "[6, 8]" }, { key: "d 4", value: "[9]", state: "found" }] },
          ],
        },
        {
          title: "Splice the buckets together",
          body:
            "Extend the result with each bucket in index order: `[1] + [2,4] + [7,5,3] + [6,8] + [9]` = `[1,2,4,7,5,3,6,8,9]`.\n\n`extend` (not append) flattens each bucket into the result. The buckets cost O(m·n) memory - the last two approaches drop that.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 4, 7, 5, 3, 6, 8, 9], indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" }, caption: "d0 · d1 · d2 · d3 · d4" },
            { kind: "answer", label: "return", value: "[1,2,4,7,5,3,6,8,9]", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "per-diagonal-bounds",
      name: "Walk diagonal by diagonal",
      tagline: "For each d, compute where the diagonal starts, then step until it leaves the grid.",
      time: "O(m · n)",
      space: "O(1) extra",
      pseudocode: [
        "for d in 0 .. m+n-2:",
        "    if d is even:                  # up-right",
        "        row = min(d, m-1); col = d - row",
        "        while row >= 0 and col < n:",
        "            append mat[row][col]; row -= 1; col += 1",
        "    else:                          # down-left",
        "        col = min(d, n-1); row = d - col",
        "        while row < m and col >= 0:",
        "            append mat[row][col]; row += 1; col -= 1",
        "return result",
      ],
      code: `def find_diagonal_order(mat):
    m, n = len(mat), len(mat[0])
    result = []
    for d in range(m + n - 1):
        if d % 2 == 0:                  # up-right
            row = min(d, m - 1)
            col = d - row
            while row >= 0 and col < n:
                result.append(mat[row][col])
                row, col = row - 1, col + 1
        else:                          # down-left
            col = min(d, n - 1)
            row = d - col
            while row < m and col >= 0:
                result.append(mat[row][col])
                row, col = row + 1, col - 1
    return result`,
      steps: [
        {
          title: "d = 0: start at the bottom-left end",
          body:
            "Instead of storing cells, walk one diagonal at a time. For an up-right (even) diagonal the first cell is the lowest-left one: `row = min(d, m−1)`, `col = d − row`.\n\nFor `d = 0`: `row = min(0, 2) = 0`, `col = 0 − 0 = 0`. Compute the start **before** stepping.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "d", value: "0" }, { name: "row", value: "min(0, 2) = 0" }, { name: "col", value: "0 − 0 = 0" }] },
          ],
        },
        {
          title: "d = 0: read 1, stop when row < 0",
          body:
            "Append `mat[0][0] = 1`, then step up-right to `(−1, 1)`. The next check is `row >= 0`: `−1 >= 0` is false, so this diagonal ends.\n\nResult so far: `[1]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found" } },
            { kind: "calc", label: "next row", left: "0", op: "−", right: "1", result: "−1", verdictText: "row < 0 → stop this diagonal" },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "d = 1: start at the top-right end",
          body:
            "`d = 1` is odd, so we go down-left and the first cell is the highest-right one: `col = min(d, n−1)`, `row = d − col`.\n\n`col = min(1, 2) = 1`, `row = 1 − 1 = 0` - the start is `(0, 1)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "active" } },
            { kind: "vars", items: [{ name: "d", value: "1" }, { name: "col", value: "min(1, 2) = 1" }, { name: "row", value: "1 − 1 = 0" }] },
          ],
        },
        {
          title: "d = 1: read 2, then 4",
          body:
            "Step down-left: `(0,1) = 2` → `(1,0) = 4` → `(2,−1)`. The check `col >= 0` fails at column −1, so the diagonal ends.\n\nResult: `[1, 2, 4]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found" } },
            { kind: "calc", label: "next col", left: "0", op: "−", right: "1", result: "−1", verdictText: "col < 0 → stop this diagonal" },
            { kind: "array", label: "result", values: [1, 2, 4], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "d = 2: start at row min(2, 2) = 2",
          body:
            "Even again: `row = min(2, 2) = 2`, `col = 2 − 2 = 0`. The long middle diagonal starts at the bottom-left corner.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "active" } },
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "row", value: "min(2, 2) = 2" }, { name: "col", value: "2 − 2 = 0" }] },
          ],
        },
        {
          title: "d = 2: read 7, 5, 3",
          body:
            "Up-right three times: `(2,0) = 7`, `(1,1) = 5`, `(0,2) = 3`, then `(−1,3)`. `row >= 0` fails, so stop.\n\nResult: `[1, 2, 4, 7, 5, 3]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found" } },
            { kind: "array", label: "result", values: [1, 2, 4, 7, 5, 3], states: { 3: "found", 4: "found", 5: "found" } },
          ],
        },
        {
          title: "d = 3: start at col min(3, 2) = 2",
          body:
            "Odd: `col = min(3, 2) = 2` (clamped to the right edge), `row = 3 − 2 = 1` → start `(1, 2)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "active" } },
            { kind: "vars", items: [{ name: "d", value: "3" }, { name: "col", value: "min(3, 2) = 2" }, { name: "row", value: "3 − 2 = 1" }] },
          ],
        },
        {
          title: "d = 3: read 6, then 8",
          body:
            "Down-left: `(1,2) = 6`, `(2,1) = 8`, then `(3,0)` - `row < m` fails. Result: `[1, 2, 4, 7, 5, 3, 6, 8]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "found", "2,1": "found" } },
            { kind: "array", label: "result", values: [1, 2, 4, 7, 5, 3, 6, 8], states: { 6: "found", 7: "found" } },
          ],
        },
        {
          title: "d = 4: start at (2, 2)",
          body:
            "Last diagonal: `row = min(4, 2) = 2`, `col = 4 − 2 = 2`. One cell remains.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "found", "2,1": "found", "2,2": "active" } },
            { kind: "vars", items: [{ name: "d", value: "4" }, { name: "row", value: "min(4, 2) = 2" }, { name: "col", value: "4 − 2 = 2" }] },
          ],
        },
        {
          title: "d = 4: read 9 → done",
          body:
            "Append `9`, step to `(1, 3)` - `col < n` fails - and the outer loop ends at `d = 4 = m + n − 2`.\n\nEach cell is visited exactly once: O(m·n) time, O(1) memory besides the result.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "found", "2,1": "found", "2,2": "found" } },
            { kind: "answer", label: "return", value: "[1,2,4,7,5,3,6,8,9]", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "direction-flip",
      name: "Walk and flip direction",
      tagline: "One cell at a time with a direction vector; when the next cell leaves the grid, clamp it back and flip.",
      time: "O(m · n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []; row = col = 0; d = 0",
        "dirs = [(-1, +1), (+1, -1)]        # up-right, down-left",
        "repeat m*n times:",
        "    append mat[row][col]",
        "    row += dirs[d][0]; col += dirs[d][1]",
        "    if row == m:    row = m-1; col += 2; d = 1-d",
        "    elif col == n:  row += 2; col = n-1; d = 1-d",
        "    elif row < 0:   row = 0; d = 1-d",
        "    elif col < 0:   col = 0; d = 1-d",
        "return result",
      ],
      code: `def find_diagonal_order(mat):
    m, n = len(mat), len(mat[0])
    result, row, col, d = [], 0, 0, 0
    dirs = [(-1, 1), (1, -1)]
    for _ in range(m * n):
        result.append(mat[row][col])
        row, col = row + dirs[d][0], col + dirs[d][1]
        if row == m:
            row, col, d = m - 1, col + 2, 1 - d
        elif col == n:
            row, col, d = row + 2, n - 1, 1 - d
        elif row < 0:
            row, d = 0, 1 - d
        elif col < 0:
            col, d = 0, 1 - d
    return result`,
      steps: [
        {
          title: "Start at (0,0) heading up-right",
          body:
            "The reference solution moves like a ball bouncing inside the matrix. Keep a direction `d`: 0 = up-right `(−1, +1)`, 1 = down-left `(+1, −1)`.\n\nWe begin at `(0, 0)` with `d = 0` and read exactly `m·n = 9` cells.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "active" } },
            { kind: "hash", label: "dirs", entries: [{ key: "d 0", value: "(−1, +1) up-right", state: "active" }, { key: "d 1", value: "(+1, −1) down-left" }] },
            { kind: "vars", items: [{ name: "row", value: "0" }, { name: "col", value: "0" }, { name: "d", value: "0" }] },
          ],
        },
        {
          title: "Read 1, then compute the move",
          body:
            "Append `mat[0][0] = 1`. Then apply the direction: `row + (−1) = −1` and `col + 1 = 1`.\n\nNothing is fixed yet - first see where the raw move lands: `(−1, 1)` is above the top edge.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited" } },
            { kind: "calc", label: "next row", left: "0", op: "+ (−1)", right: "", result: "−1" },
            { kind: "calc", label: "next col", left: "0", op: "+ 1", right: "", result: "1" },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "row = −1 < 0 → clamp and flip",
          body:
            "`row < 0` is the third check and it fires: `row = 0`, `d = 1 − 0 = 1`. The ball bounces off the top edge and now travels down-left from `(0, 1)`.\n\nClamping only fixes the row - the column 1 is kept.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "active" } },
            { kind: "vars", items: [{ name: "row", value: "0", state: "active" }, { name: "col", value: "1" }, { name: "d", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Read 2, move down-left to (1,0)",
          body:
            "Append `2`. The raw move is `row + 1 = 1`, `col − 1 = 0` - both inside the grid, so no clamp and no flip.\n\nThe diagonal continues.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "1,0": "active" } },
            { kind: "calc", label: "next row", left: "0", op: "+ 1", right: "", result: "1" },
            { kind: "calc", label: "next col", left: "1", op: "− 1", right: "", result: "0" },
            { kind: "array", label: "result", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Read 4, next col = −1",
          body:
            "Append `4`, then move: `row 1 + 1 = 2`, `col 0 − 1 = −1`.\n\nThe column is now off the grid to the left - the next step must repair it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "1,0": "visited" } },
            { kind: "calc", label: "next col", left: "0", op: "− 1", right: "", result: "−1" },
            { kind: "array", label: "result", values: [1, 2, 4], states: { 2: "found" } },
          ],
        },
        {
          title: "col = −1 < 0 → clamp and flip",
          body:
            "`col < 0` fires: `col = 0`, `d = 1 − 1 = 0`. We are back to up-right, standing on `(2, 0)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "active" } },
            { kind: "vars", items: [{ name: "row", value: "2" }, { name: "col", value: "0", state: "active" }, { name: "d", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Read 7, 5, 3 - climbing",
          body:
            "From `(2,0)` up-right: read 7 → `(1,1)` read 5 → `(0,2)` read 3 → `(−1,3)`.\n\nThis time both coordinates leave the grid at once, so which `elif` fires first becomes important.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "visited", "1,1": "visited", "0,2": "visited" } },
            { kind: "calc", label: "next row", left: "0", op: "− 1", right: "", result: "−1" },
            { kind: "calc", label: "next col", left: "2", op: "+ 1", right: "", result: "3" },
            { kind: "array", label: "result", values: [1, 2, 4, 7, 5, 3], states: { 3: "found", 4: "found", 5: "found" } },
          ],
        },
        {
          title: "col == n wins → (1,2), flip",
          body:
            "`row == m`? `−1 == 3` no. `col == n`? `3 == 3` yes - so the second branch runs first: `row = −1 + 2 = 1`, `col = n − 1 = 2`, `d = 1`.\n\nThe order of the checks is the trick: at the top-right corner the column test must win.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "visited", "1,1": "visited", "0,2": "visited", "1,2": "active" } },
            { kind: "calc", label: "row after the corner fix", left: "−1", op: "+", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "row", value: "1", state: "active" }, { name: "col", value: "2", state: "active" }, { name: "d", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Read 6, 8, then 9",
          body:
            "Down-left: `(1,2) = 6` → `(2,1) = 8` → `(3,0)`: now `row == m`, so `row = 2`, `col = 0 + 2 = 2`, `d = 0`. The last cell `(2,2) = 9` is read and the loop ends.\n\nEvery cell is touched once, and only four integers of state are kept.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "found", "2,1": "found", "2,2": "found" } },
            { kind: "array", label: "result", values: [1, 2, 4, 7, 5, 3, 6, 8, 9], states: { 6: "found", 7: "found", 8: "found" } },
          ],
        },
        {
          title: "Return the 9 values",
          body:
            "`[1,2,4,7,5,3,6,8,9]` - the same order as the bucket version, with O(1) extra space and a single pass.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "1,1": "found", "0,2": "found", "1,2": "found", "2,1": "found", "2,2": "found" } },
            { kind: "answer", label: "return", value: "[1,2,4,7,5,3,6,8,9]", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
