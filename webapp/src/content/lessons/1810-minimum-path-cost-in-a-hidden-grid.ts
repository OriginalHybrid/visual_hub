import type { Lesson } from "../../lib/types";

export const minimumPathCostInAHiddenGrid: Lesson = {
  question: 1810,
  statement:
    "A robot stands on a hidden `m × n` grid. Some cells are blocked, and every open cell has an entry cost you pay each time you move onto it (the start cell's cost is never paid). You cannot see the grid - you may only query a `GridMaster` object: `canMove(d)` tells whether a direction is open, `move(d)` moves the robot and returns the entered cell's cost (or `-1` if the move is blocked), and `isTarget()` tells whether the robot stands on the target. Return the minimum total cost to reach the target, or `-1` if it is unreachable.",
  example: {
    input: "grid = [[2,3],[1,1]], r1 = 0, c1 = 1, r2 = 1, c2 = 0",
    output: "2",
    explanation:
      "The robot starts at (0, 1) and the target is (1, 0). The cheapest route is (0, 1) → (1, 1) → (1, 0), paying 1 + 1 = 2 - cheaper than the direct (0, 1) → (0, 0) → (1, 0) route, which pays 2 + 1 = 3.",
  },
  tags: ["Graph", "Shortest Path", "Depth-First Search", "Heap (Priority Queue)", "Interactive"],
  approaches: [
    {
      id: "explore-all-paths",
      name: "Explore + all paths",
      tagline: "Reveal the hidden grid with DFS, then walk every simple path and keep the cheapest.",
      time: "exponential",
      space: "O(m · n)",
      pseudocode: [
        "cost, target = {(0, 0): 0}, None",
        "explore(p):                     # reveal the hidden grid",
        "    if master.isTarget(): target = p",
        "    for d in \"UDLR\":",
        "        q = p + delta(d)",
        "        if q unseen and master.canMove(d):",
        "            cost[q] = master.move(d)",
        "            explore(q); master.move(opposite(d))",
        "explore((0, 0))",
        "if target is None: return -1",
        "best = infinity",
        "walk(p, seen, total):            # try every simple path",
        "    if p == target: best = min(best, total)",
        "    for q adjacent to p:",
        "        if q in cost and q not in seen:",
        "            walk(q, seen + {q}, total + cost[q])",
        "walk((0, 0), {(0, 0)}, 0)",
        "return best",
      ],
      code: `def find_shortest_path(master):
    D = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    B = dict(zip("UDLR", "DURL"))
    cost, target = {(0, 0): 0}, None

    def explore(p):
        nonlocal target
        if master.isTarget():
            target = p
        for d, (di, dj) in D.items():
            q = (p[0] + di, p[1] + dj)
            if q not in cost and master.canMove(d):
                cost[q] = master.move(d)
                explore(q)
                master.move(B[d])

    def walk(p, seen, total):
        best = total if p == target else float("inf")
        for di, dj in D.values():
            q = (p[0] + di, p[1] + dj)
            if q in cost and q not in seen:
                best = min(best, walk(q, seen | {q}, total + cost[q]))
        return best

    explore((0, 0))
    return walk((0, 0), {(0, 0)}, 0) if target is not None else -1`,
      steps: [
        {
          title: "Only the robot's cell is known",
          body:
            "The grid, its walls and the target are all hidden - the robot can only ask `canMove(d)`, `move(d)` and `isTarget()`. We seed `cost` with the robot's own cell at 0, because the start's cost is never paid.\n\nThe code labels that cell `(0, 0)` (a relative origin); the trace keeps the example's labels so it lines up with the picture.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,1": "active" },
              caption: "robot at (0, 1) - everything else is unknown to it",
            },
            { kind: "hash", label: "cost", entries: [{ key: "(0,1)", value: "0" }] },
            { kind: "vars", items: [{ name: "target", value: "unknown" }] },
          ],
        },
        {
          title: "Probe down: canMove('D') = true",
          body:
            "`explore` tries U, D, L, R in that order from the robot's cell. U and R are walls here, but D is open, so the probe returns true.\n\nOnly a successful probe is followed by a real move - asking a blocked direction costs nothing.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,1": "active", "1,1": "compare" },
              caption: "down is open",
            },
            { kind: "vars", items: [{ name: "canMove('D')", value: "true", state: "found" }] },
          ],
        },
        {
          title: "move('D') enters (1, 1) for 1",
          body:
            "The robot steps down and `move('D')` returns 1 - the cost of entering `(1, 1)` - which we store in `cost`. Then `explore((1, 1))` recurses from the new cell.\n\nEach cell is entered at most once: `q not in cost` guards every move.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,1": "visited", "1,1": "active" },
              caption: "robot now at (1, 1)",
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "isTarget() → target = (1, 0)",
          body:
            "From `(1, 1)` the next open direction is L. Moving there costs 1, and `isTarget()` finally returns true, so that cell is remembered as `target`.\n\nThe search does not stop there: the DFS still visits every unseen neighbour before it unwinds.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "1,0": "found" },
              caption: "the target has been found",
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "(1,0)", state: "found" }] },
          ],
        },
        {
          title: "Unwind: move back, then map the rest",
          body:
            "When a branch is finished the robot must return to its parent: `master.move(B[d])` walks it back. The returned 3 is the start's own cost - ignored, but it proves the robot is home.\n\nFinally the last unseen neighbour `(0, 0)` is entered for 2, and the whole reachable grid is mapped.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
              caption: "every reachable cell discovered",
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "1", state: "muted" },
                { key: "(0,0)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First path: 1 + 1 = 2",
          body:
            "`walk` now ignores the robot and tries every simple path in `cost`, carrying a running `total`. The first complete path it reaches is `(0, 1) → (1, 1) → (1, 0)`.\n\nEntering `(1, 1)` costs 1 and entering the target costs 1 more, so `best = 2`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,1": "found", "1,1": "found", "1,0": "found" },
              caption: "first path: start → (1, 1) → target",
            },
            {
              kind: "calc",
              label: "best",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "best = 2",
            },
          ],
        },
        {
          title: "Second path costs 3 - keep 2",
          body:
            "Backtracking, the other route is `(0, 1) → (0, 0) → (1, 0)`: entering `(0, 0)` costs 2 and the target costs 1, giving 3.\n\n3 does not beat the 2 already stored, so `best` stays 2.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,1": "compare", "0,0": "compare", "1,0": "compare" },
              caption: "the direct-looking route is more expensive",
            },
            {
              kind: "calc",
              label: "candidate",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2 → ignored",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "All simple paths have been tried and the cheapest one costs 2. That is correct by construction, but the number of paths explodes as the grid grows - the next approaches replace the enumeration with a distance table.",
          pseudoLine: 18,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "exponential time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "explore-bellman-ford",
      name: "Explore + Bellman-Ford",
      tagline: "Reveal the grid, then relax every edge over and over until no distance improves.",
      time: "O((m · n)²)",
      space: "O(m · n)",
      pseudocode: [
        "cost, target = {(0, 0): 0}, None    # map the grid with the same DFS",
        "explore((0, 0))",
        "if target is None: return -1",
        "dist = {cell: infinity for cell in cost}",
        "dist[(0, 0)] = 0",
        "repeat len(cost) - 1 times:",
        "    for each cell u:",
        "        for each neighbour v of u:",
        "            if v in cost and dist[u] + cost[v] < dist[v]:",
        "                dist[v] = dist[u] + cost[v]",
        "return dist[target]",
      ],
      code: `def find_shortest_path(master):
    D = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    B = dict(zip("UDLR", "DURL"))
    cost, target = {(0, 0): 0}, None

    def explore(p):
        nonlocal target
        if master.isTarget():
            target = p
        for d, (di, dj) in D.items():
            q = (p[0] + di, p[1] + dj)
            if q not in cost and master.canMove(d):
                cost[q] = master.move(d)
                explore(q)
                master.move(B[d])

    explore((0, 0))
    if target is None:
        return -1
    dist = {p: float("inf") for p in cost}
    dist[(0, 0)] = 0
    for _ in range(len(cost) - 1):
        for u in dist:
            for di, dj in D.values():
                v = (u[0] + di, u[1] + dj)
                if v in cost and dist[u] + cost[v] < dist[v]:
                    dist[v] = dist[u] + cost[v]
    return dist[target]`,
      steps: [
        {
          title: "Map the hidden grid first",
          body:
            "Bellman-Ford needs a graph, so the DFS mapping runs unchanged: probe a direction, enter the cell, recurse, walk back. Afterwards `cost` holds every reachable cell and `target` is known.\n\nIf the target was never reached the answer is `-1` right away.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,0": "visited", "0,1": "active", "1,0": "found", "1,1": "visited" },
              caption: "the DFS has discovered all four cells",
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "(0,1)", value: "0" },
                { key: "(1,1)", value: "1" },
                { key: "(1,0)", value: "1" },
                { key: "(0,0)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "dist: 0 at the start, ∞ elsewhere",
          body:
            "Create one distance per discovered cell: 0 for the robot's cell and infinity for the rest. Unlike the brute force we never enumerate paths - each cell just keeps the best cost found so far.",
          pseudoLine: 4,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "found" },
                { key: "(1,1)", value: "∞" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Relax from (0, 1): 0 + 1 = 1",
          body:
            "Round 1 visits every cell `u` and tries each neighbour as `v`. For `v = (1, 1)`: `dist[(0,1)] + cost[(1,1)] = 0 + 1 = 1`, which is smaller than ∞, so `dist[(1,1)]` becomes 1.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "new" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "∞" },
              ],
            },
            {
              kind: "calc",
              label: "dist[(1,1)]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "∞ → 1",
            },
          ],
        },
        {
          title: "Relax from (0, 1): 0 + 2 = 2",
          body:
            "Still on `u = (0, 1)`, the neighbour `(0, 0)` costs 2 to enter: `0 + 2 = 2 < ∞`, so it is updated too.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "dist[(0,0)]",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "∞ → 2",
            },
          ],
        },
        {
          title: "From (1, 1): 1 + 1 = 2",
          body:
            "`u` iterates in insertion order, so `(1, 1)` is processed next - already carrying its fresh value 1, which is how one round can propagate several edges. Entering the target costs 1: `1 + 1 = 2`.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "2", state: "new" },
                { key: "(0,0)", value: "2", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "dist[(1,0)]",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "∞ → 2",
            },
          ],
        },
        {
          title: "Round 2: 2 + 1 = 3 is rejected",
          body:
            "The next round rescans every edge. From `(0, 0)` with distance 2 the target would cost `2 + 1 = 3` - worse than the stored 2, so nothing changes.\n\nA full round without improvements means the distances are final; the code simply runs all `len(cost) - 1` rounds.",
          pseudoLine: 9,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "2", state: "found" },
                { key: "(0,0)", value: "2", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "candidate via (0,0)",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > dist 2 → keep 2",
            },
          ],
        },
        {
          title: "Return dist[(1, 0)] = 2",
          body:
            "The target's final distance is 2, matching the example. Every round scans every edge, which is why this is slower than the heap version that follows.",
          pseudoLine: 11,
          codeLine: 28,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O((m·n)²) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "explore-dijkstra",
      name: "Explore + Dijkstra",
      tagline: "Reveal the grid, then always expand the cheapest cell with a min-heap.",
      time: "O(m · n · log(m · n))",
      space: "O(m · n)",
      pseudocode: [
        "cost, target = {(0, 0): 0}, None    # map the grid with the same DFS",
        "explore((0, 0))",
        "if target is None: return -1",
        "dist, heap = {(0, 0): 0}, [(0, (0, 0))]",
        "while heap is not empty:",
        "    cur, u = pop the smallest entry",
        "    if cur > dist[u]: continue      # stale duplicate",
        "    if u == target: return cur      # distance is final",
        "    for each neighbour v of u with v in cost:",
        "        nd = cur + cost[v]",
        "        if nd < dist.get(v, infinity):",
        "            dist[v] = nd",
        "            push (nd, v)",
        "return -1",
      ],
      code: `import heapq

def find_shortest_path(master):
    D = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    B = dict(zip("UDLR", "DURL"))
    cost, target = {(0, 0): 0}, None

    def explore(p):
        nonlocal target
        if master.isTarget():
            target = p
        for d, (di, dj) in D.items():
            q = (p[0] + di, p[1] + dj)
            if q not in cost and master.canMove(d):
                cost[q] = master.move(d)
                explore(q)
                master.move(B[d])

    explore((0, 0))
    if target is None:
        return -1
    dist, heap = {(0, 0): 0}, [(0, (0, 0))]
    while heap:
        cur, u = heapq.heappop(heap)
        if cur > dist[u]:
            continue
        if u == target:
            return cur
        for di, dj in D.values():
            v = (u[0] + di, u[1] + dj)
            if v in cost and cur + cost[v] < dist.get(v, float("inf")):
                dist[v] = cur + cost[v]
                heapq.heappush(heap, (dist[v], v))
    return -1`,
      steps: [
        {
          title: "Map the grid (same DFS)",
          body:
            "The robot first discovers every reachable cell, exactly as in the previous approaches: `cost` is the map and `target` is the goal. If the target was never found we return `-1`.\n\nEverything after this point is pure computation on the discovered graph.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid",
              rows: [
                [2, 3],
                [1, 1],
              ],
              states: { "0,0": "visited", "0,1": "active", "1,0": "found", "1,1": "visited" },
              caption: "four cells mapped, target at (1, 0)",
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "(0,1)", value: "0" },
                { key: "(1,1)", value: "1" },
                { key: "(1,0)", value: "1" },
                { key: "(0,0)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Seed the heap with the start",
          body:
            "`dist` starts at 0 for the robot's cell, and the heap holds one entry `(0, (0, 1))`. Entries are ordered by their first element - the cheapest known way to reach that cell.",
          pseudoLine: 4,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "found" },
                { key: "(1,1)", value: "∞" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "∞" },
              ],
            },
            { kind: "vars", items: [{ name: "heap", value: "[(0, (0,1))]" }] },
          ],
        },
        {
          title: "Pop the cheapest: (0, (0, 1))",
          body:
            "The smallest entry is the start itself. It is not stale (`cur` equals `dist[u]`) and it is not the target, so it is expanded: its four neighbours are relaxed next.",
          pseudoLine: 6,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "active" },
                { key: "(1,1)", value: "∞" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "∞" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "(0, (0,1))", state: "muted" }] },
          ],
        },
        {
          title: "Push (1, 1) at 0 + 1 = 1",
          body:
            "Entering `(1, 1)` costs 1 and 1 < ∞, so `dist[(1,1)] = 1` and `(1, (1, 1))` is pushed into the heap.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "new" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "∞" },
              ],
            },
            { kind: "calc", label: "dist[(1,1)]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "heap", value: "[(1, (1,1))]" }] },
          ],
        },
        {
          title: "Push (0, 0) at 0 + 2 = 2",
          body:
            "Same expansion, next neighbour: entering `(0, 0)` costs 2, so `dist[(0,0)] = 2` and `(2, (0, 0))` joins the heap.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "∞" },
                { key: "(0,0)", value: "2", state: "new" },
              ],
            },
            { kind: "calc", label: "dist[(0,0)]", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "heap", value: "[(1, (1,1)), (2, (0,0))]" }] },
          ],
        },
        {
          title: "Relax from (1, 1): target at 2",
          body:
            "The cheapest entry is `(1, (1, 1))`. Expanding it, entering the target costs 1: `1 + 1 = 2`, so `(2, (1, 0))` is pushed.\n\nNow two entries share distance 2 - the heap will break the tie by position.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "found" },
                { key: "(1,0)", value: "2", state: "new" },
                { key: "(0,0)", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", label: "dist[(1,0)]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "heap", value: "[(2, (0,0)), (2, (1,0))]" }] },
          ],
        },
        {
          title: "Pop (2, (0, 0)): 2 + 1 = 3 rejected",
          body:
            "Both remaining entries have distance 2; comparing the position tuples, `(0, 0)` pops first. From it the target would cost `2 + 1 = 3`, which does not improve on the stored 2 - so the heap is left alone.",
          pseudoLine: 11,
          codeLine: 31,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "0", state: "muted" },
                { key: "(1,1)", value: "1", state: "muted" },
                { key: "(1,0)", value: "2", state: "found" },
                { key: "(0,0)", value: "2", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "candidate via (0,0)",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > dist 2 → keep 2",
            },
          ],
        },
        {
          title: "Pop (2, (1, 0)) → return 2",
          body:
            "Now the target itself is popped with `cur = 2`. Because the heap always pops the smallest tentative distance, that value is final - nothing left in the heap could reach the target more cheaply.\n\nWith a heap the whole search is `O(m·n·log(m·n))`.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m·n·log(m·n)) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
