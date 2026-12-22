import type { Lesson } from "../../lib/types";

/** LeetCode example grid: 1 = right, 2 = left, 3 = down, 4 = up. */
const GRID: number[][] = [
  [1, 2],
  [4, 3],
];

const LEGEND = "1 = right · 2 = left · 3 = down · 4 = up";

export const minimumCostValidPathInGrid: Lesson = {
  question: 1368,
  statement:
    "You are given an `m x n` grid where each cell holds an arrow - 1 = right, 2 = left, 3 = down, 4 = up - and you start at `(0, 0)` wanting a valid path to `(m-1, n-1)` that follows the arrows. Changing a cell's arrow costs 1 (each cell at most once). Return the minimum cost of making at least one valid path.",
  example: {
    input: "grid = [[1,2],[4,3]]",
    output: "1",
    explanation:
      "(0,0) already points right, so step to (0,1) for free; pay 1 to turn (0,1)'s arrow from left to down and reach (1,1).",
  },
  tags: ["Array", "Breadth-First Search", "Graph", "Heap (Priority Queue)", "Matrix", "Shortest Path"],
  approaches: [
    {
      id: "dijkstra",
      name: "Dijkstra",
      tagline: "Treat each cell as a graph node with 0/1-weight edges and always expand the closest cell.",
      time: "O(mn log(mn))",
      space: "O(mn)",
      pseudocode: [
        "dist[start] = 0; heap = [(0, start)]",
        "while heap:",
        "    d, cell = heappop(heap)",
        "    if d > dist[cell]: continue",
        "    if cell == target: return d",
        "    for each of the 4 moves from cell:",
        "        w = 0 if move matches grid[cell] else 1",
        "        if d + w < dist[neighbor]:",
        "            dist[neighbor] = d + w",
        "            heappush(heap, (d + w, neighbor))",
      ],
      code: `import heapq
def min_cost(grid):
    m, n = len(grid), len(grid[0])
    dirs = [(0, 1), (0, -1), (1, 0), (-1, 0)]
    dist = [[float("inf")] * n for _ in range(m)]
    dist[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        d, r, c = heapq.heappop(heap)
        if d > dist[r][c]:
            continue
        if (r, c) == (m - 1, n - 1):
            return d
        for k, (dr, dc) in enumerate(dirs, 1):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n:
                w = 0 if k == grid[r][c] else 1
                if d + w < dist[nr][nc]:
                    dist[nr][nc] = d + w
                    heapq.heappush(heap, (d + w, nr, nc))
    return 0`,
      steps: [
        {
          title: "dist = 0 at the start, ∞ elsewhere",
          body:
            "Every cell is a graph node. Moving from a cell in the direction its arrow points costs 0; moving any other way means changing the arrow, which costs 1.\n\nDijkstra keeps a tentative distance per cell - 0 for the start, infinity until reached - and a min-heap of cells to expand.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" }, caption: LEGEND },
            { kind: "matrix", label: "dist", rows: [[0, "∞"], ["∞", "∞"]] },
            { kind: "stack", label: "heap - smallest d on top", items: [{ value: "(0, (0,0))", state: "active" }], topLabel: "next" },
          ],
        },
        {
          title: "Pop the closest cell: (0,0), d = 0",
          body:
            "`heappop` always hands back the cell with the smallest tentative distance. Right now that is the start itself, with `d = 0`.\n\nOnce popped, a cell's distance is final - no later route can beat the minimum of the heap.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" }, caption: LEGEND },
            { kind: "stack", label: "heap - smallest d on top", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "d", value: "0" }, { name: "cell", value: "(0,0)" }] },
          ],
        },
        {
          title: "Is it the target? (0,0) ≠ (1,1)",
          body:
            "Before expanding, check whether this cell is the bottom-right corner. It is not, so we keep going.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "1,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "(0,0)", op: "==", right: "(1,1)", result: "False", verdictText: "keep searching" },
          ],
        },
        {
          title: "Move right: arrow 1 points right → w = 0",
          body:
            "Try the four moves from `(0,0)`. Moving right lands on `(0,1)`, and `(0,0)` holds arrow 1 - exactly right - so the edge weighs 0.\n\n`dist[(0,1)]` was infinity, and `0 + 0 < ∞`, so it becomes 0 and the cell enters the heap.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "0,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "move right", result: "w = 0", verdict: "match", verdictText: "follow the arrow for free" },
            { kind: "matrix", label: "dist", rows: [[0, 0], ["∞", "∞"]], states: { "0,1": "found" } },
            { kind: "stack", label: "heap - smallest d on top", items: [{ value: "(0, (0,1))", state: "active" }], topLabel: "next" },
          ],
        },
        {
          title: "Move down: arrow 1 points right → w = 1",
          body:
            "Moving down lands on `(1,0)`, but the arrow at `(0,0)` points right, not down. Going against it means changing that arrow: the edge weighs 1.\n\n`dist[(1,0)]` becomes 1.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "1,0": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "move down", result: "w = 1", verdictText: "pay 1 to turn the arrow" },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, "∞"]], states: { "1,0": "found" } },
            {
              kind: "stack",
              label: "heap - smallest d on top",
              items: [{ value: "(1, (1,0))" }, { value: "(0, (0,1))", state: "active" }],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Pop (0,1) with d = 0",
          body:
            "The heap minimum is `(0, (0,1))` - still distance 0, cheaper than the 1 at `(1,0)`. Dijkstra always finishes the cheap cells first, which is why the first time the target is popped its distance is optimal.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active" }, caption: LEGEND },
            { kind: "stack", label: "heap - smallest d on top", items: [{ value: "(1, (1,0))" }], topLabel: "next" },
            { kind: "vars", items: [{ name: "d", value: "0" }, { name: "cell", value: "(0,1)" }] },
          ],
        },
        {
          title: "Left from (0,1): w = 0, but no improvement",
          body:
            "`(0,1)` holds arrow 2 - left - so moving back to `(0,0)` is free. Relaxing means computing `0 + 0 = 0` and comparing with the stored distance: 0 is not smaller than 0.\n\nSo the entry is rejected; `dist[(0,0)]` stays 0.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "0,0": "muted" }, caption: LEGEND },
            { kind: "calc", left: "arrow 2", op: "=", right: "move left", result: "w = 0", verdict: "match" },
            { kind: "calc", label: "relax", left: "0 + 0", op: "<", right: "dist[0][0] = 0", result: "False", verdictText: "no update" },
          ],
        },
        {
          title: "Down from (0,1): w = 1 → dist[(1,1)] = 1",
          body:
            "Moving down from `(0,1)` goes against its left arrow, so the edge weighs 1. The target's distance was infinity: `0 + 1 < ∞`, so `dist[(1,1)]` becomes 1 and it is pushed on the heap.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "1,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 2", op: "=", right: "move down", result: "w = 1", verdictText: "pay 1 to turn the arrow" },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, 1]], states: { "1,1": "found" } },
            {
              kind: "stack",
              label: "heap - smallest d on top",
              items: [{ value: "(1, (1,1))" }, { value: "(1, (1,0))", state: "active" }],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Pop (1,0) with d = 1: both moves rejected",
          body:
            "`(1,0)` holds arrow 4 - up - so going up is free, but `dist[(0,0)]` is already 0. Going right costs 1, and `dist[(1,1)]` is already 1.\n\nNeither `0 + 0 < 0` nor `1 + 1 < 1` holds, so nothing changes.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,0": "active" }, caption: LEGEND },
            { kind: "calc", label: "up", left: "1 + 0", op: "<", right: "dist[0][0] = 0", result: "False", verdictText: "no update" },
            { kind: "calc", label: "right", left: "1 + 1", op: "<", right: "dist[1][1] = 1", result: "False", verdictText: "no update" },
            { kind: "stack", label: "heap - smallest d on top", items: [{ value: "(1, (1,1))", state: "active" }], topLabel: "next" },
          ],
        },
        {
          title: "Pop (1,1): target reached → return 1",
          body:
            "The target comes out of the heap with `d = 1`. Because every cell is expanded in increasing distance order, no cheaper route can exist - 1 is the answer.\n\nThe best path: follow `(0,0)` right for free, then pay once to turn `(0,1)` down.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,1": "found" }, caption: LEGEND },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, 1]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" } },
            { kind: "answer", label: "return", value: "1", sub: "O(mn log(mn)) time · O(mn) space" },
          ],
        },
      ],
    },
    {
      id: "cost-layers",
      name: "Cost layers",
      tagline: "Sweep everything reachable at the current cost, collect the rest for the next cost - a BFS over 0/1 weights.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "seen = all False; layer = [start]; cost = 0",
        "while layer:",
        "    nxt = []",
        "    while layer:",
        "        cell = layer.pop()",
        "        if seen[cell]: continue",
        "        seen[cell] = True",
        "        if cell == target: return cost",
        "        for each move from cell:",
        "            if inside and not seen:",
        "                if move matches arrow: layer.append(neighbor)",
        "                else: nxt.append(neighbor)",
        "    layer, cost = nxt, cost + 1",
      ],
      code: `def min_cost(grid):
    m, n = len(grid), len(grid[0])
    dirs = [(0, 1), (0, -1), (1, 0), (-1, 0)]
    seen = [[False] * n for _ in range(m)]
    layer, cost = [(0, 0)], 0
    while layer:
        nxt = []
        while layer:
            r, c = layer.pop()
            if seen[r][c]:
                continue
            seen[r][c] = True
            if (r, c) == (m - 1, n - 1):
                return cost
            for k, (dr, dc) in enumerate(dirs, 1):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and not seen[nr][nc]:
                    if k == grid[r][c]:
                        layer.append((nr, nc))
                    else:
                        nxt.append((nr, nc))
        layer, cost = nxt, cost + 1
    return cost`,
      steps: [
        {
          title: "Cost 0 layer: just (0,0)",
          body:
            "Think of it as BFS by price. `layer` holds every cell reachable with exactly the current `cost`; `nxt` collects cells that need one more payment.\n\nAt cost 0 only the start is reachable. `seen` stops a cell from being processed twice.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" }, caption: LEGEND },
            { kind: "matrix", label: "seen", rows: [["-", "-"], ["-", "-"]] },
            { kind: "stack", label: "layer (cost 0)", items: [{ value: "(0,0)", state: "active" }], topLabel: "pop" },
            { kind: "vars", items: [{ name: "cost", value: "0" }] },
          ],
        },
        {
          title: "Pop (0,0) and mark it seen",
          body:
            "The popped cell is the only member of the layer. Marking it seen means any later, more expensive arrival at `(0,0)` can be ignored immediately.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" }, caption: LEGEND },
            { kind: "matrix", label: "seen", rows: [["✓", "-"], ["-", "-"]], states: { "0,0": "found" } },
            { kind: "stack", label: "layer (cost 0)", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Right follows arrow 1 → same layer",
          body:
            "From `(0,0)`, moving right matches arrow 1: this neighbour is reachable for free, so it joins the same layer and will be processed at cost 0 too.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "0,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "right", result: "cost 0", verdict: "match", verdictText: "stay in this layer" },
            { kind: "stack", label: "layer (cost 0)", items: [{ value: "(0,1)", state: "active" }], topLabel: "pop" },
          ],
        },
        {
          title: "Down goes against the arrow → next layer",
          body:
            "Moving down does not match arrow 1, so reaching `(1,0)` would require changing the arrow. It is pushed to `nxt`, the bucket for cost 1 - not processed until the whole cost-0 layer is done.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "1,0": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "down", result: "cost 1", verdictText: "pay once" },
            { kind: "stack", label: "next layer (cost 1)", items: [{ value: "(1,0)", state: "active" }], topLabel: "later" },
          ],
        },
        {
          title: "Pop (0,1) and mark it seen",
          body:
            "The cost-0 layer is not empty yet: `(0,1)` was appended while processing `(0,0)`. Pop it and mark it seen as well.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active" }, caption: LEGEND },
            { kind: "matrix", label: "seen", rows: [["✓", "✓"], ["-", "-"]], states: { "0,1": "found" } },
            { kind: "stack", label: "layer (cost 0)", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Left neighbour is already seen → skip",
          body:
            "From `(0,1)`, moving left matches arrow 2 and would reach `(0,0)` at cost 0 - but `(0,0)` is already seen. The `not seen` guard rejects it before anything is appended, which is what keeps the sweep linear.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "0,0": "muted" }, caption: LEGEND },
            { kind: "vars", items: [{ name: "seen[(0,0)]", value: "True", state: "muted" }, { name: "action", value: "skip" }] },
          ],
        },
        {
          title: "Down from (0,1) costs 1 → next layer",
          body:
            "`(0,1)` points left, so going down needs a change. `(1,1)` joins `nxt` next to `(1,0)`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "1,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 2", op: "=", right: "down", result: "cost 1", verdictText: "pay once" },
            { kind: "stack", label: "next layer (cost 1)", items: [{ value: "(1,0)" }, { value: "(1,1)", state: "active" }], topLabel: "later" },
          ],
        },
        {
          title: "Layer 0 drained → cost becomes 1",
          body:
            "The inner loop ends when `layer` is empty. The price goes up by one and `nxt` becomes the new layer: `(1,0)` and `(1,1)` are all reachable for a total cost of 1.\n\nEvery cell enters a layer at most once, so the total work is O(mn).",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "seen", rows: [["✓", "✓"], ["-", "-"]] },
            { kind: "stack", label: "layer (cost 1)", items: [{ value: "(1,0)" }, { value: "(1,1)", state: "active" }], topLabel: "pop" },
            { kind: "vars", items: [{ name: "cost", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pop (1,1): target → return 1",
          body:
            "The first cell popped from the cost-1 layer is `(1,1)` - the target. Since layers are processed in increasing cost, 1 is the minimum.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,1": "found" }, caption: LEGEND },
            { kind: "answer", label: "return", value: "1", sub: "O(mn) time · O(mn) space" },
          ],
        },
      ],
    },
    {
      id: "zero-one-bfs",
      name: "0-1 BFS",
      tagline: "A deque replaces the heap: free moves go to the front, paid moves to the back.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "dist = all infinity; dist[start] = 0",
        "dq = deque([start])",
        "while dq:",
        "    cell = dq.popleft()",
        "    if cell == target: return dist[cell]",
        "    for each move from cell:",
        "        w = 0 if move matches arrow else 1",
        "        nd = dist[cell] + w",
        "        if nd < dist[neighbor]:",
        "            dist[neighbor] = nd",
        "            if w == 0: dq.appendleft(neighbor)",
        "            else: dq.append(neighbor)",
      ],
      code: `from collections import deque
def min_cost(grid):
    m, n = len(grid), len(grid[0])
    dirs = [(0, 1), (0, -1), (1, 0), (-1, 0)]
    dist = [[float("inf")] * n for _ in range(m)]
    dist[0][0] = 0
    dq = deque([(0, 0)])
    while dq:
        r, c = dq.popleft()
        if (r, c) == (m - 1, n - 1):
            return dist[r][c]
        for k, (dr, dc) in enumerate(dirs, 1):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n:
                w = 0 if k == grid[r][c] else 1
                nd = dist[r][c] + w
                if nd < dist[nr][nc]:
                    dist[nr][nc] = nd
                    if w == 0:
                        dq.appendleft((nr, nc))
                    else:
                        dq.append((nr, nc))
    return 0`,
      steps: [
        {
          title: "dist = ∞ except the start; deque = [(0,0)]",
          body:
            "Because every edge weighs either 0 or 1, a plain deque is enough - no heap needed. The invariant: distances in the deque differ by at most 1, and the front always holds a minimum.\n\nStart with only `(0,0)` at distance 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active" }, caption: LEGEND },
            { kind: "matrix", label: "dist", rows: [[0, "∞"], ["∞", "∞"]] },
            { kind: "stack", label: "deque - front on top", items: [{ value: "(0,0)", state: "active" }], topLabel: "front" },
          ],
        },
        {
          title: "Pop (0,0): not the target",
          body:
            "`popleft()` takes the front of the deque. It is not the bottom-right corner, so its four neighbours are relaxed.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "1,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "(0,0)", op: "==", right: "(1,1)", result: "False", verdictText: "keep searching" },
            { kind: "stack", label: "deque - front on top", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Right matches arrow 1 → w = 0 → push front",
          body:
            "The edge to `(0,1)` weighs 0, so `dist[(0,1)] = 0 + 0 = 0`. A free move is pushed to the **front**: it deserves to be handled before anything more expensive.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "0,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "right", result: "w = 0", verdict: "match" },
            { kind: "matrix", label: "dist", rows: [[0, 0], ["∞", "∞"]], states: { "0,1": "found" } },
            { kind: "stack", label: "deque - front on top", items: [{ value: "(0,1)", state: "active" }], topLabel: "front" },
          ],
        },
        {
          title: "Down mismatches → w = 1 → push back",
          body:
            "Going down from `(0,0)` means turning the arrow, so the edge weighs 1: `dist[(1,0)] = 1`. A paid move is pushed to the **back** - it waits until all cheaper work is done.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,0": "active", "1,0": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 1", op: "=", right: "down", result: "w = 1", verdictText: "pay once" },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, "∞"]], states: { "1,0": "found" } },
            {
              kind: "stack",
              label: "deque - front on top",
              items: [{ value: "(1,0) back" }, { value: "(0,1)", state: "active" }],
              topLabel: "front",
            },
          ],
        },
        {
          title: "Pop (0,1): left gives no improvement",
          body:
            "The front is `(0,1)` at distance 0. Moving left is free (arrow 2), giving `nd = 0 + 0 = 0` - not smaller than the stored `dist[(0,0)] = 0`, so nothing is pushed.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "0,0": "muted" }, caption: LEGEND },
            { kind: "calc", label: "relax", left: "0 + 0", op: "<", right: "dist[0][0] = 0", result: "False", verdictText: "no update" },
            { kind: "stack", label: "deque - front on top", items: [{ value: "(1,0)", state: "active" }], topLabel: "front" },
          ],
        },
        {
          title: "Down from (0,1): w = 1 → dist[(1,1)] = 1",
          body:
            "Going down from `(0,1)` costs 1. The target's distance is still infinity, so it becomes 1 and joins the back of the deque.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,1": "active", "1,1": "compare" }, caption: LEGEND },
            { kind: "calc", left: "arrow 2", op: "=", right: "down", result: "w = 1", verdictText: "pay once" },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, 1]], states: { "1,1": "found" } },
            {
              kind: "stack",
              label: "deque - front on top",
              items: [{ value: "(1,1) back" }, { value: "(1,0)", state: "active" }],
              topLabel: "front",
            },
          ],
        },
        {
          title: "Pop (1,0): no improvement either",
          body:
            "`(1,0)` has distance 1 and arrow 4 - up. Up is free but `dist[(0,0)]` is 0; right costs 1 but `dist[(1,1)]` is already 1. Both relaxations fail, so the deque simply shrinks.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,0": "active" }, caption: LEGEND },
            { kind: "calc", label: "right", left: "1 + 1", op: "<", right: "dist[1][1] = 1", result: "False", verdictText: "no update" },
            { kind: "stack", label: "deque - front on top", items: [{ value: "(1,1)", state: "active" }], topLabel: "front" },
          ],
        },
        {
          title: "Pop (1,1): target → return 1",
          body:
            "The target leaves the front with final distance 1. Free moves always jumped ahead, so no distance in the deque could ever be smaller - the answer is 1.\n\nEach cell is relaxed a constant number of times: O(mn) time with a plain deque.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "1,1": "found" }, caption: LEGEND },
            { kind: "matrix", label: "dist", rows: [[0, 0], [1, 1]], states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" } },
            { kind: "answer", label: "return", value: "1", sub: "O(mn) time · O(mn) space" },
          ],
        },
      ],
    },
  ],
};
