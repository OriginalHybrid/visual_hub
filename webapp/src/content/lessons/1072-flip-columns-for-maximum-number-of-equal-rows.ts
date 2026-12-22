import type { Lesson } from "../../lib/types";

export const flipColumnsForMaxEqualRows: Lesson = {
  question: 1072,
  statement:
    "You are given an `m x n` binary matrix. Pick any set of columns and flip every cell in them (0 becomes 1, 1 becomes 0). Return the maximum number of rows that can have all their values equal after the flips.",
  example: {
    input: "matrix = [[0, 1], [1, 1]]",
    output: "1",
    explanation:
      "Whatever you flip, exactly one row ends up all-equal: flipping column 1 turns row 0 into [0,0] but row 1 into [1,0]. So the best is 1.",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "all-masks",
      name: "Try every flip mask",
      tagline: "Enumerate all 2^n column subsets, flip, and count the rows that become constant.",
      time: "O(2^n · m · n)",
      space: "O(n)",
      pseudocode: [
        "m, n = rows, columns",
        "best = 0",
        "for mask in range(1 << n):",
        "    count = 0",
        "    for row in matrix:",
        "        flipped = row XOR mask",
        "        if all values in flipped are equal: count += 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def max_equal_rows(matrix):
    m, n = len(matrix), len(matrix[0])
    best = 0
    for mask in range(1 << n):
        count = 0
        for row in matrix:
            flipped = [x ^ ((mask >> j) & 1) for j, x in enumerate(row)]
            if all(v == flipped[0] for v in flipped):
                count += 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "2 columns → 4 masks",
          body:
            "A mask is one choice of columns to flip: bit `j` says whether column `j` is flipped. With `n = 2` there are `1 << 2 = 4` masks - 00, 01, 10, 11 - and we try all of them, keeping the best count.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              caption: "2 rows, 2 columns",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "masks", value: "4" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 0: flip nothing",
          body:
            "Mask 0 has no bits set, so `x ^ 0 = x` for every cell - the matrix is unchanged.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "mask = 0 → no column toggled",
            },
          ],
        },
        {
          title: "Check rows → count 1",
          body:
            "Row 0 = [0,1] is mixed (0 ≠ 1), so it does not count. Row 1 = [1,1] has both values equal, so `count = 1`.\n\n`best` becomes 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "mixed", state: "muted" },
                { name: "row 1", value: "equal", state: "found" },
                { name: "count", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 1: flip column 0",
          body:
            "Bit 0 is set, so column 0 is toggled: 0→1 and 1→0. Column 1 is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [1, 1],
                [0, 1],
              ],
              states: { "0,0": "active", "1,0": "active" },
              caption: "mask = 1 → column 0 toggled",
            },
          ],
        },
        {
          title: "Check rows → count 1",
          body:
            "Row 0 = [1,1] is equal → counts. Row 1 = [0,1] is mixed → does not. `count = 1`, so `best` stays 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [1, 1],
                [0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "equal", state: "found" },
                { name: "row 1", value: "mixed", state: "muted" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mask 2: flip column 1",
          body: "Bit 1 is set: only column 1 is toggled.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [0, 0],
                [1, 0],
              ],
              states: { "0,1": "active", "1,1": "active" },
              caption: "mask = 2 → column 1 toggled",
            },
          ],
        },
        {
          title: "Check rows → count 1",
          body:
            "Row 0 = [0,0] is equal → counts. Row 1 = [1,0] is mixed → does not. Still `count = 1`, `best = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [0, 0],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "equal", state: "found" },
                { name: "row 1", value: "mixed", state: "muted" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mask 3: flip both columns",
          body: "Both bits are set - every cell is toggled.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [1, 0],
                [0, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "mask = 3 → both columns toggled",
            },
          ],
        },
        {
          title: "Check rows → count 1",
          body:
            "Row 0 = [1,0] is mixed → does not count. Row 1 = [0,0] is equal → counts. Again `count = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "flipped",
              rows: [
                [1, 0],
                [0, 0],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "mixed", state: "muted" },
                { name: "row 1", value: "equal", state: "found" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "All 4 masks tried → return 1",
          body:
            "No mask made both rows constant, so the maximum is 1.\n\nThe mask loop is the bottleneck: `2^n` grows fast - with `n = 20` there are already more than a million masks per row.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "best count over all 2^n masks" }],
        },
      ],
    },
    {
      id: "pairs-equal-or-complement",
      name: "Compare rows pairwise",
      tagline: "Two rows can share one flip set only if they are identical or exact complements - count those twins for every row.",
      time: "O(m² · n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(m):",
        "    count = 0",
        "    for j in range(m):",
        "        if row i == row j or row i == complement(row j):",
        "            count += 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def max_equal_rows(matrix):
    m, n = len(matrix), len(matrix[0])
    best = 0
    for i in range(m):
        count = 0
        for j in range(m):
            same = all(a == b for a, b in zip(matrix[i], matrix[j]))
            opposite = all(a != b for a, b in zip(matrix[i], matrix[j]))
            if same or opposite:
                count += 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "One flip set, one group of rows",
          body:
            "Flipping a column toggles every row in that column, so the XOR between two rows never changes: `(ri ^ f) ^ (rj ^ f) = ri ^ rj`.\n\nTwo rows can both become constant with the same flips only if they are identical (xor all 0s) or exact complements (xor all 1s). For each row `i` we count such rows `j`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0, j = 0: row 0 with itself",
          body:
            "Compare row 0 = [0,1] with itself: 0 = 0 and 1 = 1 - identical on every column.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "col 0", value: "0 = 0", state: "found" },
                { name: "col 1", value: "1 = 1", state: "found" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: compare column by column",
          body:
            "Row 0 = [0,1] against row 1 = [1,1]. Column 0: 0 vs 1 → differ. Column 1: 1 vs 1 → same.\n\nSo the two rows are neither fully equal nor fully complementary - write both comparisons down before deciding.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "no (col 0 differs)", state: "muted" },
                { name: "opposite", value: "no (col 1 matches)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mixed → not counted",
          body:
            "`same` is false and `opposite` is false, so `j = 1` is skipped. `count` stays 1 and `best` stays 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 0: the same pair, reversed",
          body:
            "Row 1 = [1,1] against row 0 = [0,1]: column 0 differs, column 1 matches. Mixed again - no shared flip set.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "0,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "no (col 0 differs)", state: "muted" },
                { name: "opposite", value: "no (col 1 matches)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mixed → skip again",
          body:
            "Neither condition holds for `i = 1, j = 0`, so `count` for row 1 starts at 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "1,0": "found", "1,1": "found", "0,0": "out", "0,1": "out" },
            },
            { kind: "vars", items: [{ name: "count (i = 1)", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 1: row 1 with itself",
          body:
            "A row is always identical to itself, so `j = 1` counts and `count = 1` for `i = 1` too. `best` stays 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "col 0", value: "1 = 1", state: "found" },
                { name: "col 1", value: "1 = 1", state: "found" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Every row's best group has size 1, so the answer is 1.\n\nThe pairwise check is `O(m² n)` - fine for small `m`, but the next approach removes the `m²` factor.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "largest equal-or-complement group" }],
        },
      ],
    },
    {
      id: "normalized-patterns",
      name: "Normalize and count patterns",
      tagline: "XOR every row with its first cell - equal and complementary rows collapse to the same key.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "patterns = {}",
        "for row in matrix:",
        "    key = row XOR row[0]",
        "    patterns[key] += 1",
        "return max(patterns.values())",
      ],
      code: `def max_equal_rows(matrix):
    patterns = {}
    for row in matrix:
        key = tuple(x ^ row[0] for x in row)
        patterns[key] = patterns.get(key, 0) + 1
    return max(patterns.values())`,
      steps: [
        {
          title: "Normalize every row to start with 0",
          body:
            "Rows that are equal or complementary become identical once we XOR each row with its own first cell - the first cell always turns into 0.\n\nThen the answer is just the largest group sharing a key.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
            },
            { kind: "hash", label: "patterns", entries: [], emptyHint: "no rows processed yet" },
          ],
        },
        {
          title: "Row 0: [0,1] → key",
          body:
            "Row 0 starts with 0, so XOR with 0 changes nothing: `0 ^ 0 = 0` and `1 ^ 0 = 1`.\n\nKey = (0, 1).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "row[0] = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "0 ^ 0", value: "0" },
                { name: "1 ^ 0", value: "1" },
                { name: "key", value: "(0, 1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Store (0,1) → count 1",
          body:
            "The key is new, so its count becomes 1. `max(patterns.values())` would be 1 so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "patterns", entries: [{ key: "(0, 1)", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "best so far", value: "1" }] },
          ],
        },
        {
          title: "Row 1: [1,1] → key",
          body:
            "Row 1 starts with 1: `1 ^ 1 = 0` and `1 ^ 1 = 0`.\n\nKey = (0, 0) - a different group.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
              caption: "row[0] = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "1 ^ 1", value: "0" },
                { name: "1 ^ 1", value: "0" },
                { name: "key", value: "(0, 0)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Store (0,0) → count 1",
          body:
            "Also a new key, count 1. Both groups have size 1, so the best is still 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "patterns",
              entries: [
                { key: "(0, 1)", value: "1" },
                { key: "(0, 0)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best so far", value: "1" }] },
          ],
        },
        {
          title: "Max count = 1 → return 1",
          body:
            "The largest group has one row, so at most one row can be made constant.\n\nIf row 1 were [1,0] its key would also be (0,1), the group would have size 2, and the answer would be 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "patterns",
              entries: [
                { key: "(0, 1)", value: "1", state: "found" },
                { key: "(0, 0)", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
  ],
};
