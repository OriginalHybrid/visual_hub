import type { Lesson } from "../../lib/types";

export const whereWillTheBallFall: Lesson = {
  question: 1706,
  statement:
    "You are given an `m × n` grid of boards. A cell `1` is a board slanting right (`\\`) and `-1` slants left (`/`). A ball is dropped above each column and falls row by row; a board redirects it one column, but it gets stuck if it hits a side wall or a V-shaped pair of boards. Return an array where `answer[c]` is the column the ball dropped at `c` exits at the bottom, or `-1` if it gets stuck.",
  example: {
    input:
      "grid = [[1,1,1,-1,-1],[1,1,1,-1,-1],[-1,-1,-1,1,1],[1,1,1,1,-1],[-1,-1,-1,-1,-1]]",
    output: "[1,-1,-1,-1,-1]",
    explanation:
      "Only the ball in column 0 survives: rows 0-1 bounce it right, row 2 left, row 3 right and row 4 left, so it exits at column 1. Every other ball hits a V-shaped pair.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive drop",
      tagline: "Follow one ball down the grid; the boards themselves decide when it is trapped.",
      time: "O(m · n)",
      space: "O(m)",
      pseudocode: [
        "drop(r, c):",
        "    if r == m: return c",
        "    nc = c + grid[r][c]",
        "    if nc < 0 or nc == n: return -1",
        "    if grid[r][nc] != grid[r][c]: return -1",
        "    return drop(r + 1, nc)",
        "answer = [drop(0, c) for c in range(n)]",
      ],
      code: `def find_ball(grid):
    m, n = len(grid), len(grid[0])

    def drop(r, c):
        if r == m:
            return c
        nc = c + grid[r][c]
        if nc < 0 or nc == n:
            return -1
        if grid[r][nc] != grid[r][c]:
            return -1
        return drop(r + 1, nc)

    return [drop(0, c) for c in range(n)]`,
      steps: [
        {
          title: "One ball per column",
          body:
            "Drop a ball above every column and let it fall. `drop(r, c)` answers: starting at row `r`, column `c`, where does the ball leave the grid? A ball below the last row (`r == m`) has already escaped at column `c`.\n\nWe follow the ball from column 0 first.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "active" },
              caption: "1 = slants right · -1 = slants left",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drop(0, 0)", args: "r = 0 · c = 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Row 0 · nc = 0 + 1 = 1",
          body:
            "At `(0,0)` the board is `1`, slanting right. The ball tries to move to column `c + grid[r][c] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "next column", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drop(0, 0)", args: "r = 0 · c = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Row 0 · neighbor also points right → move",
          body:
            "A ball only passes if the neighbour slants the same way: `grid[0][1] = 1` equals `grid[0][0] = 1`. So it descends to `drop(1, 1)`.\n\nIf they differed we would have a V-shaped pair and the ball would stick.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drop(1, 1)", args: "r = 1 · c = 1", state: "active" },
                { name: "drop(0, 0)", args: "waiting on the return", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Row 1 · nc = 1 + 1 = 2",
          body: "At `(1,1)` the board points right again: `nc = 1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,1": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "next column", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drop(1, 1)", args: "r = 1 · c = 1", state: "active" }],
            },
          ],
        },
        {
          title: "Row 1 · 1 = 1 → drop(2, 2)",
          body: "`grid[1][2] = 1` matches `grid[1][1] = 1`, so the ball continues to row 2.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,1": "visited", "1,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drop(2, 2)", args: "r = 2 · c = 2", state: "active" },
                { name: "drop(1, 1)", args: "waiting on the return", state: "waiting" },
                { name: "drop(0, 0)", args: "waiting on the return", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Row 2 · a left board: nc = 2 + (−1) = 1",
          body:
            "Row 2 is all `-1`, slanting left. Now `nc = 2 + (-1) = 1` - the ball moves left instead.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "2,2": "active", "2,1": "compare" },
            },
            { kind: "calc", label: "next column", left: "2", op: "+", right: "−1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drop(2, 2)", args: "r = 2 · c = 2", state: "active" }],
            },
          ],
        },
        {
          title: "Row 2 · −1 = −1 → drop(3, 1)",
          body: "`grid[2][1] = -1` matches `grid[2][2] = -1`, so the ball descends to `(3,1)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "2,2": "visited", "2,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drop(3, 1)", args: "r = 3 · c = 1", state: "active" },
                { name: "drop(2, 2)", args: "waiting on the return", state: "waiting" },
                { name: "drop(1, 1)", args: "waiting on the return", state: "waiting" },
                { name: "drop(0, 0)", args: "waiting on the return", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Rows 3-4 · then out the bottom",
          body:
            "Row 3 sends the ball right (1 → 2) and row 4 sends it left (2 → 1). At row 5 the base case fires: `r == m` returns column 1.\n\nThis ball exits at column 1.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: {
                "3,1": "visited",
                "3,2": "visited",
                "4,2": "visited",
                "4,1": "found",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "drop(5, 1)", args: "r = m → return 1", state: "returning" },
                { name: "drop(4, 2)", args: "waiting on the return", state: "waiting" },
                { name: "drop(3, 1)", args: "waiting on the return", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Ball 1 · V-shape at row 1 → −1",
          body:
            "Column 1's ball passes row 0 (1 → 2). At row 1, `nc = 3`, but `grid[1][3] = -1` while `grid[1][2] = 1` - the two boards form a V, so the ball is trapped and returns `-1`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,1": "visited", "0,2": "visited", "1,2": "active", "1,3": "out" },
            },
            { kind: "calc", label: "neighbor check", left: "−1", op: "≠", right: "1", result: "stuck" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "drop(1, 2)", args: "returns -1", state: "returning" }],
            },
          ],
        },
        {
          title: "Answer: [1, −1, −1, −1, −1]",
          body:
            "Balls 2 and 3 also hit V-shapes on row 0, and ball 4 sticks on row 1. Only column 0 makes it through, exiting at column 1.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "found" },
              caption: "only column 0 has a clear path",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, -1, -1, -1, -1]",
              sub: "one exit column per starting column",
            },
          ],
        },
      ],
    },
    {
      id: "simulate-each-ball",
      name: "Simulate each ball",
      tagline: "Same walk with a loop and one column variable per ball - no call stack.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "answer = []",
        "for c in range(n):",
        "    col = c",
        "    for r in range(m):",
        "        nxt = col + grid[r][col]",
        "        if nxt is outside or grid[r][nxt] != grid[r][col]:",
        "            col = -1; break",
        "        col = nxt",
        "    answer.append(col)",
        "return answer",
      ],
      code: `def find_ball(grid):
    m, n = len(grid), len(grid[0])
    answer = []
    for c in range(n):
        col = c
        for r in range(m):
            nxt = col + grid[r][col]
            if nxt < 0 or nxt == n or grid[r][nxt] != grid[r][col]:
                col = -1
                break
            col = nxt
        answer.append(col)
    return answer`,
      steps: [
        {
          title: "Each ball gets its own column variable",
          body:
            "No recursion: keep `col` for the ball's current column and walk the rows with an index. A `break` ends a ball early when it gets stuck.\n\nStart with ball 0 at column 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "0" },
                { name: "col", value: "0" },
                { name: "answer", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Row 0 · nxt = 0 + 1 = 1",
          body:
            "`grid[0][0] = 1`, so the candidate next column is `nxt = col + grid[0][col] = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "next column", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Row 0 · passes → col = 1",
          body: "`nxt = 1` is inside the grid and `grid[0][1] = 1` matches - so commit: `col = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "col", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1 · nxt = 1 + 1 = 2",
          body: "Next row, same ball: `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "1,1": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "next column", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Row 1 · passes → col = 2",
          body: "`grid[1][2] = 1` matches, so `col = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "1,1": "visited", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "col", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Ball 0 exits at column 1",
          body:
            "Rows 2-4 bounce it 2 → 1 → 2 → 1. The row loop ends and `answer.append(1)` stores the exit column.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: {
                "2,2": "visited",
                "2,1": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "4,2": "visited",
                "4,1": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "1" },
                { name: "answer", value: "[1]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Ball 1 · row 0 → column 2",
          body:
            "Ball 1 starts at column 1. Row 0 sends it right: `1 + 1 = 2` and `grid[0][2] = 1` matches, so `col = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,1": "visited", "0,2": "active" },
            },
            { kind: "calc", label: "next column", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "col", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1 · V-shape → stuck",
          body:
            "At `(1,2)`: `nxt = 2 + 1 = 3` is inside the grid, but `grid[1][3] = -1` differs from `grid[1][2] = 1`. The boards form a V, so set `col = -1` and break.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "1,2": "active", "1,3": "out" },
            },
            {
              kind: "calc",
              label: "neighbor check",
              left: "grid[1][3] = −1",
              op: "≠",
              right: "grid[1][2] = 1",
              result: "stuck",
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "−1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Balls 2-4 stick too → answer",
          body:
            "Balls 2 and 3 hit V-shapes on row 0; ball 4 gets trapped on row 1. Every stuck ball appends `-1`, giving `[1, -1, -1, -1, -1]`.\n\nEach ball walks at most `m` rows: `O(m · n)` time and `O(1)` extra space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, -1, -1],
                [1, 1, 1, -1, -1],
                [-1, -1, -1, 1, 1],
                [1, 1, 1, 1, -1],
                [-1, -1, -1, -1, -1],
              ],
              states: { "0,0": "found" },
              caption: "only column 0 has a clear path",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, -1, -1, -1, -1]",
              sub: "O(m · n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
