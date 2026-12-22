import type { Lesson } from "../../lib/types";

export const shortestPathInBinaryMatrix: Lesson = {
  question: 1091,
  statement:
    "Given an `n × n` binary matrix `grid`, return the length of the shortest clear path from the top-left cell `(0, 0)` to the bottom-right cell `(n − 1, n − 1)`, or `-1` if none exists. A clear path only visits `0` cells, every step connects 8-directionally (edge or corner), and the length counts the visited cells.",
  example: {
    input: "grid = [[0,1],[1,0]]",
    output: "2",
    explanation:
      "From (0,0) the only clear neighbor is (1,1) diagonally, so the path is (0,0) → (1,1): 2 visited cells.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS over every path",
      tagline: "Walk every clear path to the exit, remember the shortest one.",
      time: "O(8^(n²)) worst case",
      space: "O(n²)",
      pseudocode: [
        "if grid[0][0] == 1: return -1",
        "best = infinity; seen = {(0, 0)}",
        "dfs(r, c, length):",
        "    if (r, c) is the bottom-right cell: best = min(best, length)",
        "    for each of the 8 neighbors (nr, nc):",
        "        if inside, clear and not seen:",
        "            mark seen; dfs(nr, nc, length + 1); unmark",
        "dfs(0, 0, 1)",
        "return best if best < infinity else -1",
      ],
      code: `from itertools import product

def shortest_path(grid):
    n = len(grid)
    if grid[0][0] == 1:
        return -1
    best = float("inf")
    seen = {(0, 0)}
    def dfs(r, c, length):
        nonlocal best
        if r == n - 1 and c == n - 1:
            best = min(best, length)
        for dr, dc in product((-1, 0, 1), repeat=2):
            nr, nc = r + dr, c + dc
            if (dr or dc) and 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                dfs(nr, nc, length + 1)
                seen.remove((nr, nc))
    dfs(0, 0, 1)
    return best if best < float("inf") else -1`,
      steps: [
        {
          title: "Start: one path cell at (0,0)",
          body:
            "The guard passes because `grid[0][0] = 0`. Every path starts at the corner and counts 1 cell, so call `dfs(0, 0, 1)` with `best = ∞`.\n\nUnlike BFS, DFS has no early exit - it must try **every** path to be sure the minimum was found.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "1,1": "compare" },
              caption: "0 = clear · 1 = wall · exit is (1,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "length", value: "1" },
                { name: "seen", value: "{(0, 0)}" },
              ],
            },
          ],
        },
        {
          title: "Is (0,0) the exit? No",
          body:
            "The exit test is `r == n - 1 and c == n - 1`. With `r = 0, c = 0` and `n - 1 = 1`: `0 == 1` is false, so `best` is not touched and the search moves on to the neighbors.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "1,1": "compare" },
            },
            { kind: "calc", left: "(0, 0)", op: "≠", right: "(1, 1)", result: "keep going" },
          ],
        },
        {
          title: "(0,1) is a wall → reject",
          body:
            "Take the neighbor `(0, 1)`: `nr = 0 + 0 = 0`, `nc = 0 + 1 = 1`. It is inside the grid, but `grid[0][1] = 1`, so the clear-cell test fails and nothing is called.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "neighbor", value: "(0, 1)" },
                { name: "grid[0][1]", value: "1", state: "found" },
                { name: "verdict", value: "wall → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,0) is a wall → reject",
          body:
            "Another in-bounds neighbor, `(1, 0)`: `grid[1][0] = 1` as well - also rejected. Of the 8 offsets, only three land inside this 2×2 grid; the rest fail the bounds check.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "neighbor", value: "(1, 0)" },
                { name: "grid[1][0]", value: "1", state: "found" },
                { name: "verdict", value: "wall → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,1) is clear → recurse with length 2",
          body:
            "The last in-bounds neighbor is `(1,1)` - diagonal, which is allowed because moves are 8-directional. `grid[1][1] = 0` and it is not in `seen`.\n\nCompute the new length first: `length + 1 = 1 + 1 = 2`, then mark `(1,1)` and call `dfs(1, 1, 2)`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,1": "active" },
              caption: "diagonal move (0,0) → (1,1)",
            },
            { kind: "calc", label: "length + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "seen", value: "{(0, 0), (1, 1)}" }] },
          ],
        },
        {
          title: "At (1,1) - it is the exit",
          body:
            "Now both `r == n - 1` and `c == n - 1` hold (`1 == 1`) → true. Update: `best = min(∞, 2) = 2`.\n\nThe function still loops over neighbors (all outside or already seen) and then returns; the path is complete.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "best = min(best, length)",
              left: "∞",
              op: "min",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "first complete path",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Backtrack: no other path → return 2",
          body:
            "On the way back `seen.remove((1,1))` undoes the mark, and `(0,0)` has no other clear neighbor, so the search ends with `best = 2`.\n\nEvery simple path is explored before answering - correct, but exponential in the number of cells.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the only clear path: (0,0) → (1,1)" },
          ],
        },
      ],
    },
    {
      id: "bfs-distance",
      name: "BFS with a distance grid",
      tagline: "Expand in all 8 directions at once; the first time you reach a cell is the shortest way there.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "if start is blocked: return -1",
        "dist[0][0] = 1; queue = [(0, 0)]",
        "while queue:",
        "    (r, c) = pop front",
        "    if (r, c) is the exit: return dist[r][c]",
        "    for each of the 8 neighbors (nr, nc):",
        "        if inside, clear and unvisited:",
        "            dist[nr][nc] = dist[r][c] + 1",
        "            enqueue (nr, nc)",
        "return -1",
      ],
      code: `from collections import deque
from itertools import product

def shortest_path(grid):
    n = len(grid)
    if grid[0][0] == 1:
        return -1
    dist = [[-1] * n for _ in range(n)]
    dist[0][0] = 1
    q = deque([(0, 0)])
    while q:
        r, c = q.popleft()
        if r == n - 1 and c == n - 1:
            return dist[r][c]
        for dr, dc in product((-1, 0, 1), repeat=2):
            nr, nc = r + dr, c + dc
            if (dr or dc) and 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0 and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return -1`,
      steps: [
        {
          title: "dist[0][0] = 1, start queued",
          body:
            "`grid[0][0] = 0`, so the guard passes. `dist[r][c]` will hold the shortest path length to each cell, or −1 while unvisited; the start has distance 1 and enters the queue.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active" },
              caption: "0 = clear · 1 = wall",
            },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [1, -1],
                [-1, -1],
              ],
              states: { "0,0": "active" },
              caption: "−1 = not reached yet",
            },
            { kind: "vars", items: [{ name: "queue", value: "[(0, 0)]" }] },
          ],
        },
        {
          title: "Pop (0,0): not the exit",
          body:
            "Take the front of the queue. `(r, c) = (0, 0)` is compared with the exit `(n − 1, n − 1) = (1, 1)` - not equal, so we expand its neighbors instead of returning.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [1, -1],
                [-1, -1],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "(0, 0)", op: "≠", right: "(1, 1)", result: "keep going" },
            { kind: "vars", items: [{ name: "r", value: "0" }, { name: "c", value: "0" }] },
          ],
        },
        {
          title: "Neighbor (0,1): wall",
          body:
            "For `(nr, nc) = (0, 1)`: inside the grid, but `grid[0][1] = 1` - the clear test fails, so no distance is written.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "compare" },
            },
            { kind: "vars", items: [{ name: "neighbor", value: "(0, 1)" }, { name: "grid", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Neighbor (1,0): wall",
          body:
            "`(1, 0)` is inside too, and `grid[1][0] = 1` as well - rejected. Five of the eight offsets land outside the 2×2 grid and fail the bounds check in the same `if`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,0": "compare" },
            },
            { kind: "vars", items: [{ name: "neighbor", value: "(1, 0)" }, { name: "grid", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Neighbor (1,1): dist = 1 + 1 = 2",
          body:
            "`(1,1)` is clear and still has `dist = -1`, so it is unvisited. Compute its distance from the current cell **before** enqueueing: `dist[1][1] = dist[0][0] + 1 = 1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "dist[1][1] = dist[0][0] + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [1, -1],
                [-1, 2],
              ],
              states: { "1,1": "found" },
              caption: "2 written before the cell is queued",
            },
          ],
        },
        {
          title: "Enqueue (1,1)",
          body:
            "Only now does `(1,1)` enter the queue. Writing the distance first and enqueueing second is what keeps the invariant: a queued cell always already knows its distance.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [1, -1],
                [-1, 2],
              ],
              states: { "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[(1, 1)]" }] },
          ],
        },
        {
          title: "Pop (1,1): exit → return 2",
          body:
            "The next pop is the bottom-right corner: `(1,1) == (n−1, n−1)` → return `dist[1][1] = 2`.\n\nBFS pops cells in non-decreasing distance order, so the first time the exit is popped its distance is the shortest.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS by levels",
      tagline: "Process the queue one whole layer at a time and count the layers - no distance grid needed.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "depth = 0; queue = [(0, 0)]",
        "while queue:",
        "    depth += 1",
        "    next_queue = []",
        "    for (r, c) in queue:",
        "        if inside grid and grid[r][c] == 0:",
        "            mark grid[r][c] as visited",
        "            if (r, c) is the exit: return depth",
        "            push all 8 neighbors into next_queue",
        "    queue = next_queue",
        "return -1",
      ],
      code: `from collections import deque

def shortest_path(grid):
    n = len(grid)
    directions = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
    depth = 0
    q = deque([(0, 0)])
    while q:
        depth += 1
        next_depth = deque()
        while q:
            r, c = q.popleft()
            if 0 <= r < n and 0 <= c < n and grid[r][c] == 0:
                grid[r][c] = 1
                if r == n - 1 and c == n - 1:
                    return depth
                for dr, dc in directions:
                    next_depth.append((r + dr, c + dc))
        q = next_depth
    return -1`,
      steps: [
        {
          title: "depth = 0, queue = [(0,0)]",
          body:
            "This is the reference solution's style: every check - bounds, walls, even the start - happens when a cell is popped, so no guard is needed up front.\n\n`depth` counts how many layers have been expanded; the queue holds the current layer.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active" },
              caption: "0 = clear · 1 = wall",
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "queue", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "Round 1: depth = 1",
          body:
            "Entering the outer loop increments `depth` once per layer. Every cell popped in this round has a shortest path of length 1 - it is only the start itself.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "depth", value: "1", state: "active" }, { name: "queue", value: "[(0, 0)]" }] }],
        },
        {
          title: "Pop (0,0): inside and clear",
          body:
            "Bounds first: `0 ≤ 0 < 2` and `0 ≤ 0 < 2`. Then the value: `grid[0][0] = 0`. Both checks pass, so the cell is real and walkable.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "bounds ✓", op: "and", right: "grid[0][0] = 0", result: "clear" },
          ],
        },
        {
          title: "Mark it: grid[0][0] = 1",
          body:
            "The grid itself is the visited set: writing 1 into a cleared cell means \"already processed\". No separate `seen` structure is needed.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "0,0": "visited" },
              caption: "1 now means wall OR visited",
            },
          ],
        },
        {
          title: "Is (0,0) the exit? No",
          body: "`(0,0)` is not `(1,1)`, so this layer does not end here - push its neighbors instead.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "0,0": "visited" },
            },
            { kind: "calc", left: "(0, 0)", op: "≠", right: "(1, 1)", result: "not the exit" },
          ],
        },
        {
          title: "Push all 8 neighbors - unfiltered",
          body:
            "The inner loop appends all 8 offsets without checking anything. Out-of-bounds coordinates like `(-1,-1)` go into `next_depth` too - they will simply be rejected when popped.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "next_depth",
              values: ["(−1,−1)", "(−1,0)", "(−1,1)", "(0,−1)", "(0,1)", "(1,−1)", "(1,0)", "(1,1)"],
              caption: "front on the left - bounds are checked at pop time",
            },
          ],
        },
        {
          title: "queue = next_queue (8 entries)",
          body:
            "The inner `while q` is exhausted, so the outer loop swaps in the next layer. Eight candidates, five of them outside the grid.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "vars", items: [{ name: "depth", value: "1" }, { name: "queue", value: "8 pending cells" }] }],
        },
        {
          title: "Round 2: depth = 2",
          body:
            "Every cell in this layer is 2 steps from the start. If the exit is among them, the answer is 2 - the shortest possible, since BFS never revisits a layer.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "depth", value: "2", state: "active" }, { name: "queue", value: "8 pending cells" }] }],
        },
        {
          title: "Pop (−1,−1): outside → skip",
          body:
            "`−1 < 0` fails the bounds test, so this popped coordinate is silently dropped. The next three pops - `(−1,0)`, `(−1,1)`, `(0,−1)` - are outside as well.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "−1", op: "<", right: "0 = lower bound", result: "outside → skip" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "nothing in the grid is touched by an outside pop",
            },
          ],
        },
        {
          title: "Pop (0,1): wall → skip",
          body: "Inside the grid, but `grid[0][1] = 1` - it was a wall from the beginning, so the `grid[r][c] == 0` check fails.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "0,1": "compare" },
            },
            { kind: "vars", items: [{ name: "popped", value: "(0, 1)" }, { name: "grid[0][1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pop (1,0): wall → skip",
          body:
            "The `(1,−1)` pop in between is outside and dropped; then `(1,0)` is inside but `grid[1][0] = 1`, so it is discarded too.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "1,0": "compare" },
            },
            { kind: "vars", items: [{ name: "popped", value: "(1, 0)" }, { name: "grid[1][0]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pop (1,1): clear and exit → return 2",
          body:
            "`grid[1][1] = 0`, so it is marked and then tested against the exit - it **is** the exit, so return the current `depth = 2`.\n\nThe first exit popped is always on the shortest path, because BFS expands layers in order.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
