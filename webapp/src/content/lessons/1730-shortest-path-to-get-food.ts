import type { Lesson } from "../../lib/types";

const grid = [
  ["X", "X", "X", "X", "X", "X"],
  ["X", "*", "O", "O", "O", "X"],
  ["X", "O", "O", "#", "O", "X"],
  ["X", "X", "X", "X", "X", "X"],
];

export const shortestPathToGetFood: Lesson = {
  question: 1730,
  statement:
    "You are given an `m × n` grid where `*` is your position, `#` is food, `O` is free space and `X` is a wall. Moving up, down, left or right counts as one step. Return the number of steps in the shortest path to any food cell, or `-1` if the food is unreachable.",
  example: {
    input:
      'grid = [["X","X","X","X","X","X"],["X","*","O","O","O","X"],["X","O","O","#","O","X"],["X","X","X","X","X","X"]]',
    output: "3",
    explanation: "Start at (1,1): go right to (1,2), right to (1,3), down to the food at (2,3) - 3 steps.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "dfs-brute",
      name: "DFS brute force",
      tagline: "Walk every path, keep the shortest one that reaches food, backtrack otherwise.",
      time: "O(4^(m·n)) worst case",
      space: "O(m·n)",
      pseudocode: [
        "find start '*' · best = infinity",
        "dfs(r, c, steps, seen):",
        "    if steps >= best: return        # this path can't win",
        "    if grid[r][c] == '#': best = steps; return",
        "    for each of the 4 neighbours (nr, nc):",
        "        if inside grid, not 'X', not seen:",
        "            seen.add((nr, nc))",
        "            dfs(nr, nc, steps + 1, seen)",
        "            seen.remove((nr, nc))   # backtrack",
        "return best (or -1 if best is infinity)",
      ],
      code: `def get_food(grid):
    m, n = len(grid), len(grid[0])
    start = next((r, c) for r in range(m) for c in range(n) if grid[r][c] == '*')
    best = float('inf')
    def dfs(r, c, steps, seen):
        nonlocal best
        if steps >= best:
            return
        if grid[r][c] == '#':
            best = steps
            return
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] != 'X' and (nr, nc) not in seen:
                seen.add((nr, nc))
                dfs(nr, nc, steps + 1, seen)
                seen.remove((nr, nc))
    dfs(start[0], start[1], 0, {start})
    return best if best < float('inf') else -1`,
      steps: [
        {
          title: "Locate * and set best = ∞",
          body:
            "The scan stops at the single `*` - the start cell. `best` holds the shortest food path found so far and starts at infinity, because no path has been seen yet.\n\nDFS will walk every simple path from here. Each time it reaches food it records the length and backtracks to try another route.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "active" },
              caption: "* you · # food · O open · X wall",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "(1,1)" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First dive: right along row 1",
          body:
            "Neighbours are tried in the fixed order right, down, left, up. Right is open, so the search commits to (1,2) and keeps going right through (1,3) to (1,4).\n\nEvery cell on the way is added to `seen`, the set of cells on the **current** path.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "active" },
              caption: "highlighted cells = the current path, all in seen",
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "3" },
                { name: "seen", value: "{(1,1),(1,2),(1,3),(1,4)}" },
              ],
            },
          ],
        },
        {
          title: "At (1,4): right is a wall, turn down",
          body:
            "(1,5) is `X`, so the direction loop moves on to down: (2,4) is open and unseen, so it joins `seen` and the search recurses into it.\n\nLeft would point back to (1,3) - already on the path, so `seen` filters that out too.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited", "2,4": "active", "1,5": "muted" },
              caption: "muted = wall, skipped",
            },
            {
              kind: "vars",
              items: [
                { name: "(1,5)", value: "X → skip", state: "muted" },
                { name: "(2,4)", value: "O → enter", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First food: 5 steps",
          body:
            "From (2,4) the next open neighbour is the food cell (2,3). The path (1,1)→(1,2)→(1,3)→(1,4)→(2,4)→(2,3) used 5 steps, so `best` becomes 5 and this branch returns.\n\nBefore this, `best` was ∞ - the very first food path always wins.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited", "2,4": "visited", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "5" },
                { name: "best", value: "∞ → 5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: unmark and try other turns",
          body:
            "Returning from (2,4), the call removes it from `seen` and the loop at (1,4) has no other open neighbours. The same unwinding reaches (1,3): remove (1,4) and resume its direction loop.\n\n`seen` only ever holds the cells of the current path - that is exactly what the remove line guarantees.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "active", "1,4": "muted", "2,4": "muted", "2,3": "found" },
              caption: "muted = already explored and unmarked",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{(1,1),(1,2),(1,3)}" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Shortcut: 3 steps straight down",
          body:
            "At (1,3) the next direction is down: (2,3) is food again, this time only 3 steps from the start. Compare with the old best - `3 < 5` - so `best` drops to 3.\n\nNothing can beat 3 here: (1,1) and (2,3) are 3 grid steps apart, and every move changes the row or column by one.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "2,3": "found", "1,4": "muted", "2,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "new path", value: "3" },
                { name: "best", value: "5 → 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Prune the rest: steps ≥ 3",
          body:
            "The remaining branches start from (2,1) and (2,2). The best they could do is 1 + 2 = 3 steps - a tie at most. The guard `if steps >= best: return` cuts a branch the moment it reaches 3 steps.\n\nThat guard keeps brute force from exploding on big grids, but the worst case still explores exponentially many paths.",
          pseudoLine: 3,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "On an open grid the number of simple paths grows exponentially. The BFS approaches below never revisit a cell twice.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "active", "2,1": "muted", "2,2": "muted", "1,4": "muted", "2,4": "muted", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3" },
                { name: "remaining", value: "cut at steps ≥ 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The search finishes with `best = 3`, so the shortest path to food has 3 steps.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "right, right, down" },
          ],
        },
      ],
    },
    {
      id: "bfs-distance",
      name: "BFS with distance map",
      tagline: "A queue visits cells in rings of equal distance; the first food popped is the closest one.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dist = {start: 0} · queue = [start]",
        "while queue is not empty:",
        "    (r, c) = queue.popleft()",
        "    for each of the 4 neighbours (nr, nc):",
        "        if inside grid, not 'X', not in dist:",
        "            dist[(nr, nc)] = dist[(r, c)] + 1",
        "            if grid[nr][nc] == '#': return dist[(nr, nc)]",
        "            queue.append((nr, nc))",
        "return -1",
      ],
      code: `from collections import deque
def get_food(grid):
    m, n = len(grid), len(grid[0])
    start = next((r, c) for r in range(m) for c in range(n) if grid[r][c] == '*')
    dist = {start: 0}
    q = deque([start])
    while q:
        r, c = q.popleft()
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] != 'X' and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                if grid[nr][nc] == '#':
                    return dist[(nr, nc)]
                q.append((nr, nc))
    return -1`,
      steps: [
        {
          title: "Seed dist and queue at *",
          body:
            "The start is the only cell at distance 0, so `dist = {(1,1): 0}` and the queue holds just the start.\n\nUnlike DFS, BFS never dives deep: it processes the queue front to back, so cells leave in order of increasing distance.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "active" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(1,1)", value: "0", state: "new" }] },
            { kind: "array", label: "queue", values: ["(1,1)"], caption: "front on the left" },
          ],
        },
        {
          title: "Pop (1,1) and test its neighbours",
          body:
            "`popleft` removes the start. Its neighbours in order are right (1,2), down (2,1), left (1,0) = `X`, up (0,1) = `X`.\n\nThe condition keeps only cells inside the grid, not walls, and not already in `dist` - so exactly (1,2) and (2,1) qualify.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "active", "1,2": "compare", "2,1": "compare", "1,0": "muted", "0,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1,1)" },
                { name: "dist[(1,1)]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Neighbours are 0 + 1 = 1",
          body:
            "One step away from the start means distance `0 + 1 = 1`. Both cells are stored in `dist` and pushed onto the queue.\n\nThis is the whole BFS invariant: a cell is labelled the first time it is reached, and that first time is already the shortest.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(1,1)", value: "0" },
                { key: "(1,2)", value: "1", state: "new" },
                { key: "(2,1)", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(1,2)", "(2,1)"] },
          ],
        },
        {
          title: "Pop (1,2): look one ring further",
          body:
            "The front is now (1,2) with distance 1. Its open, unseen neighbours are right (1,3) and down (2,2); left (1,1) is already in `dist` and up is a wall.\n\nDistances are about to grow to the next ring.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "active", "1,3": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1,2)" },
                { name: "dist[(1,2)]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Both get 1 + 1 = 2",
          body:
            "`dist[(1,2)] + 1 = 2`, so (1,3) and (2,2) are labelled 2 and appended. The queue now mixes distance-1 and distance-2 cells, always in order.\n\nThe dist map is the memory cost of this approach - every reachable cell gets an entry.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(1,1)", value: "0", state: "muted" },
                { key: "(1,2)", value: "1" },
                { key: "(2,1)", value: "1" },
                { key: "(1,3)", value: "2", state: "new" },
                { key: "(2,2)", value: "2", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(2,1)", "(1,3)", "(2,2)"] },
          ],
        },
        {
          title: "Pop (2,1): (2,2) is already known",
          body:
            "From (2,1) the only open neighbour is (2,2) - but it is already in `dist` with distance 2. The membership check skips it, so no duplicate work and no overwriting a shorter distance.\n\nThat is why each cell enters the queue at most once.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "2,1": "active", "2,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "(2,2)", value: "already dist 2 → skip", state: "muted" },
                { name: "queue", value: "[(1,3),(2,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,3): food at 2 + 1 = 3",
          body:
            "The front is (1,3), distance 2. Right (1,4) is labelled 3 and queued; down is the food `#`, so `dist[(2,3)] = 2 + 1 = 3` and we return immediately.\n\nBecause the queue always pops the closest cell first, the first food popped is the shortest path - no need to search the rest.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited", "2,1": "visited", "2,2": "visited", "2,3": "found" },
            },
            {
              kind: "calc",
              label: "distance to food",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "# reached → return",
            },
          ],
        },
        {
          title: "Return 3",
          body: "The food was found at distance 3, and BFS guarantees no shorter path exists.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS level by level",
      tagline: "Process one whole ring at a time and count rings - no distance map needed.",
      time: "O(m · n)",
      space: "O(m · n) worst case for the frontier",
      pseudocode: [
        "find start '*' · frontier = [start] · steps = 0",
        "mark start visited",
        "while frontier is not empty:",
        "    steps += 1",
        "    nxt = []",
        "    for (r, c) in frontier:",
        "        for each of the 4 neighbours (nr, nc):",
        "            if outside grid or grid[nr][nc] == 'X': continue",
        "            if grid[nr][nc] == '#': return steps",
        "            grid[nr][nc] = 'X'   # mark visited",
        "            nxt.append((nr, nc))",
        "    frontier = nxt",
        "return -1",
      ],
      code: `def get_food(grid):
    m, n = len(grid), len(grid[0])
    start = next((r, c) for r in range(m) for c in range(n) if grid[r][c] == '*')
    grid[start[0]][start[1]] = 'X'
    frontier, steps = [start], 0
    while frontier:
        steps += 1
        nxt = []
        for r, c in frontier:
            for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < m and 0 <= nc < n) or grid[nr][nc] == 'X':
                    continue
                if grid[nr][nc] == '#':
                    return steps
                grid[nr][nc] = 'X'
                nxt.append((nr, nc))
        frontier = nxt
    return -1`,
      steps: [
        {
          title: "Frontier = [*], steps = 0",
          body:
            "`frontier` is the ring of cells at distance `steps` from the start - initially just the start itself. The grid is marked visited in place: the start becomes `X`.\n\nThis is the reference solution: no distance map, no queue of tuples, just one list per ring.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[(1,1)]" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "steps = 1: expand the start",
          body:
            "Increment `steps` first: everything discovered while expanding the current frontier is exactly `steps` away. From (1,1) the open neighbours are (1,2) and (2,1).\n\nWalls `X` are skipped by the `continue` guard.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "compare", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "1" },
                { name: "expanding", value: "(1,1)" },
              ],
            },
          ],
        },
        {
          title: "Both neighbours join nxt",
          body:
            "Each discovered cell is painted `X` and appended to `nxt`. Painting is the visited marker: a later neighbour that points back here will see `X` and stop.\n\nThe new frontier is the complete distance-1 ring.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "active", "2,1": "active" },
              caption: "active = the new frontier",
            },
            { kind: "array", label: "frontier", values: ["(1,2)", "(2,1)"] },
          ],
        },
        {
          title: "steps = 2: expand (1,2)",
          body:
            "The ring at distance 1 contains (1,2) and (2,1). Expanding (1,2) first: right (1,3) and down (2,2) are still open, so they become candidates for distance 2.\n\nLeft (1,1) is now `X` - already visited - so it is skipped.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "2,1": "active", "1,3": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "2" },
                { name: "nxt", value: "[(1,3), (2,2)]" },
              ],
            },
          ],
        },
        {
          title: "Expand (2,1): (2,2) is already X",
          body:
            "The second cell of the ring is (2,1). Its only open neighbour (2,2) was just painted by (1,2), so the `grid[nr][nc] == 'X'` guard skips it.\n\nNote there is no explicit “visited” set - the grid itself remembers.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "2,1": "visited", "2,2": "muted", "1,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "(2,2)", value: "already X → skip", state: "muted" },
                { name: "nxt", value: "[(1,3), (2,2)]" },
              ],
            },
          ],
        },
        {
          title: "steps = 3: expand (1,3) → food",
          body:
            "The distance-2 ring is [(1,3), (2,2)]. Expanding (1,3): right (1,4) is open, and down is the food `#`. The food is found while `steps = 3`, so return 3.\n\nNo distance was ever stored per cell - the ring counter did the job.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "2,1": "visited", "2,2": "visited", "1,3": "visited", "1,4": "visited", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "3", state: "found" },
                { name: "grid[2][3]", value: "# → return", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Same answer as the distance-map BFS, with less bookkeeping: the frontier list plus the in-place `X` marks are enough.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,2": "visited", "1,3": "visited", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "shortest path to any food" },
          ],
        },
      ],
    },
  ],
};
