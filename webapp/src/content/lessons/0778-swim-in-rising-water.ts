import type { Lesson } from "../../lib/types";

export const swimInRisingWater: Lesson = {
  question: 778,
  statement:
    "You are given an `n × n` grid where `grid[i][j]` is the elevation of cell `(i, j)`. At time `t` the water level is `t`, and you can swim between two 4-directionally adjacent cells only if both elevations are at most `t`. Starting at `(0, 0)`, return the minimum `t` that lets you reach `(n-1, n-1)`.",
  example: {
    input: "grid = [[0,2],[1,3]]",
    output: "3",
    explanation:
      "At t = 2 the exit (1,1) has elevation 3 and is still dry; at t = 3 every cell is under water and reachable.",
  },
  tags: ["Binary Search", "BFS", "Heap (Priority Queue)", "Union Find", "Matrix"],
  approaches: [
    {
      id: "binary-search",
      name: "Binary search + BFS",
      tagline: "If level t works, every higher level works too - binary search the first reachable t.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "can_reach(t): BFS from (0, 0) using only cells with grid ≤ t",
        "    return whether (n-1, n-1) is visited",
        "lo, hi = grid[0][0], max of grid",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if can_reach(mid): hi = mid",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `from collections import deque

def swim_in_water(grid):
    n = len(grid)
    def can_reach(t):
        queue, seen = deque([(0, 0)]), {(0, 0)}
        while queue:
            i, j = queue.popleft()
            for x, y in ((i+1,j), (i-1,j), (i,j+1), (i,j-1)):
                if 0 <= x < n and 0 <= y < n and (x, y) not in seen and grid[x][y] <= t:
                    seen.add((x, y))
                    queue.append((x, y))
        return (n - 1, n - 1) in seen
    lo, hi = grid[0][0], max(map(max, grid))
    while lo < hi:
        mid = (lo + hi) // 2
        if can_reach(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "The answer is monotone",
          body:
            "If the exit is reachable at water level `t`, it stays reachable at every higher level: more cells become passable, none turn blocked. So `can_reach(t)` looks like False, False, True, True, ... and we can binary search for the first True.\n\nRange: `lo = grid[0][0] = 0` (every path includes the start) up to `hi = max(grid) = 3` (everything flooded).",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 2],
                [1, 3],
              ],
              caption: "elevations · the exit is (1,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body:
            "Take the middle of the current range - and only then test it.\n\nAt `t = 1` only cells with elevation ≤ 1 are passable: (0,0) with 0 and (1,0) with 1.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "mid",
              left: "(0 + 3)",
              op: "//",
              right: "2",
              result: "1",
            },
            {
              kind: "matrix",
              label: "grid at t = 1",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "active", "1,0": "active", "0,1": "muted", "1,1": "muted" },
              caption: "highlighted = passable · muted = still dry",
            },
          ],
        },
        {
          title: "Check t = 1: exit not reachable",
          body:
            "BFS from (0,0) can enter (1,0) (elevation 1), but (0,1) needs 2 and (1,1) needs 3 - both still dry. The queue empties without touching the exit.\n\n`can_reach(1) = False`, so the answer is higher: `lo = mid + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "visited", "1,0": "visited", "0,1": "muted", "1,1": "muted" },
              caption: "BFS visited 2 cells · exit untouched",
            },
            {
              kind: "calc",
              label: "lo = mid + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "t = 1 fails → lo becomes 2",
            },
          ],
        },
        {
          title: "mid = (2 + 3) // 2 = 2",
          body:
            "New range [2, 3], new middle: 2.\n\nAt `t = 2` three cells are passable - everything except the exit.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "mid",
              left: "(2 + 3)",
              op: "//",
              right: "2",
              result: "2",
            },
            {
              kind: "matrix",
              label: "grid at t = 2",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "active", "1,0": "active", "0,1": "active", "1,1": "muted" },
              caption: "(1,1) with elevation 3 is still dry",
            },
          ],
        },
        {
          title: "Check t = 2: still blocked",
          body:
            "BFS visits (0,0), (1,0) and (0,1), but (1,1) has elevation 3 > 2. The exit is walled off.\n\n`can_reach(2) = False` → `lo = 3`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "visited", "1,0": "visited", "0,1": "visited", "1,1": "muted" },
              caption: "3 visited cells · the exit is still dry",
            },
            {
              kind: "calc",
              label: "lo = mid + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "t = 2 fails → lo becomes 3",
            },
          ],
        },
        {
          title: "lo = hi = 3 → return 3",
          body:
            "The range collapsed to one value. `hi` was feasible from the start - at `t = max elevation` every cell is passable and the grid is connected - so 3 is the smallest reachable level.\n\nFlooding everything confirms it: (0,0) → (0,1) → (1,1) has maximum elevation 3.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid at t = 3",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "found", "1,0": "muted" },
              caption: "one path to the exit, bottleneck 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n² log n) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "dijkstra",
      name: "Min-heap Dijkstra",
      tagline: "Always enter the cell with the lowest bottleneck first - the exit's first pop is the answer.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "best[0][0] = grid[0][0]; heap = [(best[0][0], 0, 0)]",
        "while heap:",
        "    t, (i, j) = pop the smallest bottleneck",
        "    if (i, j) is the exit: return t",
        "    if t > best[i][j]: continue  # stale entry",
        "    for each neighbour (x, y):",
        "        nt = max(t, grid[x][y])",
        "        if nt < best[x][y]: update and push (nt, x, y)",
      ],
      code: `from heapq import heappush, heappop

def swim_in_water(grid):
    n = len(grid)
    best = [[float('inf')] * n for _ in range(n)]
    best[0][0] = grid[0][0]
    heap = [(grid[0][0], 0, 0)]
    while heap:
        t, i, j = heappop(heap)
        if (i, j) == (n - 1, n - 1):
            return t
        if t > best[i][j]:
            continue
        for x, y in ((i+1,j), (i-1,j), (i,j+1), (i,j-1)):
            if 0 <= x < n and 0 <= y < n:
                nt = max(t, grid[x][y])
                if nt < best[x][y]:
                    best[x][y] = nt
                    heappush(heap, (nt, x, y))
    return best[n - 1][n - 1]`,
      steps: [
        {
          title: "Bottleneck distance",
          body:
            "`best[i][j]` = the smallest possible maximum elevation on any path from (0,0) to (i,j). Stepping into a neighbour costs `max(current bottleneck, neighbour elevation)`.\n\nA min-heap always hands back the cell with the smallest bottleneck, so the first time the exit is popped its value is final.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found" },
              caption: "only the start is known",
            },
            { kind: "vars", items: [{ name: "heap", value: "[(0, (0,0))]" }] },
          ],
        },
        {
          title: "Pop (0, (0,0)): neighbour costs",
          body:
            "The smallest entry is 0 at the start. Compute each neighbour's bottleneck before writing anything: entering (1,0) costs `max(0, 1) = 1`; entering (0,1) costs `max(0, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "(1,0)", left: "max(0, 1)", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "(0,1)", left: "max(0, 2)", op: "=", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "heap", value: "[(0, (0,0))]" }] },
          ],
        },
        {
          title: "Write 1 and 2, push both",
          body:
            "Both costs beat ∞, so `best[1][0] = 1` and `best[0][1] = 2`, and both cells enter the heap. The heap is a queue of promises ordered by bottleneck.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, 2],
                [1, "∞"],
              ],
              states: { "1,0": "compare", "0,1": "compare" },
            },
            { kind: "vars", items: [{ name: "heap", value: "[(1, (1,0)), (2, (0,1))]" }] },
          ],
        },
        {
          title: "Pop (1, (1,0)): relax (1,1)",
          body:
            "The heap's smallest entry is 1 at (1,0). Its only unseen neighbour is the exit: `max(1, 3) = 3`, which beats ∞.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "compare" },
            },
            { kind: "calc", label: "(1,1)", left: "max(1, 3)", op: "=", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "heap", value: "[(2, (0,1)), (3, (1,1))]" }] },
          ],
        },
        {
          title: "Pop (2, (0,1)): no improvement",
          body:
            "Next smallest is 2 at (0,1). The exit neighbour computes `max(2, 3) = 3` - but `best[1][1]` is already 3, and `3 < 3` is False, so nothing is pushed.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "0,0": "visited", "1,0": "visited", "0,1": "active", "1,1": "compare" },
            },
            { kind: "calc", left: "max(2, 3)", op: "=", right: "3", result: "3" },
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "no update - keep 3" },
            { kind: "vars", items: [{ name: "heap", value: "[(3, (1,1))]" }] },
          ],
        },
        {
          title: "Pop (3, (1,1)): exit → return 3",
          body:
            "The heap now gives 3 for the exit cell. Because entries are popped in increasing bottleneck order, no path can reach the exit with a smaller maximum - 3 is optimal.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "best",
              rows: [
                [0, 2],
                [1, 3],
              ],
              states: { "1,1": "found" },
              caption: "best[1][1] = 3 is the answer",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n² log n) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Sort + union-find",
      tagline: "Raise the water cell by cell; the height where the corners connect is the answer.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "sort cells by elevation",
        "for each (h, i, j) in increasing h:",
        "    activate (i, j)",
        "    union (i, j) with every active neighbour",
        "    if (0, 0) and (n-1, n-1) share a root: return h",
        "return -1",
      ],
      code: `def swim_in_water(grid):
    n = len(grid)
    parent = list(range(n * n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    cells = sorted((grid[i][j], i, j) for i in range(n) for j in range(n))
    seen = [[False] * n for _ in range(n)]
    for h, i, j in cells:
        seen[i][j] = True
        for x, y in ((i+1,j), (i-1,j), (i,j+1), (i,j-1)):
            if 0 <= x < n and 0 <= y < n and seen[x][y]:
                parent[find(i * n + j)] = find(x * n + y)
        if find(0) == find(n * n - 1):
            return h
    return -1`,
      steps: [
        {
          title: "Raise the water one cell at a time",
          body:
            "Sort the cells by elevation. At height `h` every cell with elevation ≤ h is under water, so activate cells in that order and union each one with its already-active neighbours.\n\nThe first height where (0,0) and (n-1,n-1) share a component is the answer.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 2],
                [1, 3],
              ],
              caption: "cell values = elevations",
            },
            {
              kind: "hash",
              label: "activation order",
              entries: [
                { key: "0", value: "(0,0)" },
                { key: "1", value: "(1,0)" },
                { key: "2", value: "(0,1)" },
                { key: "3", value: "(1,1)" },
              ],
            },
          ],
        },
        {
          title: "h = 0: activate (0,0)",
          body:
            "Cell (0,0) (index 0) turns on. No neighbour is wet yet, so there is nothing to union.\n\n`find(0) = 0` and `find(3) = 3` - the corners are in different components.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "wet cells",
              rows: [
                ["●", "○"],
                ["○", "○"],
              ],
              states: { "0,0": "found", "1,0": "muted", "0,1": "muted", "1,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(3)", value: "3" },
                { name: "connected", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "h = 1: activate (1,0), union",
          body:
            "(1,0) (index 2) turns on; its neighbour (0,0) is active, so `parent[2] = 0` - one component now spans both cells.\n\n`find(0) = 0`, `find(3) = 3` → still apart.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "wet cells",
              rows: [
                ["●", "○"],
                ["●", "○"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "muted", "1,1": "muted" },
            },
            { kind: "hash", label: "parent", entries: [{ key: "2", value: "0", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(3)", value: "3" },
                { name: "connected", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "h = 2: activate (0,1), union",
          body:
            "(0,1) (index 1) joins through (0,0): `parent[1] = 0`.\n\n`find(0) = 0`, `find(3) = 3` → still apart.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "wet cells",
              rows: [
                ["●", "●"],
                ["●", "○"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "found", "1,1": "muted" },
            },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "0", state: "new" }, { key: "2", value: "0" }] },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(3)", value: "3" },
                { name: "connected", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "h = 3: activate (1,1) and union",
          body:
            "(1,1) (index 3) turns on and touches both (0,1) and (1,0), which already share root 0. Both unions fold everything into one component: `parent[3] = 0`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "wet cells",
              rows: [
                ["●", "●"],
                ["●", "●"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "found", "1,1": "found" },
            },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "0" }, { key: "2", value: "0" }, { key: "3", value: "0", state: "new" }] },
          ],
        },
        {
          title: "The corners connect → return 3",
          body:
            "`find(0) = 0` and `find(3) = 0`: the start and the exit now share a root, and 3 is the first height where that happens. Lower heights could never connect them, so 3 is the minimum.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(3)", value: "0", state: "found" },
                { name: "connected", value: "yes", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n² log n) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
