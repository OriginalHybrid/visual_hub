import type { CellState, Lesson } from "../../lib/types";

/** Canonical LeetCode board: 30 filled cells, no duplicate in any unit. */
const board: string[][] = [
  ["5", "3", ".", ".", "7", ".", ".", ".", "."],
  ["6", ".", ".", "1", "9", "5", ".", ".", "."],
  [".", "9", "8", ".", ".", ".", ".", "6", "."],
  ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
  ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", "6", ".", ".", ".", ".", "2", "8", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "5"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];

/** Cell states for one row / column / box; dots inside the unit are muted. */
const markUnit = (kind: "row" | "col" | "box", i: number, state: CellState): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (let k = 0; k < 9; k++) {
    const r = kind === "row" ? i : kind === "col" ? k : 3 * Math.floor(i / 3) + Math.floor(k / 3);
    const c = kind === "row" ? k : kind === "col" ? i : 3 * (i % 3) + (k % 3);
    out[`${r},${c}`] = board[r][c] === "." ? "muted" : state;
  }
  return out;
};

/** Every filled cell gets the same state - used for the closing board. */
const allFilled = (state: CellState): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] !== ".") out[`${r},${c}`] = state;
    }
  }
  return out;
};

export const validSudoku: Lesson = {
  question: 36,
  statement:
    "Determine if a 9×9 Sudoku board is valid. Only the filled cells are checked: each row, each column and each of the nine 3×3 boxes must contain the digits `1`-`9` without repetition. A board can be valid without being solvable.",
  example: {
    input:
      'board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]',
    output: "true",
    explanation: "Every row, column and box holds distinct digits - dots are ignored.",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "scan-units",
      name: "Scan every unit",
      tagline: "Check all 27 units one by one: collect the non-dots, compare the set with the list.",
      time: "O(81)",
      space: "O(9)",
      pseudocode: [
        "check(xs) = len(set(xs without '.')) == len(xs without '.')",
        "for i in 0..8:",
        "    if not check(row i): return False",
        "    if not check(column i): return False",
        "for bi in 0..2:",
        "    for bj in 0..2:",
        "        if not check(box (bi, bj)): return False",
        "return True",
      ],
      code: `def is_valid_sudoku(board):
    def is_valid_list(xs):
        xs = [x for x in xs if x != '.']
        return len(set(xs)) == len(xs)

    for i in range(9):
        if not is_valid_list(board[i]):
            return False
        if not is_valid_list([board[j][i] for j in range(9)]):
            return False
    for bi in range(3):
        for bj in range(3):
            box = [board[3 * bi + m][3 * bj + n]
                   for m in range(3) for n in range(3)]
            if not is_valid_list(box):
                return False
    return True`,
      steps: [
        {
          title: "Row 0 under the lens",
          body:
            "A board is valid when **none of the 27 units** - 9 rows, 9 columns, 9 boxes - repeats a digit. The literal solution slices each unit and asks one question: is the set of its non-dot values as long as the list?\n\nRow 0 gives `['5','3','7']` - three entries, three distinct values.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("row", 0, "visited"), "0,0": "active" },
              caption: "the unit being checked is highlighted",
            },
            {
              kind: "hash",
              label: "row 0 without dots",
              entries: [
                { key: "(0,0)", value: "5" },
                { key: "(0,1)", value: "3" },
                { key: "(0,4)", value: "7" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "3 unique values in 3 slots" },
          ],
        },
        {
          title: "Row 1: four values, four unique",
          body:
            "Row 1 holds `['6','1','9','5']`. The set `{6,1,9,5}` has size 4 and the list has length 4, so the row passes.\n\nRepeats are the only failure mode - a row with `['6','6']` would have set size 1 against length 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: markUnit("row", 1, "visited"),
            },
            {
              kind: "hash",
              label: "row 1 without dots",
              entries: [
                { key: "(1,0)", value: "6" },
                { key: "(1,3)", value: "1" },
                { key: "(1,4)", value: "9" },
                { key: "(1,5)", value: "5" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "no duplicate in row 1" },
          ],
        },
        {
          title: "Column 0, read top to bottom",
          body:
            "Columns are the same check turned 90°: `board[j][i]` for `j = 0..8`. Column 0 contains `5, 6, 8, 4, 7` - five values from five different rows, all distinct.\n\nThe check does not care *where* a digit sits, only whether it repeats inside the unit.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: markUnit("col", 0, "visited"),
            },
            {
              kind: "hash",
              label: "column 0 without dots",
              entries: [
                { key: "(0,0)", value: "5" },
                { key: "(1,0)", value: "6" },
                { key: "(3,0)", value: "8" },
                { key: "(4,0)", value: "4" },
                { key: "(5,0)", value: "7" },
              ],
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Column 4 is the busiest",
          body:
            "Column 4 collects `7, 9, 6, 2, 1, 8` - six filled cells, the most of any unit on this board. Six values, six distinct.\n\nThe cost is constant per unit, so the busiest column costs exactly as much as an empty one.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: markUnit("col", 4, "visited"),
            },
            {
              kind: "hash",
              label: "column 4 without dots",
              entries: [
                { key: "(0,4)", value: "7" },
                { key: "(1,4)", value: "9" },
                { key: "(3,4)", value: "6" },
                { key: "(5,4)", value: "2" },
                { key: "(7,4)", value: "1" },
                { key: "(8,4)", value: "8" },
              ],
            },
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Box 0: the top-left square",
          body:
            "A box is the 3×3 square at rows `3*bi..3*bi+2` and columns `3*bj..3*bj+2`. For `bi = bj = 0` it reads `5, 3, 6, 9, 8`.\n\nSame helper, different slice - the check never changes, only which nine cells we hand it.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: markUnit("box", 0, "compare"),
            },
            {
              kind: "hash",
              label: "box 0 without dots",
              entries: [
                { key: "(0,0)", value: "5" },
                { key: "(0,1)", value: "3" },
                { key: "(1,0)", value: "6" },
                { key: "(2,1)", value: "9" },
                { key: "(2,2)", value: "8" },
              ],
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Box 4: the middle square",
          body:
            "Box 4 covers rows 3-5 and columns 3-5: `6, 8, 3, 2`. Four values, four distinct.\n\nAt this point every kind of unit has passed at least once - the three loops are the same idea repeated 27 times.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: markUnit("box", 4, "compare"),
            },
            {
              kind: "hash",
              label: "box 4 without dots",
              entries: [
                { key: "(3,4)", value: "6" },
                { key: "(4,3)", value: "8" },
                { key: "(4,5)", value: "3" },
                { key: "(5,4)", value: "2" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "27 units clean → True",
          body:
            "No unit ever failed, so both loops finish and the function returns `True`. Every filled cell was read three times - once for its row, once for its column, once for its box - which is still constant work: 81 cells.\n\nIf any unit had `len(set) < len(list)`, the matching `return False` would have fired immediately.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: allFilled("found"),
              caption: "all 27 units checked",
            },
            {
              kind: "vars",
              items: [
                { name: "rows checked", value: "9" },
                { name: "columns checked", value: "9" },
                { name: "boxes checked", value: "9" },
                { name: "duplicates", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "no row, column or box repeats a digit" },
          ],
        },
      ],
    },
    {
      id: "three-sets",
      name: "One pass, three sets",
      tagline: "Walk the board once and remember what each row, column and box has already seen.",
      time: "O(81)",
      space: "O(81)",
      pseudocode: [
        "rows, cols, boxes = nine empty sets each",
        "for r in 0..8:",
        "    for c in 0..8:",
        "        d = board[r][c]",
        "        if d == '.': continue",
        "        b = (r // 3) * 3 + c // 3",
        "        if d in rows[r] or d in cols[c] or d in boxes[b]: return False",
        "        add d to rows[r], cols[c], boxes[b]",
        "return True",
      ],
      code: `def is_valid_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == '.':
                continue
            b = (r // 3) * 3 + c // 3
            if d in rows[r] or d in cols[c] or d in boxes[b]:
                return False
            rows[r].add(d)
            cols[c].add(d)
            boxes[b].add(d)
    return True`,
      steps: [
        {
          title: "Three families of sets",
          body:
            "Instead of re-slicing units, keep 27 running sets: `rows[r]`, `cols[c]` and `boxes[b]` remember the digits each unit has already seen.\n\nA digit may enter a cell only if it is new to all three of that cell's units. Everything starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "sets before the first cell",
              entries: [
                { key: "rows[0]", value: "∅" },
                { key: "cols[0]", value: "∅" },
                { key: "boxes[0]", value: "∅" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "9 sets" },
                { name: "cols", value: "9 sets" },
                { name: "boxes", value: "9 sets" },
              ],
            },
          ],
        },
        {
          title: "(0,0) = 5: test before adding",
          body:
            "Read the cell: `d = '5'`. Its box index is `(0 // 3) * 3 + 0 // 3 = 0`.\n\nNow the three membership tests, all against the sets as they are *right now*: is `5` in `rows[0]`? No. In `cols[0]`? No. In `boxes[0]`? No. Only because all three miss do we insert.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 0, "muted"), "0,0": "active" },
              caption: "cell (0,0) and the box it belongs to",
            },
            {
              kind: "hash",
              label: "sets before the test",
              entries: [
                { key: "rows[0]", value: "∅" },
                { key: "cols[0]", value: "∅" },
                { key: "boxes[0]", value: "∅" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "'5'" },
                { name: "b", value: "0" },
                { name: "5 in rows[0]", value: "no" },
                { name: "5 in cols[0]", value: "no" },
                { name: "5 in boxes[0]", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Insert 5 into all three",
          body:
            "`rows[0].add('5')`, `cols[0].add('5')`, `boxes[0].add('5')` - one digit updates three sets, because a cell belongs to three units at once.\n\nFrom now on any `5` in row 0, column 0 or box 0 will be caught.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "sets after the insert",
              entries: [
                { key: "rows[0]", value: "{5}", state: "new" },
                { key: "cols[0]", value: "{5}", state: "new" },
                { key: "boxes[0]", value: "{5}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0,1) = 3: rows[0] already has 5",
          body:
            "`d = '3'`, box 0 again. Test against the current sets: `3` is not in `rows[0] = {5}`, not in `cols[1] = ∅`, not in `boxes[0] = {5}`.\n\nAll miss → insert. Entries marked *new* are the ones just added.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 0, "muted"), "0,1": "active" },
            },
            {
              kind: "hash",
              label: "sets after the insert",
              entries: [
                { key: "rows[0]", value: "{5, 3}", state: "active" },
                { key: "cols[1]", value: "{3}", state: "new" },
                { key: "boxes[0]", value: "{5, 3}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3 in rows[0]", value: "no" },
                { name: "3 in cols[1]", value: "no" },
                { name: "3 in boxes[0]", value: "no" },
              ],
            },
          ],
        },
        {
          title: "A dot costs nothing",
          body:
            "`(0,2)` is `'.'`, so `continue` skips it: no test, no insertion.\n\nAll 81 cells are visited, but only the 30 filled ones ever touch a set.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "'.'", state: "muted" },
                { name: "action", value: "continue" },
              ],
            },
          ],
        },
        {
          title: "(0,4) = 7 → box 1",
          body:
            "The box index finally varies: `b = (0 // 3) * 3 + 4 // 3 = 1`. `7` is new to `rows[0] = {5,3}`, `cols[4] = ∅` and `boxes[1] = ∅`, so it joins all three - including box 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 1, "muted"), "0,4": "active" },
            },
            { kind: "calc", label: "b = (r // 3) * 3 + c // 3", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "sets after the insert",
              entries: [
                { key: "rows[0]", value: "{5, 3, 7}", state: "active" },
                { key: "cols[4]", value: "{7}", state: "new" },
                { key: "boxes[1]", value: "{7}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,5) = 5: same digit, different units",
          body:
            "`5` was already seen - but in row 0 and column 0. This cell lives in row 1, column 5, box 1, and none of those sets contain `5`.\n\nRepeats only matter *inside the same unit* - exactly what the three sets encode.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 1, "muted"), "1,5": "active" },
            },
            {
              kind: "hash",
              label: "sets after the insert",
              entries: [
                { key: "rows[1]", value: "{6, 1, 9, 5}", state: "active" },
                { key: "cols[5]", value: "{5}", state: "new" },
                { key: "boxes[1]", value: "{7, 1, 9, 5}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "5 in rows[1]", value: "no" },
                { name: "5 in cols[5]", value: "no" },
                { name: "5 in boxes[1]", value: "no" },
              ],
            },
          ],
        },
        {
          title: "(3,0) = 8: the column grows",
          body:
            "Column 0 already holds `5` from row 0 and `6` from row 1. Testing `8` against `cols[0] = {5,6}` misses, so it joins: `cols[0] = {5,6,8}`.\n\nHad this cell been another `6`, the test `6 in {5,6}` would hit and return `False` on the spot.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("col", 0, "muted"), "3,0": "active" },
            },
            {
              kind: "hash",
              label: "sets after the insert",
              entries: [
                { key: "rows[3]", value: "{8}", state: "new" },
                { key: "cols[0]", value: "{5, 6, 8}", state: "active" },
                { key: "boxes[3]", value: "{8}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All 81 cells clean → True",
          body:
            "No membership test ever hit, so the double loop finishes and returns `True`. Final state of three units:\n\n`rows[0] = {5,3,7}`, `cols[0] = {5,6,8,4,7}`, `boxes[0] = {5,3,6,9,8}`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "final sets (sample)",
              entries: [
                { key: "rows[0]", value: "{5, 3, 7}", state: "found" },
                { key: "cols[0]", value: "{5, 6, 8, 4, 7}", state: "found" },
                { key: "boxes[0]", value: "{5, 3, 6, 9, 8}", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "every digit was new to its row, column and box" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Bitmask",
      tagline: "A set of digits is nine bits. Check with &, insert with | - no hashing at all.",
      time: "O(81)",
      space: "O(1)",
      pseudocode: [
        "rows, cols, boxes = nine bitmasks, all 0",
        "for r in 0..8:",
        "    for c in 0..8:",
        "        d = board[r][c]",
        "        if d == '.': continue",
        "        bit = 1 << int(d)",
        "        b = (r // 3) * 3 + c // 3",
        "        if rows[r] & bit or cols[c] & bit or boxes[b] & bit: return False",
        "        rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit",
        "return True",
      ],
      code: `def is_valid_sudoku(board):
    rows = [0] * 9
    cols = [0] * 9
    boxes = [0] * 9
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == '.':
                continue
            bit = 1 << int(d)
            b = (r // 3) * 3 + c // 3
            if rows[r] & bit or cols[c] & bit or boxes[b] & bit:
                return False
            rows[r] |= bit
            cols[c] |= bit
            boxes[b] |= bit
    return True`,
      steps: [
        {
          title: "One integer per unit",
          body:
            "A set of digits is just nine bits: bit `d` is 1 when digit `d` has been seen. Checking becomes `&` and inserting becomes `|` - one machine word instead of a hash lookup.\n\nFor example `1 << 5 = 32`, so a unit that has seen `5` stores bit 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "bit for 3", value: "1 << 3 = 8" },
                { name: "bit for 5", value: "1 << 5 = 32" },
                { name: "bit for 7", value: "1 << 7 = 128" },
                { name: "bit for 9", value: "1 << 9 = 512" },
              ],
            },
          ],
        },
        {
          title: "(0,0) = 5: bit = 32, masks are 0",
          body:
            "`bit = 1 << 5 = 32`. All three masks are still 0, so `0 & 32 = 0` for each one - free.\n\nOnly then do we insert: `rows[0] |= 32`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "masks before the test",
              entries: [
                { key: "rows[0]", value: "0" },
                { key: "cols[0]", value: "0" },
                { key: "boxes[0]", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1 << 5 = 32" },
                { name: "rows[0] & bit", value: "0 & 32 = 0" },
              ],
            },
          ],
        },
        {
          title: "Insert: rows[0] = 32",
          body:
            "After the insert `rows[0] = 32 = 0b0000100000`, and the same for `cols[0]` and `boxes[0]`.\n\nReading the ten bits from 9 down to 0, position 5 is the only 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "masks after the insert",
              entries: [
                { key: "rows[0]", value: "32 = 0b0000100000", state: "new" },
                { key: "cols[0]", value: "32 = 0b0000100000", state: "new" },
                { key: "boxes[0]", value: "32 = 0b0000100000", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0,1) = 3: 32 & 8 = 0",
          body:
            "`bit = 1 << 3 = 8`. `rows[0] = 32`, and `32 & 8 = 0` - bit 3 is not set. `boxes[0]` is also 32, so `32 & 8 = 0` there too.\n\nFree → `rows[0] |= 8` gives 40.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,1": "active" },
            },
            {
              kind: "hash",
              label: "masks before the test",
              entries: [
                { key: "rows[0]", value: "32" },
                { key: "boxes[0]", value: "32" },
              ],
            },
            {
              kind: "calc",
              label: "rows[0] & bit",
              left: "32",
              op: "&",
              right: "8",
              result: "0",
              verdict: "match",
              verdictText: "bit 3 is free → insert",
            },
          ],
        },
        {
          title: "(0,4) = 7: 40 & 128 = 0",
          body:
            "`bit = 1 << 7 = 128`. `rows[0]` is now `40` and `40 & 128 = 0`, so 7 is free.\n\nAfter `|=`: `rows[0] = 168 = 0b0010101000` - bits 7, 5 and 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 1, "muted"), "0,4": "active" },
            },
            {
              kind: "calc",
              label: "rows[0] & bit",
              left: "40",
              op: "&",
              right: "128",
              result: "0",
              verdict: "match",
              verdictText: "free → rows[0] becomes 168",
            },
            { kind: "hash", label: "rows[0]", entries: [{ key: "40 | 128", value: "168 = 0b0010101000", state: "new" }] },
          ],
        },
        {
          title: "(1,5) = 5: another unit, another 5",
          body:
            "`bit = 32` again. `rows[1] = 578` (digits 9, 6, 1) and `578 & 32 = 0`; `boxes[1] = 642` (digits 7, 1, 9) and `642 & 32 = 0`.\n\nA repeat only matters when the *same unit's* mask already holds the bit.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("box", 1, "muted"), "1,5": "active" },
            },
            {
              kind: "hash",
              label: "masks before the test",
              entries: [
                { key: "rows[1]", value: "578 = 0b1001000010" },
                { key: "boxes[1]", value: "642 = 0b1010000010" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "32" },
                { name: "578 & 32", value: "0" },
                { name: "642 & 32", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(3,0) = 8: cols[0] = 96",
          body:
            "Column 0 already has bits for 5 and 6: `cols[0] = 32 | 64 = 96`. The test `96 & 256 = 0` misses, so 8 is free: `cols[0] = 352 = 0b0101100000`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { ...markUnit("col", 0, "muted"), "3,0": "active" },
            },
            {
              kind: "calc",
              label: "cols[0] & bit",
              left: "96",
              op: "&",
              right: "256",
              result: "0",
              verdict: "match",
              verdictText: "free → cols[0] becomes 352",
            },
            { kind: "hash", label: "cols[0]", entries: [{ key: "96 | 256", value: "352 = 0b0101100000", state: "new" }] },
          ],
        },
        {
          title: "No collision → True",
          body:
            "All 81 cells were inserted without a single non-zero AND. Final masks: `rows[0] = 168`, `cols[0] = 496`, `boxes[0] = 872`.\n\nIf a digit ever repeated, `mask & bit` would be non-zero and the function would return `False` right there.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "final masks (sample)",
              entries: [
                { key: "rows[0]", value: "168 = 0b0010101000", state: "found" },
                { key: "cols[0]", value: "496 = 0b0111110000", state: "found" },
                { key: "boxes[0]", value: "872 = 0b1101101000", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(81) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
