import type { CellState, Lesson } from "../../lib/types";

/** Canonical LeetCode square: every row equals its column. */
const square = [
  ["a", "b", "c", "d"],
  ["b", "n", "r", "t"],
  ["c", "r", "m", "y"],
  ["d", "t", "y", "e"],
];

/** Give every listed cell the same state, keyed as "row,col". */
const mark = (cells: [number, number][], state: CellState): Record<string, CellState> =>
  Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, state]));

/** The (row, col) cells of column j, top to bottom. */
const columnCells = (rows: number, j: number): [number, number][] =>
  Array.from({ length: rows }, (_, i) => [i, j]);

/** Every cell of the canonical square. */
const allCells: [number, number][] = square.flatMap((row, i) =>
  row.map((_, j): [number, number] => [i, j]),
);

export const validWordSquare: Lesson = {
  question: 422,
  statement:
    "Given an array of strings `words`, return `true` if it is a valid word square: for every i, the i-th row and the i-th column must read exactly the same string. The column is built from `words[0][i], words[1][i], ...`, skipping words too short to have that index - equivalently, `words[i][j]` must equal `words[j][i]` wherever both cells exist. Rows may have different lengths.",
  example: {
    input: 'words = ["abcd","bnrt","crmy","dtye"]',
    output: "true",
    explanation:
      "Row 0 is abcd and column 0 reads a·b·c·d = abcd - and the same holds for all four rows.",
  },
  tags: ["Array", "String", "Matrix"],
  approaches: [
    {
      id: "mirror-pairs",
      name: "Check every mirror pair",
      tagline: "Visit every cell once and compare it with the cell at the swapped indexes.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "for i, row in enumerate(words):",
        "    for j, ch in enumerate(row):",
        "        if j >= len(words) or i >= len(words[j]):",
        "            return False      # mirror cell is missing",
        "        if words[j][i] != ch:",
        "            return False      # not symmetric",
        "return True",
      ],
      code: `def valid_word_square(words):
    for i, row in enumerate(words):
        for j, ch in enumerate(row):
            if j >= len(words) or i >= len(words[j]):
                return False
            if words[j][i] != ch:
                return False
    return True`,
      steps: [
        {
          title: "Cell (0,0): the diagonal",
          body:
            "The outer loop walks rows with `i`; the inner loop walks characters with `j`. Every cell is compared with its mirror `words[j][i]`.\n\nAt `(0,0)` the mirror is the cell itself, so this pair is always equal - nothing to check yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: { "0,0": "active" },
              caption: "the active cell and its mirror",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "ch", value: "a" },
              ],
            },
          ],
        },
        {
          title: "(0,1) vs (1,0): b = b",
          body:
            "Step one column right: `ch = words[0][1] = b`. Its mirror is the first character of row 1, `words[1][0] = b`.\n\nBoth cells are highlighted - one from the first row, one from the first column - and they agree.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: { "0,0": "visited", "0,1": "active", "1,0": "compare" },
            },
            {
              kind: "calc",
              left: "b",
              op: "=",
              right: "b",
              result: "True",
              verdict: "match",
              verdictText: "words[0][1] == words[1][0]",
            },
          ],
        },
        {
          title: "(0,3) vs (3,0): d = d",
          body:
            "Keep `i = 0` and jump to the last character of row 0: `ch = words[0][3] = d`. The mirror is `words[3][0]`, the first character of the last row - also `d`.\n\nEven the far corner of the square must match its mirror.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: { "0,1": "visited", "1,0": "visited", "0,3": "active", "3,0": "compare" },
            },
            {
              kind: "calc",
              left: "d",
              op: "=",
              right: "d",
              result: "True",
              verdict: "match",
              verdictText: "words[0][3] == words[3][0]",
            },
          ],
        },
        {
          title: "(1,3) vs (3,1): t = t",
          body:
            "Now `i = 1`. At `j = 3`, `ch = words[1][3] = t` and the mirror is `words[3][1] = t`.\n\nEach comparison is a single character check - no strings are ever built.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: { "0,3": "visited", "3,0": "visited", "1,3": "active", "3,1": "compare" },
            },
            {
              kind: "calc",
              left: "t",
              op: "=",
              right: "t",
              result: "True",
              verdict: "match",
              verdictText: "words[1][3] == words[3][1]",
            },
          ],
        },
        {
          title: "The mirror cell can be missing",
          body:
            "Ragged input: `words = [\"abc\", \"b\"]`. At `i = 0, j = 2` the mirror would be `words[2][0]` - but there is no third row, so that index would crash.\n\nThe guard `j >= len(words)` fires first: 2 >= 2, so the function returns `False`. A word square needs matching shape on both sides of the diagonal.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Guard order matters",
            text: "The length check must come before `words[j][i]` - otherwise Python raises IndexError instead of returning False.",
          },
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: [["a", "b", "c"], ["b"]],
              states: { "0,2": "active" },
              caption: "no row 2 exists for the mirror of (0,2)",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "2" },
                { name: "len(words)", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Every mirror matched → True",
          body:
            "Back on the canonical square: every cell was compared with its mirror and nothing failed, so the loops finish and the function returns `True`.\n\nEach cell is visited once: `O(m · n)` time for m words of at most n letters, and `O(1)` extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(allCells, "found"),
            },
            { kind: "answer", label: "return", value: "True", sub: "all mirror pairs matched" },
          ],
        },
      ],
    },
    {
      id: "transpose-compare",
      name: "Compare rows with columns",
      tagline: "A word square means row i equals column i - build each column and compare it to its row.",
      time: "O(m · n)",
      space: "O(m)",
      pseudocode: [
        "for i, row in enumerate(words):",
        "    column = ''.join(w[i] for w in words if i < len(w))",
        "    if row != column:",
        "        return False",
        "return True",
      ],
      code: `def valid_word_square(words):
    for i, row in enumerate(words):
        column = "".join(w[i] for w in words if i < len(w))
        if row != column:
            return False
    return True`,
      steps: [
        {
          title: "Column 0, read top to bottom",
          body:
            "Instead of cell-by-cell checks, read each column as a whole string: `words[0][i] + words[1][i] + ...`, skipping any word too short to have that index. Then compare it with row `i`.\n\nColumn 0 is `a + b + c + d = abcd`, and row 0 is `abcd` too.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(columnCells(square.length, 0), "visited"),
              caption: "column 0 being read",
            },
            { kind: "array", label: "row 0", chars: true, values: ["a", "b", "c", "d"] },
            {
              kind: "array",
              label: "column 0",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "abcd == abcd → next row",
          body:
            "The `if row != column` check is false, so the loop moves on. Nothing is stored - only the current row and the current column string exist at any moment.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(columnCells(square.length, 0), "found"),
            },
            {
              kind: "calc",
              left: "abcd",
              op: "==",
              right: "abcd",
              result: "True",
              verdict: "match",
              verdictText: "row 0 equals column 0",
            },
          ],
        },
        {
          title: "Row 1 vs column 1",
          body:
            "Column 1 gathers the second character of every word: `b + n + r + t = bnrt`, identical to row 1.\n\nEqual again, so the loop continues to the next row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(columnCells(square.length, 1), "found"),
            },
            { kind: "array", label: "row 1", chars: true, values: ["b", "n", "r", "t"] },
            {
              kind: "array",
              label: "column 1",
              chars: true,
              values: ["b", "n", "r", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "bnrt",
              op: "==",
              right: "bnrt",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "Row 2 vs column 2",
          body:
            "Column 2 is `c + r + m + y = crmy`, and row 2 is `crmy`. Equal.\n\nThe diagonal letters (a, n, m, e) never matter - they sit at the same position in the row and in the column.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(columnCells(square.length, 2), "found"),
            },
            { kind: "array", label: "row 2", chars: true, values: ["c", "r", "m", "y"] },
            {
              kind: "array",
              label: "column 2",
              chars: true,
              values: ["c", "r", "m", "y"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "crmy",
              op: "==",
              right: "crmy",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "Row 3 vs column 3",
          body:
            "Column 3 is `d + t + y + e = dtye`, matching row 3.\n\nShort words are simply skipped while building a column: with `words = [\"ab\", \"b\"]`, column 1 only contains `words[0][1] = b` because `words[1]` has no index 1 - and row 1 is `b`, so it still passes.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The filter is the shape check",
            text: "`if i < len(w)` is what makes ragged input safe - and a row longer than its column is caught automatically by the string comparison.",
          },
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(columnCells(square.length, 3), "found"),
            },
            { kind: "array", label: "row 3", chars: true, values: ["d", "t", "y", "e"] },
            {
              kind: "array",
              label: "column 3",
              chars: true,
              values: ["d", "t", "y", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "dtye",
              op: "==",
              right: "dtye",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "All rows matched → True",
          body:
            "Every row equalled its column, so the loop completes and returns `True`.\n\nEach character is read once per row index: `O(m · n)` time. The longest column string has m characters, so `O(m)` extra space.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "notice",
            title: "Where it fails",
            text: 'The counter-example ["ball","area","read","lady"] stops at i = 2: column 2 reads l·e·a·d = lead, but row 2 is read.',
          },
          visual: [
            {
              kind: "matrix",
              label: "words",
              rows: square,
              states: mark(allCells, "found"),
            },
            { kind: "answer", label: "return", value: "True", sub: "every row equals its column" },
          ],
        },
      ],
    },
  ],
};
