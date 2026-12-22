import type { Lesson } from "../../lib/types";

export const shortestPathWithObstacles: Lesson = {
  question: 1293,
  statement:
    "Given an `m x n` grid where `0` is an empty cell and `1` is an obstacle, and an integer `k` - the maximum number of obstacles you may eliminate - return the minimum number of steps to walk from the top-left to the bottom-right corner, moving 4-directionally. Return `-1` if it is impossible. The start and end are always empty.",
  example: {
    input: "grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1",
    output: "6",
    explanation:
      "Break the wall at (1,0): (0,0)→(1,0)→(2,0)→(3,0)→(4,0)→(4,1)→(4,2) takes 6 steps.",
  },
  tags: ["Breadth-First Search", "Matrix", "Queue"],
  approaches: [
    {
      id: "dfs-backtracking",
      name: "DFS backtracking",
      tagline: "Walk every simple path, spend the budget on walls, keep the shortest walk found.",
      time: "O(4^(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "best = infinity",
        "dfs(0, 0, k, 0, seen={(0,0)})",
        "    if steps >= best: return",
        "    if (r, c) is the target:",
        "        best = steps",
        "        return",
        "    for each neighbor (nr, nc):",
        "        if inside, not seen, and grid[nr][nc] <= left:",
        "            seen.add((nr, nc))",
        "            dfs(nr, nc, left - grid[nr][nc], steps + 1, seen)",
        "            seen.remove((nr, nc))",
        "return -1 if best is infinity else best",
      ],
      code: `def shortest_path(grid, k):
    m, n = len(grid), len(grid[0])
    best = float("inf")

    def dfs(r, c, left, steps, seen):
        nonlocal best
        if steps >= best:
            return
        if (r, c) == (m - 1, n - 1):
            best = steps
            return
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= left:
                seen.add((nr, nc))
                dfs(nr, nc, left - grid[nr][nc], steps + 1, seen)
                seen.remove((nr, nc))

    dfs(0, 0, k, 0, {(0, 0)})
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Depth-first with a budget",
          body:
            "The most literal search: from each cell, try every neighbor. A wall costs one unit of `left`; an empty cell is free. `seen` holds the cells on the current path so we never revisit one inside the same walk.\n\n`best` starts at infinity and records the shortest walk that reaches the target.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "out", "3,1": "out", "3,2": "out" },
              caption: "0 = empty · 1 = wall · start and target are empty",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "steps", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First dive: break the wall at (1,0)",
          body:
            "Neighbors are tried down, up, right, left - so the first move is down into (1,0), a wall. `grid[1][0] = 1 <= left = 1`, so the break is allowed: `left` becomes 0 and `steps` becomes 1.\n\nThe wall stays in `seen` while we are inside this branch.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0", state: "new" },
                { name: "steps", value: "1" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Slide down column 0",
          body:
            "From (1,0) the next cells are all empty: (2,0) at step 2, (3,0) at step 3, (4,0) at step 4. Each level recurses one deeper - the path is the stack of calls.\n\nNo budget is spent on empty cells.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "3,0": "visited", "4,0": "active", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "steps", value: "4" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Right along the bottom: step 5",
          body: "(4,1) is empty, so the walk continues for free: `steps = 5`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "3,0": "visited", "4,0": "visited", "4,1": "active", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            { kind: "vars", items: [{ name: "steps", value: "5" }] },
          ],
        },
        {
          title: "Target at step 6 → best = 6",
          body:
            "(4,2) is the target, so record `best = 6` and return from this call.\n\nNow the recursion backtracks: other paths are explored, but any branch that reaches `steps >= 6` is cut immediately.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found", "4,1": "found", "4,2": "found", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            { kind: "vars", label: "best so far", items: [{ name: "best", value: "6", state: "new" }, { name: "steps", value: "6" }] },
          ],
        },
        {
          title: "Every other branch is pruned",
          body:
            "The check at the top of `dfs` is what keeps this bearable: `if steps >= best: return`. With `best = 6`, no branch is followed past depth 6.\n\nNo walk can be shorter than the 6 Manhattan steps between the corners, so once `best` hits 6 every deeper branch is pointless - the check cuts them all.",
          pseudoLine: 3,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Still exponential",
            text: "Without a good `best` early, the number of simple paths explodes. The next approaches search by distance instead, so the first time they reach a cell is already the shortest.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,1": "muted", "0,2": "muted", "2,1": "muted", "2,2": "muted", "4,1": "found", "4,2": "found", "1,1": "out", "3,1": "out", "3,2": "out" },
              caption: "branches that reach depth 6 are cut",
            },
            { kind: "vars", items: [{ name: "best", value: "6" }, { name: "pruned at", value: "steps ≥ 6" }] },
          ],
        },
        {
          title: "Return 6",
          body: "No shorter walk exists, so the answer is 6.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "the shortest walk found by exhaustive search" }],
        },
      ],
    },
    {
      id: "bfs-triples",
      name: "BFS over (cell, budget)",
      tagline: "Put the remaining budget in the state, so BFS still reaches every situation in order of steps.",
      time: "O(m·n·(k+1))",
      space: "O(m·n·(k+1))",
      pseudocode: [
        "queue = [(0, 0, k, 0)]          # r, c, remaining, steps",
        "seen = {(0, 0, k)}",
        "while queue is not empty:",
        "    r, c, left, steps = queue.popleft()",
        "    if (r, c) is the target: return steps",
        "    for each neighbor (nr, nc) inside the grid:",
        "        cost = grid[nr][nc]",
        "        if cost > left or (nr, nc, left - cost) in seen:",
        "            continue",
        "        seen.add((nr, nc, left - cost))",
        "        queue.append((nr, nc, left - cost, steps + 1))",
        "return -1",
      ],
      code: `from collections import deque

def shortest_path(grid, k):
    m, n = len(grid), len(grid[0])
    queue = deque([(0, 0, k, 0)])       # r, c, remaining, steps
    seen = {(0, 0, k)}
    while queue:
        r, c, left, steps = queue.popleft()
        if (r, c) == (m - 1, n - 1):
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n):
                continue
            cost = grid[nr][nc]
            if cost > left or (nr, nc, left - cost) in seen:
                continue
            seen.add((nr, nc, left - cost))
            queue.append((nr, nc, left - cost, steps + 1))
    return -1`,
      steps: [
        {
          title: "The budget belongs in the state",
          body:
            "DFS explores deep paths before shallow ones. BFS fixes that - but only if the state is complete: standing on (2,1) with 1 break left is a **different** situation from standing there with 0 left.\n\nSo `seen` stores triples `(r, c, left)`, and the queue carries `left` along with the cell.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "state", value: "(r, c, left)" },
                { name: "seen", value: "set of triples" },
              ],
            },
          ],
        },
        {
          title: "Start: (0,0) with k = 1",
          body: "Seed the queue with the start cell, the full budget and 0 steps.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            { kind: "hash", label: "queue", entries: [{ key: "(0,0)", value: "left 1 · step 0", state: "new" }] },
          ],
        },
        {
          title: "Expand (0,0): two states",
          body:
            "Pop (0,0,1,0). Down is a wall: cost 1, so the child has `left = 0` - allowed, the wall is broken. Right is empty: `left` stays 1.\n\nBoth children are new triples, so both join the queue.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "compare", "0,1": "found", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "(1,0)", value: "left 0 · step 1", state: "active" },
                { key: "(0,1)", value: "left 1 · step 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next layer: three children",
          body:
            "(1,0,0,1) expands to (2,0) with `left = 0`. (0,1,1,1) expands to (0,2) with `left = 1` and to (1,1) - a wall - with `left = 0`.\n\nEvery child is a fresh triple, so the queue grows to three entries.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "2,0": "found", "1,1": "compare", "0,2": "found", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "(2,0)", value: "left 0 · step 2", state: "new" },
                { key: "(1,1)", value: "left 0 · step 2", state: "new" },
                { key: "(0,2)", value: "left 1 · step 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Same cell, two budgets",
          body:
            "(1,2) is reached twice at step 3: from (1,1) with `left = 0`, and from (0,2) with `left = 1`. The triples differ, so **both** are enqueued and expanded.\n\nThat is correctness by completeness - and also the waste: the `left = 0` copy can never do anything the `left = 1` copy cannot.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "visited", "1,1": "visited", "1,2": "active", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "(1,2) via (1,1)", value: "left 0 · step 3" },
                { name: "(1,2) via (0,2)", value: "left 1 · step 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Spend the last unit at (3,2)",
          body:
            "The copy (2,2,1,4) reaches the wall (3,2): cost 1, `left` becomes 0, so (3,2,0,5) is enqueued. The copy (2,2,0,4) cannot do that - for it the wall is too expensive.\n\nOne step later BFS pops the target (4,2) at `steps = 6`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "2,2": "visited", "3,2": "active", "4,2": "found", "1,1": "out", "3,1": "out" },
            },
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "(3,2)", value: "left 0 · step 5", state: "active" },
                { key: "(4,2)", value: "left 0 · step 6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Target popped → return 6",
          body:
            "BFS pops states in increasing `steps`, so the first time the target leaves the queue, 6 is the minimum. Return it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "first target state popped · O(m·n·(k+1)) states" }],
        },
      ],
    },
    {
      id: "bfs-best-budget",
      name: "BFS with best budget per cell",
      tagline: "Remember the most budget you ever had on each cell - a later visit is only worth it if it brings more.",
      time: "O(m·n·(k+1))",
      space: "O(m·n)",
      pseudocode: [
        "best = {(0, 0): k}            # cell -> most remaining ever seen",
        "queue = [(0, 0, k, 0)]",
        "while queue is not empty:",
        "    r, c, left, steps = queue.popleft()",
        "    if (r, c) is the target: return steps",
        "    for each neighbor (nr, nc) inside the grid:",
        "        nleft = left - grid[nr][nc]",
        "        if nleft < 0 or best[(nr, nc)] >= nleft:",
        "            continue",
        "        best[(nr, nc)] = nleft",
        "        queue.append((nr, nc, nleft, steps + 1))",
        "return -1",
      ],
      code: `from collections import deque

def shortest_path(grid, k):
    m, n = len(grid), len(grid[0])
    best = {(0, 0): k}                  # cell -> most remaining ever seen
    queue = deque([(0, 0, k, 0)])       # r, c, remaining, steps
    while queue:
        r, c, left, steps = queue.popleft()
        if (r, c) == (m - 1, n - 1):
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n):
                continue
            nleft = left - grid[nr][nc]
            if nleft < 0 or best.get((nr, nc), -1) >= nleft:
                continue
            best[(nr, nc)] = nleft
            queue.append((nr, nc, nleft, steps + 1))
    return -1`,
      steps: [
        {
          title: "Prune dominated states",
          body:
            "If we ever stood on a cell with **more** budget left, then a new arrival with less budget is dominated: the old state could do everything the new one can, and it arrived no later.\n\nSo keep `best[(r, c)] = the most remaining budget ever seen there` and drop anything that does not strictly improve it.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [{ key: "(0,0)", value: "left 1", state: "active" }],
              emptyHint: "one entry per cell at most",
            },
            { kind: "vars", items: [{ name: "rule", value: "enqueue only if nleft > best[cell]" }] },
          ],
        },
        {
          title: "Start: (0,0) with k = 1",
          body: "Same queue as before, but the visited structure is now a small table: `best = {(0,0): 1}`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            { kind: "hash", label: "best", entries: [{ key: "(0,0)", value: "left 1", state: "new" }] },
          ],
        },
        {
          title: "Expand (0,0)",
          body:
            "Down into the wall (1,0): `nleft = 1 − 1 = 0`, and `best[(1,0)]` is empty → record 0. Right to (0,1): `nleft = 1` → record 1.\n\nBoth are strict improvements, so both are enqueued.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "1,0": "found", "0,1": "found", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "(0,0)", value: "left 1" },
                { key: "(1,0)", value: "left 0", state: "new" },
                { key: "(0,1)", value: "left 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand the next layer",
          body:
            "(1,0,0) reaches (2,0) with 0. (0,1,1) reaches (0,2) with 1 and breaks (1,1) to 0.\n\nEach cell gets its first entry.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "0,1": "visited", "1,0": "visited", "2,0": "found", "1,1": "found", "0,2": "found", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "(0,0)", value: "left 1" },
                { key: "(1,0)", value: "left 0" },
                { key: "(0,1)", value: "left 1" },
                { key: "(2,0)", value: "left 0", state: "new" },
                { key: "(1,1)", value: "left 0", state: "new" },
                { key: "(0,2)", value: "left 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,2) first arrives with left 0",
          body:
            "From (1,1): `nleft = 0 − 0 = 0`. No entry yet, so `0 >= 0` is false (best is −1) → allowed, and `best[(1,2)] = 0`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "1,1": "visited", "1,2": "active", "0,2": "found", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "(1,2)", value: "left 0", state: "new" },
                { key: "(0,2)", value: "left 1" },
              ],
            },
            { kind: "calc", left: "−1", op: "≥", right: "0", result: "False", verdictText: "no entry → allowed" },
          ],
        },
        {
          title: "(1,2) again with left 1 → upgrade",
          body:
            "Now (0,2,1) reaches (1,2) with `nleft = 1`. The stored best is 0, and `0 >= 1` is false, so this state is allowed too - the cell is enqueued again because it arrives **richer**.\n\nWith `left = 0` it would have been dropped. That is the whole difference from the triple-set BFS.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [{ key: "(1,2)", value: "left 0 → 1", state: "new" }],
            },
            { kind: "calc", left: "0", op: "≥", right: "1", result: "False", verdictText: "0 ≥ 1 is false → enqueue" },
          ],
        },
        {
          title: "Drain the queue",
          body:
            "(4,0,0,4) is popped and reaches (4,1) with 0 - a first entry. Then (4,1,0,5) reaches the target (4,2) at step 6.\n\nOther arrivals at (4,2) come with the same 0 and are pruned, so the target state is expanded exactly once.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [1, 1, 0],
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 0],
              ],
              states: { "4,0": "visited", "4,1": "visited", "4,2": "active", "1,1": "out", "3,1": "out", "3,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue front", value: "(4,2) left 0 · step 6" },
                { name: "best[(4,2)]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Target popped → return 6",
          body:
            "The `best` table collapses up to `k + 1` states per cell into one, and BFS order still guarantees 6 is the shortest. Return it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "one best entry per cell · O(m·n) memory" }],
        },
      ],
    },
  ],
};
