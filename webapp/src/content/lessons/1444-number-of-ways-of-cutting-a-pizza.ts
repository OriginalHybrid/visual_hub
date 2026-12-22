import type { Lesson } from "../../lib/types";

export const waysOfCuttingPizza: Lesson = {
  question: 1444,
  statement:
    "Given a rectangular pizza represented as a grid of characters where `'A'` is an apple and `'.'` is an empty cell, and an integer `k`, cut the pizza into `k` pieces with `k - 1` straight cuts. A horizontal cut hands away the upper part; a vertical cut hands away the left part. Return the number of ways to cut so that every piece contains at least one apple, modulo `10⁹ + 7`.",
  example: {
    input: 'pizza = ["A..", "AAA", "..."], k = 3',
    output: "3",
    explanation:
      "Three cut sequences work: below row 0 then right of column 0; below row 0 then right of column 1; or right of column 0 then right of column 1.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix", "Prefix Sum", "Memoization"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Try every cut, rescan the piece for apples, and recurse - with no memory at all.",
      time: "Exponential",
      space: "O(k) call depth",
      pseudocode: [
        "def apples(r, c):      # apples in rows r.., cols c..",
        "    count 'A' cells for i >= r, j >= c",
        "def cut(r, c, pieces):",
        "    if apples(r, c) < pieces: return 0",
        "    if pieces == 1: return 1",
        "    total = 0",
        "    for nr in r+1 .. m-1:            # cut under row nr-1",
        "        if apples(r, c) > apples(nr, c): total += cut(nr, c, pieces-1)",
        "    for nc in c+1 .. n-1:            # cut right of col nc-1",
        "        if apples(r, c) > apples(r, nc): total += cut(r, nc, pieces-1)",
        "    return total",
        "return cut(0, 0, k) % (10**9 + 7)",
      ],
      code: `def ways(pizza, k):
    m, n = len(pizza), len(pizza[0])

    def apples(r, c):
        return sum(pizza[i][j] == 'A'
                   for i in range(r, m) for j in range(c, n))

    def cut(r, c, pieces):
        if apples(r, c) < pieces:
            return 0
        if pieces == 1:
            return 1
        total = 0
        for nr in range(r + 1, m):
            if apples(r, c) > apples(nr, c):
                total += cut(nr, c, pieces - 1)
        for nc in range(c + 1, n):
            if apples(r, c) > apples(r, nc):
                total += cut(r, nc, pieces - 1)
        return total

    return cut(0, 0, k) % (10**9 + 7)`,
      steps: [
        {
          title: "cut(r, c, pieces): keep a corner",
          body:
            "A cut only ever hands away the top or the left part, so the piece we keep always starts at some `(r, c)` and runs to the bottom-right corner. `cut(r, c, pieces)` counts the ways to finish that piece.\n\nThe first call is `cut(0, 0, 3)` - the whole pizza, three pieces.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: { "0,0": "active" },
              caption: "the kept piece is always anchored at (r, c)",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "pieces", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Count the apples: 4",
          body:
            "Before any decision, `apples(0, 0)` scans its whole piece and counts `'A'` cells: one in row 0, three in row 1, none in row 2 - so 4.\n\nThat scan is O(m·n) and runs again at every single call - this approach remembers nothing.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "apples(0, 0) scans every cell",
            },
            { kind: "vars", items: [{ name: "apples(0, 0)", value: "1 + 3 + 0 = 4", state: "new" }] },
          ],
        },
        {
          title: "4 apples, 3 pieces: enough",
          body:
            "Every one of the `pieces` pieces needs at least one apple, so `apples < pieces` is an immediate dead end returning 0. Here `4 >= 3`, so the call continues.\n\n`pieces` is 3, not 1, so it is not a base case either: start cutting.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "apples", value: "4" },
                { name: "pieces", value: "3" },
              ],
            },
            { kind: "calc", label: "guard", left: "4", op: "≥", right: "3", result: "True" },
          ],
        },
        {
          title: "Cut below row 0",
          body:
            "`nr = 1`: hand away row 0 and keep rows 1-2. The top piece holds `apples(0,0) - apples(1,0) = 4 - 3 = 1` apple, so the cut is legal and recurses into `cut(1, 0, 2)`.\n\nThe next candidate will be `nr = 2`, cutting below row 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "row 0 is handed away, rows 1-2 are kept",
            },
            { kind: "calc", label: "top piece apples", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(1, 0, 2)", args: "rows 1-2, all columns", state: "active" },
                { name: "cut(0, 0, 3)", args: "waiting for the total", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside cut(1, 0, 2)",
          body:
            "The kept piece is rows 1-2 across all columns: `apples(1, 0) = 3` and `pieces = 2`, so the guard `3 >= 2` passes.\n\nThe horizontal candidate `nr = 2` hands away row 1 (3 apples) but keeps only empty row 2 - `cut(2, 0, 1)` returns 0 at once because `apples(2, 0) = 0 < 1`. Only vertical cuts can contribute.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "current piece: rows 1-2",
            },
            {
              kind: "vars",
              items: [
                { name: "apples(1, 0)", value: "3" },
                { name: "pieces", value: "2" },
                { name: "apples(2, 0)", value: "0 < 1 → cut(2, 0, 1) = 0", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(1, 0, 2)", args: "r = 1, c = 0, pieces = 2", state: "active" },
                { name: "cut(0, 0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of col 0: 3 - 2 = 1",
          body:
            "`nc = 1`: the left piece is column 0 of rows 1-2 with `3 - 2 = 1` apple, and the kept piece still has 2. Recurse `cut(1, 1, 1)` - one piece left and `apples(1, 1) = 2 >= 1`, so it returns 1 immediately.\n\nThat is the first way found for `cut(1, 0, 2)`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "out",
                "2,0": "out",
                "1,1": "active",
                "1,2": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "column 0 handed away, columns 1-2 kept",
            },
            { kind: "calc", label: "left piece apples", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(1, 1, 1)", args: "pieces == 1 → return 1", state: "returning" },
                { name: "cut(1, 0, 2)", args: "total so far 1", state: "waiting" },
                { name: "cut(0, 0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of col 1: another way",
          body:
            "`nc = 2`: the left piece is columns 0-1 of rows 1-2 with `3 - 1 = 2` apples, and `cut(1, 2, 1)` sees `apples(1, 2) = 1` - it returns 1.\n\nBoth vertical cuts worked, so `cut(1, 0, 2)` returns `1 + 1 = 2`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "out",
                "2,0": "out",
                "1,1": "out",
                "2,1": "out",
                "1,2": "active",
                "2,2": "active",
              },
              caption: "columns 0-1 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "cut(1, 0, 2)", value: "1 + 1 = 2", state: "found" }],
            },
          ],
        },
        {
          title: "Back at the root: right of col 0",
          body:
            "The root's next cut is `nc = 1`: the left piece is column 0 with `4 - 2 = 2` apples, so recurse `cut(0, 1, 2)`.\n\nInside, the only surviving cut is right of column 1 - `cut(0, 2, 1)` holds one apple and returns 1, while the horizontal candidates leave an empty side. So this branch adds 1.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "1,0": "out",
                "2,0": "out",
                "0,1": "active",
                "0,2": "active",
                "1,1": "active",
                "1,2": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "column 0 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(0, 1, 2)", args: "returns 1", state: "active" },
                { name: "cut(0, 0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of col 1: a dead branch",
          body:
            "`nc = 2`: the left piece is columns 0-1 with `4 - 1 = 3` apples, so recurse `cut(0, 2, 2)`. That piece holds only 1 apple but must become 2 pieces: cutting below row 0 leaves `1 - 1 = 0` apples on top, and cutting below row 1 reaches `cut(2, 2, 2)` whose piece has no apples at all. It returns 0.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "1,0": "out",
                "2,0": "out",
                "0,1": "out",
                "1,1": "out",
                "2,1": "out",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
              },
              caption: "columns 0-1 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "cut(0, 2, 2)", value: "0", state: "muted" },
                { name: "apples(0, 2)", value: "1 < 2 pieces", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Total: 2 + 1 + 0 = 3",
          body:
            "The four root cuts contributed 2 (below row 0), 0 (below row 1 - the kept part had no apples), 1 (right of col 0) and 0 (right of col 1).\n\n`cut(0, 0, 3)` returns 3, the number of ways to cut this pizza into 3 apple-bearing pieces.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "below row 0", value: "2", state: "found" },
                { name: "below row 1", value: "0", state: "muted" },
                { name: "right of col 0", value: "1", state: "found" },
                { name: "right of col 1", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "2 + 1 + 0 ways" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Keep the recursion, add suffix sums for O(1) apple counts, and cache every state.",
      time: "O(m · n · k · (m + n))",
      space: "O(m · n · k)",
      pseudocode: [
        "build suffix[r][c] = apples in rows r.., cols c..",
        "memoize cut(r, c, pieces) with @lru_cache",
        "def cut(r, c, pieces):",
        "    if pieces == 1: return 1 if suffix[r][c] else 0",
        "    total = 0",
        "    for nr in r+1 .. m-1:",
        "        if suffix[r][c] > suffix[nr][c]: total += cut(nr, c, pieces-1)",
        "    for nc in c+1 .. n-1:",
        "        if suffix[r][c] > suffix[r][nc]: total += cut(r, nc, pieces-1)",
        "    return total % (10**9 + 7)",
        "return cut(0, 0, k)",
      ],
      code: `from functools import lru_cache

def ways(pizza, k):
    m, n = len(pizza), len(pizza[0])
    suffix = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            suffix[r][c] = (suffix[r+1][c] + suffix[r][c+1]
                            - suffix[r+1][c+1] + (pizza[r][c] == 'A'))

    @lru_cache(maxsize=None)
    def cut(r, c, pieces):
        if pieces == 1:
            return 1 if suffix[r][c] else 0
        total = 0
        for nr in range(r + 1, m):
            if suffix[r][c] > suffix[nr][c]:
                total += cut(nr, c, pieces - 1)
        for nc in range(c + 1, n):
            if suffix[r][c] > suffix[r][nc]:
                total += cut(r, nc, pieces - 1)
        return total % (10**9 + 7)

    return cut(0, 0, k)`,
      steps: [
        {
          title: "Suffix sums: count once",
          body:
            "`suffix[r][c]` is the number of apples in the piece from `(r, c)` to the bottom-right corner. Fill it backwards: a cell equals its own `'A'` plus the suffix below plus the suffix to the right, minus the corner counted twice.\n\nFor example `suffix[1][1] = 1 + 0 + 1 - 0 = 2`: the apple at (1,1) plus the one at (1,2). The extra zero row and column make the formula branch-free.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "matrix",
              label: "suffix",
              rows: [
                [4, 2, 1],
                [3, 2, 1],
                [0, 0, 0],
              ],
              states: { "1,1": "active", "1,2": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "suffix[r][c] = apples from (r, c) to the bottom-right",
            },
            {
              kind: "vars",
              items: [{ name: "suffix[1][1]", value: "1 + 0 + 1 − 0 = 2", state: "new" }],
            },
          ],
        },
        {
          title: "Remember every state",
          body:
            "The recursion is exactly the brute force - the only change is the decorator. `@lru_cache` keeps a dictionary keyed by `(r, c, pieces)`: the first call computes, every repeat is a single lookup.\n\nThe base case also got cheaper: `suffix[r][c]` answers \"has an apple?\" in O(1).",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: { "0,0": "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no states stored yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "cut(0, 0, 3)", args: "r = 0, c = 0, pieces = 3", state: "active" }],
            },
          ],
        },
        {
          title: "cut(0, 0, 3): cut below row 0",
          body:
            "`suffix[0][0] = 4 > suffix[1][0] = 3`, so the handed-away top piece has `4 - 3 = 1` apple - a legal cut. Recurse into `cut(1, 0, 2)`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "row 0 handed away",
            },
            { kind: "calc", label: "top piece apples", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(1, 0, 2)", args: "rows 1-2", state: "active" },
                { name: "cut(0, 0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: cut right of col 0",
          body:
            "`suffix[1][0] = 3 > suffix[1][1] = 2` → the left piece has 1 apple. Recurse `cut(1, 1, 1)`: `pieces == 1` and `suffix[1][1] = 2`, so it returns 1.\n\nThe decorator stores `memo[(1, 1, 1)] = 1` - any later request for this state costs nothing.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "out",
                "2,0": "out",
                "1,1": "active",
                "1,2": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "column 0 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "3", op: "−", right: "2", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 1, 1)", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut(1, 1, 1)", args: "pieces == 1 → return 1", state: "returning" },
                { name: "cut(1, 0, 2)", args: "waiting", state: "waiting" },
                { name: "cut(0, 0, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of col 1: second way",
          body:
            "`suffix[1][0] = 3 > suffix[1][2] = 1` → the left piece has `3 - 1 = 2` apples, and `cut(1, 2, 1)` returns 1 because `suffix[1][2] = 1`.\n\nSo `cut(1, 0, 2)` returns 2, stored as `memo[(1, 0, 2)] = 2`.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "out",
                "2,0": "out",
                "1,1": "out",
                "2,1": "out",
                "1,2": "active",
                "2,2": "active",
              },
              caption: "columns 0-1 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1, 1)", value: "1", state: "muted" },
                { key: "(1, 2, 1)", value: "1", state: "new" },
                { key: "(1, 0, 2)", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back at the root: right of col 0",
          body:
            "`suffix[0][0] = 4 > suffix[0][1] = 2` → 2 apples on the left; recurse `cut(0, 1, 2)`. Inside it, the only surviving cut is right of column 1 (`2 > 1`) reaching `cut(0, 2, 1) = 1`, so this branch returns 1 and is cached.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "1,0": "out",
                "2,0": "out",
                "0,1": "active",
                "0,2": "active",
                "1,1": "active",
                "1,2": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "column 0 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1, 1)", value: "1", state: "muted" },
                { key: "(1, 2, 1)", value: "1", state: "muted" },
                { key: "(1, 0, 2)", value: "2", state: "muted" },
                { key: "(0, 1, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right of col 1: dead end",
          body:
            "`suffix[0][0] = 4 > suffix[0][2] = 1` → 3 apples on the left; recurse `cut(0, 2, 2)`. That piece has 1 apple for 2 pieces, and every cut leaves an empty side: below row 0 is `1 - 1 = 0`, below row 1 reaches `cut(2, 2, 2)` whose suffix is 0. It returns 0.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "out",
                "1,0": "out",
                "2,0": "out",
                "0,1": "out",
                "1,1": "out",
                "2,1": "out",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
              },
              caption: "columns 0-1 handed away",
            },
            { kind: "calc", label: "left piece apples", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 0, 2)", value: "2", state: "muted" },
                { key: "(0, 1, 2)", value: "1", state: "muted" },
                { key: "(0, 2, 2)", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 2 + 1 + 0 = 3",
          body:
            "The horizontal cut below row 1 adds 0 as well (`suffix[2][0] = 0`). Summing the branches: `2 + 1 + 0 = 3`, and `memo[(0, 0, 3)] = 3`.\n\nEach distinct state is solved once - m·n·k states, each scanning O(m + n) cut positions.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(1, 1, 1)", value: "1" },
                { key: "(1, 2, 1)", value: "1" },
                { key: "(1, 0, 2)", value: "2" },
                { key: "(0, 1, 2)", value: "1" },
                { key: "(0, 2, 2)", value: "0" },
                { key: "(0, 0, 3)", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n·k·(m+n)) time · O(m·n·k) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a 3D table from the bottom-right corner: each cell adds the already-finished cells it can cut to.",
      time: "O(m · n · k · (m + n))",
      space: "O(m · n · k)",
      pseudocode: [
        "build suffix[r][c] = apples in rows r.., cols c..",
        "dp[r][c][p] = ways to turn piece (r, c) into p+1 pieces",
        "for r from m-1 down to 0:",
        "    for c from n-1 down to 0:",
        "        dp[r][c][0] = 1                     # one piece: no cut needed",
        "        for p in 1 .. k-1:",
        "            for nr in r+1 .. m-1:           # horizontal cut",
        "                if suffix[r][c] > suffix[nr][c] > 0:",
        "                    dp[r][c][p] += dp[nr][c][p-1]",
        "            for nc in c+1 .. n-1:           # vertical cut",
        "                if suffix[r][c] > suffix[r][nc] > 0:",
        "                    dp[r][c][p] += dp[r][nc][p-1]",
        "            dp[r][c][p] %= MOD",
        "return dp[0][0][k-1]",
      ],
      code: `def ways(pizza, k):
    MOD = 10**9 + 7
    m, n = len(pizza), len(pizza[0])
    suffix = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            suffix[r][c] = (suffix[r+1][c] + suffix[r][c+1]
                            - suffix[r+1][c+1] + (pizza[r][c] == 'A'))
    dp = [[[0] * k for _ in range(n)] for _ in range(m)]
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            dp[r][c][0] = 1
            for p in range(1, k):
                for nr in range(r + 1, m):
                    if suffix[r][c] > suffix[nr][c] > 0:
                        dp[r][c][p] += dp[nr][c][p-1]
                for nc in range(c + 1, n):
                    if suffix[r][c] > suffix[r][nc] > 0:
                        dp[r][c][p] += dp[r][nc][p-1]
                dp[r][c][p] %= MOD
    return dp[0][0][k-1]`,
      steps: [
        {
          title: "dp[r][c][p]: a table of answers",
          body:
            "`dp[r][c][p]` = ways to cut the piece starting at `(r, c)` into `p + 1` pieces. The base `dp[r][c][0] = 1` says: one piece left, just keep it.\n\nEvery transition reads cells with a larger row or column, so filling bottom-right → top-left means they are already done. And `p` only reads `p - 1`, so we can watch one layer at a time.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "dp[r][c] holds k counters, one per p",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "k", value: "3" },
                { name: "fill order", value: "bottom-right → top-left" },
              ],
            },
          ],
        },
        {
          title: "The suffix check",
          body:
            "A cut is legal only if both sides keep an apple. `suffix[r][c]` counts the piece, so the handed-away side has `suffix[r][c] - suffix[nr][c]` apples. The condition `suffix[r][c] > suffix[nr][c] > 0` reads: given side ≥ 1 and kept side ≥ 1.\n\nWith `suffix[0][0] = 4`, `suffix[1][0] = 3`, `suffix[2][0] = 0`: a cut below row 0 is legal, below row 1 is not.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "suffix",
              rows: [
                [4, 2, 1],
                [3, 2, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "out" },
              caption: "column 0: 4 → 3 → 0 apples as the top edge moves down",
            },
            {
              kind: "vars",
              items: [
                { name: "suffix[0][0] > suffix[1][0]", value: "4 > 3 → true" },
                { name: "suffix[1][0] > suffix[2][0]", value: "3 > 0 → but 0 kept", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Layer p = 1: cell (1, 0)",
          body:
            "`p = 1` means two pieces. At (1, 0) the piece is rows 1-2: cutting right of col 0 gives `3 - 2 = 1` apple away with 2 kept → add `dp[1][1][0] = 1`; right of col 1 gives `3 - 1 = 2` away with 1 kept → add `dp[1][2][0] = 1`. Horizontal cuts leave an empty kept side.\n\nSo `dp[1][0][1] = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "piece (1, 0): rows 1-2",
            },
            { kind: "calc", label: "given side", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "given side", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "dp[1][0][1]", value: "1 + 1 = 2", state: "found" }],
            },
          ],
        },
        {
          title: "Layer p = 1: cell (0, 1)",
          body:
            "At (0, 1) the piece is columns 1-2. Horizontal cuts are skipped: below row 0 the given side is `2 - 2 = 0`, below row 1 the kept side is 0. The vertical cut right of col 1 gives `2 - 1 = 1` apple away with 1 kept → `dp[0][2][0] = 1`.\n\nSo `dp[0][1][1] = 1`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "pizza",
              rows: [
                ["A", ".", "."],
                ["A", "A", "A"],
                [".", ".", "."],
              ],
              states: {
                "0,0": "muted",
                "1,0": "muted",
                "2,0": "muted",
                "0,1": "active",
                "0,2": "active",
                "1,1": "active",
                "1,2": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "piece (0, 1): columns 1-2",
            },
            { kind: "calc", label: "given side", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dp[0][2][0]", value: "1" },
                { name: "dp[0][1][1]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Layer p = 1: the goal cell (0, 0)",
          body:
            "At (0, 0): below row 0 gives `4 - 3 = 1` → add `dp[1][0][0] = 1`; below row 1 is blocked by an empty kept side; right of col 0 gives `4 - 2 = 2` → add `dp[0][1][0] = 1`; right of col 1 gives `4 - 1 = 3` → add `dp[0][2][0] = 1`.\n\n`dp[0][0][1] = 3`. The whole layer:",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "below row 0", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "right of col 0", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", label: "right of col 1", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "dp layer p = 1 (two pieces)",
              rows: [
                [3, 1, 0],
                [2, 1, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "compare", "0,1": "compare" },
              caption: "dp[0][0][1] = 3 - three ways to make two pieces",
            },
          ],
        },
        {
          title: "Layer p = 2: cell (1, 0)",
          body:
            "Now three pieces. At (1, 0): right of col 0 → `3 - 2 = 1` → add `dp[1][1][1] = 1`; right of col 1 → `3 - 1 = 2` → add `dp[1][2][1] = 0`. Horizontal cuts still leave an empty kept side.\n\n`dp[1][0][2] = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "given side", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dp[1][1][1]", value: "1" },
                { name: "dp[1][2][1]", value: "0", state: "muted" },
                { name: "dp[1][0][2]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Layer p = 2: cell (0, 1)",
          body:
            "At (0, 1): the only legal cut is right of col 1 → `2 - 1 = 1` apple away, but the kept side has `dp[0][2][1] = 0` - one apple cannot become two pieces.\n\n`dp[0][1][2] = 0`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "given side", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dp[0][2][1]", value: "0", state: "muted" },
                { name: "dp[0][1][2]", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Layer p = 2: the goal cell",
          body:
            "At (0, 0): below row 0 → add `dp[1][0][1] = 2`; right of col 0 → add `dp[0][1][1] = 1`; right of col 1 → `dp[0][2][1] = 0`; below row 1 → kept side 0.\n\n`dp[0][0][2] = 2 + 1 + 0 = 3`. Since k = 3, this is the final answer - the layer:",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "below row 0", value: "dp[1][0][1] = 2", state: "found" },
                { name: "right of col 0", value: "dp[0][1][1] = 1", state: "found" },
                { name: "right of col 1", value: "dp[0][2][1] = 0", state: "muted" },
                { name: "below row 1", value: "kept side empty", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "dp layer p = 2 (three pieces)",
              rows: [
                [3, 0, 0],
                [1, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "dp[0][0][2] = 3",
            },
          ],
        },
        {
          title: "Return dp[0][0][2]",
          body:
            "All m·n cells are filled for each of the k layers, and each cell scans at most m + n cut positions: O(m·n·k·(m+n)) time. The table itself is O(m·n·k) space.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(m·n·k·(m+n)) time · O(m·n·k) space" },
          ],
        },
      ],
    },
  ],
};
