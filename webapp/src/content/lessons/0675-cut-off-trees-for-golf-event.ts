import type { Lesson } from "../../lib/types";

/** Canonical LeetCode forest. */
const forest: number[][] = [
  [1, 2, 3],
  [0, 0, 4],
  [7, 6, 5],
];

export const cutOffTreesForGolfEvent: Lesson = {
  question: 675,
  statement:
    "You are at the top-left corner `(0, 0)` of an `m × n` forest grid. Each cell is `0` (blocked), `1` (walkable grass) or a tree taller than `1`. Cut every tree in increasing order of height, moving one cell at a time in the four directions, and return the minimum total steps - or `-1` if some tree cannot be reached.",
  example: {
    input: "forest = [[1,2,3],[0,0,4],[7,6,5]]",
    output: "6",
    explanation:
      "Cut 2, 3, 4, 5, 6, 7 in that order - every consecutive pair is adjacent, so the walk costs 1 + 1 + 1 + 1 + 1 + 1 = 6 steps.",
  },
  tags: ["Breadth-First Search", "Heap (Priority Queue)", "Sorting", "Matrix"],
  approaches: [
    {
      id: "dfs-brute-force",
      name: "DFS: try every path",
      tagline: "For each tree, enumerate every simple path and keep the shortest one.",
      time: "O(4^(m·n)) worst case",
      space: "O(m·n)",
      pseudocode: [
        "trees = [(height, r, c) ...] sorted by height",
        "total, pos = 0, (0, 0)",
        "for height, tr, tc in trees:",
        "    best = infinity",
        "    dfs(pos, target=(tr, tc), d=0)",
        "    if best == infinity: return -1",
        "    total += best",
        "    pos = (tr, tc)",
        "return total",
        "",
        "dfs((r, c), target, d):",
        "    if d >= best: return          # prune longer paths",
        "    if (r, c) == target: best = d; return",
        "    for (nr, nc) in walkable, unvisited neighbors:",
        "        mark (nr, nc) as on-path",
        "        dfs((nr, nc), target, d + 1)",
        "        unmark (nr, nc)",
      ],
      code: `def cut_off_trees(forest):
    m, n = len(forest), len(forest[0])
    trees = sorted((h, i, j) for i, row in enumerate(forest)
                   for j, h in enumerate(row) if h > 1)
    total, pos = 0, (0, 0)
    for _, tr, tc in trees:
        best, seen = float("inf"), {pos}
        def dfs(r, c, d):
            nonlocal best
            if d >= best: return
            if (r, c) == (tr, tc):
                best = d; return
            for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if 0 <= nr < m and 0 <= nc < n and forest[nr][nc] \\
                   and (nr, nc) not in seen:
                    seen.add((nr, nc)); dfs(nr, nc, d + 1); seen.remove((nr, nc))
        dfs(*pos, 0)
        if best == float("inf"): return -1
        total, pos = total + best, (tr, tc)
    return total`,
      steps: [
        {
          title: "Sort the trees by height",
          body:
            "The cutting order is forced: the shortest tree first. Sorting every cell with `forest[i][j] > 1` by height gives exactly the order we must visit them.\n\nWhat remains is a shortest-path problem between consecutive trees - here 6 legs, each starting where the previous tree stood.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,1": "active",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
                "2,1": "active",
                "2,0": "active",
                "1,0": "out",
                "1,1": "out",
              },
              caption: "cells > 1 are trees; 0s are walls",
            },
            {
              kind: "array",
              label: "trees in cutting order",
              values: [2, 3, 4, 5, 6, 7],
              indexLabels: ["(0,1)", "(0,2)", "(1,2)", "(2,2)", "(2,1)", "(2,0)"],
              states: { 0: "active" },
              caption: "height above, position below",
            },
          ],
        },
        {
          title: "Leg 1: target is 2 at (0,1)",
          body:
            "`pos` starts at `(0, 0)` and the first target is the tree of height 2 at `(0, 1)`. `best` starts at infinity - no path found yet - and `seen` holds the cells on the current path, initially just the start.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "active",
                "0,1": "found",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
                "1,0": "out",
                "1,1": "out",
              },
              caption: "start (0,0) → target (0,1)",
            },
            {
              kind: "hash",
              label: "seen (path)",
              entries: [{ key: "(0,0)", value: "on path" }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Neighbor (1,0): blocked",
          body:
            "The neighbor loop tries `(r+1, c) = (1, 0)` first. The bounds check passes (`0 <= 1 < 3`, `0 <= 0 < 3`), but `forest[1][0] = 0` - a wall.\n\nThe condition fails before any recursion, so this direction is skipped.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "active",
                "0,1": "found",
                "1,0": "out",
                "1,1": "out",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "forest[1][0]", value: "0" },
                { name: "verdict", value: "wall → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbor (0,1): enter with d + 1",
          body:
            "Next neighbor: `(0, 1)`. Inside the grid, walkable (height 2), not on the path. Before recursing we compute the depth we would enter with: `d + 1 = 0 + 1 = 1`.\n\nThen `(0, 1)` is marked on-path and `dfs(0, 1, 1)` is called.",
          pseudoLine: 16,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "visited",
                "0,1": "compare",
                "1,0": "out",
                "1,1": "out",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
              },
            },
            { kind: "calc", label: "depth of the call", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "seen (path)",
              entries: [
                { key: "(0,0)", value: "on path" },
                { key: "(0,1)", value: "on path", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Prune check: 1 >= ∞?",
          body:
            "Every call starts by comparing its depth with the best path found so far: `if d >= best: return`.\n\nHere `d = 1` and `best = ∞`, so `1 >= ∞` is false - the search continues. On a later path this same check would cut off anything that cannot beat the record.",
          pseudoLine: 12,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "best", value: "∞" },
                { name: "d >= best", value: "false → continue", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "active", "1,0": "out", "1,1": "out" },
            },
          ],
        },
        {
          title: "Reached the target: best = 1",
          body:
            "Now compare the cell with the target: `(0, 1) == (0, 1)`. Equal - so the current depth becomes the new record: `best = 1`, and the call returns.\n\nAfterwards `(0, 1)` is removed from `seen` again, so other paths may reuse it.",
          pseudoLine: 13,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "seen after return", value: "{(0,0)}" },
              ],
            },
          ],
        },
        {
          title: "Add the leg: total = 0 + 1",
          body:
            "Back in the outer loop the leg is finished: `total = 0 + 1 = 1`, and `pos` moves onto the tree we just cut, `(0, 1)` - the next search starts there.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "pos", value: "(0,1)" },
              ],
            },
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out", "0,2": "muted" },
            },
          ],
        },
        {
          title: "Repeat for all six trees",
          body:
            "The same procedure runs for 3, 4, 5, 6 and 7. In this forest every next tree is adjacent to the previous one, so every leg costs exactly 1 step: `1 + 1 + 1 + 1 + 1 + 1 = 6`.\n\nIn a real forest a leg can be long - DFS pays for it by exploring paths exhaustively, which is why this version is only for understanding.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Without a distance guarantee, DFS may walk huge detours before finding the target. The pruning helps, but the worst case stays exponential - a BFS finds the shortest leg directly.",
          },
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "visited",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
                "1,0": "out",
                "1,1": "out",
              },
              caption: "one leg per tree, always to the shortest remaining one",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "6", state: "found" }],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "All trees are cut, so `return total` gives 6. Correct - but the running time grows exponentially with the number of open cells; the next approach fixes that.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "6 legs × 1 step" }],
        },
      ],
    },
    {
      id: "bfs-per-leg",
      name: "Sort + BFS per tree",
      tagline: "Cut in sorted order; between two trees a BFS finds the exact shortest leg.",
      time: "O(t · m·n)",
      space: "O(m·n)",
      pseudocode: [
        "trees = [(height, r, c) ...] sorted by height",
        "total, pos = 0, (0, 0)",
        "for height, tr, tc in trees:",
        "    queue = [pos], dist = {pos: 0}",
        "    while queue and target not reached:",
        "        (r, c) = queue.popleft()",
        "        if (r, c) == (tr, tc): step = dist[(r, c)]",
        "        for (nr, nc) in 4 neighbors:",
        "            if inside and walkable and not visited:",
        "                dist[(nr, nc)] = dist[(r, c)] + 1",
        "                queue.append((nr, nc))",
        "    if target never reached: return -1",
        "    total += step",
        "    pos = (tr, tc)",
        "return total",
      ],
      code: `from collections import deque
def cut_off_trees(forest):
    m, n = len(forest), len(forest[0])
    ok = lambda r, c: 0 <= r < m and 0 <= c < n
    trees = sorted((h, i, j) for i, row in enumerate(forest)
                   for j, h in enumerate(row) if h > 1)
    total, pos = 0, (0, 0)
    for _, tr, tc in trees:
        q, dist = deque([pos]), {pos: 0}
        step = -1
        while q and step < 0:
            r, c = q.popleft()
            if (r, c) == (tr, tc): step = dist[(r, c)]
            for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if ok(nr, nc) and forest[nr][nc] and (nr, nc) not in dist:
                    dist[(nr, nc)] = dist[(r, c)] + 1
                    q.append((nr, nc))
        if step < 0: return -1
        total, pos = total + step, (tr, tc)
    return total`,
      steps: [
        {
          title: "Leg 1: seed the queue",
          body:
            "BFS explores by distance: the queue holds cells in order of their distance from the start, and `dist` remembers the distance of every cell the first time it is reached.\n\nFor the first leg: `pos = (0, 0)`, target `(0, 1)`, `q = [(0, 0)]`, `dist = {(0, 0): 0}`, and `step = -1` means 'not found yet'.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "active", "0,1": "found", "1,0": "out", "1,1": "out" },
              caption: "leg 1: (0,0) → (0,1)",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [{ key: "(0,0)", value: "0" }],
            },
            { kind: "array", label: "queue", values: ["(0,0)"], caption: "front is on the left" },
            { kind: "vars", items: [{ name: "step", value: "-1" }] },
          ],
        },
        {
          title: "Pop (0,0) - is it the target?",
          body:
            "`q.popleft()` returns `(0, 0)`. Compare it with the target `(0, 1)`: not equal, so no distance is recorded yet - the cell is simply expanded.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0,0)" },
                { name: "target", value: "(0,1)" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
          ],
        },
        {
          title: "Check the four neighbors",
          body:
            "For each neighbor, three questions in order: inside the grid? walkable? unvisited?\n\n`(1, 0)` is inside but `forest[1][0] = 0` → blocked. `(-1, 0)` and `(0, -1)` are outside. `(0, 1)` passes all three checks.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "compare", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "hash",
              label: "neighbor checks",
              entries: [
                { key: "(1,0)", value: "inside, but wall → skip", state: "muted" },
                { key: "(-1,0)", value: "outside → skip", state: "muted" },
                { key: "(0,1)", value: "inside, walkable, new", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dist[(0,1)] = 0 + 1 = 1",
          body:
            "Only now, after the checks pass, the distance is computed: one more than the distance of the cell we came from - `dist[(0, 0)] + 1 = 1`. The neighbor is recorded and appended to the queue.\n\nThis is the invariant: a cell enters the queue only with its final shortest distance.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "new distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(0,1)"] },
          ],
        },
        {
          title: "Pop (0,1): target → step = 1",
          body:
            "The next pop is `(0, 1)`. Compare with the target: equal, so `step = dist[(0, 1)] = 1` and the while loop stops (its condition `step < 0` is now false).",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "step", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Add the leg: total = 0 + 1",
          body:
            "`total` becomes `0 + 1 = 1` and `pos` jumps to `(0, 1)`. BFS stopped as soon as the target left the queue - cells farther away were never touched.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "pos", value: "(0,1)" },
              ],
            },
          ],
        },
        {
          title: "Leg 2: BFS from (0,1)",
          body:
            "Everything resets except `total`: `q = [(0, 1)]`, `dist = {(0, 1): 0}`, target `(0, 2)`. Expanding `(0, 1)` computes `dist[(0, 2)] = 0 + 1 = 1` (and `dist[(0, 0)] = 1`), then `(0, 2)` pops as the target.\n\n`total = 1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "active", "0,2": "found", "1,0": "out", "1,1": "out" },
              caption: "leg 2: (0,1) → (0,2)",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "step", value: "1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Six legs, six steps",
          body:
            "The ring of trees is walked once - `2 → 3 → 4 → 5 → 6 → 7` - every leg exactly 1 step, so the total is 6. Each BFS touches at most the cells of one leg: `O(m·n)` per tree.\n\nIf a tree were walled off, its BFS would empty the queue with `step = -1`, and line 18 would return -1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "visited",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
                "1,0": "out",
                "1,1": "out",
              },
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "6", state: "found" }],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "All legs added up, `return total` yields 6. BFS is exact and linear per leg - a solid interview answer. The next approach keeps the exactness but explores fewer cells.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(t · m·n) time · O(m·n) space" }],
        },
      ],
    },
    {
      id: "astar",
      name: "Sort + A* search",
      tagline: "BFS with a compass: expand the cell with the smallest g + Manhattan estimate first.",
      time: "O(t · m·n log(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "trees = [(height, r, c) ...] sorted by height",
        "total, pos = 0, (0, 0)",
        "for height, tr, tc in trees:",
        "    heap = [(h(pos), 0, pos)], best = {pos: 0}",
        "    while heap:",
        "        (f, g, (r, c)) = heappop(heap)",
        "        if (r, c) == (tr, tc): step = g; break",
        "        if g > best[(r, c)]: continue      # stale entry",
        "        for (nr, nc) in 4 neighbors:",
        "            if inside and walkable and g + 1 < best[(nr, nc)]:",
        "                best[(nr, nc)] = g + 1",
        "                heappush(heap, (g + 1 + h(nr, nc), g + 1, (nr, nc)))",
        "    if target never popped: return -1",
        "    total += step",
        "    pos = (tr, tc)",
        "return total",
        "# h(r, c) = |r - tr| + |c - tc|  (Manhattan estimate)",
      ],
      code: `from heapq import heappush, heappop
def cut_off_trees(forest):
    m, n = len(forest), len(forest[0])
    ok = lambda r, c: 0 <= r < m and 0 <= c < n
    trees = sorted((h, i, j) for i, row in enumerate(forest)
                   for j, h in enumerate(row) if h > 1)
    total, pos = 0, (0, 0)
    for _, tr, tc in trees:
        h = lambda r, c: abs(r - tr) + abs(c - tc)
        heap, best = [(h(*pos), 0, *pos)], {pos: 0}
        step = -1
        while heap:
            f, g, r, c = heappop(heap)
            if (r, c) == (tr, tc): step = g; break
            if g > best[(r, c)]: continue
            for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if ok(nr, nc) and forest[nr][nc] \\
                   and g + 1 < best.get((nr, nc), float("inf")):
                    best[(nr, nc)] = g + 1
                    heappush(heap, (g + 1 + h(nr, nc), g + 1, nr, nc))
        if step < 0: return -1
        total, pos = total + step, (tr, tc)
    return total`,
      steps: [
        {
          title: "Leg 1: score the start",
          body:
            "A* is BFS with a sense of direction. Each cell gets `f = g + h`: `g` is the real distance walked so far, `h` is the Manhattan estimate to the target - a lower bound, because one move changes the row or column by exactly one.\n\nStart `(0, 0)`, target `(0, 1)`: `h = |0 - 0| + |0 - 1| = 1`, so the heap holds `(f=1, g=0, (0, 0))`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "active", "0,1": "found", "1,0": "out", "1,1": "out" },
              caption: "leg 1: (0,0) → (0,1)",
            },
            { kind: "calc", label: "h(0,0)", left: "|0−0|", op: "+", right: "|0−1|", result: "1" },
            { kind: "array", label: "heap (f, g, cell)", values: ["1, 0, (0,0)"], caption: "smallest f on the left" },
          ],
        },
        {
          title: "Pop the smallest f: (0,0)",
          body:
            "The heap always returns the cell with the smallest `f`. It is `(0, 0)` with `f = 1`, `g = 0`.\n\nNot the target. The stale check `g > best[(0, 0)]` compares `0 > 0` - false - so the cell is expanded normally.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "active", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "f", value: "1" },
                { name: "g", value: "0" },
                { name: "cell", value: "(0,0)" },
              ],
            },
          ],
        },
        {
          title: "Score the neighbor (0,1)",
          body:
            "For each walkable, unvisited neighbor compute `g + 1 = 0 + 1 = 1`, then its heuristic `h(0, 1) = 0` (it is the target), then `f = 1 + 0 = 1`. Because `1 < ∞`, the neighbor is recorded and pushed.\n\n`(1, 0)` is skipped - it is a wall.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "compare", "1,0": "out", "1,1": "out" },
            },
            { kind: "calc", label: "f = g + h", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "best (g per cell)",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(0,1)", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "heap", values: ["1, 1, (0,1)"] },
          ],
        },
        {
          title: "Pop (0,1): target → step = 1",
          body:
            "The smallest `f` is now 1 for `(0, 1)`. Compare with the target: equal → `step = g = 1`, break.\n\nBecause `h` never overestimates, the first time the target is popped its `g` is already the true shortest distance.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            { kind: "vars", items: [{ name: "step", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Why the heuristic pays off",
          body:
            "BFS expands every cell with distance ≤ d - a full diamond. A* expands cells in order of `g + h`, so cells pointing away from the target get a larger score and wait.\n\nOn this tiny ring both visit the same few cells; on a 50 × 50 open grid A* typically touches a narrow band toward the target instead of the whole disk.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Admissible heuristic",
            text: "Manhattan distance can never exceed the real number of steps, so A* never skips the optimal path - it only reorders the work.",
          },
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: { "0,0": "visited", "0,1": "found", "1,0": "out", "1,1": "out", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "heap", value: "ordered by f" },
                { name: "BFS", value: "ordered by g", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add the leg: 0 + 1 = 1",
          body: "`total = 0 + 1 = 1` and `pos = (0, 1)` - the same bookkeeping as before, only the leg search was different.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Six legs → total 6",
          body:
            "Each of the six legs costs 1, so `total = 6`. The heap adds a `log(m·n)` factor per push, but usually expands far fewer cells - the best of both worlds on large forests.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "forest",
              rows: forest,
              states: {
                "0,0": "visited",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
                "1,0": "out",
                "1,1": "out",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body: "All trees cut, `return total` gives 6 - the same answer as BFS, found with fewer expansions.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "A* keeps BFS's exactness, adds direction" }],
        },
      ],
    },
  ],
};
