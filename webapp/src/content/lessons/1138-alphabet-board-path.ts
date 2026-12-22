import type { Lesson } from "../../lib/types";

const BOARD: string[][] = [
  ["a", "b", "c", "d", "e"],
  ["f", "g", "h", "i", "j"],
  ["k", "l", "m", "n", "o"],
  ["p", "q", "r", "s", "t"],
  ["u", "v", "w", "x", "y"],
  ["z"],
];

const TARGET = ["l", "e", "e", "t"];

export const alphabetBoardPath: Lesson = {
  question: 1138,
  statement:
    "We start at `'a'` on the alphabet board `abcde / fghij / klmno / pqrst / uvwxy / z` - note that the last row holds only `z`. For each character of `target`, in order, return the moves (`U`, `D`, `L`, `R`) that walk to it, followed by `!`. Stepping off the board is not allowed, and any shortest valid path is accepted.",
  example: {
    input: 'target = "leet"',
    output: '"DDR!UURRR!!DDD!"',
    explanation:
      "Down, down, right reaches 'l'; up, up, right, right, right reaches 'e'; the second 'e' needs no moves; three downs reach 't'. Every arrival is closed with '!'.",
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "walk-the-board",
      name: "Walk the board",
      tagline: "Move one cell at a time, and only step down when the cell below actually exists.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'board = 5 letters per row, "z" alone in the last row',
        "pos = {ch: (r, c)} for every cell",
        'r = c = 0; result = ""',
        "for ch in target:",
        "    tr, tc = pos[ch]",
        "    while (r, c) != (tr, tc):",
        "        if r < tr and the cell below exists: move D",
        "        elif r > tr: move U",
        "        elif c > tc: move L",
        "        else: move R",
        '    result += "!"',
        "return result",
      ],
      code: `BOARD = ["abcde", "fghij", "klmno", "pqrst", "uvwxy", "z"]

def alphabet_board_path(target):
    pos = {ch: (r, c) for r, row in enumerate(BOARD) for c, ch in enumerate(row)}
    r = c = 0
    result = ""
    for ch in target:
        tr, tc = pos[ch]
        while (r, c) != (tr, tc):
            if r < tr and c < len(BOARD[r + 1]):
                r, move = r + 1, "D"
            elif r > tr:
                r, move = r - 1, "U"
            elif c > tc:
                c, move = c - 1, "L"
            else:
                c, move = c + 1, "R"
            result += move
        result += "!"
    return result`,
      steps: [
        {
          title: "A board with a ragged last row",
          body:
            "The board is six rows of five letters - except the last row, which holds only `z`. So `(5, 0)` is the only cell in row 5: there is no `(5, 1)`.\n\nWe start at `'a' = (0, 0)`, look up each target letter in `pos`, and collect moves in `result`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,0": "active" },
              caption: "start at a = (0, 0) · row 5 is z alone",
            },
            {
              kind: "array",
              label: "target",
              values: TARGET,
              chars: true,
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "(0, 0)" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Chase 'l': down, down",
          body:
            "`l` is at `(2, 1)`. Before moving down the loop asks two questions: is `r < tr`, and does the cell below exist? `0 < 2` yes, and `c = 0 < len(board[1]) = 5` yes - so `D` to `(1, 0)`. The same check passes again: `D` to `(2, 0)`.\n\nOne move per iteration: `result = \"DD\"`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
              caption: "down column 0 - each step re-checks the row below",
            },
            { kind: "vars", items: [{ name: "pos", value: "(2, 0)" }, { name: "result", value: '"DD"' }] },
          ],
        },
        {
          title: "Right to 'l'",
          body:
            "`r` now equals `tr`, so the first branch is skipped; `c < tc`, so the final `else` moves right: `c = 1`. Position `(2, 1)` - we are standing on `l`.\n\n`result = \"DDR\"`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "pos", value: "(2, 1)" }, { name: "result", value: '"DDR"' }] },
          ],
        },
        {
          title: "Every arrival ends with '!'",
          body:
            "The while condition `(r, c) != (tr, tc)` is now false, so we append `!` and move on to the next character of `target`.\n\n`result = \"DDR!\"`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,1": "found" } },
            {
              kind: "array",
              label: "target",
              values: TARGET,
              chars: true,
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "vars", items: [{ name: "result", value: '"DDR!"' }] },
          ],
        },
        {
          title: "From 'l' to 'e': climb up",
          body:
            "`e` is at `(0, 4)`. This time `r > tr`, so the second branch fires twice: `U` to `(1, 1)`, `U` to `(0, 1)`.\n\n`result = \"DDR!UU\"`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "2,1": "muted", "1,1": "visited", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "pos", value: "(0, 1)" }, { name: "result", value: '"DDR!UU"' }] },
          ],
        },
        {
          title: "Then three steps right",
          body:
            "The row matches now, so the loop walks right to `(0, 2)`, `(0, 3)`, `(0, 4)` - three `R`s - and appends `!`.\n\n`result = \"DDR!UURRR!\"`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: '"DDR!UURRR!"' }] },
          ],
        },
        {
          title: "Second 'e': already there",
          body:
            "The next character is `e` again, and we are standing on it. The while loop never runs - the only work is appending `!`.\n\n`result = \"DDR!UURRR!!\"`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "0,4": "found" } },
            {
              kind: "array",
              label: "target",
              values: TARGET,
              chars: true,
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "vars", items: [{ name: "result", value: '"DDR!UURRR!!"' }] },
          ],
        },
        {
          title: "To 't': three more downs",
          body:
            "`t` is at `(3, 4)`. Each `D` re-checks the cell below: `4 < len(board[r + 1])` stays true for rows 1, 2 and 3. Three moves, then `!`.\n\n`result = \"DDR!UURRR!!DDD!\"`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,4": "muted", "1,4": "visited", "2,4": "visited", "3,4": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: '"DDR!UURRR!!DDD!"' }] },
          ],
        },
        {
          title: "Return the path",
          body:
            "All four characters are done, so we return `\"DDR!UURRR!!DDD!\"`.\n\nThe walk is correct, but it re-checks the board on every single move. The next approaches build whole runs of moves at once.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: '"DDR!UURRR!!DDD!"', sub: "11 moves + 4 arrivals" }],
        },
      ],
    },
    {
      id: "vertical-first-z-last",
      name: "Vertical first, z handled",
      tagline: "Batch each run of moves with string multiplication - and special-case the one ragged row.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "r = c = 0; result = []",
        "for ch in target:",
        '    tr, tc = divmod(ord(ch) - ord("a"), 5)',
        "    if tr == 5:                # z: last row has a single cell",
        '        result.append("L" * (c - tc))',
        '        result.append("D" * (tr - r))',
        "    else:                      # elsewhere: vertical, then horizontal",
        '        result.append("U" * (r - tr))',
        '        result.append("D" * (tr - r))',
        '        result.append("L" * (c - tc) if tc < c else "R" * (tc - c))',
        '    result.append("!")',
        "    r, c = tr, tc",
        'return "".join(result)',
      ],
      code: `def alphabet_board_path(target):
    r = c = 0
    result = []
    for ch in target:
        tr, tc = divmod(ord(ch) - ord("a"), 5)
        if tr == 5:                  # z: the last row has one cell
            result.append("L" * (c - tc))
            result.append("D" * (tr - r))
        else:                        # elsewhere: vertical, then horizontal
            result.append("U" * (r - tr))
            result.append("D" * (tr - r))
            if tc < c:
                result.append("L" * (c - tc))
            else:
                result.append("R" * (tc - c))
        result.append("!")
        r, c = tr, tc
    return "".join(result)`,
      steps: [
        {
          title: "Decode a letter to coordinates",
          body:
            "`l` is the 12th letter, index 11. The board is 5 wide, so `divmod(11, 5) = (2, 1)`: row 2, column 1. That formula replaces the whole board dictionary.\n\n`z` is index 25: `divmod(25, 5) = (5, 0)` - the only cell in row 5, which is exactly why it needs care.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "row = 11 // 5", left: "11", op: "//", right: "5", result: "2" },
            { kind: "calc", label: "col = 11 % 5", left: "11", op: "%", right: "5", result: "1" },
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,1": "compare" }, caption: "l = (2, 1)" },
          ],
        },
        {
          title: "'l': two downs",
          body:
            "For a non-`z` target the vertical part goes first: `U * (r - tr)` is `U * -2`, which is the empty string, and `D * (tr - r)` is `D * 2`.\n\n`\"DD\"`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "0,0": "active", "2,1": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "U", value: "0" },
                { name: "D", value: "2" },
                { name: "result", value: '"DD"' },
              ],
            },
          ],
        },
        {
          title: "Right to 'l', then '!'",
          body:
            "Horizontal last: `tc > c`, so `R * 1`. Then `!` is appended.\n\n`result = \"DDR!\"` - the same path the walk approach took.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,1": "found" } },
            {
              kind: "vars",
              items: [
                { name: "R", value: "1" },
                { name: "result", value: '"DDR!"' },
              ],
            },
          ],
        },
        {
          title: "From 'l' to 'e': two ups",
          body:
            "Now `r > tr`: `U * 2` and `D * 0`.\n\n`result = \"DDR!UU\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "2,1": "muted", "0,1": "active" } },
            {
              kind: "vars",
              items: [
                { name: "U", value: "2" },
                { name: "D", value: "0" },
                { name: "result", value: '"DDR!UU"' },
              ],
            },
          ],
        },
        {
          title: "Three rights to 'e'",
          body:
            "`tc > c` by 3, so `R * 3`, then `!`.\n\n`result = \"DDR!UURRR!\"`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "R", value: "3" },
                { name: "result", value: '"DDR!UURRR!"' },
              ],
            },
          ],
        },
        {
          title: "Second 'e': nothing to move",
          body:
            "`tr == r` and `tc == c`, so every count is 0 and only `!` is appended.\n\n`result = \"DDR!UURRR!!\"`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "0,4": "found" } },
            {
              kind: "vars",
              items: [
                { name: "U", value: "0" },
                { name: "D", value: "0" },
                { name: "R", value: "0" },
                { name: "result", value: '"DDR!UURRR!!"' },
              ],
            },
          ],
        },
        {
          title: "'t': three downs",
          body:
            "`t = (3, 4)`: `D * 3`, `R * 0`, then `!`.\n\n`result = \"DDR!UURRR!!DDD!\"`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,4": "muted", "1,4": "visited", "2,4": "visited", "3,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "D", value: "3" },
                { name: "result", value: '"DDR!UURRR!!DDD!"' },
              ],
            },
          ],
        },
        {
          title: "The z corner: left before down",
          body:
            "This approach works for `leet`, but it would break at `z` if we always went vertical first: from `t = (3, 4)`, down would walk to `(4, 4)` and then try `(5, 4)` - a cell that does not exist.\n\nSo for `z` we flip the order: `L * 4` first (back to column 0), then `D * 2` - `\"LLLLDD!\"`. Leaving `z`, the else branch emits `U` first, which is safe as well.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: {
                "3,4": "active",
                "3,3": "visited",
                "3,2": "visited",
                "3,1": "visited",
                "3,0": "visited",
                "4,0": "visited",
                "5,0": "found",
              },
              caption: "left along row 3, then down column 0",
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "4" },
                { name: "D", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return the path",
          body:
            "`\"DDR!UURRR!!DDD!\"` - the same output as the walk, but each run of moves is one string multiplication instead of a loop.\n\nThe special case works, yet it is a special case. The last approach finds an order that needs none.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: '"DDR!UURRR!!DDD!"', sub: "same as the walk" }],
        },
      ],
    },
    {
      id: "fixed-order-ulrd",
      name: "One fixed order: U, L, R, D",
      tagline: "Always emit up, left, right, down - in that order the ragged corner can never be stepped on.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "r = c = 0; result = []",
        "for ch in target:",
        '    tr, tc = divmod(ord(ch) - ord("a"), 5)',
        '    result.append("U" * max(r - tr, 0))',
        '    result.append("L" * max(c - tc, 0))',
        '    result.append("R" * max(tc - c, 0))',
        '    result.append("D" * max(tr - r, 0))',
        '    result.append("!")',
        "    r, c = tr, tc",
        'return "".join(result)',
      ],
      code: `def alphabet_board_path(target):
    r = c = 0
    result = []
    for ch in target:
        tr, tc = divmod(ord(ch) - ord("a"), 5)
        result.append("U" * max(r - tr, 0))
        result.append("L" * max(c - tc, 0))
        result.append("R" * max(tc - c, 0))
        result.append("D" * max(tr - r, 0))
        result.append("!")
        r, c = tr, tc
    return "".join(result)`,
      steps: [
        {
          title: "One order for every move",
          body:
            "Instead of choosing the axis per target, always emit the same four blocks: `U`, then `L`, then `R`, then `D`. Each count is `max(delta, 0)`, so impossible directions contribute the empty string.\n\nThe surprising part: this fixed order can never walk off the board.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "pos", value: "(0, 0)" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "'l': count the moves",
          body:
            "To `l = (2, 1)` from `(0, 0)`: `U = max(0 - 2, 0) = 0`, `L = max(0 - 1, 0) = 0`, `R = max(1 - 0, 0) = 1`, `D = max(2 - 0, 0) = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,0": "active", "0,1": "compare", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "U", value: "0" },
                { name: "L", value: "0" },
                { name: "R", value: "1" },
                { name: "D", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Emit R, then D",
          body:
            "The blocks are appended in order: `R` (line 8) reaches `(0, 1)`, `D` twice (line 9) reaches `(2, 1)`, then `!`.\n\n`result = \"RDD!\"` - three moves, the same count as the walk's `DDR!`, just ordered differently.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,0": "muted", "0,1": "visited", "1,1": "visited", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: '"RDD!"' }] },
          ],
        },
        {
          title: "'e': up, up, right, right, right",
          body:
            "`e = (0, 4)` from `(2, 1)`: `U = 2`, `L = 0`, `R = 3`, `D = 0`. `U` is emitted first, then `R`.\n\n`result = \"RDD!UURRR!\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: {
                "2,1": "muted",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "U", value: "2" },
                { name: "R", value: "3" },
                { name: "result", value: '"RDD!UURRR!"' },
              ],
            },
          ],
        },
        {
          title: "Second 'e': four zeros",
          body:
            "Already there: every `max(delta, 0)` is 0, so only `!` is emitted.\n\n`result = \"RDD!UURRR!!\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "board", rows: BOARD, states: { "0,4": "found" } },
            {
              kind: "vars",
              items: [
                { name: "U", value: "0" },
                { name: "L", value: "0" },
                { name: "R", value: "0" },
                { name: "D", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'t': three downs",
          body:
            "`t = (3, 4)` from `(0, 4)`: only `D = 3`. Then `!`.\n\n`result = \"RDD!UURRR!!DDD!\"`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "0,4": "muted", "1,4": "visited", "2,4": "visited", "3,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "D", value: "3" },
                { name: "result", value: '"RDD!UURRR!!DDD!"' },
              ],
            },
          ],
        },
        {
          title: "Why the order is safe: the z corner",
          body:
            "The only missing cells are in row 5, right of `z`. Two rules keep us away from them: `D` comes **last**, so all `L` moves are finished before we ever step down - we can only enter row 5 at the target column, and only `z` lives there. And `U` comes **first**, so from `z` we climb out before moving right.\n\nFrom `y = (4, 4)` to `z`: `L * 4` then `D * 1` = `\"LLLLD!\"`. Reversed, `z` to `y`: `U * 1` then `R * 4` = `\"URRRR!\"`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: {
                "4,4": "active",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "4,0": "visited",
                "5,0": "found",
              },
              caption: "left first, down last",
            },
            { kind: "vars", items: [{ name: "L", value: "4" }, { name: "D", value: "1" }] },
          ],
        },
        {
          title: "Return the path",
          body:
            "`\"RDD!UURRR!!DDD!\"` - a different but equally short path than the example's `\"DDR!UURRR!!DDD!\"`; the judge accepts any valid shortest path.\n\nOne pass over `target` with O(1) work per character: `O(n)` time, `O(1)` extra space beyond the output.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"RDD!UURRR!!DDD!"', sub: "11 moves + 4 '!' · O(n)" }],
        },
      ],
    },
  ],
};
