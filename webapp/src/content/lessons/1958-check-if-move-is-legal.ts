import type { Lesson } from "../../lib/types";

// Official example 1 board (8 x 8).
const BOARD: string[][] = [
  [".", ".", ".", "B", ".", ".", ".", "."],
  [".", ".", ".", "W", ".", ".", ".", "."],
  [".", ".", ".", "W", ".", ".", ".", "."],
  [".", ".", ".", "W", ".", ".", ".", "."],
  ["W", "B", "B", ".", "W", "W", "W", "B"],
  [".", ".", ".", "B", ".", ".", ".", "."],
  [".", ".", ".", "B", ".", ".", ".", "."],
  [".", ".", ".", "W", ".", ".", ".", "."],
];

export const checkIfMoveIsLegal: Lesson = {
  question: 1958,
  statement:
    "You are given an `8 × 8` board where `.` is a free cell, `W` a white piece and `B` a black piece. Playing `color` at the free cell `(rMove, cMove)` is legal if that cell becomes an endpoint of a good line: a horizontal, vertical or diagonal line of at least three cells whose two endpoints have the same color, whose middle cells are all the opposite color, and with no free cell in between.",
  example: {
    input:
      'board = [[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],["W","B","B",".","W","W","W","B"],[".",".",".","B",".",".",".","."],[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."]], rMove = 4, cMove = 3, color = "B"',
    output: "true",
    explanation:
      "Playing B at (4, 3) completes B W W W B to the right and B W W W B upward - two good lines.",
  },
  tags: ["Array", "Matrix", "Enumeration"],
  approaches: [
    {
      id: "collect-lines",
      name: "Collect every line",
      tagline: "Read each of the 8 directions literally: gather the whole line, then check the definition.",
      time: "O(8 · 8) = O(1)",
      space: "O(8) = O(1)",
      pseudocode: [
        "for (dr, dc) in DIRECTIONS:            # 8 directions",
        "    line = []",
        "    r, c = rMove + dr, cMove + dc",
        "    while in bounds and board[r][c] != '.':",
        "        line.append(board[r][c])",
        "        r, c = r + dr, c + dc",
        "    if len(line) >= 2 and line[-1] == color and all(v == other for v in line[:-1]):",
        "        return True",
        "return False",
      ],
      code: `def check_move(board, r_move, c_move, color):
    other = "W" if color == "B" else "B"
    for dr, dc in DIRECTIONS:
        line = []
        r, c = r_move + dr, c_move + dc
        while 0 <= r < 8 and 0 <= c < 8 and board[r][c] != ".":
            line.append(board[r][c])
            r, c = r + dr, c + dc
        if len(line) >= 2 and line[-1] == color and all(v == other for v in line[:-1]):
            return True
    return False`,
      steps: [
        {
          title: "Place the move, scan 8 directions",
          body:
            "The move is at `(4, 3)`, a free cell, and we play `'B'` - so `other` is `'W'`. A good line needs three or more cells: our new piece at one end, a run of `'W'` middle cells, and a `'B'` at the far end, with no `'.'` in between.\n\nThe outer loop tries every direction; each direction gets its own fresh `line` list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active" },
              caption: "(4, 3) is the move - row 4, column 3",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "B" },
                { name: "other", value: "W" },
              ],
            },
          ],
        },
        {
          title: "Left: collect B, B, W",
          body:
            "Direction `(0, -1)` is left. Step to `(4, 2)` and append while the cell is inside the board and not free: `'B'`, `'B'`, `'W'`, then `c = -1` leaves the board.\n\nThe collected line is `['B', 'B', 'W']`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,2": "compare", "4,1": "compare", "4,0": "compare" },
              caption: "walking left from the move",
            },
            {
              kind: "array",
              label: "line",
              values: ["B", "B", "W"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare" },
              caption: "collected left of the move",
            },
          ],
        },
        {
          title: "Validate [B, B, W]",
          body:
            "Check the definition on `['B', 'B', 'W']`. The length is fine - 3 collected cells plus the placed piece is 4 - but the far endpoint must be our color: `line[-1]` is `'W'`, not `'B'`.\n\nThe middle cells `'B', 'B'` are not `'W'` either, so this line fails twice over. Reject and move on.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "line",
              values: ["B", "B", "W"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "out" },
              caption: "far endpoint W is not B",
            },
            {
              kind: "vars",
              items: [
                { name: "len(line)", value: "3" },
                { name: "line[-1]", value: "W", state: "muted" },
                { name: "color", value: "B" },
                { name: "endpoint ok?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right: collect W, W, W, B",
          body:
            "Direction `(0, 1)` is right. From `(4, 4)` the walk collects `'W'`, `'W'`, `'W'`, `'B'` and stops at the board edge.\n\nThis line ends with our color - promising.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare", "4,5": "compare", "4,6": "compare", "4,7": "compare" },
              caption: "walking right from the move",
            },
            {
              kind: "array",
              label: "line",
              values: ["W", "W", "W", "B"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
          ],
        },
        {
          title: "Validate [W, W, W, B]",
          body:
            "All three checks pass: at least 2 collected cells (3+ with the move), `line[-1]` is `'B'` = `color`, and every middle cell is `'W'` = `other`.\n\nThat is exactly a good line, with the new piece as one endpoint.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "line",
              values: ["W", "W", "W", "B"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "found" },
              caption: "endpoints B ... B, middles all W",
            },
            {
              kind: "vars",
              items: [
                { name: "len(line) >= 2", value: "yes", state: "found" },
                { name: "line[-1] == color", value: "B == B", state: "found" },
                { name: "middles all W", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The right direction produced a good line, so the move is legal - return `True` right away. The remaining directions are never tested.\n\nIf all 8 directions failed, the loop would end and the function would return `False`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "found", "4,4": "compare", "4,5": "compare", "4,6": "compare", "4,7": "found" },
              caption: "good line: B W W W B",
            },
            { kind: "answer", label: "return", value: "True", sub: "direction (0, 1) gave a good line" },
          ],
        },
      ],
    },
    {
      id: "walk-early-exit",
      name: "Walk with early exit",
      tagline: "Walk outward from the move and stop the moment the line cannot be good.",
      time: "O(8 · 8) = O(1)",
      space: "O(1)",
      pseudocode: [
        "for (dr, dc) in DIRECTIONS:",
        "    r, c = rMove + dr, cMove + dc",
        "    length = 1                          # the placed piece",
        "    while in bounds and board[r][c] != '.':",
        "        length += 1",
        "        if board[r][c] == color:",
        "            if length >= 3: return True",
        "            break",
        "        r, c = r + dr, c + dc",
        "return False",
      ],
      code: `def check_move(board, r_move, c_move, color):
    for dr, dc in DIRECTIONS:
        r, c = r_move + dr, c_move + dc
        length = 1
        while 0 <= r < 8 and 0 <= c < 8 and board[r][c] != ".":
            length += 1
            if board[r][c] == color:
                if length >= 3:
                    return True
                break
            r, c = r + dr, c + dc
    return False`,
      steps: [
        {
          title: "One walk per direction",
          body:
            "Instead of building the whole line, walk outward and decide as you go. `length` counts the cells of the line including the piece being placed, so it starts at 1.\n\nFirst direction `(0, -1)`: the neighbour is `(4, 2)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active" },
              caption: "move at (4, 3), trying left first",
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "(0, -1)" },
                { name: "length", value: "1" },
                { name: "color", value: "B" },
              ],
            },
          ],
        },
        {
          title: "Left neighbour: length 2",
          body:
            "The cell `(4, 2)` is not free, so the loop enters and `length += 1` makes it 2. No list is built - just a counter.\n\nNow the code asks whether this cell is our color.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,2": "compare" },
            },
            { kind: "calc", label: "length", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Our color at length 2 → break",
          body:
            "`board[4][2]` is `'B'` - the color we are playing. But a good line needs 3+ cells, and `length` is only 2, so `length >= 3` is false and this direction is abandoned with `break`.\n\nA same-colored cell this close can never be a good line: the middle cells must be the opposite color.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,2": "out" },
              caption: "B blocks the line to the left",
            },
            {
              kind: "calc",
              label: "length >= 3",
              left: "2",
              op: "≥",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "a good line needs at least 3 cells",
            },
          ],
        },
        {
          title: "Next direction: right",
          body:
            "Move to `(4, 4)` and reset `length = 1` - every direction starts a fresh line.\n\nThis time the neighbour is `'W'`, the opposite color.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "(0, 1)" },
                { name: "length", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Three W middles: length 4",
          body:
            "Each `'W'` is not our color, so the loop simply advances: `length` becomes 2, 3, 4 at `(4, 4)`, `(4, 5)`, `(4, 6)`. They are perfect middle cells.\n\nNothing is rejected - keep walking.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare", "4,5": "compare", "4,6": "compare" },
            },
            { kind: "calc", label: "length after 3 middles", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "B at the end: length 5 ≥ 3",
          body:
            "The next cell `(4, 7)` is `'B'`. `length` becomes 5, `board[r][c] == color` is true, and now `5 >= 3` passes - return `True`.\n\nThe line is `B W W W B`: 5 cells, same-colored endpoints, opposite middles.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare", "4,5": "compare", "4,6": "compare", "4,7": "found" },
            },
            {
              kind: "calc",
              label: "length",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "5 ≥ 3 → good line",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "One direction was enough - the answer is `True`.\n\nEach direction walks at most 8 cells, so the whole check is constant time on a fixed 8×8 board.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "good line to the right, length 5" },
          ],
        },
      ],
    },
    {
      id: "neighbour-first",
      name: "Neighbour-first scan",
      tagline: "Only walk where the first cell is the opposite color - every other direction is dead on arrival.",
      time: "O(8 · 8) = O(1)",
      space: "O(1)",
      pseudocode: [
        "for (dr, dc) in DIRECTIONS:",
        "    r, c = rMove + dr, cMove + dc",
        "    if out of bounds or board[r][c] != other:",
        "        continue                    # no good line can start here",
        "    r, c = r + dr, c + dc",
        "    while in bounds and board[r][c] == other:",
        "        r, c = r + dr, c + dc",
        "    if in bounds and board[r][c] == color:",
        "        return True",
        "return False",
      ],
      code: `def check_move(board, r_move, c_move, color):
    other = "W" if color == "B" else "B"
    for dr, dc in DIRECTIONS:
        r, c = r_move + dr, c_move + dc
        if not (0 <= r < 8 and 0 <= c < 8) or board[r][c] != other:
            continue
        r, c = r + dr, c + dc
        while 0 <= r < 8 and 0 <= c < 8 and board[r][c] == other:
            r, c = r + dr, c + dc
        if 0 <= r < 8 and 0 <= c < 8 and board[r][c] == color:
            return True
    return False`,
      steps: [
        {
          title: "Only promising directions",
          body:
            "A good line's first cell after the move must be the opposite color - it is a middle cell. So check that neighbour before walking: if it is out of bounds, free, or our own color, `continue` to the next direction.\n\n`other` is the color we are not playing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "B" },
                { name: "other", value: "W" },
              ],
            },
          ],
        },
        {
          title: "Left neighbour is B → skip",
          body:
            "`board[4][2]` is `'B'`, but we need `'W'` to start a line. No good line can go left, so `continue` jumps to the next direction without walking at all.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,2": "out" },
              caption: "B is not the opposite color - skip",
            },
            {
              kind: "vars",
              items: [
                { name: "board[4][2]", value: "B" },
                { name: "needs", value: "W" },
                { name: "walk?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right neighbour is W → walk",
          body:
            "`board[4][4]` is `'W'` = `other`, so a line may start here. Step one cell further and get ready to skip the run of `'W'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare" },
              caption: "W can be a middle cell - start walking",
            },
          ],
        },
        {
          title: "Skip the run of W",
          body:
            "`(4, 5)` and `(4, 6)` are also `'W'`, so the `while` keeps stepping. It stops at `(4, 7)` because that cell is not `'W'`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare", "4,5": "compare", "4,6": "compare" },
            },
          ],
        },
        {
          title: "The run ends on B → good line",
          body:
            "`board[4][7]` is `'B'` = our color, and we walked over at least one `'W'`. The line is `B W W W B` - legal.\n\nNote the two checks the walk enforces: it never steps over a free cell or past the edge, and the far end must be exactly our color.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: BOARD,
              states: { "4,3": "active", "4,4": "compare", "4,5": "compare", "4,6": "compare", "4,7": "found" },
            },
            {
              kind: "array",
              label: "the line",
              values: ["B", "W", "W", "W", "B"],
              chars: true,
              states: { 0: "found", 1: "compare", 2: "compare", 3: "compare", 4: "found" },
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Return `True` as soon as one direction qualifies. If none did, the final `return False` would answer instead.\n\nThis version does the least work: it only ever walks in directions that can still produce a good line.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "direction (0, 1) passed both checks" },
          ],
        },
      ],
    },
  ],
};
