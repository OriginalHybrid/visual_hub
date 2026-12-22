import type { Lesson } from "../../lib/types";

export const maximumNumberOfOnes: Lesson = {
  question: 1183,
  statement:
    "You are given the dimensions `width × height` of a binary matrix, a square side length `sideLength` and a budget `maxOnes`. Place 1s in the matrix so that every `sideLength × sideLength` submatrix contains at most `maxOnes` ones, and return the maximum number of ones the matrix can hold.",
  example: {
    input: "width = 3, height = 3, sideLength = 2, maxOnes = 1",
    output: "4",
    explanation:
      "Put ones at the four corners - every 2×2 submatrix then holds exactly one 1, and no arrangement of 5 ones can satisfy the limit.",
  },
  tags: ["Math", "Greedy", "Sorting"],
  approaches: [
    {
      id: "scan-grid",
      name: "Count each residue by scanning",
      tagline: "For every position in an S×S tile, walk the whole matrix and count the cells that share it.",
      time: "O(S²·W·H + S² log S)",
      space: "O(S²)",
      pseudocode: [
        "counts = []",
        "for r in range(side):",
        "    for c in range(side):",
        "        count = 0",
        "        for i in range(height):",
        "            for j in range(width):",
        "                if i % side == r and j % side == c:",
        "                    count += 1",
        "        counts.append(count)",
        "counts.sort(reverse=True)",
        "return sum(counts[:max_ones])",
      ],
      code: `def max_ones(width, height, side, max_ones):
    counts = []
    for r in range(side):
        for c in range(side):
            count = 0
            for i in range(height):
                for j in range(width):
                    if i % side == r and j % side == c:
                        count += 1
            counts.append(count)
    counts.sort(reverse=True)
    return sum(counts[:max_ones])`,
      steps: [
        {
          title: "Why residue classes?",
          body:
            "Every `side × side` window covers each residue class `(i mod side, j mod side)` exactly once - sliding the window just changes which physical cell represents each class. So if we fill whole classes with 1s, a window holds exactly as many ones as the number of chosen classes.\n\nWe may choose at most `max_ones` classes, so the job is: pick the classes with the most cells. First, count them the literal way - scan every cell for each class.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "cell index i·3 + j",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: { "0,0": "active", "0,2": "active", "2,0": "active", "2,2": "active" },
              caption: "class (0,0): rows 0, 2 · cols 0, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "2" },
                { name: "max_ones", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count class (0,0): 4 cells",
          body:
            "The nested loops test every cell with `i % 2 == 0 and j % 2 == 0`. Exactly four cells pass - the corners of the 3×3 matrix - so `count = 4` and `counts = [4]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "class (0,0)",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: {
                "0,0": "found",
                "0,2": "found",
                "2,0": "found",
                "2,2": "found",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,1": "muted",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Class (0,1): 2 cells",
          body:
            "Next class - row residue 0, column residue 1: rows 0 and 2, column 1 only. Cells (0,1) and (2,1) match, so `count = 2` and `counts = [4, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "class (0,1)",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: {
                "0,1": "found",
                "2,1": "found",
                "0,0": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Class (1,0): 2 cells",
          body:
            "Row residue 1, column residue 0: only row 1, columns 0 and 2. Cells (1,0) and (1,2) match - `count = 2`, `counts = [4, 2, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "class (1,0)",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: {
                "1,0": "found",
                "1,2": "found",
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Class (1,1): 1 cell",
          body:
            "Row 1, column 1 - just the center. `count = 1`. All four classes are counted now: `counts = [4, 2, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "class (1,1)",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: {
                "1,1": "found",
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "counts", value: "[4, 2, 2, 1]", state: "new" }] },
          ],
        },
        {
          title: "Sort and take max_ones",
          body:
            "Sort descending - already `[4, 2, 2, 1]` - and sum the first `max_ones = 1` values: `4`.\n\nEach chosen class contributes its cell count to the total, so keeping the largest classes is optimal.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "sorted class sizes",
              values: [4, 2, 2, 1],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              caption: "take the first max_ones = 1 bar",
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The answer is 4: put 1s in all four cells of class (0,0). Every 2×2 window then contains exactly one 1, so the limit `≤ max_ones = 1` holds.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "filled matrix",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
              caption: "ones at the four corners",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(S²·W·H) counting" },
          ],
        },
      ],
    },
    {
      id: "residue-formula",
      name: "Residue formula + sort",
      tagline: "Rows of residue r occur ⌊H/S⌋ or ⌊H/S⌋+1 times - multiply row count by column count instead of scanning.",
      time: "O(S² log S)",
      space: "O(S²)",
      pseudocode: [
        "qh, rh = divmod(height, side)",
        "qw, rw = divmod(width, side)",
        "counts = []",
        "for r in range(side):",
        "    for c in range(side):",
        "        rows = qh + (1 if r < rh else 0)",
        "        cols = qw + (1 if c < rw else 0)",
        "        counts.append(rows * cols)",
        "counts.sort(reverse=True)",
        "return sum(counts[:max_ones])",
      ],
      code: `def max_ones(width, height, side, max_ones):
    qh, rh = divmod(height, side)
    qw, rw = divmod(width, side)
    counts = []
    for r in range(side):
        for c in range(side):
            rows = qh + (1 if r < rh else 0)
            cols = qw + (1 if c < rw else 0)
            counts.append(rows * cols)
    counts.sort(reverse=True)
    return sum(counts[:max_ones])`,
      steps: [
        {
          title: "Rows per residue: 3 = 1·2 + 1",
          body:
            "Instead of scanning cells, count rows directly. With 3 rows and side 2: `divmod(3, 2) = (1, 1)` - one full block of 2 rows plus 1 leftover row.\n\nEvery residue gets `qh = 1` row, and residues `r < rh = 1` (only r = 0) get one extra: residue 0 appears in rows 0 and 2, residue 1 in row 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rows per residue",
              entries: [
                { key: "r = 0", value: "rows 0, 2 → 2", state: "active" },
                { key: "r = 1", value: "row 1 → 1" },
              ],
            },
            { kind: "calc", label: "quotient", left: "3", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "remainder", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "qh", value: "1" },
                { name: "rh", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cols per residue: same numbers",
          body:
            "Width is also 3, so `divmod(3, 2) = (1, 1)` again: residue 0 appears in columns 0 and 2, residue 1 in column 1. Each residue has `qw = 1` column plus one extra for `c < rw = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "cols per residue",
              entries: [
                { key: "c = 0", value: "cols 0, 2 → 2", state: "active" },
                { key: "c = 1", value: "col 1 → 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "qw", value: "1" },
                { name: "rw", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 0 gets the extra row",
          body:
            "For residue `r = 0`: `0 < rh = 1` is True, so `rows = qh + 1 = 1 + 1 = 2`. For `r = 1`: `1 < 1` is False, so `rows = qh = 1`. This is exactly the `+1 if r < rh` in the code.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "r = 0", value: "rows 2", state: "found" },
                { name: "r = 1", value: "rows 1" },
              ],
            },
          ],
        },
        {
          title: "Class (0,0): 2 × 2 = 4",
          body:
            "Residue 0 gets an extra on both axes: `rows = 2`, `cols = 2`, so the class holds `2 × 2 = 4` cells - the same count as brute force, without touching a single cell.\n\n`counts = [4]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "class (0,0)",
              rows: [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "calc", label: "rows × cols", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "counts", value: "[4]" }] },
          ],
        },
        {
          title: "Class (0,1): 2 × 1 = 2",
          body:
            "Row residue 0 (2 rows) with column residue 1 (1 column): `2 × 1 = 2`. `counts = [4, 2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "counts", value: "[4, 2]" }] },
          ],
        },
        {
          title: "(1,0) and (1,1): 2 and 1",
          body:
            "The rest follows the same pattern: `1 × 2 = 2` for class (1,0) and `1 × 1 = 1` for class (1,1). Final `counts = [4, 2, 2, 1]` - identical to the scan, in a fraction of the work.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "counts", value: "[4, 2, 2, 1]", state: "new" }] },
          ],
        },
        {
          title: "Sort and keep max_ones",
          body:
            "Sort descending and sum the first `max_ones = 1` value: `4`. That is the answer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "sorted class sizes",
              values: [4, 2, 2, 1],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              caption: "take the first max_ones = 1 bar",
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Same answer as before - but no cell was ever visited. The counting cost is now `O(S² log S)` for the sort instead of `O(S²·W·H)`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(S² log S) time" }],
        },
      ],
    },
    {
      id: "four-quadrants",
      name: "Four quadrants",
      tagline: "Classes fall into four families by whether their row and column get an extra - fill the biggest families first.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if width < height: width, height = height, width",
        "R, r = divmod(height, side)",
        "C, c = divmod(width, side)",
        "parts = [(r*c, (R+1)*(C+1)),",
        "         (r*(side-c), (R+1)*C),",
        "         ((side-r)*c, R*(C+1)),",
        "         ((side-r)*(side-c), R*C)]",
        "total = 0",
        "for classes, cells in parts:",
        "    take = min(max_ones, classes)",
        "    total += cells * take",
        "    max_ones -= take",
        "    if max_ones == 0: break",
        "return total",
      ],
      code: `def max_ones(width, height, side, max_ones):
    if width < height:
        width, height = height, width
    R, r = divmod(height, side)
    C, c = divmod(width, side)
    parts = [
        (r * c, (R + 1) * (C + 1)),
        (r * (side - c), (R + 1) * C),
        ((side - r) * c, R * (C + 1)),
        ((side - r) * (side - c), R * C),
    ]
    total = 0
    for classes, cells in parts:
        take = min(max_ones, classes)
        total += cells * take
        max_ones -= take
        if max_ones == 0:
            break
    return total`,
      steps: [
        {
          title: "Split both dimensions",
          body:
            "`R, r = divmod(3, 2) = (1, 1)` and the same for the width. `R` counts full blocks, `r` the leftover: residues `0..r-1` get `R + 1` rows, the rest get `R`.\n\nThe swap at the top only ensures width is the larger side, so the four counts below come out in descending order.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "quotient", left: "3", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "remainder", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "R", value: "1" },
                { name: "r", value: "1" },
                { name: "C", value: "1" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Rows per residue: 2 then 1",
          body:
            "Residue 0 (rows 0 and 2) gets `R + 1 = 2` rows; residue 1 (row 1) gets `R = 1` row. Columns behave the same because the width is also 3.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "rows per residue",
              entries: [
                { key: "r = 0", value: "rows 0, 2 → 2", state: "active" },
                { key: "r = 1", value: "row 1 → 1" },
              ],
            },
          ],
        },
        {
          title: "Four families of classes",
          body:
            "A class is described by two yes/no facts: is its row residue below `r`, and is its column residue below `c`? That gives four families, each with a per-class cell count:\n\n(extra, extra): `(R+1)(C+1) = 2·2 = 4`; (extra, normal): `(R+1)·C = 2·1 = 2`; (normal, extra): `R·(C+1) = 1·2 = 2`; (normal, normal): `R·C = 1·1 = 1`. Each family holds `r·c`, `r·(S-c)`, `(S-r)·c` or `(S-r)·(S-c)` classes - here 1 each.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "cells per class",
              rows: [
                [4, 2],
                [2, 1],
              ],
              states: { "0,0": "found" },
              caption: "row 0: extra rows · col 0: extra cols",
            },
          ],
        },
        {
          title: "Greedy order: 4, 2, 2, 1",
          body:
            "The families are already listed from most to least cells per class. With `max_ones = 1` we can afford exactly one class, so the first family - 4 cells per class - is the obvious pick.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "cells per class, in fill order",
              values: [4, 2, 2, 1],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              caption: "max_ones = 1 → only the first family",
            },
            { kind: "vars", items: [{ name: "max_ones", value: "1" }] },
          ],
        },
        {
          title: "take = min(1, 1) = 1",
          body:
            "The first family contains `r·c = 1` class, and the budget is 1. `take = min(max_ones, classes) = min(1, 1) = 1` - we take that one class.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max_ones", value: "1" },
                { name: "classes", value: "1" },
                { name: "take", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "total = 4 × 1 = 4 → budget 0",
          body:
            "The chosen class contributes `cells × take = 4 × 1 = 4` ones. `max_ones` drops to 0, so the loop breaks before looking at the 2s.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "found" },
                { name: "max_ones", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Fill every cell of class (0,0) - the four corners. Each 2×2 window contains exactly one of them, so the constraint `≤ 1` holds and 4 ones is optimal.\n\nThe whole computation is a handful of arithmetic: no loop over the matrix at all.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "placement",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
              caption: "ones at the corners",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
