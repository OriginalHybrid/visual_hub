import type { Lesson } from "../../lib/types";

export const bombEnemy: Lesson = {
  question: 361,
  statement:
    "You are given an m x n grid where each cell is `'W'` (wall), `'E'` (enemy) or `'0'` (empty). Return the maximum number of enemies you can kill by placing exactly one bomb in an empty cell. The bomb kills every enemy in the same row and column, but walls block the blast.",
  example: {
    input: 'grid = [["0","E","0","0"],["E","0","W","E"],["0","E","0","0"]]',
    output: "3",
    explanation:
      "The best spot is (1,1): 1 enemy to the left, 1 above and 1 below. The wall at (1,2) blocks the right side.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try the bomb in every empty cell and walk all four directions.",
      time: "O(m·n·(m+n))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for each cell (i, j):",
        "    if grid[i][j] != '0': skip",
        "    kills = 0",
        "    for each of the 4 directions:",
        "        walk until edge or wall",
        "        count every 'E' on the way",
        "    best = max(best, kills)",
        "return best",
      ],
      code: `def max_killed_enemies(grid):
    m, n = len(grid), len(grid[0])
    best = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] != '0':
                continue
            kills = 0
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = i + di, j + dj
                while 0 <= r < m and 0 <= c < n and grid[r][c] != 'W':
                    if grid[r][c] == 'E':
                        kills += 1
                    r += di
                    c += dj
            best = max(best, kills)
    return best`,
      steps: [
        {
          title: "Try a bomb in every empty cell",
          body:
            "The bomb only fits on `'0'` cells, and a wall stops the blast. For each candidate we walk up, down, left and right until the edge or a wall, counting enemies.\n\nStart with `best = 0` and the first candidate `(0,0)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "0,0": "active" },
              caption: "first candidate: (0,0)",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Bomb at (0,0): walk down",
          body:
            "From (0,0) go down: `(1,0)` is an enemy → count 1; `(2,0)` is empty, then the edge ends the walk.\n\nUp and left leave the grid immediately, so the column contributes 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "visited" },
              caption: "down: 1 enemy",
            },
            { kind: "vars", items: [{ name: "kills", value: "1" }] },
          ],
        },
        {
          title: "Bomb at (0,0): walk right",
          body:
            "Now the row: `(0,1)` is an enemy → +1; `(0,2)` and `(0,3)` are empty.\n\nTotal: `1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: {
                "0,0": "active",
                "1,0": "visited",
                "0,1": "compare",
                "0,2": "visited",
                "0,3": "visited",
              },
              caption: "right: 1 more enemy",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "kills", value: "2", state: "found" }] },
          ],
        },
        {
          title: "best = max(0, 2) = 2",
          body:
            "The first candidate kills 2 enemies. Record it and keep scanning the other empty cells.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Bomb at (1,1): four walks",
          body:
            "Up: `(0,1)` is E → 1. Down: `(2,1)` is E → 1. Left: `(1,0)` is E → 1. Right: `(1,2)` is a wall → 0.\n\n`1 + 1 = 2`, then `2 + 1 = 3`, plus 0 from the right.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: {
                "1,1": "active",
                "0,1": "compare",
                "2,1": "compare",
                "1,0": "compare",
                "1,2": "out",
              },
              caption: "three directions hit enemies, the wall blocks the fourth",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "right", value: "0 (wall)" }, { name: "kills", value: "3", state: "found" }] },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body:
            "New record. No other empty cell can beat it: the remaining candidates see at most two enemies.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every empty cell was tried and every direction scanned. The answer is 3, placed at `(1,1)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "bomb at (1,1)" },
          ],
        },
      ],
    },
    {
      id: "four-direction-dp",
      name: "Four-direction DP",
      tagline: "Precompute how many enemies each cell sees in each direction - then every bomb is one sum.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "up, down, left, right = four zero tables",
        "for each cell, top-down:",
        "    if not wall: up = up[i-1][j] + is_enemy",
        "    if not wall: left = left[i][j-1] + is_enemy",
        "for each cell, bottom-up:",
        "    if not wall: down = down[i+1][j] + is_enemy",
        "    if not wall: right = right[i][j+1] + is_enemy",
        "best = 0",
        "for each empty cell:",
        "    best = max(best, up + down + left + right)",
        "return best",
      ],
      code: `def max_killed_enemies(grid):
    m, n = len(grid), len(grid[0])
    up = [[0] * n for _ in range(m)]
    down = [[0] * n for _ in range(m)]
    left = [[0] * n for _ in range(m)]
    right = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            if grid[i][j] != 'W':
                up[i][j] = (up[i - 1][j] if i else 0) + (grid[i][j] == 'E')
                left[i][j] = (left[i][j - 1] if j else 0) + (grid[i][j] == 'E')
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if grid[i][j] != 'W':
                down[i][j] = (down[i + 1][j] if i + 1 < m else 0) + (grid[i][j] == 'E')
                right[i][j] = (right[i][j + 1] if j + 1 < n else 0) + (grid[i][j] == 'E')
    best = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == '0':
                best = max(best, up[i][j] + down[i][j] + left[i][j] + right[i][j])
    return best`,
      steps: [
        {
          title: "Four tables, one per direction",
          body:
            "Instead of walking from every bomb, precompute for each cell how many enemies it sees in each direction: `up[i][j]` above, `down` below, `left` and `right` sideways - walls reset the count.\n\nEach table is a tiny DP: a cell inherits its neighbour's count and adds 1 if the cell itself is an enemy. In Python `True` is 1, so `+ (grid[i][j] == 'E')` adds exactly that.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
            },
            { kind: "vars", items: [{ name: "tables", value: "up · down · left · right" }] },
          ],
        },
        {
          title: "up at (0,1): edge + enemy",
          body:
            "`(0,1)` is `'E'`. Nothing is above it (edge → 0), so `up[0][1] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "up",
              rows: [
                [0, 1, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "up at (1,1): inherit 1",
          body:
            "`(1,1)` is empty, so it simply inherits the enemy above: `up[1][1] = up[0][1] + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "up",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,1": "visited", "1,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "up at (2,1): 1 + 1 = 2",
          body:
            "`(2,1)` is an enemy and `up[1][1] = 1`, so `up[2][1] = 1 + 1 = 2` - two enemies stacked in that column segment.\n\nAfter the sweep the table is complete; `(2,3)` similarly inherits 1 from the enemy at `(1,3)`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "up",
              rows: [
                [0, 1, 0, 0],
                [1, 1, 0, 1],
                [1, 2, 0, 1],
              ],
              states: { "1,1": "visited", "2,1": "active" },
              caption: "each cell = enemies above it in its column segment",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "left on row 1",
          body:
            "The same recurrence sideways. Row 1 is `E 0 W E`: left = `1, 1`, the wall resets to `0`, then `1` again.\n\nEvery wall restarts the run, which is exactly the blast rule.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "left",
              rows: [
                [0, 1, 1, 1],
                [1, 1, 0, 1],
                [0, 1, 1, 1],
              ],
              states: { "1,0": "visited", "1,1": "active", "1,2": "out", "1,3": "visited" },
              caption: "row 1: E 0 W E → 1 1 0 1",
            },
          ],
        },
        {
          title: "down: sweep bottom-up",
          body:
            "Now go from the last row upward. `(0,1)` is an enemy and `down[1][1] = 1`, so `down[0][1] = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "down",
              rows: [
                [1, 2, 0, 1],
                [1, 1, 0, 1],
                [0, 1, 0, 0],
              ],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "right: sweep right-to-left",
          body:
            "Mirror of `left`, filled from the last column backwards. At `(1,0)` the cell is an enemy and `right[1][1] = 0`, so `right[1][0] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "right",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 0, 1],
                [1, 1, 0, 0],
              ],
              states: { "1,0": "active", "1,1": "out" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Score (1,1): 1 + 1 + 1 + 0",
          body:
            "For every empty cell, add the four tables: `up 1 + down 1 + left 1 + right 0 = 3`.\n\nThat is a new best, and each cell is scored in O(1).",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,1": "active", "0,1": "compare", "2,1": "compare", "1,0": "compare", "1,2": "out" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All four sweeps plus one scoring pass: O(m·n) time. The answer matches the brute force, without ever walking a direction twice.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-counters",
      name: "Rolling counters",
      tagline: "Only down and right need tables - up and left can be carried as running counters in one sweep.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "down, right = padded zero tables",
        "for i bottom-up, j right-to-left:",
        "    if not wall: down = down[i+1][j] + is_enemy",
        "    if not wall: right = right[i][j+1] + is_enemy",
        "best, up = 0, [0]*n",
        "for i top-down: left = 0",
        "    for j left-to-right:",
        "        if wall: up[j] = left = 0",
        "        elif enemy: up[j] += 1; left += 1",
        "        else: best = max(best, left + up[j] + right + down)",
        "return best",
      ],
      code: `def max_killed_enemies(grid):
    m, n = len(grid), len(grid[0])
    down = [[0] * (n + 1) for _ in range(m + 1)]
    right = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if grid[i][j] != 'W':
                down[i][j] = down[i + 1][j] + (grid[i][j] == 'E')
                right[i][j] = right[i][j + 1] + (grid[i][j] == 'E')
    best = 0
    up = [0] * n
    for i in range(m):
        left = 0
        for j in range(n):
            if grid[i][j] == 'W':
                up[j], left = 0, 0
            elif grid[i][j] == 'E':
                up[j] += 1
                left += 1
            else:
                best = max(best, left + up[j] + right[i][j] + down[i][j])
    return best`,
      steps: [
        {
          title: "Two passes, four directions",
          body:
            "The four-table version stores `up`, `down`, `left`, `right` for every cell. But `up` and `left` are consumed in the same top-down sweep - they can be **running counters** instead of tables.\n\nPass 1 (bottom-up): fill `down` and `right`. Pass 2 (top-down): carry `up[j]` and `left`, and score every empty cell.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pass", value: "1: down + right" },
                { name: "then", value: "2: up + left" },
              ],
            },
          ],
        },
        {
          title: "First pass at (2,1) 'E'",
          body:
            "The tables are padded with a zero row and column, so there are no boundary checks. `(2,1)` is an enemy: `down = 0 + 1 = 1` (padding below) and `right = right[2][2] + 1 = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "2,1": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "down[2][1]", value: "1", state: "found" },
                { name: "right[2][1]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "First pass at (1,1) '0'",
          body:
            "`(1,1)` is empty, so it inherits: `down = down[2][1] = 1` from the enemy below. To the right, `(1,2)` is a wall, so `right = right[1][2] = 0`.\n\nA wall contributes nothing - that is how the blast stops.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,1": "active", "2,1": "visited", "1,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "down[1][1]", value: "down[2][1] = 1" },
                { name: "right[1][1]", value: "right[1][2] = 0" },
              ],
            },
          ],
        },
        {
          title: "First pass at (0,1) 'E'",
          body:
            "`(0,1)` is an enemy: `down[0][1] = down[1][1] + 1 = 1 + 1 = 2` and `right[0][1] = right[0][2] + 1 = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "0,1": "active", "1,1": "visited" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "down and right are complete",
          body:
            "After the bottom-up pass every cell knows its enemies below and to the right - walls already accounted for.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "down",
              rows: [
                [1, 2, 0, 1],
                [1, 1, 0, 1],
                [0, 1, 0, 0],
              ],
            },
            {
              kind: "matrix",
              label: "right",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 0, 1],
                [1, 1, 0, 0],
              ],
            },
          ],
        },
        {
          title: "Second pass: score (0,0)",
          body:
            "Sweep rows top-down, carrying `up[j]` and `left`. At `(0,0)`: `left 0`, `up 0`, `right[0][0] 1`, `down[0][0] 1`.\n\n`0 + 0 = 0`, `0 + 1 = 1`, `1 + 1 = 2` → best 2.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Second pass: score (1,1)",
          body:
            "Row 1 starts with `'E'`: `up[0]` becomes 1 and `left` becomes 1. At `(1,1)`: `up[1] = 1` (enemy at `(0,1)`), `left = 1`, `right[1][1] = 0`, `down[1][1] = 1`.\n\n`1 + 1 = 2`, `2 + 1 = 3`, `3 + 0 = 3` → best 3.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Wall at (1,2) resets the counters",
          body:
            "`up[2]` and `left` both become 0 - nothing to the left of the wall or above it can reach the cells after it.\n\nRow 2 then scores `(2,0)`: `0 + 1 + 1 + 0 = 2`, no improvement, and the rest stay below 3.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["0", "E", "0", "0"],
                ["E", "0", "W", "E"],
                ["0", "E", "0", "0"],
              ],
              states: { "1,2": "out", "1,3": "visited" },
            },
            { kind: "vars", items: [{ name: "up[2], left", value: "0, 0", state: "active" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Same O(m·n) time as the four-table DP, but only two tables are stored - `up` and `left` lived as counters. The answer is still 3.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m·n) space, two tables" },
          ],
        },
      ],
    },
  ],
};
