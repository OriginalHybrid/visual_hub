import type { Lesson } from "../../lib/types";

export const toeplitzMatrix: Lesson = {
  question: 766,
  statement:
    "Given an `m x n` matrix, return `true` if it is Toeplitz - every diagonal from top-left to bottom-right holds the same value in all of its cells - and `false` otherwise.",
  example: {
    input: "matrix = [[1,2,3,4],[5,1,2,3],[9,5,1,2]]",
    output: "true",
    explanation: "Each diagonal is constant: (0,0) = (1,1) = (2,2) = 1, (0,1) = (1,2) = (2,3) = 2, and so on.",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "diagonal-groups",
      name: "Group by diagonal",
      tagline: "Cells on one diagonal share i - j. Remember the first value per diagonal and compare the rest.",
      time: "O(m·n)",
      space: "O(m + n)",
      pseudocode: [
        "groups = {}",
        "for i, row in enumerate(matrix):",
        "    for j, val in enumerate(row):",
        "        d = i - j",
        "        if d in groups and groups[d] != val:",
        "            return False",
        "        groups[d] = val",
        "return True",
      ],
      code: `def is_toeplitz(matrix):
    groups = {}
    for i, row in enumerate(matrix):
        for j, val in enumerate(row):
            d = i - j
            if d in groups and groups[d] != val:
                return False
            groups[d] = val
    return True`,
      steps: [
        {
          title: "(0,0): d = 0 → store 1",
          body:
            "Cells on the same top-left → bottom-right diagonal share the same `i - j`. Start at (0,0): `d = 0 - 0 = 0`. No group uses d = 0 yet, so remember its value: `groups[0] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,0": "active" },
              caption: "first cell - opens diagonal 0",
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "0",
              op: "−",
              right: "0",
              result: "0",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "0", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Finish row 0: three new diagonals",
          body:
            "(0,1) gives d = -1 → 2, (0,2) gives d = -2 → 3, (0,3) gives d = -3 → 4. Every cell of the first row starts its own diagonal.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "visited",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
              },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "1" },
                { key: "-1", value: "2", state: "new" },
                { key: "-2", value: "3", state: "new" },
                { key: "-3", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 0: d = 1 → store 5",
          body: "`(1,0)`: `d = 1 - 0 = 1`, a brand-new diagonal, so `groups[1] = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "1,0": "active" },
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "1" },
                { key: "-1", value: "2" },
                { key: "-2", value: "3" },
                { key: "-3", value: "4" },
                { key: "1", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,1): d = 0, stored 1",
          body:
            "`d = 1 - 1 = 0` already exists with value 1 from cell (0,0). Compare the current cell (1) with the stored value (1): equal, so nothing changes.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,0": "compare", "1,1": "active", "2,2": "muted" },
              caption: "the muted cell shares this diagonal too",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "-1", value: "2" },
                { key: "-2", value: "3" },
                { key: "-3", value: "4" },
                { key: "1", value: "5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "1" },
                { name: "stored", value: "1" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(1,2): d = -1, stored 2",
          body:
            "`d = 1 - 2 = -1`, which was opened by (0,1) with value 2. The cell holds 2 → equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,1": "compare", "1,2": "active" },
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "1",
              op: "−",
              right: "2",
              result: "-1",
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "2" },
                { name: "stored", value: "2" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(1,3): d = -2, stored 3",
          body:
            "`d = 1 - 3 = -2` → stored 3. The cell holds 3 → equal. Row 1 is fully checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,2": "compare", "1,3": "active" },
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "1",
              op: "−",
              right: "3",
              result: "-2",
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "3" },
                { name: "stored", value: "3" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(2,0): d = 2 → store 9",
          body: "The last row starts a second new diagonal: `d = 2 - 0 = 2`, so `groups[2] = 9`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "2,0": "active" },
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "1" },
                { key: "-1", value: "2" },
                { key: "-2", value: "3" },
                { key: "-3", value: "4" },
                { key: "1", value: "5" },
                { key: "2", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(2,1) and (2,2): both match",
          body:
            "(2,1): `d = 2 - 1 = 1` → stored 5, cell 5 → equal. (2,2): `d = 2 - 2 = 0` → stored 1, cell 1 → equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "1,0": "compare",
                "2,1": "active",
                "1,1": "compare",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "d = 1", value: "5 = 5 ✓" },
                { name: "d = 0", value: "1 = 1 ✓" },
              ],
            },
          ],
        },
        {
          title: "(2,3): d = -1, stored 2 → equal",
          body: "The last cell agrees with its diagonal too. No contradiction was ever found.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "1,2": "compare", "2,3": "active" },
            },
            {
              kind: "calc",
              label: "d = i − j",
              left: "2",
              op: "−",
              right: "3",
              result: "-1",
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "2" },
                { name: "stored", value: "2" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every cell matched the first value seen on its diagonal, so the matrix is Toeplitz. If any group had disagreed, line 7 would have returned False immediately.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix (all diagonals constant)",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "every diagonal is constant" },
          ],
        },
      ],
    },
    {
      id: "row-shift",
      name: "Shifted rows",
      tagline: "Drop the first element of a row and the last of the row above - the slices must be equal.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "for r in range(1, len(matrix)):",
        "    prev, cur = matrix[r - 1], matrix[r]",
        "    if cur[1:] != prev[:-1]:",
        "        return False",
        "return True",
      ],
      code: `def is_toeplitz(matrix):
    for r in range(1, len(matrix)):
        prev, cur = matrix[r - 1], matrix[r]
        if cur[1:] != prev[:-1]:
            return False
    return True`,
      steps: [
        {
          title: "r = 1: focus rows 0 and 1",
          body:
            "Instead of tracking diagonals, compare consecutive rows. Cell (r, c) must equal (r-1, c-1), so the lower row shifted left by one must equal the upper row without its last element.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
              },
              caption: "row 0 above, row 1 below",
            },
            {
              kind: "vars",
              items: [{ name: "r", value: "1" }],
            },
          ],
        },
        {
          title: "Grab the two rows",
          body: "`prev = matrix[0] = [1, 2, 3, 4]` and `cur = matrix[1] = [5, 1, 2, 3]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prev = matrix[0]",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "cur = matrix[1]",
              values: [5, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Slice: [1, 2, 3] vs [1, 2, 3]",
          body:
            "`cur[1:]` drops cur's first element → [1, 2, 3]. `prev[:-1]` drops prev's last element → [1, 2, 3]. Pair them up: 1 = 1, 2 = 2, 3 = 3 - all equal, so the `if` is false and no return happens.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cur[1:]",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "prev[:-1]",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "equal", value: "yes", state: "found" },
                { name: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 2: rows 1 and 2",
          body: "Move down one row: `prev = [5, 1, 2, 3]`, `cur = [9, 5, 1, 2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
              },
            },
            {
              kind: "vars",
              items: [{ name: "r", value: "2" }],
            },
          ],
        },
        {
          title: "Slice: [5, 1, 2] vs [5, 1, 2]",
          body:
            "`cur[1:] = [5, 1, 2]` and `prev[:-1] = [5, 1, 2]` - equal again. Every shifted row matches its neighbor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cur[1:]",
              values: [5, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "prev[:-1]",
              values: [5, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "equal", value: "yes", state: "found" }],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No row pair disagreed, so the matrix is Toeplitz. For contrast, in [[1,2],[2,2]] at r = 1: `cur[1:] = [2]` but `prev[:-1] = [1]` → False.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "One mismatch is enough",
            text: "The slices are compared as whole lists - Python stops at the first differing pair, but the result is the same: return False.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "all shifted rows match" },
          ],
        },
      ],
    },
    {
      id: "top-left-neighbor",
      name: "Top-left neighbor",
      tagline: "Every cell just has to equal the one diagonally before it - one comparison per cell, O(1) space.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(1, len(matrix)):",
        "    for j in range(1, len(matrix[0])):",
        "        if matrix[i][j] != matrix[i - 1][j - 1]:",
        "            return False",
        "return True",
      ],
      code: `def is_toeplitz(matrix):
    for i in range(1, len(matrix)):
        for j in range(1, len(matrix[0])):
            if matrix[i][j] != matrix[i - 1][j - 1]:
                return False
    return True`,
      steps: [
        {
          title: "Skip row 0 and column 0",
          body:
            "Key fact: (i, j) and (i-1, j-1) lie on the same diagonal. So the matrix is Toeplitz exactly when every cell equals its top-left neighbor.\n\nCells without such a neighbor - the first row and first column - are skipped by starting both loops at 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "2,0": "muted",
                "1,1": "active",
              },
              caption: "grey cells have no top-left neighbor",
            },
          ],
        },
        {
          title: "i = 1, j = 1: cell 1 vs neighbor 1",
          body:
            "Read the current cell `matrix[1][1] = 1` and its top-left `matrix[0][0] = 1`. Compare them now: 1 = 1, so keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,0": "compare", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "1" },
                { name: "top-left", value: "1" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 2: cell 2 vs neighbor 2",
          body: "`matrix[1][2] = 2`, `matrix[0][1] = 2` → equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,1": "compare", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "2" },
                { name: "top-left", value: "2" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 3: cell 3 vs neighbor 3",
          body: "`matrix[1][3] = 3`, `matrix[0][2] = 3` → equal. Row 1 is done.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "0,2": "compare", "1,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "3" },
                { name: "top-left", value: "3" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 1: cell 5 vs neighbor 5",
          body: "Next row: `matrix[2][1] = 5`, `matrix[1][0] = 5` → equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "1,0": "compare", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "5" },
                { name: "top-left", value: "5" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 2: cell 1 vs neighbor 1",
          body: "`matrix[2][2] = 1`, `matrix[1][1] = 1` → equal. The center of the grid confirms its diagonal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "1,1": "compare", "2,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "1" },
                { name: "top-left", value: "1" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 3: cell 2 vs neighbor 2",
          body: "The last pair: `matrix[2][3] = 2`, `matrix[1][2] = 2` → equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: { "1,2": "compare", "2,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "2" },
                { name: "top-left", value: "2" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every compared pair matched, so no diagonal ever changed value. With [[1,2],[2,2]] the very first pair would fail: cell (1,1) = 2 vs (0,0) = 1 → False.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why O(1) space",
            text: "Only two indices and two cell values are held at a time - nothing grows with the matrix.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix (all checks passed)",
              rows: [
                [1, 2, 3, 4],
                [5, 1, 2, 3],
                [9, 5, 1, 2],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
