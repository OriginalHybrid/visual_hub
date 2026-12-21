import type { Lesson } from "../../lib/types";

export const gameOfLife: Lesson = {
  question: 289,
  statement:
    "The board is an `m × n` grid of cells, `1` = live and `0` = dead, and every cell sees its eight neighbors (horizontal, vertical and diagonal). A live cell survives with 2 or 3 live neighbors and dies otherwise; a dead cell becomes live with exactly 3. Every cell updates simultaneously - return the next generation.",
  example: {
    input: "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
    output: "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
    explanation:
      "The lone live cell at (0,1) has 1 neighbor and dies; the dead cell (1,0) sees 3 live neighbors and is born.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "snapshot-and-copy",
      name: "Snapshot + new board",
      tagline: "Keep an untouched copy to count on, and write every next state into a fresh grid.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "m, n = dims(board)",
        "old = deep copy of board",
        "new = zeros like board",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        count = live neighbors of (i, j) in old",
        "        if old[i][j] == 1 and count in (2, 3): new[i][j] = 1",
        "        elif old[i][j] == 0 and count == 3: new[i][j] = 1",
        "board = new",
      ],
      code: `def game_of_life(board):
    m, n = len(board), len(board[0])
    old = [row[:] for row in board]
    new = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            count = 0
            for r in range(max(i-1, 0), min(i+2, m)):
                for c in range(max(j-1, 0), min(j+2, n)):
                    count += old[r][c]
            count -= old[i][j]
            if old[i][j] == 1 and count in (2, 3):
                new[i][j] = 1
            elif old[i][j] == 0 and count == 3:
                new[i][j] = 1
    board[:] = new`,
      steps: [
        {
          title: "Copy before writing",
          body:
            "Every cell's next state depends on the **old** board, but the rules are applied cell by cell. Writing into the same grid would let a later cell count already-updated neighbors. So keep `old` as an untouched snapshot and write results into a fresh `new`.\n\n`new` starts all zeros - dead until proven alive.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "board", rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] },
            { kind: "matrix", label: "old (snapshot)", rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]], caption: "the scan reads only this" },
            { kind: "matrix", label: "new", rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], caption: "written by the rules, never read while counting" },
          ],
        },
        {
          title: "Count neighbors of (0,1)",
          body:
            "Take the live cell at `(0,1)`. Look at all eight positions around it, staying inside the grid - only five exist at the top edge.\n\nAbove: `0, 0`. Below: `0, 0, 1`. So `count = 1`. Nothing is decided yet, just counted.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "old",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "found",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
              caption: "solid = the cell being evaluated · green = live neighbor",
            },
            { kind: "vars", items: [{ name: "i, j", value: "0, 1" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Live with 1 neighbor → dies",
          body:
            "The rules for a live cell: 2 or 3 neighbors → survives, otherwise dies. `1 < 2`, so `(0,1)` dies of under-population and `new[0][1]` stays `0`.\n\nThe comparison comes first - and here the write it triggers is a no-op.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "new",
              rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "under-population → dies" },
          ],
        },
        {
          title: "Count neighbors of (1,0)",
          body:
            "Now a dead cell, `(1,0)`. Its neighborhood fits fully - 8 positions. Live among them: `(0,1)`, `(2,0)`, `(2,1)` → `count = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "old",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "1,0": "active",
                "1,1": "compare",
                "2,0": "found",
                "2,1": "found",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "1, 0" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Dead with exactly 3 → born",
          body:
            "A dead cell is simpler: exactly 3 live neighbors → becomes live. `count == 3` is true, so `new[1][0] = 1`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "new",
              rows: [[0, 0, 0], [1, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "1,0": "found" },
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "dead → becomes live" },
          ],
        },
        {
          title: "Count neighbors of (1,1)",
          body:
            "The center cell `(1,1)` is dead and surrounded by a crowd: `(0,1)`, `(1,2)`, `(2,0)`, `(2,1)`, `(2,2)` are all live → `count = 5`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "old",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "active",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "1, 1" }, { name: "count", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Dead with 5 → stays dead",
          body:
            "`5 == 3` is false, so no write happens: `new[1][1]` remains `0`. Over-population only kills live cells - a dead cell simply needs exactly 3 to be born.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "new",
              rows: [[0, 0, 0], [1, 0, 0], [0, 0, 0], [0, 0, 0]],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "5", op: "==", right: "3", result: "False", verdictText: "not exactly 3 → no change" },
          ],
        },
        {
          title: "Count neighbors of (2,1)",
          body:
            "One more, a live cell: `(2,1)`. Live neighbors: `(1,2)`, `(2,0)`, `(2,2)` → `count = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "old",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "found",
                "2,0": "found",
                "2,1": "active",
                "2,2": "found",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "2, 1" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Live with 3 → survives",
          body: "For a live cell, 3 sits inside `(2, 3)`, so it survives: `new[2][1] = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "new",
              rows: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 0]],
              states: { "2,1": "found" },
            },
            { kind: "calc", left: "3", op: "in", right: "(2, 3)", result: "True", verdict: "match", verdictText: "lives on" },
          ],
        },
        {
          title: "Next generation complete",
          body:
            "Every cell was evaluated against `old` and written into `new`, then `board[:] = new` replaces the grid.\n\nThe result matches the expected next generation - at the cost of a full extra board.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "new (final)", rows: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]] },
            {
              kind: "answer",
              label: "next generation",
              value: "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "flip-list",
      name: "Decide first, flip later",
      tagline: "Scan the untouched board, remember which cells must change, then toggle them all at the end.",
      time: "O(m·n)",
      space: "O(k) flips",
      pseudocode: [
        "m, n = dims(board)",
        "flips = []",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        count = live neighbors of (i, j)",
        "        if board[i][j] == 1 and (count < 2 or count > 3):",
        "            flips.append((i, j))",
        "        elif board[i][j] == 0 and count == 3:",
        "            flips.append((i, j))",
        "for (i, j) in flips:",
        "    board[i][j] ^= 1",
      ],
      code: `def game_of_life(board):
    m, n = len(board), len(board[0])
    flips = []
    for i in range(m):
        for j in range(n):
            count = 0
            for r in range(max(i-1, 0), min(i+2, m)):
                for c in range(max(j-1, 0), min(j+2, n)):
                    count += board[r][c]
            count -= board[i][j]
            if board[i][j] == 1 and (count < 2 or count > 3):
                flips.append((i, j))
            elif board[i][j] == 0 and count == 3:
                flips.append((i, j))
    for i, j in flips:
        board[i][j] ^= 1`,
      steps: [
        {
          title: "Decide first, write later",
          body:
            "Same scan as before, but instead of building a whole new board, record which cells must change: a list of coordinates `flips`. The board stays untouched while we decide, so neighbor counts are always read from the original.\n\nAt the end every recorded cell is toggled once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "board", rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] },
            { kind: "vars", items: [{ name: "flips", value: "[]" }] },
          ],
        },
        {
          title: "Count (0,1): 1 live neighbor",
          body: "The live cell `(0,1)` has one live neighbor, `(1,2)`. `count = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "found",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "0, 1" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Live with 1 → record (0,1)",
          body:
            "`count < 2` is true and the cell is live, so it must die - append `(0, 1)` to `flips`.\n\nNothing is written to the board yet; the decision is just remembered.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "live cell must die" },
            { kind: "vars", items: [{ name: "flips", value: "[(0, 1)]", state: "new" }] },
          ],
        },
        {
          title: "Count (1,0): 3 live neighbors",
          body: "The dead cell `(1,0)` sees `(0,1)`, `(2,0)` and `(2,1)` → `count = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "1,0": "active",
                "1,1": "compare",
                "2,0": "found",
                "2,1": "found",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "1, 0" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Dead with 3 → record (1,0)",
          body:
            "The `elif` applies to dead cells: exactly 3 live neighbors → append `(1, 0)`.\n\nStill no writes - both decisions now sit in the list.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "1,0": "active" },
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdictText: "dead cell is born" },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "[(0, 1), (1, 0)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count (1,1): 5 live neighbors",
          body: "`(1,1)` is dead with five live neighbors - the busiest cell on the board.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "active",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "1, 1" }, { name: "count", value: "5", state: "active" }] },
          ],
        },
        {
          title: "5 ≠ 3 → no flip",
          body: "The `elif` needs exactly 3; `5 == 3` is false, so nothing is appended for `(1,1)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "5", op: "==", right: "3", result: "False", verdictText: "not exactly 3 → stays dead" },
          ],
        },
        {
          title: "The scan continues: 4 flips total",
          body:
            "The remaining cells add `(2,0)` - live with 1 neighbor, dies - and `(3,1)` - dead with 3, born.\n\nFinal list: `[(0, 1), (1, 0), (2, 0), (3, 1)]`. The board itself is still exactly as it started.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "board (still untouched)", rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] },
            {
              kind: "vars",
              label: "flips",
              items: [
                { name: "0", value: "(0, 1)", state: "new" },
                { name: "1", value: "(1, 0)", state: "new" },
                { name: "2", value: "(2, 0)", state: "new" },
                { name: "3", value: "(3, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Toggle every recorded cell",
          body:
            "Now apply: `(0,1)` 1→0, `(1,0)` 0→1, `(2,0)` 1→0, `(3,1)` 0→1 - exactly the four cells that differed. Each `^= 1` flips a bit.\n\nSpace used: only the flip list, which is empty when nothing changes.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board (after flips)",
              rows: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
              states: { "0,1": "found", "1,0": "found", "2,0": "found", "3,1": "found" },
            },
            {
              kind: "answer",
              label: "next generation",
              value: "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
              sub: "O(m·n) time · O(k) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "bit-encoding",
      name: "In-place bit encoding",
      tagline: "Store the next state in bit 1 of the same cell, keep counting with bit 0, then shift everything right.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "m, n = dims(board)",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        count = live neighbors using board[r][c] & 1",
        "        alive = board[i][j] & 1",
        "        if (alive and count in (2, 3)) or (not alive and count == 3):",
        "            board[i][j] |= 2          # set the next-state bit",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        board[i][j] >>= 1            # keep only the next state",
      ],
      code: `def game_of_life(board):
    m, n = len(board), len(board[0])
    for i in range(m):
        for j in range(n):
            count = 0
            for r in range(max(i-1, 0), min(i+2, m)):
                for c in range(max(j-1, 0), min(j+2, n)):
                    count += board[r][c] & 1
            count -= board[i][j] & 1
            alive = board[i][j] & 1
            if (alive and count in (2, 3)) or (not alive and count == 3):
                board[i][j] |= 2
    for i in range(m):
        for j in range(n):
            board[i][j] >>= 1`,
      steps: [
        {
          title: "One cell, two bits",
          body:
            "The board already stores numbers - so use the unused bits. Bit 0 (value 1) is the **current** state and is never changed during the scan; bit 1 (value 2) stores the **next** state. After the scan, `>> 1` keeps only the next state.\n\nThat gives four possible values: `00`, `01`, `10`, `11`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "board", rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] },
            {
              kind: "hash",
              label: "encoded cell",
              entries: [
                { key: "0 = 00", value: "dead → dead" },
                { key: "1 = 01", value: "live → dead" },
                { key: "2 = 10", value: "dead → live" },
                { key: "3 = 11", value: "live → live" },
              ],
            },
          ],
        },
        {
          title: "Count (0,1) with & 1",
          body:
            "Counting reads `board[r][c] & 1` - only the current bit. For now every cell is still `0` or `1`, so the count matches the earlier approach: `(0,1)` has 1 live neighbor.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "active",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "found",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "0, 1" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Live with 1 → no second bit",
          body:
            "`alive = board[0][1] & 1 = 1`. With `count = 1` the survival test fails, so `|= 2` is skipped: the cell stays `1` = `01`, meaning live now, dead next.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1", verdictText: "alive" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "|= 2", value: "skipped", state: "muted" },
                { name: "stored", value: "1 = 01" },
              ],
            },
          ],
        },
        {
          title: "Count (1,0): 3 live neighbors",
          body: "The dead cell `(1,0)` again has three live neighbors: `(0,1)`, `(2,0)`, `(2,1)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "1,0": "active",
                "1,1": "compare",
                "2,0": "found",
                "2,1": "found",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "1, 0" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Dead with 3 → set bit 1: 0 | 2 = 2",
          body:
            "`alive = 0` and `count == 3`, so the condition holds and `board[1][0] |= 2` turns `0` (`00`) into `2` (`10`): dead now, live next.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [2, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "1,0": "found" },
            },
            { kind: "calc", left: "0", op: "|", right: "2", result: "2", verdict: "match", verdictText: "10 = dead now, live next" },
          ],
        },
        {
          title: "Count (1,1) - and 2 still counts as dead",
          body:
            "The key moment: `(1,0)` already stores `2`. When `(1,1)` counts its neighbors it reads `2 & 1 = 0` - the next-state bit is invisible to counting, so `(1,0)` still counts as dead.\n\nThe other live neighbors are `(0,1)`, `(1,2)`, `(2,0)`, `(2,1)`, `(2,2)` → `count = 5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [2, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "0,0": "compare",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "active",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
              },
              caption: "(1,0) shows 2, but only its low bit counts",
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0", verdictText: "next-state bit ignored" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Dead with 5 → no write",
          body: "`count == 3` is false, so `(1,1)` keeps `0`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [2, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: { "1,1": "active" },
            },
            { kind: "calc", left: "5", op: "==", right: "3", result: "False", verdictText: "stays dead" },
          ],
        },
        {
          title: "Count (2,1): live with 3",
          body: "`(2,1)` is live and sees `(1,2)`, `(2,0)`, `(2,2)` → `count = 3`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [2, 0, 1], [1, 1, 1], [0, 0, 0]],
              states: {
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "found",
                "2,0": "found",
                "2,1": "active",
                "2,2": "found",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
              },
            },
            { kind: "vars", items: [{ name: "i, j", value: "2, 1" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Live with 3 → 1 | 2 = 3",
          body:
            "`alive = 1` and 3 is in `(2, 3)` → survives → `board[2][1] |= 2` gives `3` (`11`): live now, live next.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [[0, 1, 0], [2, 0, 1], [1, 3, 1], [0, 0, 0]],
              states: { "2,1": "found" },
            },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3", verdict: "match", verdictText: "11 = live now, live next" },
          ],
          note: {
            kind: "tip",
            title: "The reference's shortcut",
            text: "If the 3×3 sum includes the cell itself, a live cell with 3 neighbors gives count = 4 and a dead cell with 3 gives count = 3 - which compresses the whole rule to (count == 4 and cell) or count == 3.",
          },
        },
        {
          title: "Decode: shift every cell right",
          body:
            "The scan is done. Every cell holds `current + 2 · next`, so `board[i][j] >>= 1` leaves exactly the next state: `0→0`, `1→0`, `2→1`, `3→1`.\n\nNo extra board, no flip list - O(1) space.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "encoded",
              rows: [[0, 1, 0], [2, 0, 3], [1, 3, 3], [0, 2, 0]],
              caption: "current bit + next bit",
            },
            {
              kind: "matrix",
              label: "after >> 1",
              rows: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
              states: { "0,1": "found", "1,0": "found", "2,0": "found", "3,1": "found" },
            },
            {
              kind: "answer",
              label: "next generation",
              value: "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
              sub: "O(m·n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
