import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example. */
const grid: number[][] = [
  [0, 1],
  [1, 0],
];

export const shortestBridge: Lesson = {
  question: 934,
  statement:
    "You are given an `n × n` binary matrix `grid` containing exactly two islands - two groups of 1s connected 4-directionally. You may flip any 0 to 1. Return the smallest number of flips needed to connect the two islands into one.",
  example: {
    input: "grid = [[0,1],[1,0]]",
    output: "1",
    explanation: "The two single-cell islands are diagonal neighbours. Flipping either (0,0) or (1,1) joins them, so one flip is enough.",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "pair-manhattan",
      name: "Try every island pair",
      tagline: "Flood fill one island, then measure the grid distance from each of its cells to each cell of the other.",
      time: "O((m·n)²)",
      space: "O(m·n)",
      pseudocode: [
        "ones = every cell holding a 1",
        "first = flood_fill(ones[0])",
        "second = ones - first",
        "best = infinity",
        "for each a in first:",
        "    for each b in second:",
        "        d = |a.row - b.row| + |a.col - b.col|",
        "        best = min(best, d - 1)",
        "return best",
      ],
      code: `def shortest_bridge(grid):
    n = len(grid)
    ones = [(r, c) for r in range(n) for c in range(n) if grid[r][c] == 1]

    def island_of(start):
        cells, stack = {start}, [start]
        while stack:
            r, c = stack.pop()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 1 and (nr, nc) not in cells:
                    cells.add((nr, nc))
                    stack.append((nr, nc))
        return cells

    first = island_of(ones[0])
    second = set(ones) - first
    best = float("inf")
    for r1, c1 in first:
        for r2, c2 in second:
            d = abs(r1 - r2) + abs(c1 - c2)
            best = min(best, d - 1)
    return best`,
      steps: [
        {
          title: "Collect the 1-cells",
          body:
            "Both islands are made of 1s, so the first move is simply to list every 1-cell in row-major order: `(0,1)` comes first, then `(1,0)`.\n\nTwo 1-cells means each island is a single cell - but the code does not know that yet, it flood fills to find out.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "active", "1,0": "active" },
              caption: "exactly two islands",
            },
            { kind: "vars", label: "scan", items: [{ name: "ones", value: "[(0,1), (1,0)]" }] },
          ],
        },
        {
          title: "Flood fill from (0,1)",
          body:
            "Pop `(0,1)` and test its four neighbours: down `(1,1) = 0`, up and right are off the grid, left `(0,0) = 0`.\n\nNo neighbour holds a 1, so the stack empties and this island is exactly `{(0,1)}`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "found", "1,1": "compare", "0,0": "compare" },
              caption: "neighbours of (0,1)",
            },
            {
              kind: "hash",
              label: "neighbour values",
              entries: [
                { key: "(1,1)", value: "0" },
                { key: "(0,0)", value: "0" },
                { key: "up / right", value: "off grid", state: "muted" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(0,1)", state: "active" }], topLabel: "seed" },
          ],
        },
        {
          title: "Split into two islands",
          body:
            "`first` is the flooded island, so every other 1-cell belongs to the second one: `second = {(1,0)}`.\n\nWith exactly two islands this subtraction is all the separation we need - no second flood fill required.",
          pseudoLine: 3,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "found", "1,0": "found" } },
            {
              kind: "hash",
              label: "islands",
              entries: [
                { key: "first", value: "{(0,1)}", state: "found" },
                { key: "second", value: "{(1,0)}" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Measure the only pair",
          body:
            "For `a = (0,1)` and `b = (1,0)`: the rows differ by `|0 − 1| = 1` and the columns by `|1 − 0| = 1`.\n\nManhattan distance is their sum: `1 + 1 = 2` grid steps from one island cell to the other.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "active", "1,0": "active", "0,0": "muted", "1,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "Δrow", value: "1" },
                { name: "Δcol", value: "1" },
              ],
            },
            { kind: "calc", label: "d = |Δrow| + |Δcol|", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Bridge = d − 1",
          body:
            "A path of `d = 2` steps between the islands crosses exactly one cell that is not a 1 - that is the 0 we must flip.\n\n`best = min(∞, 2 − 1) = 1`. This is the only pair, so the loops finish.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              label: "best = min(best, d − 1)",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "best = 1",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "found", "1,0": "found", "0,0": "compare" },
              caption: "flipping (0,0) would join them - (1,1) works too",
            },
          ],
        },
        {
          title: "Return best",
          body:
            "No pair is closer than 1, so `return 1`.\n\nThe brute force is correct, but it pays for every pair of island cells - for two large islands that is a lot of pairs.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one 0 flipped joins the islands" }],
        },
      ],
    },
    {
      id: "flood-fill-bfs",
      name: "Flood fill + BFS",
      tagline: "Mark one island, then let a multi-source BFS grow through 0s until it touches the other island.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "start = first 1-cell found by scanning",
        "flood fill from start -> island",
        "queue = every island cell, distance 0",
        "while queue is not empty:",
        "    pop (r, c, dist)",
        "    for each neighbour (nr, nc):",
        "        if off-grid or already seen: skip",
        "        if grid[nr][nc] == 1: return dist",
        "        mark seen, push (nr, nc, dist + 1)",
      ],
      code: `def shortest_bridge(grid):
    n = len(grid)
    dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    start = next((r, c) for r in range(n) for c in range(n) if grid[r][c] == 1)

    island, stack = {start}, [start]
    while stack:
        r, c = stack.pop()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 1 and (nr, nc) not in island:
                island.add((nr, nc))
                stack.append((nr, nc))

    q = deque((r, c, 0) for r, c in island)
    while q:
        r, c, dist = q.popleft()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < n and 0 <= nc < n) or (nr, nc) in island:
                continue
            if grid[nr][nc] == 1:
                return dist
            island.add((nr, nc))
            q.append((nr, nc, dist + 1))`,
      steps: [
        {
          title: "Find the first 1",
          body:
            "Scan row by row until a 1 appears: `(0,1)` is the first one. This cell becomes the seed of the flood fill.\n\nNothing is decided yet - the island around it still has to be discovered.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "active" }, caption: "row-major scan stops here" },
            { kind: "vars", items: [{ name: "start", value: "(0,1)" }] },
          ],
        },
        {
          title: "Flood fill the island",
          body:
            "Pop `(0,1)` and test its neighbours: `(1,1) = 0`, `(0,0) = 0`, the other two are off the grid. No 1 is reachable, so the island is just `{(0,1)}`.\n\n`island` now marks everything the BFS will be seeded with.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "found", "1,1": "compare", "0,0": "compare" },
            },
            { kind: "hash", label: "island", entries: [{ key: "(0,1)", value: "counted", state: "found" }] },
          ],
        },
        {
          title: "Seed the queue at distance 0",
          body:
            "Every island cell enters the queue with `dist = 0`. Distance counts the 0s crossed, and we start inside the island where none were crossed.\n\nOne source cell here, but the same line seeds a whole island at once.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "found" } },
            { kind: "hash", label: "queue", entries: [{ key: "(0,1)", value: "dist 0", state: "active" }] },
          ],
        },
        {
          title: "Pop (0,1) at distance 0",
          body:
            "The queue is FIFO, so the oldest entry comes out first: `(0,1)` with `dist = 0`.\n\nIts neighbours will now be examined in the order down, up, right, left.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,1": "found" } },
            { kind: "hash", label: "queue", entries: [], emptyHint: "empty - (0,1) was just popped" },
            { kind: "vars", items: [{ name: "dist", value: "0" }] },
          ],
        },
        {
          title: "0-neighbours → distance 0 + 1",
          body:
            "Down `(1,1)` is inside the grid and holds 0; left `(0,0)` too. Each is pushed with `dist + 1 = 1`: one 0 crossed to reach it, and both join the seen set so no cell is queued twice.\n\nUp and right are off the grid, so they are skipped without a push.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "found", "1,1": "compare", "0,0": "compare" },
            },
            { kind: "calc", label: "neighbour distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "(1,1)", value: "dist 1" },
                { key: "(0,0)", value: "dist 1" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,1) at distance 1",
          body:
            "Next in line: `(1,1)` with `dist = 1`. `(0,0)` waits behind it at the same distance.\n\nNow its four neighbours are about to be tested.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,1": "visited", "0,1": "found" } },
            { kind: "hash", label: "queue", entries: [{ key: "(0,0)", value: "dist 1" }] },
            { kind: "vars", items: [{ name: "dist", value: "1" }] },
          ],
        },
        {
          title: "Neighbour (1,0) holds a 1",
          body:
            "Down and right are off the grid, up `(0,1)` is already in `island`, so only left `(1,0)` is examined: `grid[1][0] = 1` and it is not part of the first island.\n\nThat 1 can only belong to the other island - the bridge has arrived.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "1,1": "visited", "1,0": "compare", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "check (1,0)",
              entries: [
                { key: "grid[1][0]", value: "1" },
                { key: "in island?", value: "no", state: "muted" },
                { key: "verdict", value: "other island", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dist = 1",
          body:
            "The cell `(1,1)` was reached after crossing one 0, so the gap between the islands is `dist = 1`: flip one 0 and they connect.\n\nBFS visits cells in distance order, so the first touch of the other island is guaranteed shortest - `(0,0)` is still queued but can only tie or lose.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "found", "1,0": "found", "1,1": "visited", "0,0": "muted" },
            },
            { kind: "answer", label: "return", value: "1", sub: "shortest bridge length" },
          ],
        },
      ],
    },
  ],
};
