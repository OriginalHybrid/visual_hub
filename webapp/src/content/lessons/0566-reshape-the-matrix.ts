import type { Lesson } from "../../lib/types";

export const reshapeTheMatrix: Lesson = {
  question: 566,
  statement:
    "You are given an `m × n` matrix `mat` and two integers `r` and `c`. Reshape `mat` into a new `r × c` matrix: read every element row by row and write it row by row into the new shape. If the two shapes hold a different number of cells, return `mat` unchanged.",
  example: {
    input: "mat = [[1,2],[3,4]], r = 1, c = 4",
    output: "[[1,2,3,4]]",
    explanation:
      "mat has 2 × 2 = 4 cells and the target 1 × 4 also has 4, so the values are poured into one row in reading order.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "flatten-and-slice",
      name: "Flatten then slice",
      tagline: "Read the matrix into one flat list, then cut it into rows of length c.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "m, n = rows(mat), cols(mat)",
        "if m * n != r * c:",
        "    return mat                  # shape mismatch",
        "flat = [x for row in mat for x in row]",
        "return [flat[i*c : (i+1)*c] for i in range(r)]",
      ],
      code: `def matrix_reshape(mat, r, c):
    m, n = len(mat), len(mat[0])
    if m * n != r * c:
        return mat
    flat = [x for row in mat for x in row]
    return [flat[i * c:(i + 1) * c] for i in range(r)]`,
      steps: [
        {
          title: "Count the cells on both sides",
          body:
            "A reshape only moves values around - it can never create or destroy one. So the first thing to check is the total: `mat` is 2 × 2, and the requested shape is 1 × 4.\n\nBoth computations give 4, so every element has exactly one destination and the reshape is possible.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2], [3, 4]] },
            { kind: "calc", label: "cells in mat", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", label: "cells requested", left: "1", op: "×", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "2" },
                { name: "r", value: "1" },
                { name: "c", value: "4" },
                { name: "m·n == r·c", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mismatch → hand mat back",
          body:
            "Suppose the request were `r = 3, c = 3`: that shape needs 3 × 3 = 9 cells, but `mat` only has 4. Five values would have to be invented - impossible.\n\nSo when the counts differ, the function returns the original matrix untouched. The check is a guard, not a transformation.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "what 3 × 3 would need",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > 4 available cells",
            },
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "returned exactly as given",
            },
          ],
        },
        {
          title: "Flatten row 0: 1, 2",
          body:
            "Now the actual reshape. Read `mat` row by row - the same order the problem defines - and append every value to one list.\n\nRow 0 contributes 1 and 2, so `flat` is [1, 2] so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "array", label: "flat", values: [1, 2], indexLabels: [0, 1], caption: "appended so far" },
          ],
        },
        {
          title: "Flatten row 1: 3, 4",
          body:
            "Row 1 continues the same list: 3 then 4. The complete `flat` is [1, 2, 3, 4] - order preserved, shape forgotten.\n\nNothing was sorted or compared; only the row boundaries were dropped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            { kind: "array", label: "flat", values: [1, 2, 3, 4], indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Cut at i = 0: flat[0:4]",
          body:
            "The new shape says how to cut: each output row takes `c = 4` consecutive values. For `i = 0` that slice is `flat[0:4] = [1, 2, 3, 4]`.\n\nThe window on `flat` shows exactly the cells being taken - here everything, because `r = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 3, 4]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
          ],
        },
        {
          title: "Return [[1,2,3,4]]",
          body:
            "With `r = 1` there is a single slice, so the result is one row. Every value was read once and written once: O(m·n) time.\n\nBut `flat` is a full extra copy of the input - the next approaches skip that buffer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "[[1,2,3,4]]", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "running-count",
      name: "Walk with a running count",
      tagline: "Visit mat in order and drop each value into result[count // c][count % c].",
      time: "O(m·n)",
      space: "O(1) extra",
      pseudocode: [
        "m, n = rows(mat), cols(mat)",
        "if m * n != r * c: return mat",
        "result = [[0] * c for _ in range(r)]",
        "count = 0                    # next cell to fill",
        "for i in range(m):",
        "    for j in range(n):",
        "        result[count // c][count % c] = mat[i][j]",
        "        count += 1",
        "return result",
      ],
      code: `def matrix_reshape(mat, r, c):
    m, n = len(mat), len(mat[0])
    if m * n != r * c:
        return mat
    result = [[0] * c for _ in range(r)]
    count = 0
    for i in range(m):
        for j in range(n):
            result[count // c][count % c] = mat[i][j]
            count += 1
    return result`,
      steps: [
        {
          title: "Same shape check, then go",
          body:
            "`m·n = 2 × 2 = 4` and `r·c = 1 × 4 = 4` agree, so this approach allocates the new grid instead of returning early.\n\nEverything below fills that grid one cell at a time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2], [3, 4]] },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "equals r·c = 1 × 4 = 4" },
          ],
        },
        {
          title: "Allocate a 1 × 4 grid of zeros",
          body:
            "The result has `r = 1` row and `c = 4` columns. Starting from zeros makes it easy to see which cells are still unwritten.\n\nEvery zero will be overwritten exactly once - count never repeats a cell.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[0, 0, 0, 0]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active" },
              caption: "waiting for values",
            },
            { kind: "vars", items: [{ name: "r", value: "1" }, { name: "c", value: "4" }] },
          ],
        },
        {
          title: "count = 0: the next cell to fill",
          body:
            "`count` is a flat counter over the new grid, exactly like the position of a character in a string. Its row is `count // c` and its column is `count % c`.\n\nAt the very start both give 0, so the next write goes to `(0, 0)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "result", rows: [[0, 0, 0, 0]], states: { "0,0": "compare" }, caption: "next write here" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "count = 0 → write 1 at (0, 0)",
          body:
            "The nested loops hand us the first source value, `mat[0][0] = 1`. Compute its destination first: `0 // 4 = 0` is the row, `0 % 4 = 0` is the column.\n\nOnly then copy the 1 there, and bump `count` to 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "row", left: "0", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "0", op: "%", right: "4", result: "0" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0, 0]],
              states: { "0,0": "found" },
              caption: "1 written",
            },
            { kind: "vars", items: [{ name: "count", value: "0 → 1", state: "active" }] },
          ],
        },
        {
          title: "count = 1 → write 2 at (0, 1)",
          body:
            "Next source value is `mat[0][1] = 2`. With `count = 1`: `1 // 4 = 0` (still row 0) and `1 % 4 = 1` (next column).\n\nWrite 2 and move `count` to 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "active", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "row", left: "1", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "1", op: "%", right: "4", result: "1" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 0, 0]],
              states: { "0,0": "visited", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1 → 2", state: "active" }] },
          ],
        },
        {
          title: "count = 2 → write 3 at (0, 2)",
          body:
            "Now the source has moved to a new row: `mat[1][0] = 3`. But `count = 2` still says `2 // 4 = 0` and `2 % 4 = 2` - the destination is still row 0.\n\nThe two walks are independent: the nested loops choose the source, `count` chooses the destination.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why count works",
            text: "Filling row by row means the flat order of the source and the flat order of the destination are the same list - count is just that list's index.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "muted" },
            },
            { kind: "calc", label: "row", left: "2", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "2", op: "%", right: "4", result: "2" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 3, 0]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2 → 3", state: "active" }] },
          ],
        },
        {
          title: "count = 3 → write 4 at (0, 3)",
          body:
            "Last value: `mat[1][1] = 4`. `3 // 4 = 0`, `3 % 4 = 3`, so it lands in the final cell. After the write, `count` becomes 4 - equal to the total number of cells, so the grid is full.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "row", left: "3", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "col", left: "3", op: "%", right: "4", result: "3" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "3 → 4", state: "active" }] },
          ],
        },
        {
          title: "Return the filled grid",
          body:
            "Every source cell was touched once and every destination cell written once, so the work is O(m·n) with only the output allocated.\n\nThe next approach computes the source position from the same flat index instead of walking the loops.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[[1,2,3,4]]", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "index-mapping",
      name: "Index mapping",
      tagline: "One flat index k addresses both grids: (k // n, k % n) in mat, (k // c, k % c) in result.",
      time: "O(m·n)",
      space: "O(1) extra",
      pseudocode: [
        "m, n = rows(mat), cols(mat)",
        "if m * n != r * c: return mat",
        "result = [[0] * c for _ in range(r)]",
        "for k in range(m * n):",
        "    src = (k // n, k % n)       # where k lives in mat",
        "    dst = (k // c, k % c)       # where it goes in result",
        "    result[dst[0]][dst[1]] = mat[src[0]][src[1]]",
        "return result",
      ],
      code: `def matrix_reshape(mat, r, c):
    m, n = len(mat), len(mat[0])
    if m * n != r * c:
        return mat
    result = [[0] * c for _ in range(r)]
    for k in range(m * n):
        src = (k // n, k % n)
        dst = (k // c, k % c)
        result[dst[0]][dst[1]] = mat[src[0]][src[1]]
    return result`,
      steps: [
        {
          title: "Same guard, same target",
          body:
            "`2 × 2 = 4` cells in, `1 × 4 = 4` cells out - the reshape is legal, so we allocate `result` and start the mapping.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "equals r·c = 1 × 4 = 4" },
            { kind: "matrix", label: "mat", rows: [[1, 2], [3, 4]] },
          ],
        },
        {
          title: "One index k addresses both grids",
          body:
            "Row-major order is really a flat index: in a grid with `w` columns, flat position `k` sits at row `k // w`, column `k % w`.\n\nSo a single `k` from 0 to m·n−1 gives the source in `mat` (width `n = 2`) and the destination in `result` (width `c = 4`) at the same time - no nested loops, no counter.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "mat", rows: [[1, 2], [3, 4]], caption: "width n = 2" },
            { kind: "matrix", label: "result", rows: [[0, 0, 0, 0]], caption: "width c = 4" },
            { kind: "vars", items: [{ name: "k", value: "0 … 3" }] },
          ],
        },
        {
          title: "k = 0 → (0, 0) in both grids",
          body:
            "Compute the source first: `0 // 2 = 0` and `0 % 2 = 0` → `mat[0][0]`. Then the destination: `0 // 4 = 0` and `0 % 4 = 0` → `result[0][0]`.\n\nOnly after both are known, copy the value 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "src row", left: "0", op: "//", right: "2", result: "0" },
            { kind: "calc", label: "src col", left: "0", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "dst row", left: "0", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "dst col", left: "0", op: "%", right: "4", result: "0" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 0, 0, 0]],
              states: { "0,0": "found" },
            },
          ],
        },
        {
          title: "k = 1 → (0, 1) in both grids",
          body:
            "`1 // 2 = 0`, `1 % 2 = 1` → `mat[0][1] = 2`. And `1 // 4 = 0`, `1 % 4 = 1` → `result[0][1]`.\n\nCopy 2 into the second cell.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "active", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "src row", left: "1", op: "//", right: "2", result: "0" },
            { kind: "calc", label: "src col", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "dst row", left: "1", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "dst col", left: "1", op: "%", right: "4", result: "1" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 0, 0]],
              states: { "0,0": "visited", "0,1": "found" },
            },
          ],
        },
        {
          title: "k = 2: compute both positions",
          body:
            "This is the interesting index. Source: `2 // 2 = 1` and `2 % 2 = 0` → `mat[1][0]`, the first cell of the second row. Destination: `2 // 4 = 0` and `2 % 4 = 2` → `result[0][2]`.\n\nBoth cells are highlighted - nothing is written yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "muted" },
            },
            { kind: "calc", label: "src row", left: "2", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "src col", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "dst row", left: "2", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "dst col", left: "2", op: "%", right: "4", result: "2" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 0, 0]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "compare" },
            },
          ],
        },
        {
          title: "k = 2 → write 3 at (0, 2)",
          body:
            "Now perform the copy: `result[0][2] = mat[1][0] = 3`.\n\nThe source changed rows while the destination stayed on row 0 - that is exactly the reshape happening, driven purely by the two widths.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "muted" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 3, 0]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "found" },
            },
          ],
        },
        {
          title: "k = 3 → write 4 at (0, 3)",
          body:
            "`3 // 2 = 1`, `3 % 2 = 1` → `mat[1][1]`. `3 // 4 = 0`, `3 % 4 = 3` → `result[0][3]`.\n\nThe last value fills the last cell; the loop ends when k reaches m·n = 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            { kind: "calc", label: "src row", left: "3", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "src col", left: "3", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "dst row", left: "3", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "dst col", left: "3", op: "%", right: "4", result: "3" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2, 3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "found" },
            },
          ],
        },
        {
          title: "Return the reshaped matrix",
          body:
            "One loop, one flat index, no temporary list and no counter - the cleanest O(m·n) version.\n\nFor `mat = [[1,2],[3,4]], r = 1, c = 4` the answer is `[[1,2,3,4]]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[[1,2,3,4]]", sub: "O(m·n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
