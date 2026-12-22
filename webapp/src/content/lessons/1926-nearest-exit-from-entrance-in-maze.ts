import type { Lesson } from "../../lib/types";

export const nearestExitFromEntranceInMaze: Lesson = {
  question: 1926,
  statement:
    "You are given an `m x n` maze of `.` (empty) and `+` (wall) cells, plus an `entrance = [row, col]`. In one step you can move up, down, left or right into an empty cell. An exit is any empty cell on the border that is not the entrance. Return the number of steps in the shortest path from the entrance to the nearest exit, or `-1` if no exit is reachable.",
  example: {
    input:
      "maze = [[\"+\",\"+\",\".\",\"+\"],[\".\",\".\",\".\",\"+\"],[\"+\",\"+\",\"+\",\".\"]], entrance = [1,2]",
    output: "1",
    explanation: "The exit at (0, 2) is one step up from the entrance. (1, 0) needs 2 steps and (2, 3) is walled off.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS - try every path",
      tagline: "Walk every route to its end and remember the shortest exit distance seen.",
      time: "O(4^(m·n)) worst case",
      space: "O(m·n)",
      pseudocode: [
        "best = infinity",
        "dfs(r, c, steps):",
        "    if (r, c) is an exit (border, not the entrance):",
        "        best = min(best, steps)",
        "        return",
        "    mark (r, c) as seen",
        "    for each neighbour (nr, nc):",
        "        if inside, empty and not seen:",
        "            dfs(nr, nc, steps + 1)",
        "    unmark (r, c)      # backtrack",
        "dfs(entrance, 0)",
        "return best if finite else -1",
      ],
      code: `def nearest_exit(maze, entrance):
    m, n = len(maze), len(maze[0])
    start = tuple(entrance)
    seen = set()
    best = float("inf")

    def dfs(r, c, steps):
        nonlocal best
        if (r, c) != start and (r in (0, m - 1) or c in (0, n - 1)):
            best = min(best, steps)
            return
        seen.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            inside = 0 <= nr < m and 0 <= nc < n
            if inside and maze[nr][nc] == "." and (nr, nc) not in seen:
                dfs(nr, nc, steps + 1)
        seen.remove((r, c))

    dfs(start[0], start[1], 0)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Track the best distance",
          body:
            "The answer is the **shortest** exit distance, so the search keeps a running `best`, starting at infinity.\n\nEvery time a route reaches an exit, `best = min(best, steps)` keeps only the better one. If nothing reaches an exit, `best` stays infinite and the answer is -1.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "active" },
              caption: "row 1, col 2 is the entrance",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "best", value: "∞" },
                { name: "entrance", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Call dfs(1, 2, 0)",
          body:
            "The search starts on the entrance with 0 steps. Each call represents standing on one cell: `dfs(r, c, steps)`.\n\nThe call stack shows the current frame on top.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 2, 0)", state: "active" }] },
          ],
        },
        {
          title: "The entrance is not an exit",
          body:
            "The base case only fires on a border cell that is not the start. `(1, 2)` is interior here - and even if the entrance sat on the border it would not count.\n\nSo the call continues: mark the cell seen and look at its neighbours.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "compare" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 2, 0)", state: "active" }] },
          ],
        },
        {
          title: "Down (2, 2) is a wall",
          body:
            "The four neighbours are tried in order down, up, right, left. `(2, 2)` holds a `+`, so this branch is skipped immediately.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "active", "2,2": "muted" },
              caption: "(2, 2) is a wall - skip",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "1, 2" },
                { name: "skipped", value: "(2, 2)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Up (0, 2): open → recurse",
          body:
            "`(0, 2)` is empty and unseen, so the search steps into it: `dfs(0, 2, 1)`. The old frame waits underneath.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "visited", "0,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 2, 1)", state: "active" },
                { name: "dfs(1, 2, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0, 2) is on the border → best = 1",
          body:
            "Row 0 is a border row, so this cell is an exit. Record `best = min(∞, 1) = 1` and return without exploring deeper - a longer route through here could never beat 1.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "visited", "0,2": "found" },
              caption: "exit reached after 1 step",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 2, 1)", state: "returning" },
                { name: "dfs(1, 2, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Backtrack, then left: dfs(1, 1, 1)",
          body:
            "After the up-branch returns, the frame continues with the remaining neighbours: right `(1, 3)` is a wall, left `(1, 1)` is open. Recurse into it.\n\nEach frame removes its cell from `seen` when it finishes, so other routes may revisit cells later.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "0,2": "visited", "1,3": "muted", "1,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 1)", state: "active" },
                { name: "dfs(1, 2, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From (1, 1): exit at 2 steps",
          body:
            "`(1, 1)` has one open neighbour: left to `(1, 0)`. That cell sits on column 0, so it is an exit at `1 + 1 = 2` steps.\n\n`best = min(1, 2)` keeps 1.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "0,2": "visited", "1,1": "visited", "1,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0, 2)", state: "returning" },
                { name: "dfs(1, 1, 1)", state: "waiting" },
                { name: "dfs(1, 2, 0)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "keep best = 1",
            },
          ],
        },
        {
          title: "All routes tried → return 1",
          body:
            "The recursion unwinds with `best = 1`. The exit at `(2, 3)` is never reached - it is surrounded by walls - and that is fine: it is an exit, just not a reachable one.\n\nIf no exit were reachable, `best` would still be infinite and the function would return -1.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "0,2": "found", "1,0": "found", "1,2": "visited", "2,3": "muted" },
              caption: "the exit at (2, 3) is walled off",
            },
            { kind: "answer", label: "return", value: "1", sub: "1 step to (0, 2)" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS from the entrance",
      tagline: "Expand outward one step at a time - the first exit reached is automatically the nearest.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "q = deque([(start_r, start_c, 0)])",
        'maze[start_r][start_c] = "+"      # entrance is not an exit',
        "while q:",
        "    r, c, steps = q.popleft()",
        "    for (dr, dc) in 4 directions:",
        "        nr, nc = r + dr, c + dc",
        "        if outside the grid: continue",
        '        if maze[nr][nc] == "+": continue',
        "        if (nr, nc) is on the border:",
        "            return steps + 1",
        '        maze[nr][nc] = "+"        # mark seen',
        "        q.append((nr, nc, steps + 1))",
        "return -1",
      ],
      code: `def nearest_exit(maze, entrance):
    m, n = len(maze), len(maze[0])
    q = deque([(entrance[0], entrance[1], 0)])
    maze[entrance[0]][entrance[1]] = "+"
    while q:
        r, c, steps = q.popleft()
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n):
                continue
            if maze[nr][nc] == "+":
                continue
            if nr in (0, m - 1) or nc in (0, n - 1):
                return steps + 1
            maze[nr][nc] = "+"
            q.append((nr, nc, steps + 1))
    return -1`,
      steps: [
        {
          title: "Seed the queue",
          body:
            "Exits are the empty border cells that are not the entrance: `(0, 2)` on the top edge, `(1, 0)` on the left edge, and `(2, 3)` in the bottom-right corner.\n\nBFS starts from the entrance at distance 0: `q = [(1, 2, 0)]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "active", "0,2": "found", "1,0": "found", "2,3": "found" },
              caption: "entrance (1,2) · exits (0,2), (1,0), (2,3)",
            },
            { kind: "vars", items: [{ name: "queue", value: "(1, 2, 0)" }] },
          ],
        },
        {
          title: "Mark the entrance seen",
          body:
            "Overwrite the entrance with a wall. Then it can never be enqueued twice - and it can never be mistaken for an exit.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "maze[1][2]", value: "'+'" }],
            },
          ],
        },
        {
          title: "Pop (1, 2, 0)",
          body:
            "The queue is FIFO: `popleft` takes the oldest entry, which is always one of the closest cells. `steps = 0` is the distance travelled to get here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "1, 2" },
                { name: "steps", value: "0" },
                { name: "queue", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Right and down are walls",
          body:
            "Look at the four neighbours in order right, down, left, up. `(1, 3)` and `(2, 2)` are both `+`, so they are skipped.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,2": "active", "1,3": "muted", "2,2": "muted" },
            },
            {
              kind: "vars",
              items: [{ name: "skipped", value: "(1, 3), (2, 2)", state: "muted" }],
            },
          ],
        },
        {
          title: "Left (1, 1) → enqueue at 1",
          body:
            "`(1, 1)` is empty and unseen. It is not on the border, so it is no exit. Mark it seen (`maze[1][1] = '+'`) and push `(1, 1, 1)`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "1,1": "visited" },
            },
            { kind: "vars", items: [{ name: "queue", value: "(1, 1, 1)" }] },
          ],
        },
        {
          title: "Up (0, 2) is on the border",
          body:
            "`(0, 2)` is empty, and row 0 makes it a border cell - an exit. (It is not the entrance, which is already a wall and cannot be revisited.)",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "0,2": "active", "1,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0, 2)" },
                { name: "border", value: "row 0" },
              ],
            },
          ],
        },
        {
          title: "Return steps + 1 = 1",
          body:
            "One more move from distance 0 reaches the exit: `return 0 + 1 = 1`.\n\nStopping early is safe: BFS pops cells in distance order, so any exit found later - like `(1, 0)` at 2 steps - is at least as far. If the queue drained first, the maze would be sealed and the answer would be -1.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why the first exit is the nearest",
            text: "Every cell at distance d is dequeued before any cell at distance d + 1, so exits are discovered in increasing distance order.",
          },
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                ["+", "+", ".", "+"],
                [".", ".", ".", "+"],
                ["+", "+", "+", "."],
              ],
              states: { "0,2": "found", "1,1": "visited", "1,2": "visited" },
              caption: "(1, 0) would take 2 steps · (2, 3) is walled off",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "first exit = nearest",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
