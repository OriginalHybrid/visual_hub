import type { Lesson } from "../../lib/types";

export const sparseMatrixMultiplication: Lesson = {
  question: 311,
  statement:
    "Given two sparse matrices `mat1` of size `m × k` and `mat2` of size `k × n`, return the result of `mat1 × mat2`. Most entries are zero, so a good solution skips them instead of multiplying by them.",
  example: {
    input: "mat1 = [[1,0,0],[-1,0,3]], mat2 = [[7,0,0],[0,0,0],[0,0,1]]",
    output: "[[7,0,0],[-7,0,3]]",
    explanation:
      "Row 0 of mat1 is [1,0,0] → 1·[7,0,0] = [7,0,0]. Row 1 is [-1,0,3] → -1·[7,0,0] + 3·[0,0,1] = [-7,0,3].",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "dot-product",
      name: "Dot product for every cell",
      tagline: "For each (i, j), multiply row i of mat1 by column j of mat2 element by element and sum.",
      time: "O(m · k · n)",
      space: "O(m · n)",
      pseudocode: [
        "res = m × n grid of zeros",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        total = 0",
        "        for t in 0..k-1:",
        "            total += mat1[i][t] * mat2[t][j]",
        "        res[i][j] = total",
        "return res",
      ],
      code: `def multiply(mat1, mat2):
    m, k, n = len(mat1), len(mat1[0]), len(mat2[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            total = 0
            for t in range(k):
                total += mat1[i][t] * mat2[t][j]
            res[i][j] = total
    return res`,
      steps: [
        {
          title: "Dimensions and an empty result",
          body:
            "`mat1` is 2 × 3 and `mat2` is 3 × 3, so the result is 2 × 3. The shared dimension `k = 3` is the length of every dot product.\n\nStart with `res` full of zeros.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat1 (m × k)", rows: [[1, 0, 0], [-1, 0, 3]] },
            { kind: "matrix", label: "mat2 (k × n)", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]] },
            { kind: "matrix", label: "res (m × n)", rows: [[0, 0, 0], [0, 0, 0]] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "k", value: "3" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "res[0][0]: row 0 · column 0",
          body:
            "Pair row 0 of `mat1` with column 0 of `mat2` and multiply position by position: `1·7`, `0·0`, `0·0`.\n\nSum the products: `7 + 0 + 0 = 7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "active", "0,1": "compare", "0,2": "compare" } },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,0": "active", "1,0": "compare", "2,0": "compare" } },
            { kind: "calc", label: "t = 0", left: "1", op: "×", right: "7", result: "7" },
            { kind: "calc", label: "t = 1", left: "0", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 2", left: "0", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "7 + 0 + 0 = 7", state: "active" }] },
          ],
        },
        {
          title: "Write res[0][0] = 7",
          body: "The dot product is finished, so store it in the result cell.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [0, 0, 0]], states: { "0,0": "found" } },
            { kind: "vars", items: [{ name: "res[0][0]", value: "7", state: "found" }] },
          ],
        },
        {
          title: "res[0][1]: row 0 · column 1",
          body:
            "Next column: `1·0 + 0·0 + 0·0 = 0`. Column 1 of `mat2` is entirely zero, so every product is zero.\n\nThis is exactly the waste a sparse solution removes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "active", "0,1": "compare", "0,2": "compare" } },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,1": "active", "1,1": "compare", "2,1": "compare" } },
            { kind: "calc", label: "t = 0", left: "1", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 1", left: "0", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 2", left: "0", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0 + 0 + 0 = 0", state: "active" }] },
          ],
        },
        {
          title: "Write res[0][1] = 0",
          body: "Store the zero. The cell was already 0, but the loop still did three multiplications to find that out.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [0, 0, 0]], states: { "0,1": "found" } },
            { kind: "vars", items: [{ name: "res[0][1]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "res[1][0]: row 1 · column 0",
          body:
            "Row 1 of `mat1` is `[-1, 0, 3]`, column 0 of `mat2` is `[7, 0, 0]`: `(-1)·7 + 0·0 + 3·0`.\n\nThe middle term is zero and the last term is `3·0 = 0`, so the sum is `-7 + 0 + 0 = -7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "active", "1,1": "compare", "1,2": "compare" } },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,0": "active", "1,0": "compare", "2,0": "compare" } },
            { kind: "calc", label: "t = 0", left: "-1", op: "×", right: "7", result: "-7" },
            { kind: "calc", label: "t = 1", left: "0", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 2", left: "3", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "-7 + 0 + 0 = -7", state: "active" }] },
          ],
        },
        {
          title: "Write res[1][0] = -7",
          body: "Store the negative result.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 0]], states: { "1,0": "found" } },
            { kind: "vars", items: [{ name: "res[1][0]", value: "-7", state: "found" }] },
          ],
        },
        {
          title: "res[1][2]: row 1 · column 2",
          body:
            "Row 1 `[-1, 0, 3]` against column 2 `[0, 0, 1]`: `(-1)·0 + 0·0 + 3·1`.\n\nOnly the last term survives: `0 + 0 + 3 = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "compare", "1,1": "compare", "1,2": "active" } },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,2": "compare", "1,2": "compare", "2,2": "active" } },
            { kind: "calc", label: "t = 0", left: "-1", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 1", left: "0", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "t = 2", left: "3", op: "×", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "0 + 0 + 3 = 3", state: "active" }] },
          ],
        },
        {
          title: "Write res[1][2] = 3",
          body: "Every traced cell now has its final value.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]], states: { "1,2": "found" } },
            { kind: "vars", items: [{ name: "res[1][2]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "The cells we did not trace (like `res[1][1]`) were computed the same way and stayed 0.\n\nThis is correct, but it does `m·k·n = 2·3·3 = 18` multiplications - most of them by zero.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]] },
            {
              kind: "answer",
              label: "return",
              value: "[[7, 0, 0], [-7, 0, 3]]",
              sub: "O(m·k·n) time",
            },
          ],
        },
      ],
    },
    {
      id: "skip-zeros-in-mat1",
      name: "Skip zeros in mat1",
      tagline: "Walk mat1 row by row; a zero entry does nothing, a nonzero entry scales a whole row of mat2 into res.",
      time: "O(m · k · n) worst case, much less when sparse",
      space: "O(m · n)",
      pseudocode: [
        "res = m × n grid of zeros",
        "for i in 0..m-1:",
        "    for t in 0..k-1:",
        "        if mat1[i][t] == 0: continue",
        "        for j in 0..n-1:",
        "            res[i][j] += mat1[i][t] * mat2[t][j]",
        "return res",
      ],
      code: `def multiply(mat1, mat2):
    m, k, n = len(mat1), len(mat1[0]), len(mat2[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for t in range(k):
            if mat1[i][t] == 0:
                continue
            for j in range(n):
                res[i][j] += mat1[i][t] * mat2[t][j]
    return res`,
      steps: [
        {
          title: "Reorder the loops around mat1",
          body:
            "Instead of computing one output cell at a time, fix a row `i` of `mat1` and walk its entries `t`. Each `mat1[i][t]` scales row `t` of `mat2` and adds it into row `i` of `res`.\n\nIf `mat1[i][t]` is zero the whole inner loop would only add zeros - so skip it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]] },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]] },
            { kind: "matrix", label: "res", rows: [[0, 0, 0], [0, 0, 0]] },
          ],
        },
        {
          title: "mat1[0][0] = 1 → nonzero",
          body:
            "Read the entry and compare it with zero: `1 ≠ 0` is true, so this entry contributes and the inner loop runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "active" } },
            { kind: "calc", left: "1", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use it" },
          ],
        },
        {
          title: "Add 1 × row 0 of mat2 into res[0]",
          body:
            "Scale row 0 of `mat2` = `[7, 0, 0]` by 1 and add it into row 0 of `res`: `[7, 0, 0]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,0": "active", "0,1": "active", "0,2": "active" } },
            { kind: "calc", label: "j = 0", left: "1", op: "×", right: "7", result: "7" },
            { kind: "calc", label: "j = 1", left: "1", op: "×", right: "0", result: "0" },
            { kind: "calc", label: "j = 2", left: "1", op: "×", right: "0", result: "0" },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [0, 0, 0]], states: { "0,0": "found", "0,1": "found", "0,2": "found" } },
          ],
        },
        {
          title: "mat1[0][1] and mat1[0][2] are 0 → skip both",
          body:
            "Both remaining entries of row 0 equal zero: `0 ≠ 0` is false, so `continue` jumps to the next `t`. No multiplications happen for either.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "visited", "0,1": "compare", "0,2": "compare" } },
            { kind: "calc", left: "0", op: "≠", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "action", value: "continue (skip)" }] },
          ],
        },
        {
          title: "mat1[1][0] = -1 → nonzero",
          body: "Start row 1. `-1 ≠ 0` is true, so row 0 of `mat2` is used again, this time scaled by -1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "active" } },
            { kind: "calc", left: "-1", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use it" },
          ],
        },
        {
          title: "Add -1 × row 0 into res[1]",
          body:
            "`-1 × [7, 0, 0] = [-7, 0, 0]`, added to the zero row: `res[1] = [-7, 0, 0]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "0,0": "active", "0,1": "active", "0,2": "active" } },
            { kind: "calc", label: "j = 0", left: "-1", op: "×", right: "7", result: "-7" },
            { kind: "vars", items: [{ name: "scaled row", value: "[-7, 0, 0]", state: "active" }] },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 0]], states: { "1,0": "found", "1,1": "found", "1,2": "found" } },
          ],
        },
        {
          title: "mat1[1][1] = 0 → skip",
          body: "`0 ≠ 0` is false again - `continue`. The zero never reaches the multiplication.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "visited", "1,1": "compare" } },
            { kind: "calc", left: "0", op: "≠", right: "0", result: "False" },
          ],
        },
        {
          title: "mat1[1][2] = 3 → nonzero",
          body: "The last entry of row 1 is 3: `3 ≠ 0` is true, so row 2 of `mat2` gets scaled by 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "visited", "1,1": "visited", "1,2": "active" } },
            { kind: "calc", left: "3", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use it" },
          ],
        },
        {
          title: "Add 3 × row 2 into res[1]",
          body:
            "`3 × [0, 0, 1] = [0, 0, 3]`, and `[-7, 0, 0] + [0, 0, 3] = [-7, 0, 3]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], states: { "2,0": "active", "2,1": "active", "2,2": "active" } },
            { kind: "calc", label: "j = 2", left: "3", op: "×", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "scaled row", value: "[0, 0, 3]", state: "active" }] },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]], states: { "1,0": "found", "1,2": "found" } },
          ],
        },
        {
          title: "Return the result",
          body:
            "Only the nonzero entries of `mat1` triggered work: 2 of 6 entries here, each touching a row of `mat2`. On a truly sparse matrix that is a small fraction of the brute-force cost.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]] },
            {
              kind: "answer",
              label: "return",
              value: "[[7, 0, 0], [-7, 0, 3]]",
              sub: "skips every zero of mat1",
            },
          ],
        },
      ],
    },
    {
      id: "compress-both",
      name: "Compress nonzeros of both",
      tagline: "Store only the nonzero entries of each mat2 row, then visit just those when a mat1 entry is nonzero.",
      time: "O(k · n + nnz(mat1) · avg nonzeros per row of mat2)",
      space: "O(nnz(mat2) + m · n)",
      pseudocode: [
        "cols[t] = nonzero (column, value) pairs of mat2 row t",
        "res = m × n grid of zeros",
        "for i in 0..m-1:",
        "    for t in 0..k-1:",
        "        if mat1[i][t] == 0: continue",
        "        for j, value in cols[t]:",
        "            res[i][j] += mat1[i][t] * value",
        "return res",
      ],
      code: `def multiply(mat1, mat2):
    m, k, n = len(mat1), len(mat1[0]), len(mat2[0])
    cols = [[(j, mat2[t][j]) for j in range(n) if mat2[t][j] != 0]
            for t in range(k)]
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for t in range(k):
            if mat1[i][t] == 0:
                continue
            for j, value in cols[t]:
                res[i][j] += mat1[i][t] * value
    return res`,
      steps: [
        {
          title: "Dimensions first",
          body:
            "Same shapes as before: `mat1` is 2 × 3, `mat2` is 3 × 3, so `res` is 2 × 3. The difference is that we will no longer scan full rows of `mat2`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]] },
            { kind: "matrix", label: "mat2", rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]] },
            { kind: "matrix", label: "res", rows: [[0, 0, 0], [0, 0, 0]] },
          ],
        },
        {
          title: "Keep only nonzeros of mat2",
          body:
            "For every row `t` of `mat2`, collect `(column, value)` for entries that are not zero.\n\nRow 0 keeps `(0, 7)`, row 1 keeps nothing, row 2 keeps `(2, 1)`. Now a whole row can be empty and cost nothing.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat2",
              rows: [[7, 0, 0], [0, 0, 0], [0, 0, 1]],
              states: {
                "0,0": "found",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "found",
              },
            },
            {
              kind: "hash",
              label: "cols",
              entries: [
                { key: "0", value: "[(0, 7)]", state: "new" },
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[(2, 1)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mat1[0][0] = 1 → nonzero",
          body:
            "Now the same outer walk over `mat1`, but the inner work is driven by `cols[t]`. First entry: `1 ≠ 0`, so `cols[0]` is used.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "active" } },
            { kind: "calc", left: "1", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use cols[0]" },
          ],
        },
        {
          title: "cols[0] = [(0, 7)] → res[0][0] = 7",
          body:
            "Only one nonzero pair to visit: column 0 with value 7. `1 × 7 = 7`, so `res[0][0] = 0 + 7 = 7`.\n\nThe two zeros of row 0 are never touched.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "cols",
              entries: [{ key: "0", value: "[(0, 7)]", state: "found" }],
            },
            { kind: "calc", left: "1", op: "×", right: "7", result: "7" },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [0, 0, 0]], states: { "0,0": "found" } },
          ],
        },
        {
          title: "mat1[0][1] and mat1[0][2] are 0 → skip",
          body:
            "`0 ≠ 0` is false, so `continue` - and even if it were not skipped, `cols[1] = []` would do nothing.\n\nBoth the zero value and the empty compressed row protect this loop.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "0,0": "visited", "0,1": "compare", "0,2": "compare" } },
            { kind: "hash", label: "cols[1]", entries: [], emptyHint: "no nonzeros in mat2 row 1" },
            { kind: "calc", left: "0", op: "≠", right: "0", result: "False" },
          ],
        },
        {
          title: "mat1[1][0] = -1 → nonzero",
          body: "Row 1 starts with -1: `-1 ≠ 0` is true, so `cols[0]` is visited again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "active" } },
            { kind: "calc", left: "-1", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use cols[0]" },
          ],
        },
        {
          title: "cols[0] → res[1][0] = -7",
          body: "`-1 × 7 = -7`, so `res[1][0] = 0 + (-7) = -7`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "cols", entries: [{ key: "0", value: "[(0, 7)]", state: "found" }] },
            { kind: "calc", left: "-1", op: "×", right: "7", result: "-7" },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 0]], states: { "1,0": "found" } },
          ],
        },
        {
          title: "mat1[1][1] = 0 → skip",
          body: "`0 ≠ 0` is false - `continue`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "visited", "1,1": "compare" } },
            { kind: "calc", left: "0", op: "≠", right: "0", result: "False" },
          ],
        },
        {
          title: "mat1[1][2] = 3 → nonzero",
          body: "`3 ≠ 0` is true, so the last compressed row `cols[2] = [(2, 1)]` is used.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "mat1", rows: [[1, 0, 0], [-1, 0, 3]], states: { "1,0": "visited", "1,1": "visited", "1,2": "active" } },
            { kind: "calc", left: "3", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "nonzero → use cols[2]" },
          ],
        },
        {
          title: "cols[2] = [(2, 1)] → res[1][2] = 3",
          body: "`3 × 1 = 3`, so `res[1][2] = 0 + 3 = 3`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "cols", entries: [{ key: "2", value: "[(2, 1)]", state: "found" }] },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]], states: { "1,2": "found" } },
          ],
        },
        {
          title: "Return the result",
          body:
            "Both matrices are sparse now: zeros in `mat1` skip whole iterations, and zeros in `mat2` never appear in the inner loop.\n\nWorst case it is still `O(m·k·n)`, but on sparse input it only does work for real nonzeros.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "res", rows: [[7, 0, 0], [-7, 0, 3]] },
            {
              kind: "answer",
              label: "return",
              value: "[[7, 0, 0], [-7, 0, 3]]",
              sub: "O(k·n + nnz work) · sparse-friendly",
            },
          ],
        },
      ],
    },
  ],
};
