import type { Lesson } from "../../lib/types";

const GRID = [
  [0, 1, 1, 0],
  [0, 1, 1, 0],
  [0, 0, 0, 0],
];

export const minimumNumberOfDaysToDisconnectIsland: Lesson = {
  question: 1568,
  statement:
    "You are given an `m × n` binary grid where `1` is land and `0` is water. An island is a maximal group of land cells connected 4-directionally. The grid counts as connected only when it has exactly one island; zero islands or several islands means disconnected. Each day you may turn one land cell into water. Return the minimum number of days needed to disconnect the grid.",
  example: {
    input: "grid = [[0,1,1,0],[0,1,1,0],[0,0,0,0]]",
    output: "2",
    explanation:
      "Removing any single land cell leaves the other three connected, so one day is not enough. Removing the diagonal pair (0,1) and (1,2) leaves two cells that no longer touch - two days.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "remove-and-recount",
      name: "Remove each cell and recount",
      tagline: "The literal definition: cut one land cell at a time, flood fill, and see whether the island split.",
      time: "O((m·n)²)",
      space: "O(m·n)",
      pseudocode: [
        "islands(): flood fill from every unvisited land cell, return the count",
        "if islands() != 1: return 0            # already disconnected",
        "for each land cell (r, c):",
        "    grid[r][c] = 0                     # spend one day",
        "    if islands() != 1: return 1",
        "    grid[r][c] = 1                     # restore and try the next",
        "return 2                              # two cuts always suffice",
      ],
      code: `def min_days(grid):
    R, C = len(grid), len(grid[0])
    dirs = ((0, 1), (1, 0), (0, -1), (-1, 0))

    def islands():
        seen, count = set(), 0
        for r in range(R):
            for c in range(C):
                if grid[r][c] and (r, c) not in seen:
                    count += 1
                    stack = [(r, c)]
                    seen.add((r, c))
                    while stack:
                        i, j = stack.pop()
                        for di, dj in dirs:
                            ni, nj = i + di, j + dj
                            if 0 <= ni < R and 0 <= nj < C and grid[ni][nj] and (ni, nj) not in seen:
                                seen.add((ni, nj))
                                stack.append((ni, nj))
        return count

    if islands() != 1:
        return 0
    for r in range(R):
        for c in range(C):
            if grid[r][c]:
                grid[r][c] = 0
                if islands() != 1:
                    return 1
                grid[r][c] = 1
    return 2`,
      steps: [
        {
          title: "Flood fill the whole grid",
          body:
            "The scan runs in reading order, and the first land cell it meets is (0,1). From there the stack spreads up, down, left and right and swallows the entire 2×2 block.\n\n`count` increments once per island, so after the fill we know there is exactly one island.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "four land cells, one connected island",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "One island → not 0 days",
          body:
            "The early exit tests `islands() != 1`. We just measured 1, so `1 != 1` is false and the function does not return 0.\n\nThe grid is connected, so at least one day will be needed.",
          pseudoLine: 2,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "calc", left: "1", op: "≠", right: "1", result: "false" },
            { kind: "vars", items: [{ name: "days so far", value: "0" }] },
          ],
        },
        {
          title: "Try removing (0,1)",
          body:
            "The nested loops reach the first land cell and set it to water - one day spent. Flood fill again: the three remaining cells form an L and are still connected, so `islands()` is 1.\n\nThe check `1 != 1` fails, so line 30 puts the cell back before moving on.",
          pseudoLine: 5,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "out", "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "(0,1) removed - the rest is still one piece",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "(0,1)" },
                { name: "islands()", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try removing (0,2)",
          body:
            "The cell is restored and the next one is cut. This time (0,2) is gone, but (0,1), (1,1) and (1,2) still touch each other - one island again.\n\nNo return happens, so (0,2) is restored too.",
          pseudoLine: 5,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "out", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "(0,2)" },
                { name: "islands()", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try removing (1,1)",
          body:
            "The bottom-left cell of the block. Removing it leaves (0,1)-(0,2)-(1,2), a path of three cells - still one island.\n\nA full 2×2 block has no single weak cell: every cell has two neighbours inside the block.",
          pseudoLine: 5,
          codeLine: 28,
          note: {
            kind: "tip",
            title: "Why a 2×2 block resists",
            text: "Delete any one cell and the other three stay connected in a path. Only a cell with no alternative route around it can be a cut vertex.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "out", "1,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "(1,1)" },
                { name: "islands()", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try removing (1,2)",
          body:
            "The last land cell. Its removal leaves (0,1), (0,2), (1,1) - again a connected L. Every single removal has now been tested and every one kept the island whole.",
          pseudoLine: 5,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "(1,2)" },
                { name: "islands()", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No single removal works → 2",
          body:
            "The loop ends without returning 1, so the answer is 2. Two days always suffice: a corner cell of an island has at most two neighbours, so removing those neighbours cuts the corner off from everything else (tiny islands are even easier to split).\n\nSo the answer can only ever be 0, 1 or 2, and this grid needs the maximum.",
          pseudoLine: 7,
          codeLine: 31,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "no single cell is a cut vertex" },
          ],
        },
      ],
    },
    {
      id: "articulation-points",
      name: "Articulation points (Tarjan)",
      tagline: "One DFS with discovery times and low-links finds every cell whose removal splits the island.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "land = all cells with grid[r][c] == 1",
        "disc, low = {}, {}; timer = 0; cut = False",
        "dfs(v, parent):",
        "    disc[v] = low[v] = timer; timer += 1",
        "    for w in land-neighbours of v:",
        "        if w == parent: continue",
        "        if w in disc:                   # back edge",
        "            low[v] = min(low[v], disc[w])",
        "        else:                           # tree edge",
        "            dfs(w, v)",
        "            low[v] = min(low[v], low[w])",
        "            if parent is not None and low[w] >= disc[v]:",
        "                cut = True",
        "    if parent is None and children > 1: cut = True",
        "if not land: return 0",
        "dfs(min(land), None)",
        "if not all land discovered: return 0     # already several islands",
        "return 1 if cut or len(land) == 1 else 2",
      ],
      code: `def min_days(grid):
    R, C = len(grid), len(grid[0])
    land = {(r, c) for r in range(R) for c in range(C) if grid[r][c]}
    dirs = ((0, 1), (1, 0), (0, -1), (-1, 0))
    disc, low, timer, cut = {}, {}, 0, False

    def dfs(v, parent):
        nonlocal timer, cut
        disc[v] = low[v] = timer
        timer += 1
        kids = 0
        for dr, dc in dirs:
            w = (v[0] + dr, v[1] + dc)
            if w not in land or w == parent:
                continue
            if w in disc:
                low[v] = min(low[v], disc[w])
            else:
                kids += 1
                dfs(w, v)
                low[v] = min(low[v], low[w])
                if parent is not None and low[w] >= disc[v]:
                    cut = True
        if parent is None and kids > 1:
            cut = True

    if not land:
        return 0
    dfs(min(land), None)
    if len(disc) != len(land):
        return 0
    return 1 if cut or len(land) == 1 else 2`,
      steps: [
        {
          title: "Only land cells become nodes",
          body:
            "Articulation points live on the graph of land cells: each `1` is a node, and two nodes are joined when they share an edge. `land` holds the four cells of the block.\n\nThe DFS starts from `min(land) = (0,1)`, so the trace is deterministic.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "each 1 is a node; water is ignored",
            },
            { kind: "vars", items: [{ name: "land", value: "4 cells" }, { name: "start", value: "(0,1)" }] },
          ],
        },
        {
          title: "Two clocks and a flag",
          body:
            "`disc` stores the time a cell was first reached, `low` the earliest time its subtree can climb back to, `timer` is the clock and `cut` records whether any articulation point was found.\n\nAll of them start empty or zero.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "disc · low", entries: [], emptyHint: "nothing discovered yet" },
            {
              kind: "vars",
              items: [
                { name: "timer", value: "0" },
                { name: "cut", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Enter (0,1): disc = low = 0",
          body:
            "The DFS stamps the starting cell with the current clock and increments it: `disc[(0,1)] = low[(0,1)] = 0`, and `timer` becomes 1.\n\n`low` starts equal to `disc` - a lone cell can only reach itself.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "active" },
            },
            { kind: "hash", label: "disc · low", entries: [{ key: "(0,1)", value: "disc 0 · low 0", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "v=(0,1) · parent=None", state: "active" }],
            },
            { kind: "vars", items: [{ name: "timer", value: "1" }] },
          ],
        },
        {
          title: "(0,2) is unseen → descend",
          body:
            "The first neighbour in right-down-left-up order is (0,2). It is not in `disc`, so this is a tree edge: `kids` becomes 1 and `dfs((0,2), (0,1))` is called.\n\nThe new frame stamps `disc = low = 1`, so `timer` becomes 2.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "visited", "0,2": "active" },
            },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0" },
                { key: "(0,2)", value: "disc 1 · low 1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "v=(0,2) · parent=(0,1)", state: "active" },
                { name: "dfs", args: "v=(0,1) · parent=None", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "timer", value: "2" }] },
          ],
        },
        {
          title: "(1,2) is unseen → descend",
          body:
            "From (0,2) the right neighbour is water, and the next direction, down, points at the unvisited (1,2). The DFS goes one level deeper: `disc = low = 2`, `timer` becomes 3.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "visited", "0,2": "visited", "1,2": "active" },
            },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0" },
                { key: "(0,2)", value: "disc 1 · low 1" },
                { key: "(1,2)", value: "disc 2 · low 2", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "v=(1,2) · parent=(0,2)", state: "active" },
                { name: "dfs", args: "v=(0,2) · parent=(0,1)", state: "waiting" },
                { name: "dfs", args: "v=(0,1) · parent=None", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "timer", value: "3" }] },
          ],
        },
        {
          title: "(1,1) is unseen → descend",
          body:
            "From (1,2) the only unvisited land neighbour is (1,1): `disc = low = 3`, `timer` becomes 4. The call stack is now four frames deep.\n\nInside (1,1), the right neighbour is its parent (1,2) - skipped - and the remaining neighbours are water.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "visited", "0,2": "visited", "1,2": "visited", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0" },
                { key: "(0,2)", value: "disc 1 · low 1" },
                { key: "(1,2)", value: "disc 2 · low 2" },
                { key: "(1,1)", value: "disc 3 · low 3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "v=(1,1) · parent=(1,2)", state: "active" },
                { name: "dfs", args: "v=(1,2) · parent=(0,2)", state: "waiting" },
                { name: "dfs", args: "v=(0,2) · parent=(0,1)", state: "waiting" },
                { name: "dfs", args: "v=(0,1) · parent=None", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "timer", value: "4" }] },
          ],
        },
        {
          title: "Back edge: (1,1) sees (0,1)",
          body:
            "The last neighbour of (1,1) is (0,1) - already discovered and not its parent. That closes a cycle, so the escape value is updated: `low[(1,1)] = min(3, disc[(0,1)] = 0) = 0`.\n\nNow the subtree of (1,1) can climb all the way back to the root.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "compare", "0,2": "visited", "1,2": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "low[(1,1)]", left: "min(3, 0)", op: "=", right: "", result: "0" },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0", state: "active" },
                { key: "(0,2)", value: "disc 1 · low 1" },
                { key: "(1,2)", value: "disc 2 · low 2" },
                { key: "(1,1)", value: "disc 3 · low 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind to (1,2): absorb low",
          body:
            "`dfs((1,1))` returns. Before any cut test, the parent absorbs the child's escape value: `low[(1,2)] = min(2, low[(1,1)] = 0) = 0`.\n\nThis order matters - the test in the next step uses the updated value.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "low[(1,2)]", left: "min(2, 0)", op: "=", right: "", result: "0" },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0" },
                { key: "(0,2)", value: "disc 1 · low 1" },
                { key: "(1,2)", value: "disc 2 · low 0", state: "found" },
                { key: "(1,1)", value: "disc 3 · low 0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "v=(1,2) · parent=(0,2)", state: "active" },
                { name: "dfs", args: "v=(0,2) · parent=(0,1)", state: "waiting" },
                { name: "dfs", args: "v=(0,1) · parent=None", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Test: low[(1,1)] >= disc[(1,2)]?",
          body:
            "The condition `low[w] >= disc[v]` asks: can the child's subtree reach anything discovered before `v`? Here `0 >= 2` is false - it reaches the root - so (1,2) is not an articulation point and `cut` stays false.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "2",
              result: "false",
              verdict: "too-small",
              verdictText: "the child escapes above (1,2)",
            },
            { kind: "vars", items: [{ name: "cut", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Unwind to (0,2): min(1, 0) = 0",
          body:
            "The same absorb happens one level up: `low[(0,2)] = min(1, 0) = 0`, and the test `0 >= disc[(0,2)] = 1` is again false.\n\nNo cell so far looks like a cut vertex.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "low[(0,2)]", left: "min(1, 0)", op: "=", right: "", result: "0" },
            { kind: "calc", label: "cut test", left: "0", op: ">=", right: "1", result: "false" },
            {
              kind: "hash",
              label: "disc · low",
              entries: [
                { key: "(0,1)", value: "disc 0 · low 0" },
                { key: "(0,2)", value: "disc 1 · low 0", state: "found" },
                { key: "(1,2)", value: "disc 2 · low 0" },
                { key: "(1,1)", value: "disc 3 · low 0" },
              ],
            },
          ],
        },
        {
          title: "Root check: one child is not enough",
          body:
            "Back at (0,1) the test `low[(0,2)] = 0 >= disc[(0,1)] = 0` is true - yet (0,1) has no parent and only `kids = 1`. A root is a cut vertex only with two or more DFS children, so `cut` remains false.\n\nWhy the root is special: with one child, the rest of the graph is that child's subtree, and removing the root leaves it connected.",
          pseudoLine: 14,
          codeLine: 24,
          note: {
            kind: "warn",
            title: "The root exception",
            text: "low[child] >= disc[root] is always true for the root, so the root needs its own rule: count children instead.",
          },
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "but the root has only 1 child",
            },
            {
              kind: "vars",
              items: [
                { name: "kids", value: "1" },
                { name: "cut", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "One island, no cut → 2 days",
          body:
            "`len(disc) = 4` equals `len(land) = 4`, so the grid was connected and we do not return 0. `cut` is false and there are four land cells, so the answer is 2.\n\nOne DFS settled what the brute force needed a whole flood fill per removal for - and it would return 1 the moment any cell were a cut vertex.",
          pseudoLine: 18,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "visited", "0,2": "visited", "1,1": "visited", "1,2": "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "no articulation point · O(m·n)" },
          ],
        },
      ],
    },
  ],
};
