import type { Lesson } from "../../lib/types";

export const nQueensII: Lesson = {
  question: 52,
  statement:
    "The n-queens puzzle places `n` queens on an `n × n` chessboard so that no two queens attack each other - no shared row, column or diagonal. Given `n`, return the number of distinct solutions.",
  example: {
    input: "n = 4",
    output: "2",
    explanation:
      'The two boards are [".Q..","...Q","Q...","..Q."] and ["..Q.","Q...","...Q",".Q.."].',
  },
  tags: ["Backtracking", "Recursion"],
  approaches: [
    {
      id: "permutations",
      name: "All column permutations",
      tagline: "One queen per row and column is automatic - just test every permutation for diagonal clashes.",
      time: "O(n! · n²)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for cols in permutations(range(n)):     # row r -> column cols[r]",
        "    ok = True",
        "    for r in range(n):",
        "        for r2 in range(r + 1, n):",
        "            if abs(cols[r] - cols[r2]) == r2 - r:",
        "                ok = False",
        "    if ok:",
        "        count += 1",
        "return count",
      ],
      code: `from itertools import permutations

def total_n_queens(n):
    count = 0
    for cols in permutations(range(n)):
        ok = True
        for r in range(n):
            for r2 in range(r + 1, n):
                if abs(cols[r] - cols[r2]) == r2 - r:
                    ok = False
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "4! = 24 arrangements",
          body:
            "Place one queen in every row. A permutation of `range(n)` says which column each row uses - and because every column appears exactly once, **rows and columns can never clash**. Only diagonals are left to check.\n\nFor `n = 4` that is 4! = 24 candidates instead of all 4⁴ = 256 ways to drop queens anywhere.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cols - one candidate",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              caption: "index = row, value = column",
            },
            { kind: "calc", label: "candidates", left: "4", op: "×", right: "3 × 2 × 1", result: "24" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First candidate: (0, 1, 2, 3)",
          body:
            "The first permutation puts every queen on the main diagonal. Before rejecting it, compute one pair: rows 0 and 1 have column gap `|0 − 1| = 1` and row gap `1 − 0 = 1`.\n\nEqual gaps mean the two queens lie on the same diagonal.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted" },
              indexLabels: [0, 1, 2, 3],
              pointers: [
                { name: "r", index: 0 },
                { name: "r2", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", "Q", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "Q"],
              ],
              states: { "0,0": "active", "1,1": "compare", "2,2": "visited", "3,3": "visited" },
              caption: "all four queens on one diagonal",
            },
            {
              kind: "calc",
              label: "rows 0 and 1",
              left: "|0 − 1|",
              op: "−",
              right: "|1 − 0|",
              result: "0",
              verdictText: "0 → same diagonal",
            },
          ],
        },
        {
          title: "0 → clash, candidate rejected",
          body:
            "The gap difference is 0, so this pair attacks - `ok` becomes `False` and the candidate is thrown away without checking anything else.\n\nOne clash is enough: a solution needs every pair clean.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [0, 1, 2, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "False", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "A near miss: (0, 2, 1, 3)",
          body:
            "Not every rejected candidate is as obvious. This permutation puts queens at (0,0), (1,2), (2,1), (3,3) - most pairs look fine.\n\nCheck rows 1 and 2: column gap `|2 − 1| = 1`, row gap `2 − 1 = 1`. Equal again, so those two attack each other.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [0, 2, 1, 3],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "visited" },
              indexLabels: [0, 1, 2, 3],
              pointers: [
                { name: "r", index: 1 },
                { name: "r2", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
              ],
              states: { "0,0": "visited", "1,2": "active", "2,1": "compare", "3,3": "visited" },
            },
            {
              kind: "calc",
              label: "rows 1 and 2",
              left: "|2 − 1|",
              op: "−",
              right: "|2 − 1|",
              result: "0",
              verdictText: "0 → same diagonal",
            },
          ],
        },
        {
          title: "First survivor: (1, 3, 0, 2)",
          body:
            "Finally an arrangement where every pair is clean. Check three of them:\n\nrows 0,1: `|1 − 3| − |1 − 0| = 1` · rows 1,2: `|3 − 0| − |2 − 1| = 2` · rows 2,3: `|0 − 2| − |3 − 2| = 1`. The remaining three pairs give −1, −2, −1 - all nonzero, so no two queens share a diagonal.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [1, 3, 0, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
              caption: "no shared row, column or diagonal",
            },
            { kind: "calc", label: "rows 0 and 1", left: "|1 − 3|", op: "−", right: "|1 − 0|", result: "1" },
            { kind: "calc", label: "rows 1 and 2", left: "|3 − 0|", op: "−", right: "|2 − 1|", result: "2" },
            { kind: "calc", label: "rows 2 and 3", left: "|0 − 2|", op: "−", right: "|3 − 2|", result: "1" },
          ],
        },
        {
          title: "Count it: 0 + 1 = 1",
          body:
            "No pair attacked, so `ok` is still `True` and the candidate is counted: `0 + 1 = 1`.\n\nThis board is a real solution - the first of the two.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "solution found" },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "True", state: "found" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mirror: (2, 0, 3, 1)",
          body:
            "Keep walking the permutations and the reflected board appears - rows and columns swapped around the vertical axis.\n\nSame checks: rows 0,1 give `|2 − 0| − |1 − 0| = 1`, rows 1,2 give `|0 − 3| − |2 − 1| = 2`, rows 2,3 give `|3 − 1| − |3 − 2| = 1`. Clean again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cols",
              values: [2, 0, 3, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
              caption: "the mirror image of the first solution",
            },
            { kind: "calc", label: "rows 0 and 1", left: "|2 − 0|", op: "−", right: "|1 − 0|", result: "1" },
            { kind: "calc", label: "rows 1 and 2", left: "|0 − 3|", op: "−", right: "|2 − 1|", result: "2" },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "The loop ends after all 24 permutations: `count = 1 + 1 = 2`.\n\nExhaustive and correct - but the next approach stops exploring a branch the moment a queen is attacked, instead of judging whole boards at the end.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "both solutions counted" },
            { kind: "answer", label: "return", value: "2", sub: "n = 4 · 24 candidates checked" },
          ],
        },
      ],
    },
    {
      id: "board-backtracking",
      name: "Backtracking on the board",
      tagline: "Place queens row by row and undo a choice the moment it blocks the next row.",
      time: "O(n! · n)",
      space: "O(n²)",
      pseudocode: [
        "queens = []                     # column of the queen in each filled row",
        "count = 0",
        "def place(row):",
        "    if row == n: count += 1; return",
        "    for col in range(n):",
        "        if is_safe(row, col):",
        "            queens.append(col)",
        "            place(row + 1)",
        "            queens.pop()        # undo",
        "def is_safe(row, col):",
        "    for r, c in enumerate(queens):",
        "        if c == col or abs(row - r) == abs(col - c):",
        "            return False",
        "    return True",
        "place(0)",
        "return count",
      ],
      code: `def total_n_queens(n):
    count = 0
    queens = []                  # queens[r] = column of the queen in row r

    def place(row):
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            if is_safe(row, col):
                queens.append(col)
                place(row + 1)
                queens.pop()

    def is_safe(row, col):
        for r, c in enumerate(queens):
            if c == col or abs(row - r) == abs(col - c):
                return False
        return True

    place(0)
    return count`,
      steps: [
        {
          title: "Start: place(0), no queens",
          body:
            "Instead of building a whole board and judging it at the end, place **one queen per row** and check each choice immediately. `queens` stores the column of the queen in every filled row.\n\nAt the root nothing is placed yet - row 0 has a free choice of all 4 columns.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "place", args: "row=0 · queens=[]", state: "active" }],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare", "0,3": "compare" },
              caption: "row 0: every column is still open",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "queens", value: "[]" }] },
          ],
        },
        {
          title: "Row 0, col 0 → place",
          body:
            "`is_safe(0, 0)` loops over `queens`, which is empty - zero checks - and returns `True`. Append the column: `queens = [0]`, then recurse into row 1.\n\nThe first queen is fixed; the parent frame waits.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place", args: "row=1 · queens=[0]", state: "active" },
                { name: "place", args: "row=0 · queens=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            { kind: "array", label: "queens", values: [0], indexLabels: [0], caption: "index = row, value = column" },
          ],
        },
        {
          title: "Row 1, col 1: |1 − 0| − |1 − 0| = 0",
          body:
            "For each candidate column we compute the column gap and the row gap against every placed queen. Here the only queen is at (0,0).\n\n`|1 − 0| − |1 − 0| = 0` - the gaps are equal, so (1,1) sits on the same diagonal and is attacked.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", "Q?", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,1": "compare" },
              caption: "? = candidate being checked",
            },
            { kind: "calc", label: "row 1 vs queen (0,0)", left: "|1 − 0|", op: "−", right: "|1 − 0|", result: "0", verdictText: "0 → same diagonal → skip" },
          ],
        },
        {
          title: "Row 1, col 2: |2 − 0| − |1 − 0| = 1 → place",
          body:
            "Next column: `|2 − 0| − |1 − 0| = 2 − 1 = 1`. Nonzero, so (1,2) is on a different diagonal and the column 2 is unused - safe.\n\nAppend: `queens = [0, 2]`, and descend to row 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "found", "1,1": "out" },
              caption: "col 1 was rejected, col 2 placed",
            },
            { kind: "calc", label: "row 1 vs queen (0,0)", left: "|2 − 0|", op: "−", right: "|1 − 0|", result: "1", verdict: "match", verdictText: "1 ≠ 0 → safe" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place", args: "row=2 · queens=[0, 2]", state: "active" },
                { name: "place", args: "row=1 · queens=[0]", state: "waiting" },
                { name: "place", args: "row=0 · queens=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Row 2: every column blocked",
          body:
            "Check row 2 against `queens = [0, 2]`:\n\ncol 0 and col 2 are already used. col 1 gives `|1 − 2| − |2 − 1| = 0` against (1,2). col 3 gives `|3 − 2| − |2 − 1| = 0` as well. Every candidate is attacked - the branch is dead.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", "x", ".", "x"],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "found", "2,1": "compare", "2,3": "compare", "2,0": "out", "2,2": "out" },
              caption: "x = attacked candidate",
            },
            { kind: "calc", label: "col 1 vs (1,2)", left: "|1 − 2|", op: "−", right: "|2 − 1|", result: "0", verdictText: "diagonal" },
            { kind: "calc", label: "col 3 vs (1,2)", left: "|3 − 2|", op: "−", right: "|2 − 1|", result: "0", verdictText: "diagonal" },
          ],
        },
        {
          title: "Dead end → undo",
          body:
            "The loop at row 2 ends without placing anything, so the frame returns and the parent runs `queens.pop()`: the 2 is removed and `queens` is back to `[0]`.\n\nThis undo is the **backtrack** - it restores the board exactly as it was before the failed choice.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place", args: "row=1 · queens=[0]", state: "active" },
                { name: "place", args: "row=0 · queens=[]", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "out" },
              caption: "row 1 col 2 removed",
            },
            { kind: "array", label: "queens", values: [0], indexLabels: [0] },
          ],
        },
        {
          title: "Row 1, col 3: |3 − 0| − |1 − 0| = 2 → place",
          body:
            "The loop moves on to column 3: `|3 − 0| − |1 − 0| = 3 − 1 = 2`, nonzero - safe. `queens = [0, 3]`, descend to row 2 again.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found" },
            },
            { kind: "calc", label: "row 1 vs queen (0,0)", left: "|3 − 0|", op: "−", right: "|1 − 0|", result: "2", verdict: "match", verdictText: "2 ≠ 0 → safe" },
            { kind: "array", label: "queens", values: [0, 3], indexLabels: [0, 1] },
          ],
        },
        {
          title: "Row 2, col 1: two clean checks → place",
          body:
            "Candidate (2,1) must survive both queens:\n\nvs (0,0): `|1 − 0| − |2 − 0| = −1` · vs (1,3): `|1 − 3| − |2 − 1| = 1`. Both nonzero, so place: `queens = [0, 3, 1]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found" },
            },
            { kind: "calc", label: "vs (0,0)", left: "|1 − 0|", op: "−", right: "|2 − 0|", result: "−1", verdict: "match", verdictText: "safe" },
            { kind: "calc", label: "vs (1,3)", left: "|1 − 3|", op: "−", right: "|2 − 1|", result: "1", verdict: "match", verdictText: "safe" },
          ],
        },
        {
          title: "Row 3: col 2 hits the diagonal",
          body:
            "With `queens = [0, 3, 1]`, row 3 has no free column: col 0, col 1 and col 3 are taken, and col 2 gives `|2 − 1| − |3 − 2| = 0` against (2,1).\n\nAnother dead end - the recursion unwinds all the way and `queens` empties again.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", "x", "x"],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found", "3,2": "compare", "3,0": "out", "3,1": "out", "3,3": "out" },
            },
            { kind: "calc", label: "col 2 vs (2,1)", left: "|2 − 1|", op: "−", right: "|3 − 2|", result: "0", verdictText: "0 → diagonal → blocked" },
          ],
        },
        {
          title: "New root branch → full board → count = 1",
          body:
            "The entire subtree under (0,0) is exhausted, so the root tries column 1. Following the same rules - row 1 col 3, row 2 col 0, then row 3 col 2 - the last queen is checked against all three: `|2 − 1| − |3 − 0| = −2`, `|2 − 3| − |3 − 1| = −2`, `|2 − 0| − |3 − 2| = 1`. All safe.\n\nNow `row == n`, so the board is complete: `count += 1`.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why this is faster than permutations",
            text: "A bad prefix kills its whole subtree. The permutation approach still builds and judges every full board.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
              caption: "first solution: queens = [1, 3, 0, 2]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place", args: "row=4 → count += 1", state: "returning" },
                { name: "place", args: "row=3 · queens=[1, 3, 0]", state: "waiting" },
                { name: "place", args: "row=2 · queens=[1, 3]", state: "waiting" },
                { name: "place", args: "row=1 · queens=[1]", state: "waiting" },
                { name: "place", args: "row=0 · queens=[]", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "solution found" },
          ],
        },
        {
          title: "Mirror branch → count = 2",
          body:
            "Next root column 2 leads to the mirrored board `[2, 0, 3, 1]`, which also reaches `row == n`: `count = 1 + 1 = 2`.\n\nThe remaining root branches die early. Backtracking visits far fewer than 24 boards for `n = 4` - and the gap grows fast: `n = 8` has 92 solutions but the search never builds the millions of boards that permutations would.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
              caption: "second solution: queens = [2, 0, 3, 1]",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "both solutions counted" },
            { kind: "answer", label: "return", value: "2", sub: "n = 4" },
          ],
        },
      ],
    },
    {
      id: "attack-sets",
      name: "Track columns and diagonals",
      tagline: "Three sets answer 'is this square attacked?' in O(1) - no rescanning of old queens.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "cols, diag, anti = set(), set(), set()",
        "def place(row):",
        "    if row == n: count += 1; return",
        "    for col in range(n):",
        "        if col in cols or row + col in diag or row - col in anti:",
        "            continue",
        "        cols.add(col); diag.add(row + col); anti.add(row - col)",
        "        place(row + 1)",
        "        cols.remove(col); diag.remove(row + col); anti.remove(row - col)",
        "place(0)",
        "return count",
      ],
      code: `def total_n_queens(n):
    count = 0
    cols, diag, anti = set(), set(), set()

    def place(row):
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            if col in cols or row + col in diag or row - col in anti:
                continue
            cols.add(col)
            diag.add(row + col)
            anti.add(row - col)
            place(row + 1)
            cols.remove(col)
            diag.remove(row + col)
            anti.remove(row - col)

    place(0)
    return count`,
      steps: [
        {
          title: "Three sets, three attack directions",
          body:
            "The previous approach scans every old queen for every candidate. But a square is attacked only if it shares a **column**, a **row** (automatic, we fill one row at a time), or a **diagonal** - and each diagonal has a constant key:\n\n`row + col` is constant along one diagonal, `row − col` along the other. So three sets of seen keys are enough. Empty board: all sets empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "compare" },
              caption: "starting with row 0, col 0",
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{}", state: "muted" },
                { key: "diag (row + col)", value: "{}", state: "muted" },
                { key: "anti (row − col)", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "place", args: "row=0", state: "active" }],
            },
          ],
        },
        {
          title: "Row 0, col 0: every key is new",
          body:
            "Compute the three keys for (0,0): column `0`, `row + col = 0 + 0 = 0`, `row − col = 0 − 0 = 0`.\n\nNone of them is in its set, so the square is free - add all three and descend.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "row + col", left: "0", op: "+", right: "0", result: "0" },
            { kind: "calc", label: "row − col", left: "0", op: "−", right: "0", result: "0" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0}", state: "new" },
                { key: "diag (row + col)", value: "{0}", state: "new" },
                { key: "anti (row − col)", value: "{0}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 1: row − col = 0 is taken",
          body:
            "For (1,1): `row + col = 2` (new) but `row − col = 1 − 1 = 0`, and 0 is already in `anti` from the queen at (0,0).\n\nOne set lookup instead of a loop - the diagonal is occupied, so `continue` skips this column.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "row − col", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", "x", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,1": "compare" },
              caption: "x = (1,1) shares a diagonal with (0,0)",
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0}" },
                { key: "diag (row + col)", value: "{0}" },
                { key: "anti (row − col)", value: "{0}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 2: keys 3 and −1 are new",
          body:
            "Next column: `row + col = 1 + 2 = 3`, `row − col = 1 − 2 = −1`. Both are absent - column 2 is unused too - so add them.\n\n`cols = {0, 2}`, `diag = {0, 3}`, `anti = {0, −1}`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "row + col", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "row − col", left: "1", op: "−", right: "2", result: "−1" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "found", "1,1": "out" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0, 2}", state: "new" },
                { key: "diag (row + col)", value: "{0, 3}", state: "new" },
                { key: "anti (row − col)", value: "{0, −1}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: col 3 hits anti = −1",
          body:
            "At row 2, col 0 and col 2 are in `cols`, col 1 has `2 + 1 = 3` in `diag`, and col 3 computes `row − col = 2 − 3 = −1`, which the queen at (1,2) already put in `anti`.\n\nEvery column is blocked - the branch dies.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "row − col", left: "2", op: "−", right: "3", result: "−1" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
                [".", "x", ".", "x"],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "found", "2,1": "compare", "2,3": "compare", "2,0": "out", "2,2": "out" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0, 2}", state: "found" },
                { key: "diag (row + col)", value: "{0, 3}", state: "found" },
                { key: "anti (row − col)", value: "{0, −1}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Undo the last placement",
          body:
            "The row-2 loop ends without a placement, so the frame returns and row 1 removes its entries: `cols.remove(2)`, `diag.remove(3)`, `anti.remove(−1)`.\n\nThe sets are exactly as they were before - that is what makes backtracking safe.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,2": "out" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0}" },
                { key: "diag (row + col)", value: "{0}" },
                { key: "anti (row − col)", value: "{0}" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place", args: "row=1", state: "active" },
                { name: "place", args: "row=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Row 1, col 3: keys 4 and −2 are new",
          body:
            "Try the next column: `row + col = 1 + 3 = 4`, `row − col = 1 − 3 = −2`. Neither key exists yet, so add them and descend.\n\n`cols = {0, 3}`, `diag = {0, 4}`, `anti = {0, −2}`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "row + col", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "row − col", left: "1", op: "−", right: "3", result: "−2" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0, 3}", state: "new" },
                { key: "diag (row + col)", value: "{0, 4}", state: "new" },
                { key: "anti (row − col)", value: "{0, −2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2, col 1: keys 3 and 1 are new",
          body:
            "For (2,1): `row + col = 3`, `row − col = 1`. Check all sets first: 3 is not in `diag`, 1 is not in `anti`, 1 is not in `cols` - free.\n\nAdd and descend: `cols = {0, 3, 1}`, `diag = {0, 4, 3}`, `anti = {0, −2, 1}`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "row + col", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "row − col", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0, 3, 1}", state: "new" },
                { key: "diag (row + col)", value: "{0, 4, 3}", state: "new" },
                { key: "anti (row − col)", value: "{0, −2, 1}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 3, col 2: row − col = 1 is taken",
          body:
            "`row − col = 3 − 2 = 1` - and 1 entered `anti` when (2,1) was placed. Col 0, 1 and 3 are in `cols` anyway, so row 3 is fully blocked.\n\nThe whole `[0, …]` branch is exhausted and unwinds.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "row − col", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
                [".", ".", "x", "x"],
              ],
              states: { "0,0": "found", "1,3": "found", "2,1": "found", "3,2": "compare", "3,0": "out", "3,1": "out", "3,3": "out" },
            },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "cols", value: "{0, 3, 1}", state: "found" },
                { key: "diag (row + col)", value: "{0, 4, 3}", state: "found" },
                { key: "anti (row − col)", value: "{0, −2, 1}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "First solution: count = 1",
          body:
            "The next root branch builds `[1, 3, 0, 2]` and reaches `row == n`. Look at the sets at that moment: `cols = {1, 3, 0, 2}`, `diag = {1, 4, 2, 5}`, `anti = {−1, −2, 2, 1}` - every value distinct in every set, which is exactly why the board is valid.\n\n`count += 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", "Q", ".", "."],
                [".", ".", ".", "Q"],
                ["Q", ".", ".", "."],
                [".", ".", "Q", "."],
              ],
              states: { "0,1": "found", "1,3": "found", "2,0": "found", "3,2": "found" },
            },
            {
              kind: "hash",
              label: "sets at row == n",
              entries: [
                { key: "cols", value: "{0, 1, 2, 3}", state: "found" },
                { key: "diag (row + col)", value: "{1, 2, 4, 5}", state: "found" },
                { key: "anti (row − col)", value: "{−2, −1, 1, 2}", state: "found" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "solution found" },
          ],
        },
        {
          title: "Mirror branch → return 2",
          body:
            "The mirrored board `[2, 0, 3, 1]` completes too: `count = 1 + 1 = 2`. No other branch reaches the last row.\n\nEach candidate square now costs three set lookups instead of a scan of up to `row` queens - O(1) per check, O(n!) overall.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", "Q", "."],
                ["Q", ".", ".", "."],
                [".", ".", ".", "Q"],
                [".", "Q", ".", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "2,3": "found", "3,1": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "both solutions counted" },
            { kind: "answer", label: "return", value: "2", sub: "O(n!) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
