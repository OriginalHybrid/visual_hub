import type { Lesson } from "../../lib/types";

export const minesweeper: Lesson = {
  question: 529,
  statement:
    "You are given an `m × n` board for Minesweeper: `'M'` is an unrevealed mine, `'E'` an unrevealed empty cell, `'B'` a revealed blank with no adjacent mines, `'1'`-`'8'` a revealed cell counting its adjacent mines, and `'X'` a revealed mine. Given `click = [r, c]`, return the board after revealing that cell: a mine becomes `'X'` (game over), an empty cell shows its mine count, and a blank cell floods every connected blank plus the numbered border around them.",
  example: {
    input:
      'board = [["E","E","E","E","E"],["E","E","M","E","E"],["E","E","E","E","E"],["E","E","E","E","E"]], click = [3,0]',
    output:
      '[["B","1","E","1","B"],["B","1","M","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]]',
    explanation:
      "The click at (3,0) is blank, so the flood spreads across the board. Cells touching the mine at (1,2) stop with '1', and (0,2) is never reached.",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Reveal the clicked cell, and if it is blank just do the same for all 8 neighbours.",
      time: "O(m · n)",
      space: "O(m · n) worst-case call depth",
      pseudocode: [
        "if board[click] == 'M': board[click] = 'X'; return board",
        "def reveal(r, c):",
        "    if outside the board or board[r][c] != 'E': return",
        "    mines = number of 'M' among the 8 neighbours",
        "    if mines > 0: board[r][c] = str(mines); return",
        "    board[r][c] = 'B'",
        "    for each neighbour: reveal(neighbour)      # flood fill",
        "reveal(click); return board",
      ],
      code: `def update_board(board, click):
    rows, cols = len(board), len(board[0])
    r, c = click
    if board[r][c] == 'M':
        board[r][c] = 'X'
        return board
    def reveal(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != 'E':
            return
        mines = sum(board[nr][nc] == 'M' for nr in range(max(r-1, 0), min(r+2, rows))
                                       for nc in range(max(c-1, 0), min(c+2, cols)))
        if mines:
            board[r][c] = str(mines)
            return
        board[r][c] = 'B'
        for nr in range(r-1, r+2):
            for nc in range(c-1, c+2):
                reveal(nr, nc)
    reveal(r, c)
    return board`,
      steps: [
        {
          title: "Click (3,0): not a mine",
          body:
            "`board[3][0]` is `'E'`, so the game-over branch is skipped and `reveal(3,0)` starts.\n\n`reveal` only ever works on unrevealed empty cells - that is the `board[r][c] != 'E'` guard that also stops it from revisiting.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active" },
              caption: "click = [3, 0]",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "reveal", args: "r=3, c=0", state: "active" }] },
          ],
        },
        {
          title: "Count mines around (3,0): 0",
          body:
            "Look at the 8 neighbours of (3,0): only (2,0), (2,1) and (3,1) are inside the board, the rest are off the edge. None of them is `'M'`, so `mines = 0`.\n\nThe count is computed before anything is written - it decides what happens next.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active", "2,0": "compare", "2,1": "compare", "3,1": "compare", "1,2": "muted" },
            },
            { kind: "vars", items: [{ name: "mines", value: "0", state: "found" }] },
          ],
        },
        {
          title: "0 mines → write B",
          body:
            "A zero count means no mine touches this cell, so it becomes a blank `'B'`. A cell with a positive count would stop here - a blank does not.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "3,0": "found" },
            },
            { kind: "vars", items: [{ name: "board[3][0]", value: "'B'", state: "new" }] },
          ],
        },
        {
          title: "Recurse into the neighbours",
          body:
            "Every neighbour is passed to `reveal`, in-bounds or not. (2,0) comes first, so that call goes on top of the stack while (3,0) waits for it to finish.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reveal", args: "r=2, c=0", state: "active" },
                { name: "reveal", args: "r=3, c=0", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "3,0": "found", "2,0": "active" },
            },
          ],
        },
        {
          title: "Blank chain keeps flooding",
          body:
            "`reveal(2,0)` counts 0 mines as well, writes `'B'` and calls its own neighbours. (1,0) does the same, then (0,0). Three frames deep, every cell on the path is blank.\n\nThe flood only stops when a cell either has a mine next to it or has already been revealed.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reveal", args: "r=0, c=0", state: "active" },
                { name: "reveal", args: "r=1, c=0", state: "waiting" },
                { name: "reveal", args: "r=2, c=0", state: "waiting" },
                { name: "reveal", args: "r=3, c=0", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["B", "E", "E", "E", "E"],
                ["B", "E", "M", "E", "E"],
                ["B", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "0,0": "active", "1,0": "found", "2,0": "found", "3,0": "found" },
            },
          ],
        },
        {
          title: "reveal(0,1): count 1 → '1'",
          body:
            "The next neighbour is (0,1). This time one neighbour is the mine at (1,2), so `mines = 1`: write `'1'` and return immediately.\n\nA numbered cell never recurses - this branch of the flood ends here.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["B", "1", "E", "E", "E"],
                ["B", "E", "M", "E", "E"],
                ["B", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "0,1": "active", "1,2": "found", "0,2": "compare", "1,1": "compare" },
            },
            { kind: "vars", items: [{ name: "mines", value: "1", state: "found" }, { name: "board[0][1]", value: "'1'", state: "new" }] },
          ],
        },
        {
          title: "Final board",
          body:
            "The recursion unwinds and the other branches repeat the same two outcomes: a blank keeps spreading, a numbered cell stops. (0,2) is never touched because all of its neighbours are numbers or the mine itself.\n\n18 cells end revealed; (0,2) stays `'E'` and the mine stays `'M'`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: [
                ["B", "1", "E", "1", "B"],
                ["B", "1", "M", "1", "B"],
                ["B", "1", "1", "1", "B"],
                ["B", "B", "B", "B", "B"],
              ],
              states: { "0,2": "muted", "1,2": "found" },
              caption: "the mine stays M · (0,2) is never revealed",
            },
            { kind: "answer", label: "return", value: "board (in place)", sub: "18 cells revealed · 11 blanks + 7 numbers" },
          ],
        },
      ],
    },
    {
      id: "stack-dfs",
      name: "Stack DFS",
      tagline: "Keep the cells to visit in an explicit stack - no recursion limit, same flood fill.",
      time: "O(m · n)",
      space: "O(m · n) worst case",
      pseudocode: [
        "stack = [click]",
        "while stack:",
        "    r, c = stack.pop()",
        "    if board[r][c] == 'M': board[r][c] = 'X'; return board",
        "    if board[r][c] != 'E': continue      # already revealed",
        "    mines = number of 'M' among the 8 neighbours",
        "    if mines > 0: board[r][c] = str(mines); continue",
        "    board[r][c] = 'B'",
        "    push every 'E' neighbour",
        "return board",
      ],
      code: `def update_board(board, click):
    rows, cols = len(board), len(board[0])
    stack = [tuple(click)]
    while stack:
        r, c = stack.pop()
        if board[r][c] == 'M':
            board[r][c] = 'X'
            return board
        if board[r][c] != 'E':
            continue
        mines = sum(board[nr][nc] == 'M' for nr in range(max(r-1, 0), min(r+2, rows))
                                       for nc in range(max(c-1, 0), min(c+2, cols)))
        if mines:
            board[r][c] = str(mines)
            continue
        board[r][c] = 'B'
        for nr in range(max(r-1, 0), min(r+2, rows)):
            for nc in range(max(c-1, 0), min(c+2, cols)):
                if board[nr][nc] == 'E':
                    stack.append((nr, nc))
    return board`,
      steps: [
        {
          title: "Seed the stack with the click",
          body:
            "The iterative version keeps the cells still to visit in an explicit stack instead of on the call stack. The click is the only cell we know about, so push it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(3,0)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop (3,0): it is E",
          body:
            "`pop()` removes the top cell. It is `'E'`, so the guard `board[r][c] != 'E'` does not fire and the cell is processed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "(3,0)" }] },
          ],
        },
        {
          title: "Count mines around (3,0): 0",
          body:
            "Only (2,0), (2,1) and (3,1) are inside the board among the neighbours, and none is a mine: `mines = 0`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active", "2,0": "compare", "2,1": "compare", "3,1": "compare", "1,2": "muted" },
            },
            { kind: "vars", items: [{ name: "mines", value: "0", state: "found" }] },
          ],
        },
        {
          title: "0 → B, push the E neighbours",
          body:
            "The blank marks itself and pushes each unrevealed neighbour: (2,0), (2,1), (3,1) - pushed in that order, so (3,1) ends on top.\n\nAlready-revealed cells are simply not pushed.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "3,0": "found", "2,0": "compare", "2,1": "compare", "3,1": "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(2,0)" }, { value: "(2,1)" }, { value: "(3,1)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "LIFO: (3,1) pops first",
          body:
            "The last pushed cell comes out first, so the walk dives into (3,1) instead of the older (2,0). It also counts 0, marks `'B'` and pushes its own neighbours (2,0), (2,1), (2,2), (3,2).\n\nNotice the stack now holds (2,0) and (2,1) twice - duplicates are harmless, the `!= 'E'` guard skips them when they pop.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["B", "B", "E", "E", "E"],
              ],
              states: { "3,1": "found", "2,2": "compare", "3,2": "compare" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(2,0)" },
                { value: "(2,1)" },
                { value: "(2,0)" },
                { value: "(2,1)" },
                { value: "(2,2)" },
                { value: "(3,2)", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 7: (2,3) is numbered",
          body:
            "The walk clears the rest of the bottom row - (3,2), (3,3), (3,4) - then (2,4), and pop number 7 is (2,3). It touches the mine at (1,2), so `mines = 1`: write `'1'` and push nothing, and that branch stops.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "1", "B"],
                ["B", "B", "B", "B", "B"],
              ],
              states: { "2,3": "active", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "mines", value: "1", state: "found" }, { name: "pushes", value: "0" }] },
          ],
        },
        {
          title: "Final board",
          body:
            "The remaining pops repeat the same rules: blanks push, numbers stop, duplicates are skipped. When the stack drains, every reachable cell is revealed - the same board as the recursive version.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: [
                ["B", "1", "E", "1", "B"],
                ["B", "1", "M", "1", "B"],
                ["B", "1", "1", "1", "B"],
                ["B", "B", "B", "B", "B"],
              ],
              states: { "0,2": "muted", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "board (in place)", sub: "O(m · n) time · no recursion limit" },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS queue",
      tagline: "Same flood fill with a queue: the reveal spreads in rings around the click.",
      time: "O(m · n)",
      space: "O(m · n) worst case",
      pseudocode: [
        "q = deque([click])",
        "while q:",
        "    r, c = q.popleft()",
        "    if board[r][c] == 'M': board[r][c] = 'X'; return board",
        "    if board[r][c] != 'E': continue      # already revealed",
        "    mines = number of 'M' among the 8 neighbours",
        "    if mines > 0: board[r][c] = str(mines); continue",
        "    board[r][c] = 'B'",
        "    enqueue every 'E' neighbour",
        "return board",
      ],
      code: `from collections import deque
def update_board(board, click):
    rows, cols = len(board), len(board[0])
    q = deque([tuple(click)])
    while q:
        r, c = q.popleft()
        if board[r][c] == 'M':
            board[r][c] = 'X'
            return board
        if board[r][c] != 'E':
            continue
        mines = sum(board[nr][nc] == 'M' for nr in range(max(r-1, 0), min(r+2, rows))
                                       for nc in range(max(c-1, 0), min(c+2, cols)))
        if mines:
            board[r][c] = str(mines)
            continue
        board[r][c] = 'B'
        for nr in range(max(r-1, 0), min(r+2, rows)):
            for nc in range(max(c-1, 0), min(c+2, cols)):
                if board[nr][nc] == 'E':
                    q.append((nr, nc))
    return board`,
      steps: [
        {
          title: "Seed the queue with the click",
          body:
            "Swap the stack for a queue. `popleft()` takes the **oldest** cell instead of the newest, so the reveal cannot dive down one branch - it spreads evenly in all directions.\n\nThe queue starts with the click.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active" },
            },
            { kind: "array", label: "q", values: ["(3,0)"], caption: "front on the left" },
          ],
        },
        {
          title: "Pop (3,0): count 0",
          body:
            "Take (3,0) from the front. Its in-bounds neighbours (2,0), (2,1), (3,1) are all `'E'`, and none is a mine, so `mines = 0`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["E", "E", "E", "E", "E"],
              ],
              states: { "3,0": "active", "2,0": "compare", "2,1": "compare", "3,1": "compare", "1,2": "muted" },
            },
            { kind: "array", label: "q", values: [], caption: "empty after the pop" },
            { kind: "vars", items: [{ name: "mines", value: "0", state: "found" }] },
          ],
        },
        {
          title: "0 → B, enqueue 3 neighbours",
          body:
            "Mark (3,0) as a blank and append its unrevealed neighbours to the back of the queue. They will be processed in exactly this order.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["E", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "3,0": "found", "2,0": "compare", "2,1": "compare", "3,1": "compare" },
            },
            { kind: "array", label: "q", values: ["(2,0)", "(2,1)", "(3,1)"], caption: "front on the left" },
          ],
        },
        {
          title: "Pop (2,0): enqueue 4 more",
          body:
            "(2,0) is next in line. It is blank too, so it is marked `'B'` and its `'E'` neighbours - (1,0), (1,1), (2,1), (3,1) - join the back.\n\nThe queue now holds duplicates of (2,1) and (3,1); the guard skips the extra copies when they pop.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["B", "E", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "2,0": "found", "3,0": "found", "1,0": "compare", "1,1": "compare", "2,1": "compare", "3,1": "compare" },
            },
            {
              kind: "array",
              label: "q",
              values: ["(2,1)", "(3,1)", "(1,0)", "(1,1)", "(2,1)", "(3,1)"],
            },
            { kind: "vars", items: [{ name: "mines", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Pop (2,1): 1 mine → '1'",
          body:
            "(2,1) touches the mine at (1,2), so `mines = 1`: write `'1'` and do not enqueue anything.\n\nThe numbered cells form the border of the flooded region - the wave stops exactly there.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["B", "1", "E", "E", "E"],
                ["B", "E", "E", "E", "E"],
              ],
              states: { "2,1": "active", "1,2": "found" },
            },
            { kind: "array", label: "q", values: ["(3,1)", "(1,0)", "(1,1)", "(2,1)", "(3,1)"] },
            { kind: "vars", items: [{ name: "mines", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pop (3,1): the wave widens",
          body:
            "(3,1) is blank, so it pushes (2,2) and (3,2) to the back. Old cells always finish before new ones start - that is why the revealed area grows as a ring around the click instead of a single deep path.\n\nEvery cell enters the queue at most a few times and is revealed at most once, so the total work is O(m · n).",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["E", "E", "E", "E", "E"],
                ["E", "E", "M", "E", "E"],
                ["B", "1", "E", "E", "E"],
                ["B", "B", "E", "E", "E"],
              ],
              states: { "3,1": "found", "2,2": "compare", "3,2": "compare" },
            },
            {
              kind: "array",
              label: "q",
              values: ["(1,0)", "(1,1)", "(2,1)", "(3,1)", "(2,2)", "(3,2)"],
            },
          ],
        },
        {
          title: "Final board",
          body:
            "The queue drains ring by ring and writes the same result as DFS: blanks everywhere reachable, numbers next to the mine, and (0,2) untouched.\n\nAll three approaches do O(m · n) work - they differ only in the order they visit cells.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board (final)",
              rows: [
                ["B", "1", "E", "1", "B"],
                ["B", "1", "M", "1", "B"],
                ["B", "1", "1", "1", "B"],
                ["B", "B", "B", "B", "B"],
              ],
              states: { "0,2": "muted", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "board (in place)", sub: "O(m · n) time · ring order" },
          ],
        },
      ],
    },
  ],
};
