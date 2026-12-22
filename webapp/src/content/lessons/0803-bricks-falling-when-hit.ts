import type { Lesson } from "../../lib/types";

export const bricksFallingWhenHit: Lesson = {
  question: 803,
  statement:
    "You are given an `m x n` binary grid where `1` is a brick and `0` is empty space. A brick is stable when a chain of bricks connects it to the top row. Each hit erases the brick at `hits[i] = [r, c]`, and every brick that loses its connection to the top falls and is erased too. Return how many bricks fall after each hit - the erased brick itself is not counted.",
  example: {
    input: "grid = [[1,0,0,0],[1,1,1,0]], hits = [[1,0]]",
    output: "[2]",
    explanation: "Erasing (1,0) cuts (1,1) and (1,2) off from the top, so 2 bricks fall.",
  },
  tags: ["Array", "Union-Find", "Matrix"],
  approaches: [
    {
      id: "simulate-bfs",
      name: "Simulate every hit",
      tagline: "Erase the brick, flood-fill from the top, and count what is no longer reachable.",
      time: "O(k · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "for (r, c) in hits:",
        "    if grid[r][c] == 0:",
        "        result.append(0)",
        "        continue",
        "    before = bricks reachable from the top",
        "    grid[r][c] = 0",
        "    after = bricks reachable from the top",
        "    fallen = before - after - {(r, c)}",
        "    erase every brick in fallen",
        "    result.append(len(fallen))",
        "return result",
      ],
      code: `def hit_bricks(grid, hits):
    R, C = len(grid), len(grid[0])

    def stable():
        seen = set()
        stack = [(0, c) for c in range(C) if grid[0][c]]
        while stack:
            r, c = stack.pop()
            if (r, c) in seen:
                continue
            seen.add((r, c))
            for nr, nc in ((r-1, c), (r+1, c), (r, c-1), (r, c+1)):
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc]:
                    stack.append((nr, nc))
        return seen

    result = []
    for r, c in hits:
        if grid[r][c] == 0:
            result.append(0)
            continue
        before = stable()
        grid[r][c] = 0
        after = stable()
        fallen = before - after - {(r, c)}
        for i, j in fallen:
            grid[i][j] = 0
        result.append(len(fallen))
    return result`,
      steps: [
        {
          title: "Stable = reachable from the top",
          body:
            "A brick stays only if a chain of bricks connects it to row 0, so stability is exactly a flood fill starting on the top row.\n\nThe example has 4 bricks and one hit at `(1,0)`: `hits = [[1,0]]`.",
          pseudoLine: 1,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "active", "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "4 bricks · the hit is at (1,0)",
            },
            { kind: "vars", items: [{ name: "hits", value: "[[1,0]]" }] },
          ],
        },
        {
          title: "Seed the stack with row 0",
          body:
            "`stable()` pushes every brick of the top row - here only `(0,0)` - then pops one cell at a time and pushes its brick neighbours up, down, left and right.\n\nEvery brick the fill reaches is stable by definition.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted" },
              caption: "flood fill seeded at (0,0)",
            },
            { kind: "stack", label: "stack", items: [{ value: "(0,0)" }], topLabel: "top" },
          ],
        },
        {
          title: "The fill reaches all 4 bricks",
          body:
            "`(0,0)` pushes `(1,0)`, which pushes `(1,1)`, which pushes `(1,2)`. When the stack drains, `seen` holds all four bricks.\n\nSo before the hit, `before = 4` bricks are reachable.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited" },
              caption: "before = 4 reachable bricks",
            },
            { kind: "vars", items: [{ name: "before", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Erase the hit brick",
          body:
            "Now apply the hit: `grid[1][0] = 0`. The brick is gone, but nothing has been counted as fallen yet - the second fill decides that.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "out", "1,1": "visited", "1,2": "visited" },
              caption: "grid after erasing (1,0)",
            },
          ],
        },
        {
          title: "Refill: only (0,0) survives",
          body:
            "The flood fill starts again from the top. `(0,0)` has no brick below it anymore, so the fill stops immediately: `after = 1`.\n\n`(1,1)` and `(1,2)` are still bricks, but nothing connects them upward.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "out", "1,1": "compare", "1,2": "compare" },
              caption: "after = 1 reachable brick",
            },
            { kind: "vars", items: [{ name: "after", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Count the difference: 4 − 1 − 1",
          body:
            "Bricks reachable before but not after must have fallen. First `4 − 1 = 3`, then remove the hit brick itself, which we erased on purpose: `3 − 1 = 2`.",
          pseudoLine: 8,
          codeLine: 25,
          visual: [
            { kind: "calc", left: "4 − 1", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "before", value: "4" },
                { name: "after", value: "1" },
                { name: "hit", value: "1" },
                { name: "fallen", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Erase the fallen bricks",
          body:
            "Fallen bricks vanish immediately, so clear them before the next hit - otherwise they would wrongly support something later. The grid is now just `(0,0)`.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,0": "out", "1,1": "out", "1,2": "out" },
              caption: "after the fall",
            },
          ],
        },
        {
          title: "Return [2]",
          body:
            "`len(fallen) = 2` is appended to `result`, and since there are no more hits, `hit_bricks` returns `[2]`.\n\nEach hit re-runs a full flood fill - with 40,000 hits that is far too slow, which is what the next approaches fix.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            { kind: "answer", label: "return", value: "[2]", sub: "2 bricks fell after erasing (1,0)" },
          ],
        },
      ],
    },
    {
      id: "reverse-bfs",
      name: "Reverse time + flood fill",
      tagline: "Start from the final board and add bricks back; each restored brick reveals what had fallen.",
      time: "O(k · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "board = grid with every hit removed",
        "for (r, c) in reversed(hits):",
        "    prev = bricks reachable from the top",
        "    if grid[r][c] == 0:",
        "        result.append(0)",
        "        continue",
        "    board[r][c] = 1",
        "    now = bricks reachable from the top",
        "    result.append(max(0, now - prev - 1))",
        "return reversed(result)",
      ],
      code: `def hit_bricks(grid, hits):
    R, C = len(grid), len(grid[0])
    board = [row[:] for row in grid]
    for r, c in hits:
        board[r][c] = 0

    def stable():
        seen = set()
        stack = [(0, c) for c in range(C) if board[0][c]]
        while stack:
            r, c = stack.pop()
            if (r, c) in seen:
                continue
            seen.add((r, c))
            for nr, nc in ((r-1, c), (r+1, c), (r, c-1), (r, c+1)):
                if 0 <= nr < R and 0 <= nc < C and board[nr][nc]:
                    stack.append((nr, nc))
        return seen

    result = []
    for r, c in reversed(hits):
        prev = len(stable())
        if grid[r][c] == 0:
            result.append(0)
            continue
        board[r][c] = 1
        now = len(stable())
        result.append(max(0, now - prev - 1))
    return result[::-1]`,
      steps: [
        {
          title: "Why run time backwards?",
          body:
            "Forwards, erasing one brick can drop a whole cascade, and you must find it after every hit. Backwards, a brick is only ever **added**, so the stable region can only grow.\n\n`board` starts as the grid with every hit already removed: `(1,0)` is gone.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "active", "1,2": "active" },
              caption: "board = grid after all hits",
            },
          ],
        },
        {
          title: "Count the survivors: prev = 1",
          body:
            "Flood-fill `board` from the top. Only `(0,0)` is reachable, so `prev = 1` brick is still attached.\n\nThis is the state after every hit - the baseline for the reverse pass.",
          pseudoLine: 3,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "out", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "vars", items: [{ name: "prev", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Put the hit brick back",
          body:
            "Undo the hit in reverse order: `board[1][0] = 1`. In forward time this was the first brick erased, so anything that reconnects now depended on it.",
          pseudoLine: 7,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "compare", "1,2": "compare" },
              caption: "restored (1,0)",
            },
          ],
        },
        {
          title: "Recount: now = 4",
          body:
            "The fill can now walk `(0,0) → (1,0) → (1,1) → (1,2)`, so `now = 4` bricks are reachable.\n\nThe stable region grew by 3.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited" },
            },
            { kind: "vars", items: [{ name: "now", value: "4", state: "new" }] },
          ],
        },
        {
          title: "New bricks: 4 − 1 − 1 = 2",
          body:
            "The growth of 3 includes the brick we just restored. The rest reconnected *because* of it, so they must have fallen when it was hit: `max(0, now - prev - 1) = 2`.",
          pseudoLine: 9,
          codeLine: 28,
          visual: [
            { kind: "calc", left: "4 − 1", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "now", value: "4" },
                { name: "prev", value: "1" },
                { name: "restored", value: "1" },
                { name: "fallen", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reverse the answers: [2]",
          body:
            "Answers were produced from the last hit to the first, so flip them: `result[::-1] = [2]`.\n\nThis matches the simulation, but the reasoning is now reusable - the only repeated cost is the full fill after each brick.",
          pseudoLine: 10,
          codeLine: 29,
          visual: [
            { kind: "answer", label: "return", value: "[2]", sub: "O(k · m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "reverse-union-find",
      name: "Reverse + union-find",
      tagline: "Track components with a disjoint-set forest so each brick is merged only once.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "board = grid with every hit removed",
        "parent = one node per cell + a virtual roof",
        "size = component sizes, roof size 0",
        "union each brick with the roof (top), above and left",
        "for (r, c) in reversed(hits):",
        "    prev = size of the roof component",
        "    if grid[r][c] == 0: skip with answer 0",
        "    union (r, c) with every brick neighbour in board",
        "    if r == 0: union (r, c) with the roof",
        "    board[r][c] = 1",
        "    result.append(max(0, roof size - prev - 1))",
        "return reversed(result)",
      ],
      code: `def hit_bricks(grid, hits):
    R, C = len(grid), len(grid[0])
    roof = R * C                      # virtual brick above every column
    parent = list(range(roof + 1))
    size = [1] * (roof + 1)
    size[roof] = 0                    # the roof holds no brick itself

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        x, y = find(x), find(y)
        if x == y:
            return
        x, y = min(x, y), max(x, y)
        parent[x] = y
        size[y] += size[x]

    board = [row[:] for row in grid]
    for r, c in hits:
        board[r][c] = 0
    for r in range(R):
        for c in range(C):
            if board[r][c] and r == 0:
                union(r*C+c, roof)
            if board[r][c] and r and board[r-1][c]:
                union(r*C+c, (r-1)*C+c)
            if board[r][c] and c and board[r][c-1]:
                union(r*C+c, r*C+c-1)

    result = []
    for r, c in reversed(hits):
        prev = size[find(roof)]
        if grid[r][c] == 0:
            result.append(0)
            continue
        for nr, nc in ((r-1, c), (r+1, c), (r, c-1), (r, c+1)):
            if 0 <= nr < R and 0 <= nc < C and board[nr][nc]:
                union(r*C+c, nr*C+nc)
        if r == 0:
            union(r*C+c, roof)
        board[r][c] = 1
        result.append(max(0, size[find(roof)] - prev - 1))
    return result[::-1]`,
      steps: [
        {
          title: "Build the final board and one node per cell",
          body:
            "Remove every hit first: `board = [[1,0,0,0],[0,1,1,0]]`. Each cell gets a node `r*C + c`, and `roof = R*C = 8` is a virtual node above the grid.\n\n`size[roof] = 0` - the roof is not a brick, it only anchors components.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "active", "1,2": "active" },
              caption: "board after all hits · node id of (r,c) is r*4+c",
            },
            {
              kind: "vars",
              items: [
                { name: "roof", value: "8" },
                { name: "parent", value: "[0,1,...,8]" },
              ],
            },
          ],
        },
        {
          title: "Anchor (0,0) to the roof",
          body:
            "Sweep the board and union every brick with the roof (top row), with the brick above and with the brick left. `(0,0)` is in row 0, so `union(0, 8)` attaches it to the roof component.\n\nThe roof component now holds 1 brick.",
          pseudoLine: 4,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "hash",
              label: "components",
              entries: [{ key: "roof ∪ (0,0)", value: "size 1", state: "new" }],
            },
          ],
        },
        {
          title: "Join (1,2) to its left neighbour",
          body:
            "`(1,2)` is not in row 0 and its upper neighbour is empty, but `(1,1)` on the left is a brick: `union(6, 5)`.\n\nRoots 5 and 6 merge into root 6 with 2 bricks - a component that never touches the roof.",
          pseudoLine: 4,
          codeLine: 31,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,1": "compare", "1,2": "compare" },
            },
            {
              kind: "hash",
              label: "components",
              entries: [
                { key: "roof ∪ (0,0)", value: "size 1" },
                { key: "(1,1) ∪ (1,2)", value: "size 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reverse hit: prev = roof size = 1",
          body:
            "Walk the hits backwards. Before restoring `(1,0)`, the roof component has `prev = 1` brick - the same baseline the BFS version computed.",
          pseudoLine: 6,
          codeLine: 35,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,0": "out", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "vars", items: [{ name: "prev", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Restore (1,0): union with above",
          body:
            "The hit cell held a brick, so put it back. First union it with `(0,0)` above - that component is already attached to the roof, so its size grows: `1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 41,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,0": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "components",
              entries: [{ key: "roof ∪ (0,0) ∪ (1,0)", value: "size 2", state: "new" }],
            },
          ],
        },
        {
          title: "Union with (1,1): the chain joins",
          body:
            "Next neighbour is `(1,1)`, whose component holds `(1,1)` and `(1,2)`: size 2. Merging gives `2 + 2 = 4` bricks under the roof.\n\nWithout the restored brick this chain was cut off - exactly the 2 that fell.",
          pseudoLine: 8,
          codeLine: 41,
          visual: [
            {
              kind: "matrix",
              rows: [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "components",
              entries: [{ key: "roof component", value: "size 4", state: "new" }],
            },
          ],
        },
        {
          title: "Count: 4 − 1 − 1 = 2",
          body:
            "`board[1][0] = 1` marks the cell, then `max(0, roof size - prev - 1) = max(0, 4 - 1 - 1) = 2`.\n\nEach brick joins a component at most once, so the total work is near `O(m·n)` - the optimal approach.",
          pseudoLine: 11,
          codeLine: 45,
          visual: [
            { kind: "calc", left: "4 − 1", op: "−", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "[2]", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
  ],
};
