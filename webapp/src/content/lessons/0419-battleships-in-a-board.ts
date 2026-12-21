import type { Lesson } from "../../lib/types";

export const battleshipsInABoard: Lesson = {
  question: 419,
  statement:
    "Given an `m × n` board where each cell is `'X'` (part of a battleship) or `'.'` (water), count the battleships. Ships are 1×k or k×1 rectangles - horizontal or vertical only - and no two ships touch, so every ship is a separate connected group of X cells.",
  example: {
    input: 'board = [["X",".",".","X"],[".",".",".","X"],[".",".",".","X"]]',
    output: "2",
    explanation: "One single-cell ship at (0,0) and one vertical 3-cell ship in column 3.",
  },
  tags: ["Array", "Matrix", "Depth-First Search"],
  approaches: [
    {
      id: "flood-fill",
      name: "Flood fill",
      tagline: "When an unvisited X appears, it is a new ship - flood its whole body and mark it seen.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "ships = 0",
        "seen = set()",
        "for each cell (r, c):",
        "    if board[r][c] == 'X' and (r, c) not in seen:",
        "        ships += 1",
        "        flood(r, c)",
        "return ships",
        "",
        "flood(r, c):                  # mark this whole ship",
        "    seen.add((r, c))",
        "    stack = [(r, c)]",
        "    while stack:",
        "        i, j = stack.pop()",
        "        for (x, y) in the 4 neighbors of (i, j):",
        "            if inside and board[x][y] == 'X' and (x, y) not in seen:",
        "                seen.add((x, y))",
        "                stack.append((x, y))",
      ],
      code: `def count_battleships(board):
    m, n = len(board), len(board[0])
    seen, ships = set(), 0

    def flood(r, c):
        seen.add((r, c))
        stack = [(r, c)]
        while stack:
            i, j = stack.pop()
            for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                if 0 <= x < m and 0 <= y < n and board[x][y] == 'X' and (x, y) not in seen:
                    seen.add((x, y))
                    stack.append((x, y))

    for r in range(m):
        for c in range(n):
            if board[r][c] == 'X' and (r, c) not in seen:
                ships += 1
                flood(r, c)
    return ships`,
      steps: [
        {
          title: "Scan the board for an X",
          body:
            "The outer loops walk the board row by row, and `seen` remembers cells that already belong to a counted ship.\n\nFirst cell `(0, 0)`: its value is `'X'` and it is not in `seen` yet.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing marked" },
            { kind: "vars", items: [{ name: "ships", value: "0" }] },
          ],
        },
        {
          title: "(0,0) starts ship 1",
          body:
            "Both parts of the condition are true, so this X opens a new ship: `ships = 0 + 1 = 1`. Then `flood(0, 0)` takes over to mark every cell of that ship.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "ships", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Flood (0,0): four neighbors checked",
          body:
            "`flood` marks `(0, 0)` seen, pops it, and inspects its neighbors: down `(1, 0)` and right `(0, 1)` are `'.'`; up and left are outside the board.\n\nNo neighbor is an unvisited X, so nothing is pushed - the stack empties and ship 1 is a single cell.",
          pseudoLine: 15,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "down (1,0)", value: "'.'", state: "muted" },
                { name: "up (-1,0)", value: "outside", state: "muted" },
                { name: "right (0,1)", value: "'.'", state: "muted" },
                { name: "left (0,-1)", value: "outside", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Scan on → X at (0,3)",
          body:
            "The scan continues over water. At `(0, 3)` the value is `'X'` and the cell is not in `seen` - a new ship candidate.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,1": "muted", "0,2": "muted", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "board[0][3]", value: "'X'" },
                { name: "in seen?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "(0,3) starts ship 2",
          body: "The check passes again: `ships = 1 + 1 = 2`, and `flood(0, 3)` is called.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,3": "found" },
            },
            { kind: "vars", items: [{ name: "ships", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Flood (0,3): down is X → push",
          body:
            "Neighbors of `(0, 3)`: up is outside (row 0), left `(0, 2) = '.'`, right `(0, 4)` is outside, but down `(1, 3) = 'X'` and unseen - so it is pushed on the stack.",
          pseudoLine: 15,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,3": "found", "0,2": "compare", "1,3": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left (0,2)", value: "'.'", state: "muted" },
                { name: "right (0,4)", value: "outside", state: "muted" },
                { name: "up (-1,3)", value: "outside", state: "muted" },
                { name: "down (1,3)", value: "'X'", state: "found" },
              ],
            },
            { kind: "stack", label: "flood stack", items: [{ value: "(1, 3)" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop (1,3): push (2,3)",
          body:
            "Pop `(1, 3)`. Its neighbors: up `(0, 3)` is already seen, left `(1, 2) = '.'`, down `(2, 3) = 'X'` unseen → push, right is outside.",
          pseudoLine: 13,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "found", "1,3": "found", "1,2": "compare", "2,3": "compare" },
            },
            { kind: "stack", label: "flood stack", items: [{ value: "(2, 3)" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop (2,3): nothing new",
          body:
            "Neighbors of `(2, 3)`: up `(1, 3)` is seen, left `(2, 2) = '.'`, down and right are outside. Nothing is pushed and the stack is empty - ship 2 is complete.",
          pseudoLine: 15,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "found", "1,3": "found", "2,3": "found", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "down (3,3)", value: "outside", state: "muted" },
                { name: "right (2,4)", value: "outside", state: "muted" },
              ],
            },
            { kind: "stack", label: "flood stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Return ships = 2",
          body: "Every X was visited by exactly one flood fill, so `ships = 2`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,3": "found", "1,3": "found", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "sink-in-place",
      name: "Sink each ship",
      tagline: "On the first X, count it and erase the whole ship, so later scans only ever see water.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "ships = 0",
        "for r in range(m):",
        "    for c in range(n):",
        "        if board[r][c] != 'X': continue",
        "        ships += 1",
        "        board[r][c] = '.'",
        "        cc = c + 1",
        "        while cc < n and board[r][cc] == 'X':",
        "            board[r][cc] = '.'; cc += 1",
        "        rr = r + 1",
        "        while rr < m and board[rr][c] == 'X':",
        "            board[rr][c] = '.'; rr += 1",
        "return ships",
      ],
      code: `def count_battleships(board):
    m, n = len(board), len(board[0])
    ships = 0
    for r in range(m):
        for c in range(n):
            if board[r][c] != 'X':
                continue
            ships += 1
            board[r][c] = '.'
            cc = c + 1
            while cc < n and board[r][cc] == 'X':
                board[r][cc] = '.'
                cc += 1
            rr = r + 1
            while rr < m and board[rr][c] == 'X':
                board[rr][c] = '.'
                rr += 1
    return ships`,
      steps: [
        {
          title: "First X at (0,0)",
          body:
            "The scan stops at the first non-water cell: `board[0][0] = 'X'`, so it is not skipped. `ships` is still 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "ships", value: "0" }] },
          ],
        },
        {
          title: "Count it: ships = 1",
          body:
            "Increment, then erase the cell: `ships = 0 + 1 = 1`, `board[0][0] = '.'`. The rest of the ship is connected to this cell, so erasing the whole body next keeps the count exact.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "out" },
            },
            { kind: "vars", items: [{ name: "ships", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right run: (0,1) is water",
          body: "`cc = 1`, and `board[0][1] = '.'`, so the horizontal while never runs.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "out", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "cc", value: "1" },
                { name: "board[0][1]", value: "'.'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Down run: (1,0) is water",
          body:
            "`rr = 1`, and `board[1][0] = '.'` - nothing to erase here either. The first ship was a single cell.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "out", "0,1": "muted", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "rr", value: "1" },
                { name: "board[1][0]", value: "'.'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Scan finds (0,3)",
          body: "The scan moves on through water and reaches `(0, 3)`, which is still `'X'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "out", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "board[0][3]", value: "'X'" },
                { name: "ships", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count it: ships = 2",
          body: "`ships = 1 + 1 = 2` and `board[0][3] = '.'`. The rest of this ship is erased next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "out" },
            },
            { kind: "vars", items: [{ name: "ships", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Right run: cc = 4 is outside",
          body:
            "`cc = 3 + 1 = 4`, and `n = 4`, so `cc < n` is already false - the right run is empty.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "cc", value: "4" },
                { name: "n", value: "4" },
                { name: "board[0][4]", value: "outside", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Down run erases (1,3) and (2,3)",
          body:
            "`rr = 1`: `board[1][3] = 'X'` → erase, `rr = 2`; `board[2][3] = 'X'` → erase, `rr = 3`; now `rr < m` is false → stop.\n\nColumn 3 is cleared.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              states: { "1,3": "out", "2,3": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "board[1][3]", value: "'X'" },
                { name: "board[2][3]", value: "'X'" },
                { name: "rr", value: "3 = m", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return ships = 2",
          body: "The rest of the board is water, so the scan ends with `ships = 2`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board (mutated)",
              rows: [
                [".", ".", ".", "."],
                [".", ".", ".", "."],
                [".", ".", ".", "."],
              ],
              caption: "every ship was erased exactly once",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "top-left-counting",
      name: "Count ship heads",
      tagline: "A ship is counted exactly once - at its top-left cell: an X with water above and to the left.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "ships = 0",
        "for r in range(m):",
        "    for c in range(n):",
        "        if board[r][c] != 'X': continue",
        "        if r > 0 and board[r-1][c] == 'X': continue",
        "        if c > 0 and board[r][c-1] == 'X': continue",
        "        ships += 1",
        "return ships",
      ],
      code: `def count_battleships(board):
    m, n = len(board), len(board[0])
    ships = 0
    for r in range(m):
        for c in range(n):
            if board[r][c] != 'X':
                continue
            if r > 0 and board[r - 1][c] == 'X':
                continue
            if c > 0 and board[r][c - 1] == 'X':
                continue
            ships += 1
    return ships`,
      steps: [
        {
          title: "Only ship heads get counted",
          body:
            "Every X belongs to exactly one ship, and every ship has exactly one top-left cell. So count the cells that are X with no X above them and no X to their left.\n\nStart the scan at `(0, 0)` with `ships = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "ships", value: "0" }] },
          ],
        },
        {
          title: "(0,0): check above and left",
          body:
            "`(0, 0)` is `'X'`. Check the two neighbors that matter: `r = 0`, so there is no row above; `c = 0`, so there is no column to the left.\n\nBoth checks are trivially clear.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "none (r = 0)", state: "muted" },
                { name: "left", value: "none (c = 0)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both clear → ships = 1",
          body: "Nothing above or to the left, so `(0, 0)` is the head of its ship: `ships = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "ships", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(0,3): above none, left is water",
          body:
            "Next X is `(0, 3)`. Above: `r = 0` → none. Left: `board[0][2] = '.'` → not X.\n\nBoth values are checked before deciding anything.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,2": "compare", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "above", value: "none (r = 0)", state: "muted" },
                { name: "left board[0][2]", value: "'.'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both clear → ships = 2",
          body: "So `(0, 3)` is also a head: `ships = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,3": "found" },
            },
            { kind: "vars", items: [{ name: "ships", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(1,3): X above → skip",
          body:
            "`(1, 3)` is X, but `board[0][3] = 'X'` - a ship cell sits directly above. This is the middle of a vertical ship, not its head; counting it would count the same ship twice.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "found", "1,3": "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "above board[0][3]", value: "'X'", state: "found" }],
            },
          ],
        },
        {
          title: "(2,3): X above → skip again",
          body:
            "Same story: `board[1][3] = 'X'`, so skip. The vertical ship is already represented by its head at `(0, 3)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,3": "found", "1,3": "visited", "2,3": "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "above board[1][3]", value: "'X'", state: "found" }],
            },
          ],
        },
        {
          title: "Return ships = 2",
          body:
            "All other cells are `'.'`, so the scan ends: two ships, each counted exactly once at its head.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", ".", ".", "X"],
                [".", ".", ".", "X"],
                [".", ".", ".", "X"],
              ],
              states: { "0,0": "found", "0,3": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m · n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
