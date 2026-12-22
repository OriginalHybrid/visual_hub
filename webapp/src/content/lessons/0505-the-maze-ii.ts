import type { CellState, Lesson } from "../../lib/types";

// The canonical example maze: 0 = empty, 1 = wall.
const maze = [
  [0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 1, 0],
  [1, 1, 0, 1, 1],
  [0, 0, 0, 0, 0],
];

// Walls never change, so every matrix widget spreads this base.
const walls: Record<string, CellState> = {
  "0,2": "muted",
  "2,3": "muted",
  "3,0": "muted",
  "3,1": "muted",
  "3,3": "muted",
  "3,4": "muted",
};

export const theMazeII: Lesson = {
  question: 505,
  statement:
    "A ball sits in a maze of empty cells (`0`) and walls (`1`). In one move it rolls in a chosen direction until a wall stops it. Given `ball = [row, col]` and `hole = [row, col]`, return the shortest distance (cells travelled) for the ball to **stop** at the hole, or `-1` if that is impossible. The border acts like a wall.",
  example: {
    input:
      "maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], ball = [0,4], hole = [4,4]",
    output: "12",
    explanation:
      "One shortest route: left 1 → (0,3), down 1 → (1,3), left 3 → (1,0), down 1 → (2,0), right 2 → (2,2), down 2 → (4,2), right 2 → (4,4). Total 1+1+3+1+2+2+2 = 12.",
  },
  tags: ["Array", "Matrix", "Breadth-First Search", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "dfs-pruning",
      name: "DFS + pruning",
      tagline: "Roll all the way, recurse, and cut a branch the moment it is not shorter than what we already know.",
      time: "O(paths) worst case",
      space: "O(cells)",
      pseudocode: [
        "best = {}                        # cell -> shortest distance reached",
        "def dfs(r, c, dist):",
        "    if dist >= best.get((r, c), inf): return",
        "    best[(r, c)] = dist",
        "    for each direction (dr, dc):",
        "        (nr, nc), steps = roll(r, c, dr, dc)",
        "        if steps > 0:",
        "            dfs(nr, nc, dist + steps)",
        "dfs(start, 0)",
        "return best.get(hole, -1)",
      ],
      code: `def shortest_distance(maze, start, hole):
    rows, cols = len(maze), len(maze[0])
    best = {}

    def roll(r, c, dr, dc):
        steps = 0
        while 0 <= r + dr < rows and 0 <= c + dc < cols and maze[r + dr][c + dc] == 0:
            r, c, steps = r + dr, c + dc, steps + 1
        return (r, c), steps

    def dfs(r, c, dist):
        if dist >= best.get((r, c), float("inf")):
            return
        best[(r, c)] = dist
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            (nr, nc), steps = roll(r, c, dr, dc)
            if steps:
                dfs(nr, nc, dist + steps)

    dfs(*start, 0)
    return best.get(tuple(hole), -1)`,
      steps: [
        {
          title: "Start the search at the ball",
          body:
            "DFS commits to one direction, follows it to the stop, and recurses from there. `best` stores the shortest distance each cell has ever been reached with - it starts empty, so every cell is effectively ∞.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "4,4": "found" },
              caption: "ball at (0,4) · hole at (4,4) · walls shaded",
            },
            { kind: "hash", label: "best", entries: [], emptyHint: "nothing reached yet - every cell starts at ∞" },
          ],
        },
        {
          title: "Roll down: 2 steps to (2,4)",
          body:
            "The first direction that can move is down: the ball passes (1,4) and stops at (2,4) because (3,4) is a wall. The candidate distance is `dist + steps = 0 + 2 = 2`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "1,4": "visited", "2,4": "compare", "4,4": "found" },
              caption: "down is blocked at row 3, so the ball stops at (2,4)",
            },
            { kind: "calc", label: "candidate = dist + steps", left: "0", op: "+", right: "2", result: "2" },
            { kind: "hash", label: "best", entries: [], emptyHint: "still empty - nothing recorded yet" },
          ],
        },
        {
          title: "2 < ∞ → record best[(2,4)] = 2",
          body:
            "The stop has never been reached, so 2 beats ∞. Write it down and recurse into (2,4) with distance 2.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "visited", "1,4": "visited", "2,4": "active", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "record best[(2,4)] = 2",
            },
            { kind: "hash", label: "best", entries: [{ key: "(2,4)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "From (2,4), roll up: 2 + 2 = 4",
          body:
            "Inside the recursive call the ball tries up: 2 cells back to (0,4). Compute the candidate first: `2 + 2 = 4`.\n\nNow it has to be compared with what `best` already knows about the start.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,4": "active", "1,4": "visited", "0,4": "compare", "4,4": "found" },
              caption: "rolling up from (2,4) leads back to the start",
            },
            { kind: "calc", label: "candidate", left: "2", op: "+", right: "2", result: "4" },
            { kind: "hash", label: "best", entries: [{ key: "(0,4)", value: "0" }, { key: "(2,4)", value: "2" }] },
          ],
        },
        {
          title: "4 ≥ best[(0,4)] = 0 → prune",
          body:
            "The start already has best 0. Since `4 ≥ 0`, this call can only produce worse paths than ones already explored, so `dfs` returns immediately - no direction is tried from (0,4) a second time.\n\nThat single comparison is what keeps DFS from drowning in cycles.",
          pseudoLine: 3,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why pruning is safe",
            text: "If a cell was reached with a smaller-or-equal distance, any continuation from it would also be smaller-or-equal. The worse branch can never produce the shortest answer.",
          },
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,4": "active", "1,4": "compare", "0,4": "compare", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "best[(0,4)] = 0",
              result: "True",
              verdict: "too-big",
              verdictText: "return - this branch is cut",
            },
            { kind: "hash", label: "best", entries: [{ key: "(0,4)", value: "0", state: "found" }, { key: "(2,4)", value: "2" }] },
          ],
        },
        {
          title: "Back at the start: roll left to (0,3)",
          body:
            "The down branch finished, so the loop continues with left: 1 cell to (0,3). Candidate `0 + 1 = 1 < ∞` → record it and recurse.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "0,3": "compare", "2,4": "visited", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "1 < ∞ → record best[(0,3)] = 1",
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(2,4)", value: "2" },
                { key: "(0,3)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Then down to (1,3): 1 + 1 = 2",
          body:
            "From (0,3) the ball rolls down 1 cell to (1,3). `1 + 1 = 2 < ∞` → record. The search keeps walking like this - every arrival is compared with `best` before it may continue.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,3": "active", "1,3": "compare", "0,4": "visited", "2,4": "visited", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "2 < ∞ → record best[(1,3)] = 2",
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(2,4)", value: "2" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Every branch explored → return 12",
          body:
            "The DFS keeps rolling, recording improvements and cutting anything that cannot beat them, until the hole's entry settles at 12. No later branch can arrive cheaper than the stored value, so 12 is the answer.\n\nWithout the pruning this would enumerate every roll path - exponential in the worst case. With it, a cell only re-enters the search when its best distance improves.",
          pseudoLine: 10,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Pruning helps, but the order of exploration is blind. A pile of near-miss paths can still be visited before the winning route.",
          },
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: {
                ...walls,
                "0,4": "visited",
                "0,3": "visited",
                "1,3": "visited",
                "1,2": "visited",
                "1,1": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "3,2": "visited",
                "4,2": "visited",
                "4,3": "visited",
                "4,4": "found",
              },
              caption: "the winning route, 12 cells long",
            },
            {
              kind: "hash",
              label: "best (final)",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2" },
                { key: "(1,0)", value: "5" },
                { key: "(2,0)", value: "6" },
                { key: "(2,2)", value: "8" },
                { key: "(4,2)", value: "10" },
                { key: "(4,4)", value: "12", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "12", sub: "best[(4,4)] after every branch" },
          ],
        },
      ],
    },
    {
      id: "queue-distance-grid",
      name: "Queue + distance grid",
      tagline: "BFS-style queue, but a stop is pushed again only when its stored distance actually gets shorter.",
      time: "O(cells · edges) worst case",
      space: "O(cells)",
      pseudocode: [
        "dist = {start: 0}; queue = deque([start])",
        "while queue:",
        "    r, c = queue.popleft()",
        "    for each direction (dr, dc):",
        "        roll from (r, c) until a wall -> (nr, nc), steps",
        "        new = dist[(r, c)] + steps",
        "        if steps > 0 and new < dist.get((nr, nc), inf):",
        "            dist[(nr, nc)] = new",
        "            queue.append((nr, nc))",
        "return dist.get(hole, -1)",
      ],
      code: `from collections import deque

def shortest_distance(maze, start, hole):
    rows, cols = len(maze), len(maze[0])
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc, steps = r, c, 0
            while 0 <= nr + dr < rows and 0 <= nc + dc < cols and maze[nr + dr][nc + dc] == 0:
                nr, nc, steps = nr + dr, nc + dc, steps + 1
            new = dist[(r, c)] + steps
            if steps and new < dist.get((nr, nc), float("inf")):
                dist[(nr, nc)] = new
                queue.append((nr, nc))
    return dist.get(hole, -1)`,
      steps: [
        {
          title: "Seed the queue and the distance map",
          body:
            "A plain queue works here: pop a stop, try to improve its neighbours, push any stop that got a shorter distance. `dist` remembers the best known distance per stop - the ball starts at 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "4,4": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0", state: "new" }] },
            { kind: "vars", label: "queue", items: [{ name: "front → back", value: "(0,4)" }] },
          ],
        },
        {
          title: "Pop the first stop: (0,4)",
          body:
            "The queue hands out the oldest stop first - no priority, just arrival order. From (0,4) the ball can roll down or left; each direction is rolled fully before anything is decided.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "4,4": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0", state: "active" }] },
            { kind: "vars", label: "popped", items: [{ name: "stop", value: "(0,4)" }, { name: "distance", value: "0" }] },
          ],
        },
        {
          title: "Roll down: 0 + 2 = 2 → push (2,4)",
          body:
            "Rolling down from (0,4) stops at (2,4) after 2 cells. Candidate `dist[(0,4)] + 2 = 0 + 2 = 2`; (2,4) has no distance yet, so `2 < ∞` → store 2 and enqueue.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "1,4": "visited", "2,4": "compare", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 < ∞ → dist[(2,4)] = 2",
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0" }, { key: "(2,4)", value: "2", state: "new" }] },
            { kind: "vars", label: "queue", items: [{ name: "front → back", value: "(2,4)" }] },
          ],
        },
        {
          title: "Roll left: 0 + 1 = 1 → push (0,3)",
          body:
            "Still processing (0,4): rolling left stops at (0,3) after 1 cell. `0 + 1 = 1 < ∞` → store and enqueue.\n\nThe queue is now `[(2,4), (0,3)]` - both stops wait their turn.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "0,3": "compare", "2,4": "visited", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 < ∞ → dist[(0,3)] = 1",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(2,4)", value: "2" },
                { key: "(0,3)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", label: "queue", items: [{ name: "front → back", value: "(2,4) → (0,3)" }] },
          ],
        },
        {
          title: "Pop (2,4) at 2: rolling back costs 4",
          body:
            "The only roll from (2,4) is up, back to (0,4): 2 cells, candidate `2 + 2 = 4`. But (0,4) already has 0, and `4 < 0` is False → nothing is updated and nothing is pushed.\n\nThis check is what makes the queue version correct: a stop re-enters the queue only when it is genuinely improved.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,4": "active", "1,4": "visited", "0,4": "compare", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "dist[(0,4)] = 0",
              result: "False",
              verdict: "too-big",
              verdictText: "no update, no push",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0", state: "found" },
                { key: "(2,4)", value: "2" },
                { key: "(0,3)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,3) at 1 → (1,3) at 2",
          body:
            "Rolling down from (0,3) stops at (1,3): 1 cell, `1 + 1 = 2 < ∞` → store and push. The distance grid keeps growing one improvement at a time.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,3": "active", "1,3": "compare", "0,4": "visited", "2,4": "visited", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 < ∞ → dist[(1,3)] = 2",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(2,4)", value: "2" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,3) at 2 → (1,0) at 5",
          body:
            "Rolling left travels through (1,2) and (1,1) and stops at (1,0): 3 cells, `2 + 3 = 5` → store and push. Rolling right also stores (1,4) = 3.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "1,3": "active", "1,2": "visited", "1,1": "visited", "1,0": "compare", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "5 < ∞ → dist[(1,0)] = 5",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2" },
                { key: "(1,4)", value: "3" },
                { key: "(1,0)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (4,2) at 10 → hole at 12",
          body:
            "By now the front of the queue has reached (4,2) with distance 10, built up as (2,0) = 6, right 2 → (2,2) = 8, down 2 → (4,2) = 10. Rolling right 2 cells lands exactly on the hole: `10 + 2 = 12` → store and push.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "4,2": "active", "4,3": "visited", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "2",
              result: "12",
              verdict: "match",
              verdictText: "12 < ∞ → dist[(4,4)] = 12",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(2,0)", value: "6" },
                { key: "(2,2)", value: "8" },
                { key: "(4,2)", value: "10" },
                { key: "(4,4)", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Queue empties → return 12",
          body:
            "Later pops can only make things worse: (4,0) at 12 rolls right 4 to the hole, but `16 < 12` is False. When the queue is empty, `dist[(4,4)] = 12` is final.\n\nThe weakness: a stop can be queued many times before its distance settles, which is exactly what the heap version fixes.",
          pseudoLine: 10,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Bellman-Ford flavour",
            text: "No priority means no guarantee that the first pop of a stop is its final distance - the algorithm converges by repeated relaxation instead.",
          },
          visual: [
            { kind: "hash", label: "dist (final)", entries: [{ key: "(0,4)", value: "0" }, { key: "(4,2)", value: "10" }, { key: "(4,4)", value: "12", state: "found" }] },
            { kind: "answer", label: "return", value: "12", sub: "dist[(4,4)] after the queue drains" },
          ],
        },
      ],
    },
    {
      id: "dijkstra",
      name: "Dijkstra (min-heap)",
      tagline: "Always expand the closest stop first, so the first time the hole is popped its distance is final.",
      time: "O(V log V + E log V)",
      space: "O(V)",
      pseudocode: [
        "dist = {start: 0}; heap = [(0, start)]",
        "while heap:",
        "    d, node = heappop(heap)",
        "    if d > dist[node]: continue          # stale duplicate",
        "    if node == hole: return d",
        "    for each direction (dr, dc):",
        "        roll node until a wall -> (nr, nc), steps",
        "        new = d + steps",
        "        if steps > 0 and new < dist.get((nr, nc), inf):",
        "            dist[(nr, nc)] = new",
        "            heappush(heap, (new, (nr, nc)))",
        "return -1",
      ],
      code: `import heapq

def shortest_distance(maze, start, hole):
    rows, cols = len(maze), len(maze[0])
    dist = {tuple(start): 0}
    heap = [(0, tuple(start))]
    while heap:
        d, (r, c) = heapq.heappop(heap)
        if d > dist[(r, c)]:
            continue
        if (r, c) == tuple(hole):
            return d
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc, steps = r, c, 0
            while 0 <= nr + dr < rows and 0 <= nc + dc < cols and maze[nr + dr][nc + dc] == 0:
                nr, nc, steps = nr + dr, nc + dc, steps + 1
            new = d + steps
            if steps and new < dist.get((nr, nc), float("inf")):
                dist[(nr, nc)] = new
                heapq.heappush(heap, (new, (nr, nc)))
    return -1`,
      steps: [
        {
          title: "Seed the heap with the ball",
          body:
            "Dijkstra keeps the shortest distance known so far for every stop, and always expands the **closest** entry first. `dist` starts with the ball at 0 and the heap holds the single entry `(0, (0,4))`.\n\nWalls never enter `dist`: the ball can only stop on open cells.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "4,4": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0", state: "new" }] },
            { kind: "vars", label: "heap", items: [{ name: "(distance, stop)", value: "(0, (0,4))" }] },
          ],
        },
        {
          title: "Pop the closest entry: (0,4) at 0",
          body:
            "The heap's smallest entry is the start itself. The stale check asks whether a shorter way to this cell was already found - `0 > 0` is False, so the entry is fresh. The hole check also fails, so we roll in all four directions.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "4,4": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0,4) at 0" },
                { name: "stale?", value: "0 > 0 → no", state: "muted" },
                { name: "hole?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Roll left: 0 + 1 = 1 → relax (0,3)",
          body:
            "Rolling left from (0,4) travels 1 cell and stops at (0,3) because (0,2) is a wall. Candidate `d + steps = 0 + 1 = 1`.\n\n(The same pop also rolled down, queuing (2,4) at 2 - it waits in the heap.) (0,3) has no entry yet (∞) and `1 < ∞`, so write `dist[(0,3)] = 1` and push `(1, (0,3))`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,4": "active", "0,3": "compare", "4,4": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "1 < ∞ → relax" },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0" }, { key: "(0,3)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pop (0,3) at 1 → (1,3) at 2",
          body:
            "The heap pops (0,3) with distance 1. Rolling down goes 1 cell and stops at (1,3). Candidate `1 + 1 = 2`, which beats ∞ → record and push.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "0,3": "active", "1,3": "compare", "0,4": "visited", "4,4": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "2 < ∞ → relax" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,3) at 2 → (1,0) at 5",
          body:
            "From (1,3) the ball can roll left across (1,2) and (1,1) and stops at (1,0): 3 cells. Candidate `2 + 3 = 5 < ∞` → record.\n\nRolling right also queues (1,4) at 3.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "1,3": "active", "1,2": "visited", "1,1": "visited", "1,0": "compare", "4,4": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdictText: "5 < ∞ → relax" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(0,3)", value: "1" },
                { key: "(1,3)", value: "2" },
                { key: "(1,4)", value: "3" },
                { key: "(1,0)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,4) at 2 - a dead end",
          body:
            "Not every pop pays off. From (2,4) the only roll that moves is up, back to (0,4): `2 + 2 = 4`. But the start is already known at 0, and `4 < 0` is False, so nothing is updated and nothing is pushed - the entry is simply dropped.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,4": "active", "1,4": "visited", "0,4": "compare", "4,4": "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "dist[(0,4)] = 0",
              result: "False",
              verdict: "too-big",
              verdictText: "skip - no relax, no push",
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,4)", value: "0", state: "found" }, { key: "(0,3)", value: "1" }, { key: "(1,3)", value: "2" }] },
          ],
        },
        {
          title: "Pop (1,0) at 5 → (2,0) at 6",
          body:
            "Rolling down from (1,0) stops immediately at (2,0): 1 cell, candidate `5 + 1 = 6 < ∞` → record.\n\n((1,4) at 3 popped before this one and improved nothing.)",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "1,0": "active", "2,0": "compare", "4,4": "found" },
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdictText: "6 < ∞ → relax" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(1,0)", value: "5" },
                { key: "(1,4)", value: "3" },
                { key: "(2,0)", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,0) at 6 → (2,2) at 8",
          body:
            "Rolling right crosses (2,1) and stops at (2,2) because (2,3) is a wall. Candidate `6 + 2 = 8 < ∞` → record.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,0": "active", "2,1": "visited", "2,2": "compare", "4,4": "found" },
            },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8", verdictText: "8 < ∞ → relax" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(2,0)", value: "6" },
                { key: "(2,2)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,2) at 8 → (4,2) at 10",
          body:
            "Rolling down passes (3,2) and stops at (4,2) on the bottom edge. Candidate `8 + 2 = 10 < ∞` → record.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "2,2": "active", "3,2": "visited", "4,2": "compare", "4,4": "found" },
            },
            { kind: "calc", left: "8", op: "+", right: "2", result: "10", verdictText: "10 < ∞ → relax" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(2,2)", value: "8" },
                { key: "(4,2)", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (4,2) at 10 → hole at 12",
          body:
            "Rolling right crosses (4,3) and stops exactly on the hole (4,4): candidate `10 + 2 = 12 < ∞` → record.\n\nThe hole now has a distance, but a cheaper route could still be hiding in the heap.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: { ...walls, "4,2": "active", "4,3": "visited", "4,4": "found" },
            },
            { kind: "calc", left: "10", op: "+", right: "2", result: "12", verdictText: "12 < ∞ → relax the hole" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(4,2)", value: "10" },
                { key: "(4,4)", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (4,4) at 12 → return 12",
          body:
            "The hole is the smallest entry now, and when it is popped its distance is final: every other route to it would already be ≥ 12. The check `(4,4) == (4,4)` succeeds → return 12.\n\n((4,0) at 12 popped just before: rolling right 4 to the hole gave `16 < 12` is False, so even that long route was discarded.)",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the first pop is final",
            text: "The heap always expands the smallest tentative distance. If a shorter path to the hole existed, its prefix would have been popped earlier and the hole would already be smaller.",
          },
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: maze,
              states: {
                ...walls,
                "0,4": "visited",
                "0,3": "visited",
                "1,3": "visited",
                "1,2": "visited",
                "1,1": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "3,2": "visited",
                "4,2": "visited",
                "4,3": "visited",
                "4,4": "found",
              },
              caption: "the shortest route to the hole, 12 cells",
            },
            { kind: "answer", label: "return", value: "12", sub: "O(V log V + E log V)" },
          ],
        },
      ],
    },
  ],
};
