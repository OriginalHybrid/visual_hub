import type { Lesson } from "../../lib/types";

export const checkIfWordCanBePlacedInCrossword: Lesson = {
  question: 2018,
  statement:
    "You are given an `m x n` board of `'#'` (blocked), `' '` (empty) and lowercase letters, plus a `word`. Return `true` if `word` can be placed in one contiguous horizontal or vertical slot - written left-to-right, right-to-left, top-to-bottom or bottom-to-top - where every cell is empty or already holds the matching letter. The slot must be maximal: it ends at a block or at the board edge.",
  example: {
    input: 'board = [["#"," ","#"],[" "," ","#"],["#"," ","#"]], word = "abc"',
    output: "true",
    explanation: "Column 1 is a vertical slot of three empty cells, so abc fits top-to-bottom.",
  },
  tags: ["Array", "String", "Matrix", "Enumeration"],
  approaches: [
    {
      id: "try-every-direction",
      name: "Try every cell and direction",
      tagline: "Start at each cell, walk the four directions, and check the slot bounds by hand.",
      time: "O(m·n·L)",
      space: "O(1)",
      pseudocode: [
        "m, n = board size; L = len(word)",
        "for each cell (r, c):",
        "    for (dr, dc) in right, left, down, up:",
        "        end = (r + dr*(L-1), c + dc*(L-1))",
        "        if end is off the board: skip",
        "        if the cell before the start is on-board and not '#': skip",
        "        if the cell after the end is on-board and not '#': skip",
        "        if every cell matches word[k] or ' ': return True",
        "return False",
      ],
      code: `def place_word(board, word):
    m, n, L = len(board), len(board[0]), len(word)
    for r in range(m):
        for c in range(n):
            for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                er, ec = r + dr * (L - 1), c + dc * (L - 1)
                if not (0 <= er < m and 0 <= ec < n):
                    continue
                br, bc = r - dr, c - dc
                if 0 <= br < m and 0 <= bc < n and board[br][bc] != "#":
                    continue
                ar, ac = er + dr, ec + dc
                if 0 <= ar < m and 0 <= ac < n and board[ar][ac] != "#":
                    continue
                if all(board[r + dr * k][c + dc * k] in (word[k], " ") for k in range(L)):
                    return True
    return False`,
      steps: [
        {
          title: "Every placement is a start + direction",
          body:
            "A word of length `L = 3` occupies 3 consecutive cells. Those cells must form a maximal slot: the cell just before the start and the cell just after the end must be off the board or a `'#'`.\n\nSo the brute force tries every start cell and every direction, rejects bad bounds or a non-maximal slot, and finally compares the letters one by one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              caption: "word = \"abc\", L = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "L", value: "3" },
              ],
            },
          ],
        },
        {
          title: "(0,0), direction right",
          body:
            "The first candidate starts at the corner. The three cells are `['#', ' ', '#']` and the bounds are fine - the cell before the start and the cell after the end are off the board.\n\nBut `'#'` cannot match `a`, so the letter check rejects it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,0": "active", "0,1": "compare", "0,2": "out" },
              caption: "candidate cells: '#', ' ', '#'",
            },
            {
              kind: "vars",
              items: [
                { name: "cell 0 vs 'a'", value: "'#' ✗", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(0,1), direction right",
          body:
            "Move to the next cell - the remaining directions at (0,0) failed too. Going right, the last cell would be at column `1 + 2 = 3`, which is outside the 0..2 board.\n\nOff-board means this placement is impossible - skip it without looking at any letters.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "active", "0,2": "compare" },
              caption: "the third cell would land past the right edge",
            },
            {
              kind: "calc",
              label: "end column",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdictText: "3 is outside 0..2 → skip",
            },
          ],
        },
        {
          title: "(0,1), direction left",
          body:
            "Going left from the same cell, the end column is `1 - 2 = -1`. Also off the board, so this direction is skipped too.\n\nOnly directions that stay inside the grid survive the bound check.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,0": "compare", "0,1": "active" },
              caption: "the slot would run off the left edge",
            },
            {
              kind: "calc",
              label: "end column",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
              verdictText: "−1 is outside 0..2 → skip",
            },
          ],
        },
        {
          title: "(0,1), direction down",
          body:
            "The next direction is down, and this time the slot is real: cells `(0,1), (1,1), (2,1)` are all spaces, with the board edge before and after.\n\nEvery `' '` accepts its letter: `a`, `b`, `c` all fit. Return `True`.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Empty cells are wildcards",
            text: "A ' ' accepts any letter; a filled cell only accepts its own letter. That single rule is the whole matching test.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "column 1 is a maximal 3-cell slot",
            },
            {
              kind: "vars",
              items: [
                { name: "slot", value: "' ', ' ', ' '" },
                { name: "word", value: "a, b, c" },
                { name: "match", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "One valid placement is enough, so the search stops immediately.\n\nThe brute force may compare the same letter many times - each start and direction restarts the scan - but it needs no extra memory.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "\"abc\" fits down column 1" },
          ],
        },
      ],
    },
    {
      id: "split-into-slots",
      name: "Split into slots",
      tagline: "Join each row, split on '#', and only compare blocks that are exactly word-length.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "words = (word, word reversed)",
        "for mat in (board, transpose of board):",
        "    for row in mat:",
        "        for slot in row.split('#'):",
        "            if len(slot) != len(word): skip",
        "            for w in words:",
        "                if slot[i] in (w[i], ' ') for all i: return True",
        "return False",
      ],
      code: `def place_word(board, word):
    words = (word, word[::-1])
    for mat in (board, zip(*board)):
        for row in mat:
            for slot in "".join(row).split("#"):
                if len(slot) != len(word):
                    continue
                for w in words:
                    if all(slot[i] in (w[i], " ") for i in range(len(slot))):
                        return True
    return False`,
      steps: [
        {
          title: "Both spellings, both orientations",
          body:
            "A placement can read the word forwards or backwards, and it can be horizontal or vertical. So prepare `words = (\"abc\", \"cba\")` and process the board twice: once normally (rows) and once transposed (columns).\n\nSplitting a row on `'#'` yields exactly its slots - no manual bound checks needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              caption: "rows first, then the same scan on columns",
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["c", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
          ],
        },
        {
          title: "Rows: every slot is too short",
          body:
            "Split each row: row 0 gives lengths 0, 1, 0; row 1 gives 2, 0; row 2 gives 0, 1, 0. The longest row slot is 2.\n\nSince 2 ≠ 3, no row slot can hold `abc` - both spellings are skipped at once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
              caption: "row slots have length at most 2",
            },
            {
              kind: "vars",
              items: [
                { name: "longest row slot", value: "2" },
                { name: "needed", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1: a 2-cell slot is skipped",
          body:
            "Row 1 is `\"  #\"`, so splitting gives `\"  \"` and `\"\"`. The 2-cell slot fails the length check `len(slot) != len(word)`, so `continue` jumps to the next slot.\n\nNeither `abc` nor `cba` is ever compared - the cheap length test already said no.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "out" },
              caption: "the slot is the run before the '#'",
            },
            {
              kind: "array",
              label: "slot",
              chars: true,
              values: [" ", " "],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "slot length", value: "2" },
                { name: "needed", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Transpose: columns become rows",
          body:
            "Transposing swaps rows and columns, so the same split-and-compare code now walks every column.\n\nColumn 0 is `# #`, column 1 is three spaces, column 2 is `###`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(*board)",
              rows: [
                ["#", " ", "#"],
                [" ", " ", " "],
                ["#", "#", "#"],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "row 1 of the transpose is column 1 of the board",
            },
          ],
        },
        {
          title: "Column 1: length 3, letters match",
          body:
            "Row 1 of the transpose is `\"   \"`. Splitting gives one slot of length 3 - exactly `len(word)`.\n\nCompare with `abc`: every slot cell is `' '`, which accepts `a`, `b`, `c`. The forward spelling matches, so return `True`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "transpose",
              rows: [
                ["#", " ", "#"],
                [" ", " ", " "],
                ["#", "#", "#"],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "array",
              label: "slot",
              chars: true,
              values: [" ", " ", " "],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "The slot matched, so the function returns immediately - no need to try `cba` or the vertical transpose.\n\nJoining rows costs O(m·n) memory, but each cell is inspected only a constant number of times.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "visited", "1,1": "visited", "2,1": "visited" },
            },
            { kind: "answer", label: "return", value: "true", sub: "slot \"   \" matches \"abc\"" },
          ],
        },
      ],
    },
    {
      id: "walk-slots-once",
      name: "Walk each slot once",
      tagline: "Start a slot only at its first cell and read it once - no join, no transpose copy.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "m, n = board size; L = len(word)",
        "for each cell (r, c):",
        "    if board[r][c] == '#': skip",
        "    if (r, c) starts a horizontal slot:",
        "        cells = maximal run of non-'#' cells to the right",
        "        if len(cells) == L and cells match word either way: return True",
        "    if (r, c) starts a vertical slot:",
        "        cells = maximal run of non-'#' cells downward",
        "        if len(cells) == L and cells match word either way: return True",
        "return False",
      ],
      code: `def place_word(board, word):
    m, n, L = len(board), len(board[0]), len(word)

    def read(r, c, dr, dc):
        cells = []
        while 0 <= r < m and 0 <= c < n and board[r][c] != "#":
            cells.append(board[r][c])
            r, c = r + dr, c + dc
        return cells

    def fits(cells):
        return len(cells) == L and any(
            all(ch in (w, " ") for ch, w in zip(cells, cand))
            for cand in (word, word[::-1]))

    for r in range(m):
        for c in range(n):
            if board[r][c] == "#":
                continue
            if (c == 0 or board[r][c - 1] == "#") and fits(read(r, c, 0, 1)):
                return True
            if (r == 0 or board[r - 1][c] == "#") and fits(read(r, c, 1, 0)):
                return True
    return False`,
      steps: [
        {
          title: "Only start at a slot's first cell",
          body:
            "A horizontal slot starts at `c = 0` or right after a `'#'`; a vertical slot starts at `r = 0` or right after a `'#'`. Starting anywhere else would re-read a slot already checked.\n\n`read` walks a slot once and `fits` compares it with `word` and its reverse, so every cell is read at most twice - no joined strings, no transpose.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              caption: "word = \"abc\", L = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "L", value: "3" },
              ],
            },
          ],
        },
        {
          title: "(0,0) is a block → skip",
          body:
            "The scan starts at the corner. `board[0][0] = '#'` can never be part of a slot, so `continue` jumps to the next cell immediately.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,0": "out" },
            },
            {
              kind: "vars",
              items: [{ name: "board[0][0]", value: "'#'", state: "muted" }],
            },
          ],
        },
        {
          title: "(0,1): horizontal slot of 1",
          body:
            "The cell to the left is `'#'`, so `(0,1)` starts a horizontal slot. Read right: `' '` then `'#'` stops the walk.\n\nLength 1 ≠ 3, so `fits` returns `False` before comparing any letters.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "active", "0,2": "out" },
              caption: "slot = [' ']",
            },
            {
              kind: "vars",
              items: [
                { name: "slot length", value: "1" },
                { name: "needed", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0,1): vertical slot of 3",
          body:
            "The same cell also starts a vertical slot because `r = 0`. Read downward: `' ', ' ', ' '`, then the bottom edge stops the walk.\n\nLength 3 equals `L`, so this slot is worth comparing letter by letter.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "compare", "1,1": "compare", "2,1": "compare" },
              caption: "slot = [' ', ' ', ' ']",
            },
            {
              kind: "vars",
              items: [
                { name: "slot length", value: "3" },
                { name: "needed", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Letters match → return true",
          body:
            "Compare the slot with `abc`: every cell is `' '`, which accepts `a`, `b`, `c`. The reversed spelling `cba` would match too - an empty cell accepts either.\n\n`fits` returns `True`, so the function returns `True`.",
          pseudoLine: 8,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why this is O(m·n)",
            text: "Each cell belongs to at most one horizontal slot and one vertical slot, and slots are only read from their first cell. Total work is linear in the board size.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "slot = [' ', ' ', ' ']",
            },
            {
              kind: "array",
              label: "slot",
              chars: true,
              values: [" ", " ", " "],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "vars",
              items: [{ name: "fits", value: "true", state: "found" }],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "The vertical check succeeded, so return `True` right away.\n\nEvery slot is read once, in place - O(m·n) time with O(1) extra space.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["#", " ", "#"],
                [" ", " ", "#"],
                ["#", " ", "#"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(m·n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
