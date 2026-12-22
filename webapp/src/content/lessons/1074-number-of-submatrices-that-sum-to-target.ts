import type { Lesson } from "../../lib/types";

export const numberOfSubmatricesThatSumToTarget: Lesson = {
  question: 1074,
  statement:
    "Given an `m × n` matrix of integers and a `target`, return the number of non-empty submatrices whose elements sum to `target`. A submatrix is any rectangle of cells fixed by two row boundaries and two column boundaries.",
  example: {
    input: "matrix = [[0,1,0],[1,1,1],[0,1,0]], target = 0",
    output: "4",
    explanation:
      "Every entry is non-negative, so a rectangle sums to 0 only when all of its cells are 0 - and the four zeros are isolated corners, so exactly the four single-cell rectangles qualify.",
  },
  tags: ["Array", "Hash Table", "Matrix", "Prefix Sum"],
  approaches: [
    {
      id: "every-rectangle",
      name: "Every rectangle",
      tagline: "Four nested loops pick the boundaries, then a double loop adds up the cells inside.",
      time: "O(m³n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for r1 in range(m): for r2 in range(r1, m):",
        "    for c1 in range(n): for c2 in range(c1, n):",
        "        total = sum of the cells inside the rectangle",
        "        if total == target: count += 1",
        "return count",
      ],
      code: `def num_submatrix_sum_target(matrix, target):
    m, n = len(matrix), len(matrix[0])
    count = 0
    for r1 in range(m):
        for r2 in range(r1, m):
            for c1 in range(n):
                for c2 in range(c1, n):
                    total = 0
                    for r in range(r1, r2 + 1):
                        for c in range(c1, c2 + 1):
                            total += matrix[r][c]
                    if total == target:
                        count += 1
    return count`,
      steps: [
        {
          title: "Four boundaries, one rectangle",
          body:
            "A submatrix is fully described by `r1 <= r2` and `c1 <= c2`. Start with the smallest possible rectangle: rows 0..0 and columns 0..0, a single cell.\n\nFor a 3×3 matrix there are 6 row ranges and 6 column ranges, so 36 rectangles will be visited.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active" },
              caption: "r1 = r2 = 0, c1 = c2 = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "r1..r2", value: "0..0" },
                { name: "c1..c2", value: "0..0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sum the cells inside",
          body:
            "The inner double loop walks every cell of the rectangle and adds it to `total`. This rectangle contains only `matrix[0][0] = 0`.\n\nNo comparison yet - first the sum.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "compare" },
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "0 equals target → count 1",
          body:
            "`total == target` is `0 == 0` - true. Increment `count` to 1.\n\nEvery matching rectangle will grow the counter the same way; this one matched because its single cell is a 0.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Widen: columns 0..1 of row 0",
          body:
            "`c2` advances, so the rectangle becomes `matrix[0][0..1]`. Add the new cell: `0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 ≠ 0 → nothing happens",
          body:
            "The sum is 1, not 0, so `count` stays 1 and the loops move on to the next rectangle.\n\nMost of the 36 rectangles end like this - the work is in rescanning cells for every one of them.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "count", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Rows 0..1, columns 0..1",
          body:
            "A bigger rectangle: rows 0..1 and columns 0..1. Its four cells are 0, 1, 1, 1.\n\nAdd them: `0 + 1 + 1 + 1 = 3`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "total", left: "0 + 1", op: "+", right: "1 + 1", result: "3" },
          ],
        },
        {
          title: "All 36 checked → count 4",
          body:
            "The four loops finish after 6 × 6 = 36 rectangles. Only the four isolated zero cells give a sum of 0, so `count = 4`.\n\nEach check rescanned up to 9 cells - fine at 3×3, hopeless at 300×300.",
          pseudoLine: 6,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "The cost",
            text: "m² row ranges × n² column ranges, each summing up to m·n cells: O(m³n³) in the worst case.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "matching rectangles",
              entries: [
                { key: "rows 0..0 × cols 0..0", value: "sum 0", state: "found" },
                { key: "rows 0..0 × cols 2..2", value: "sum 0", state: "found" },
                { key: "rows 2..2 × cols 0..0", value: "sum 0", state: "found" },
                { key: "rows 2..2 × cols 2..2", value: "sum 0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "36 rectangles checked" },
          ],
        },
      ],
    },
    {
      id: "prefix-2d",
      name: "2D prefix sums",
      tagline: "Precompute every top-left sum once, then any rectangle is four lookups and three subtractions.",
      time: "O(m²n²)",
      space: "O(mn)",
      pseudocode: [
        "pre[r+1][c+1] = matrix[r][c] + pre[r][c+1] + pre[r+1][c] − pre[r][c]",
        "for every r1 < r2 and c1 < c2:",
        "    total = pre[r2][c2] − pre[r1][c2] − pre[r2][c1] + pre[r1][c1]",
        "    if total == target: count += 1",
        "return count",
      ],
      code: `def num_submatrix_sum_target(matrix, target):
    m, n = len(matrix), len(matrix[0])
    pre = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m):
        for c in range(n):
            pre[r+1][c+1] = matrix[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c]
    count = 0
    for r1 in range(m):
        for r2 in range(r1 + 1, m + 1):
            for c1 in range(n):
                for c2 in range(c1 + 1, n + 1):
                    total = pre[r2][c2] - pre[r1][c2] - pre[r2][c1] + pre[r1][c1]
                    if total == target:
                        count += 1
    return count`,
      steps: [
        {
          title: "The prefix idea",
          body:
            "Let `pre[r][c]` be the sum of everything above-left of (r, c), using a zero border so no case is special.\n\nBuilding `pre[2][2]`: take the cell `matrix[1][1] = 1`, add the strip above (1) and the strip left (1), then subtract the corner counted twice (0): `1 + 1 + 1 − 0 = 3`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare", "0,0": "muted" },
              caption: "cell + above + left − corner",
            },
            { kind: "calc", label: "pre[2][2]", left: "1 + 1 + 1", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "The finished table",
          body:
            "After one O(mn) pass the whole table is known. The bottom-right entry `pre[3][3] = 5` is the sum of the entire matrix.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pre",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 1, 1],
                [0, 1, 3, 4],
                [0, 1, 4, 5],
              ],
              states: { "3,3": "found" },
              caption: "pre[r][c] = sum of matrix rows < r, cols < c",
            },
          ],
        },
        {
          title: "Read rows 1..2 × cols 1..2",
          body:
            "A rectangle is the big prefix minus the two strips sticking out, plus the corner removed twice:\n\n`pre[3][3] − pre[1][3] − pre[3][1] + pre[1][1] = 5 − 1 − 1 + 0 = 3`. The four cells really are 1 + 1 + 1 + 0 = 3.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "1,1": "active", "1,2": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "total", left: "5 − 1 − 1", op: "+", right: "0", result: "3", verdict: "too-big", verdictText: "3 ≠ target 0" },
          ],
        },
        {
          title: "Read rows 0..1 × cols 0..1",
          body:
            "`pre[2][2] − pre[0][2] − pre[2][0] + pre[0][0] = 3 − 0 − 0 + 0 = 3`. No match either.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "total", left: "3 − 0 − 0", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "The whole matrix: 5",
          body:
            "`pre[3][3] − pre[0][3] − pre[3][0] + pre[0][0] = 5 − 0 − 0 + 0 = 5`. Still not 0.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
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
            },
            { kind: "calc", label: "total", left: "5 − 0 − 0", op: "+", right: "0", result: "5" },
          ],
        },
        {
          title: "Single corner: 0 → match",
          body:
            "For the 1×1 rectangle at (0,0): `pre[1][1] − pre[0][1] − pre[1][0] + pre[0][0] = 0 − 0 − 0 + 0 = 0`.\n\nIt equals the target, so `count` becomes 1.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", label: "total", left: "0 − 0 − 0", op: "+", right: "0", result: "0", verdict: "match", verdictText: "equals target 0" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "All 36 rectangles → count 4",
          body:
            "The loops still visit 36 rectangles, but each one now costs four table lookups instead of a rescan.\n\nThe answer is unchanged: `4`.",
          pseudoLine: 5,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "What improved",
            text: "The sum of any rectangle is O(1), so the total drops from O(m³n³) to O(m²n²) - but the number of rectangles still grows with the fourth power.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m²n²) time · O(mn) space" },
          ],
        },
      ],
    },
    {
      id: "row-compression",
      name: "Row compression + prefix hash",
      tagline: "Fix two rows, collapse them into one column-sum array, and count subarrays summing to target in O(n).",
      time: "O(m²n)",
      space: "O(n)",
      pseudocode: [
        "for top in range(m):",
        "    col_sum = [0]*n",
        "    for bottom in range(top, m):",
        "        col_sum[c] += matrix[bottom][c] for every c",
        "        seen, running = {0: 1}, 0",
        "        for c in range(n):",
        "            running += col_sum[c]",
        "            count += seen.get(running − target, 0)",
        "            seen[running] = seen.get(running, 0) + 1",
        "return count",
      ],
      code: `def num_submatrix_sum_target(matrix, target):
    m, n = len(matrix), len(matrix[0])
    count = 0
    for top in range(m):
        col_sum = [0] * n
        for bottom in range(top, m):
            for c in range(n):
                col_sum[c] += matrix[bottom][c]
            seen = {0: 1}
            running = 0
            for c in range(n):
                running += col_sum[c]
                count += seen.get(running - target, 0)
                seen[running] = seen.get(running, 0) + 1
    return count`,
      steps: [
        {
          title: "Fix the top row",
          body:
            "A rectangle is rows `top..bottom` and columns `c1..c2`. If we fix the two row boundaries, every column can be squashed into one number: `col_sum[c]` = sum of that column between the rows.\n\nThen a submatrix is just a **contiguous subarray** of `col_sum`, and we need subarrays summing to `target`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted" },
              caption: "top = 0 · bottom will grow downward",
            },
            { kind: "vars", items: [{ name: "top", value: "0" }, { name: "bottom", value: "0" }, { name: "col_sum", value: "[0,0,0]" }] },
          ],
        },
        {
          title: "Add row 0 into col_sum",
          body:
            "`bottom = top = 0`, so row 0 is added to the all-zero column sums:\n\ncol 0: `0 + 0 = 0`, col 1: `0 + 1 = 1`, col 2: `0 + 0 = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "hash",
              label: "col_sum updates",
              entries: [
                { key: "col 0", value: "0 + 0 = 0" },
                { key: "col 1", value: "0 + 1 = 1" },
                { key: "col 2", value: "0 + 0 = 0" },
              ],
            },
            { kind: "array", label: "col_sum", values: [0, 1, 0], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "c = 0: prefix 0, need 0 → hit",
          body:
            "Now count subarrays of `[0,1,0]` summing to 0. Keep a running prefix and remember how many times each prefix value was seen, starting with `{0: 1}` for the empty prefix.\n\n`running = 0`, `need = running − target = 0 − 0 = 0`. The map has one 0, so `count += 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "col_sum",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "calc", label: "need", left: "0 − 0", op: "=", right: "0", result: "0" },
            { kind: "hash", label: "seen after inserting prefix 0", entries: [{ key: "0", value: "2", state: "found" }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "c = 1: prefix 1, need 1 → miss",
          body:
            "`running = 0 + 1 = 1`, so `need = 1 − 0 = 1`. The map holds only `0` - no hit.\n\nInsert the new prefix: `seen[1] = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "col_sum",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "calc", label: "need", left: "1 − 0", op: "=", right: "1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "2" }, { key: "1", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "c = 2: prefix 1 again → hit",
          body:
            "`running = 1 + 0 = 1`, `need = 1`. This time the map already contains one 1 (from c = 1), so `count += 1` → 2.\n\nTwo submatrices of the row-0 strip sum to 0: columns 0..0 and 2..2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "col_sum",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "calc", label: "need", left: "1 − 0", op: "=", right: "1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "2" }, { key: "1", value: "2", state: "found" }] },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "bottom = 1: col_sum [1,2,1]",
          body:
            "Grow the strip by one row: `[0,1,0] + [1,1,1] = [1,2,1]`.\n\nA fresh `seen = {0: 1}` starts for this strip. Prefixes are 1, 3, 4; the needed values are 1, 3, 4 - all missing at the moment they are queried, so no new matches.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "array", label: "col_sum", values: [1, 2, 1], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "prefix → need",
              entries: [
                { key: "1", value: "need 1 · miss" },
                { key: "3", value: "need 3 · miss" },
                { key: "4", value: "need 4 · miss" },
              ],
            },
          ],
        },
        {
          title: "bottom = 2: col_sum [1,3,1]",
          body:
            "Add row 2: `[1,2,1] + [0,1,0] = [1,3,1]`. Prefixes 1, 4, 5; needs 1, 4, 5 - again each need is queried before it is inserted, so nothing matches.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "col_sum", values: [1, 3, 1], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "prefix → need",
              entries: [
                { key: "1", value: "need 1 · miss" },
                { key: "4", value: "need 4 · miss" },
                { key: "5", value: "need 5 · miss" },
              ],
            },
          ],
        },
        {
          title: "Every row pair → total 4",
          body:
            "`top = 1` gives no hits, and `top = 2` repeats row 0 (`[0,1,0]`), adding 2 more. Summing over all six row pairs: 2 + 0 + 0 + 0 + 0 + 2 = 4.\n\nEach strip costs O(n) with a hash map, and there are O(m²) strips.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "row pair → matches",
              entries: [
                { key: "rows 0..0", value: "2", state: "found" },
                { key: "rows 0..1", value: "0" },
                { key: "rows 0..2", value: "0" },
                { key: "rows 1..1", value: "0" },
                { key: "rows 1..2", value: "0" },
                { key: "rows 2..2", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m²n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "compress-shorter-side",
      name: "Compress the shorter side",
      tagline: "Transpose when the matrix is wide, then compress columns so the doubled loop runs over min(m, n).",
      time: "O(min(m,n)² · max(m,n))",
      space: "O(max(m,n))",
      pseudocode: [
        "if rows < cols: transpose          # outer loop = shorter side",
        "for left in range(cols):",
        "    row_sum = [0]*rows",
        "    for right in range(left, cols):",
        "        row_sum[r] += matrix[r][right] for every r",
        "        seen, running = {0: 1}, 0",
        "        for r in range(rows):",
        "            running += row_sum[r]",
        "            count += seen.get(running − target, 0)",
        "            seen[running] = seen.get(running, 0) + 1",
        "return count",
      ],
      code: `def num_submatrix_sum_target(matrix, target):
    m, n = len(matrix), len(matrix[0])
    if m < n:                            # we loop over columns
        matrix = [list(row) for row in zip(*matrix)]
        m, n = n, m
    count = 0
    for left in range(n):
        row_sum = [0] * m
        for right in range(left, n):
            for r in range(m):
                row_sum[r] += matrix[r][right]
            seen, running = {0: 1}, 0
            for r in range(m):
                running += row_sum[r]
                count += seen.get(running - target, 0)
                seen[running] = seen.get(running, 0) + 1
    return count`,
      steps: [
        {
          title: "Which side should we compress?",
          body:
            "The previous approach fixes row pairs - there are m(m+1)/2 of them - and scans n columns. Doing it the other way fixes column pairs and scans m rows.\n\nFor a 1000×10 matrix: 500,500 row pairs × 10 columns = 5,005,000 steps, but only 55 column pairs × 1000 rows = 55,000. So transpose a wide matrix and always compress the shorter side.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "m < n", value: "false", state: "muted" },
                { name: "transpose", value: "no" },
              ],
            },
          ],
        },
        {
          title: "left = 0, right = 0: column 0",
          body:
            "Fix two column boundaries and squash each row into `row_sum[r]` = sum of that row between the columns.\n\nWith just column 0: `row_sum = [0,1,0]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "hash",
              label: "row_sum updates",
              entries: [
                { key: "row 0", value: "0 + 0 = 0" },
                { key: "row 1", value: "0 + 1 = 1" },
                { key: "row 2", value: "0 + 0 = 0" },
              ],
            },
            { kind: "array", label: "row_sum", values: [0, 1, 0] },
          ],
        },
        {
          title: "Walk [0,1,0]: two hits",
          body:
            "Same 1D counting as before. Prefixes: 0 (need 0 → hit), 1 (need 1 → miss), 1 (need 1 → hit, since 1 was inserted).\n\n`count` grows by 2 for this column pair.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "prefix walk",
              entries: [
                { key: "running 0", value: "need 0 · seen 1 → hit", state: "found" },
                { key: "running 1 (c = 1)", value: "need 1 · seen 0 → miss" },
                { key: "running 1 (c = 2)", value: "need 1 · seen 1 → hit", state: "found" },
              ],
            },
            { kind: "hash", label: "seen (final)", entries: [{ key: "0", value: "2" }, { key: "1", value: "2" }] },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = 1: row_sum [1,2,1]",
          body:
            "Add column 1: `[0,1,0] + [1,1,1] = [1,2,1]`. Prefixes 1, 3, 4; needs 1, 3, 4 - each is queried before it is inserted, so no hits.\n\n`count` stays 2.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1, 0],
                [1, 1, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
            },
            { kind: "array", label: "row_sum", values: [1, 2, 1], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "left = 2: column 2 is [0,1,0]",
          body:
            "The last column repeats the first one (the matrix is symmetric), so it adds 2 more. Tally of every column pair: 2 + 0 + 0 + 0 + 0 + 2 = 4.\n\nOn the canonical 3×3 the two orientations cost the same - the gain appears on rectangular inputs.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "column pair → matches",
              entries: [
                { key: "cols 0..0", value: "2", state: "found" },
                { key: "cols 0..1", value: "0" },
                { key: "cols 0..2", value: "0" },
                { key: "cols 1..1", value: "0" },
                { key: "cols 1..2", value: "0" },
                { key: "cols 2..2", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer 4",
          body:
            "The count is the same, but the nested loop now runs `min(m, n)² · max(m, n)` times instead of `m²n`.\n\nThat is the best of the two orientations in one function.",
          pseudoLine: 11,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "When it matters",
            text: "For 1000×10 the compressed version does about 55,000 inner steps instead of 5,005,000 - roughly 90× less work, with the same O(max(m, n)) memory.",
          },
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(min(m,n)² · max(m,n)) time · O(max(m,n)) space" },
          ],
        },
      ],
    },
  ],
};
