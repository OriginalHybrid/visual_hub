import type { Lesson } from "../../lib/types";

export const minCostToConnectAllPoints: Lesson = {
  question: 1584,
  statement:
    "You are given an array `points` where `points[i] = [xi, yi]` is a point on a plane. The cost of connecting two points is their Manhattan distance `|xi - xj| + |yi - yj|`. Return the minimum cost to connect all points - the weight of a minimum spanning tree on the complete graph.",
  example: {
    input: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
    output: "20",
    explanation: "Take edges 1-3 (3), 0-1 (4), 3-4 (4) and 1-2 (9): 3 + 4 + 4 + 9 = 20.",
  },
  tags: ["Graph", "Minimum Spanning Tree", "Prim's Algorithm", "Kruskal's Algorithm"],
  approaches: [
    {
      id: "kruskal",
      name: "Kruskal on all edges",
      tagline: "Sort every pair by distance, then take an edge whenever its ends are not connected yet.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "parent = [0, 1, ..., n-1]",
        "edges = []",
        "for each pair u < v:",
        "    edges.append((manhattan(u, v), u, v))",
        "edges.sort()",
        "total = 0",
        "for cost, u, v in edges:",
        "    if find(u) == find(v):",
        "        continue                 # same set: this edge closes a cycle",
        "    union(u, v)                  # merge the two sets",
        "    total += cost",
        "return total",
      ],
      code: `def min_cost(points):
    n = len(points)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    edges = []
    for u in range(n):
        for v in range(u + 1, n):
            d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
            edges.append((d, u, v))
    edges.sort()
    total = 0
    for d, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += d
    return total`,
      steps: [
        {
          title: "All pairs, all distances",
          body:
            "With 5 points there are 5·4/2 = **10 undirected edges** - every pair is a candidate. The cost of an edge is the Manhattan distance: add the horizontal gap and the vertical gap.\n\nFor points 1 = (2,2) and 3 = (5,2): `|5-2| + |2-2| = 3 + 0 = 3`. The matrix below holds every distance; it is symmetric because distance does not care about direction.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "active" },
            },
            {
              kind: "matrix",
              label: "distance matrix",
              rows: [
                [0, 4, 13, 7, 7],
                [4, 0, 9, 3, 7],
                [13, 9, 0, 10, 14],
                [7, 3, 10, 0, 4],
                [7, 7, 14, 4, 0],
              ],
              states: { "1,3": "active", "3,1": "active" },
              caption: "row i, column j = |x_i - x_j| + |y_i - y_j|",
            },
            { kind: "calc", left: "|5−2|", op: "+", right: "|2−2|", result: "3" },
          ],
        },
        {
          title: "Sort the 10 edges by cost",
          body:
            "Kruskal wants the cheapest edges first, so sort all pairs by distance. Ties can appear in any order - the algorithm handles them the same way.\n\nThe list starts with `1-3 (3)`, then two 4s, three 7s, and ends with `2-4 (14)`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "edges, cheapest first",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "edges", value: "10" },
                { name: "needed for a tree", value: "n − 1 = 4" },
              ],
            },
          ],
        },
        {
          title: "Take 1-3 (cost 3)",
          body:
            "The cheapest edge is `1-3` with cost 3. `find(1) = 1` and `find(3) = 3` - different roots, so the two points live in separate sets and this edge cannot close a cycle.\n\nUnion merges them into `{1, 3}`, and the edge joins the tree: `total = 3`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 3, 2, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "active" },
              caption: "after union: 1 points at 3",
            },
            {
              kind: "calc",
              left: "find(1)",
              op: "!=",
              right: "find(3)",
              result: "1 != 3",
              verdict: "match",
              verdictText: "different sets → take the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "edges taken", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Take 0-1 (cost 4)",
          body:
            "Next edge costs 4: `0-1`. Now `find(0) = 0` while `find(1) = 3` - point 1 points at 3 - so the roots still differ.\n\nUnion attaches root 0 under root 3, giving one set `{0, 1, 3}`. `total = 3 + 4 = 7`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 2, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "active" },
              caption: "after union: 0 points at 3",
            },
            {
              kind: "calc",
              left: "find(0)",
              op: "!=",
              right: "find(1)",
              result: "0 != 3",
              verdict: "match",
              verdictText: "different sets → take the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7" },
                { name: "edges taken", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Take 3-4 (cost 4)",
          body:
            "`3-4` also costs 4. `find(3) = 3` and `find(4) = 4` - different again, so union points root 3 under root 4. Now `{0, 1, 3, 4}` all share one set.\n\n`total = 7 + 4 = 11` with three edges taken. One more edge must reach point 2.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 2, 4, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "active", 4: "active" },
              caption: "after union: 3 points at 4",
            },
            {
              kind: "calc",
              left: "find(3)",
              op: "!=",
              right: "find(4)",
              result: "3 != 4",
              verdict: "match",
              verdictText: "different sets → take the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "edges taken", value: "3" },
              ],
            },
          ],
        },
        {
          title: "0-3 (cost 7) closes a cycle",
          body:
            "Now the weight-7 edges. For `0-3`, chase the parent links: `parent[0] = 3`, then `parent[3] = 4`, so `find(0) = 4`. And `find(3) = 4` directly.\n\nEqual roots mean 0 and 3 are already connected - adding this edge would create a cycle, so it is skipped. `total` stays 11.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 2, 4, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 3: "compare" },
              caption: "0 → 3 → 4, so find(0) = 4",
            },
            {
              kind: "calc",
              left: "find(0)",
              op: "==",
              right: "find(3)",
              result: "4 == 4",
              verdict: "match",
              verdictText: "same set → skip",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "edges taken", value: "3" },
              ],
            },
          ],
        },
        {
          title: "0-4 and 1-4 are cycles too",
          body:
            "Both remaining 7-edges touch point 4, which already sits in the big set: `find(0) = find(1) = find(4) = 4`.\n\nTwo more skips. The next edge that can still add something new must reach point 2.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "find(1)",
              op: "==",
              right: "find(4)",
              result: "4 == 4",
              verdict: "match",
              verdictText: "skip both 7-edges",
            },
            { kind: "vars", items: [{ name: "total", value: "11" }] },
          ],
        },
        {
          title: "Take 1-2 (cost 9) - all connected",
          body:
            "The next edge is `1-2` at cost 9: `find(1) = 4` and `find(2) = 2` - different sets, so union finally pulls point 2 into the tree.\n\n`total = 11 + 9 = 20` and `n - 1 = 4` edges are taken, so Kruskal can stop - a spanning tree is complete.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "out",
                4: "out",
                5: "out",
                6: "found",
              },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 2, 4, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
              caption: "after union: 4 points at 2 - one set for all five points",
            },
            {
              kind: "calc",
              left: "find(1)",
              op: "!=",
              right: "find(2)",
              result: "4 != 2",
              verdict: "match",
              verdictText: "different sets → take the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "20" },
                { name: "edges taken", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 20",
          body:
            "The tree is `1-3 (3)`, `0-1 (4)`, `3-4 (4)`, `1-2 (9)` - four edges for five points, no cycles: `3 + 4 + 4 + 9 = 20`.\n\nSorting the edges dominates the runtime: O(n² log n) for n points, with O(n²) edges stored.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: [
                "1-3 (3)",
                "0-1 (4)",
                "3-4 (4)",
                "0-3 (7)",
                "0-4 (7)",
                "1-4 (7)",
                "1-2 (9)",
                "2-3 (10)",
                "0-2 (13)",
                "2-4 (14)",
              ],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "out",
                4: "out",
                5: "out",
                6: "found",
                7: "out",
                8: "out",
                9: "out",
              },
            },
            { kind: "answer", label: "return", value: "20", sub: "3 + 4 + 4 + 9" },
          ],
        },
      ],
    },
    {
      id: "prim-heap",
      name: "Prim with a min-heap",
      tagline: "Grow one tree from a single point; a heap always hands you the cheapest edge leaving it.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "heap = [(0, 0)]                    # (cost, point): start anywhere",
        "in_tree = [False] * n",
        "total = 0",
        "while some point is still outside:",
        "    cost, u = pop the cheapest entry",
        "    if u is already in the tree: continue     # stale entry",
        "    in_tree[u] = True",
        "    total += cost",
        "    for each v not in tree:",
        "        push (manhattan(u, v), v)",
        "return total",
      ],
      code: `import heapq
def min_cost(points):
    n = len(points)
    in_tree = [False] * n
    heap = [(0, 0)]                 # (cost, point)
    total = 0
    used = 0
    while used < n:
        cost, u = heapq.heappop(heap)
        if in_tree[u]:
            continue               # stale entry
        in_tree[u] = True
        total += cost
        used += 1
        for v in range(n):
            if not in_tree[v]:
                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                heapq.heappush(heap, (d, v))
    return total`,
      steps: [
        {
          title: "Seed the heap at point 0",
          body:
            "Start anywhere - point 0. Its sentinel entry `(0, 0)` is popped first, so 0 joins the tree for free, and every other point v is pushed with the cost of edge `0-v`.\n\nThe heap holds 4 edges: 0-1 = 4, 0-3 = 7, 0-4 = 7, 0-2 = 13. The cheapest is always on top.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "in tree", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(4, 1)", "(7, 3)", "(7, 4)", "(13, 2)"],
              caption: "(cost, point)",
            },
            { kind: "calc", left: "|3−0|", op: "+", right: "|10−0|", result: "13" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "in tree", value: "1 / 5" },
              ],
            },
          ],
        },
        {
          title: "Pop (4, 1): take point 1",
          body:
            "The cheapest entry is `(4, 1)` - reaching point 1 costs 4 - and point 1 is not in the tree yet, so accept it. `total = 0 + 4 = 4`.\n\nThe entry leaves the heap; the next cheapest is 7.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(7, 3)", "(7, 4)", "(13, 2)"],
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "in tree", value: "2 / 5" },
              ],
            },
          ],
        },
        {
          title: "Push the edges out of 1",
          body:
            "Relax from point 1: every point still outside gets a candidate edge. `1-3 = |5-2| + |2-2| = 3`, `1-4 = 7`, `1-2 = 9`.\n\nOld entries stay in the heap - that is the price of laziness - but the new 3 is now the cheapest.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(3, 3)", "(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(13, 2)"],
            },
            { kind: "calc", left: "|5−2|", op: "+", right: "|2−2|", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Pop (3, 3): take point 3",
          body:
            "`(3, 3)` is the cheapest: point 3 joins the tree for 3. `total = 4 + 3 = 7`.\n\nNotice the older `(7, 3)` entry is still in the heap - point 3 now appears twice, and only the first pop will count.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(13, 2)"],
              states: { 0: "muted" },
              caption: "muted: stale (7, 3) - point 3 is already in",
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7" },
                { name: "in tree", value: "3 / 5" },
              ],
            },
          ],
        },
        {
          title: "Push the edges out of 3",
          body:
            "From point 3: `3-4 = |7-5| + |0-2| = 2 + 2 = 4` and `3-2 = 10`.\n\nThe heap now has `(4, 4)` on top, followed by several 7s.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(4, 4)", "(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(10, 2)", "(13, 2)"],
            },
            { kind: "calc", left: "|7−5|", op: "+", right: "|0−2|", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "7" }] },
          ],
        },
        {
          title: "Pop (4, 4): take point 4",
          body:
            "The cheapest entry is `(4, 4)` and point 4 is outside, so accept: `total = 7 + 4 = 11`.\n\nOnly point 2 is left.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(10, 2)", "(13, 2)"],
            },
            { kind: "calc", left: "7", op: "+", right: "4", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "in tree", value: "4 / 5" },
              ],
            },
          ],
        },
        {
          title: "Push 4-2 = 14",
          body:
            "Relax from point 4: `4-2 = |7-3| + |0-10| = 4 + 10 = 14`.\n\nPoint 2 already has cheaper offers (9, 10, 13) waiting in the heap, so this one is pushed but will never be used.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(10, 2)", "(13, 2)", "(14, 2)"],
              states: { 6: "muted" },
            },
            { kind: "calc", left: "|7−3|", op: "+", right: "|0−10|", result: "14" },
          ],
        },
        {
          title: "Pop (7, 3): stale, discard",
          body:
            "The top of the heap is `(7, 3)`, but point 3 is already in the tree. This entry was pushed from point 0 before 3 joined - it is stale, so `continue` throws it away.\n\nNext up is `(7, 4)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "already in", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(7, 3)", "(7, 4)", "(7, 4)", "(9, 2)", "(10, 2)", "(13, 2)", "(14, 2)"],
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(7, 3)" },
                { name: "in_tree[3]", value: "True", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (7, 4) twice: stale too",
          body:
            "Both remaining 7s are `(7, 4)` and point 4 is already in the tree. Two more discards - the heap is paying for the duplicates pushed earlier.\n\nAfter them, `(9, 2)` is finally on top.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap (cheapest first)",
              values: ["(9, 2)", "(10, 2)", "(13, 2)", "(14, 2)"],
              states: { 0: "active" },
              caption: "the three stale 7-entries are gone",
            },
            {
              kind: "vars",
              items: [
                { name: "discarded", value: "3 stale entries" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Pop (9, 2): take the last point",
          body:
            "`(9, 2)` - point 2 is still outside, so accept it: `total = 11 + 9 = 20`. Every point is now in the tree (`used = 5`), so the loop ends.\n\nThe leftover heap entries for point 2 never matter.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "heap leftovers",
              values: ["(10, 2)", "(13, 2)", "(14, 2)"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "11", op: "+", right: "9", result: "20" },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Accepted edges were 0-1 (4), 1-3 (3), 3-4 (4), 1-2 (9): `4 + 3 + 4 + 9 = 20`.\n\nAt most n-1 edges are accepted, but stale entries can pile up: the heap holds O(n²) entries in the worst case.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "20", sub: "4 + 3 + 4 + 9" },
          ],
        },
      ],
    },
    {
      id: "prim-dense",
      name: "Prim with an array scan",
      tagline: "Same growing tree, but for a dense graph a plain array of best distances beats a heap.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dist = [inf] * n",
        "dist[0] = 0",
        "in_tree = [False] * n",
        "total = 0",
        "repeat n times:",
        "    u = unvisited point with the smallest dist",
        "    in_tree[u] = True",
        "    total += dist[u]",
        "    for each v not in tree:",
        "        d = manhattan(u, v)",
        "        dist[v] = min(dist[v], d)",
        "return total",
      ],
      code: `def min_cost(points):
    n = len(points)
    dist = [float("inf")] * n
    dist[0] = 0
    in_tree = [False] * n
    total = 0
    for _ in range(n):
        u = -1
        for v in range(n):
            if not in_tree[v] and (u == -1 or dist[v] < dist[u]):
                u = v
        in_tree[u] = True
        total += dist[u]
        for v in range(n):
            if not in_tree[v]:
                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                dist[v] = min(dist[v], d)
    return total`,
      steps: [
        {
          title: "dist = cheapest edge into each point",
          body:
            "`dist[v]` is the cheapest known edge from the growing tree to point v; ∞ means nothing reaches it yet. Start the tree at point 0, so `dist[0] = 0`.\n\nNo point is connected yet - only 0 is reachable, for free.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, "∞", "∞", "∞", "∞"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pick u = 0",
          body:
            "Scan the points outside the tree for the smallest dist: 0 is the only finite value, so `u = 0`. It joins the tree and `total += 0`.\n\nNow relax its edges.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, "∞", "∞", "∞", "∞"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "u", index: 0 }],
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "False", "False", "False", "False"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Relax from 0: four offers",
          body:
            "For every point outside the tree, compute its Manhattan distance to 0 and keep the smaller of old and new: `0-1 = 4`, `0-2 = 13`, `0-3 = 7`, `0-4 = 7`.\n\nAll four were ∞, so all four get replaced. `dist = [0, 4, 13, 7, 7]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 13, 7, 7],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "False", "False", "False", "False"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "|3−0|", op: "+", right: "|10−0|", result: "13" },
          ],
        },
        {
          title: "Pick u = 1 (dist 4)",
          body:
            "The smallest unvisited dist is 4 at point 1, so `u = 1`. It joins the tree: `total = 0 + 4 = 4`.\n\nPoint 0's value is no longer needed - it is already in.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 13, 7, 7],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "u", index: 1 }],
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "True", "False", "False", "False"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "Relax from 1: 13 → 9, 7 → 3",
          body:
            "Point 2: `|3-2| + |10-2| = 1 + 8 = 9 < 13` - replace. Point 3: `|5-2| + |2-2| = 3 < 7` - replace. Point 4: the offer is 7 and 7 is not smaller - keep.\n\n`dist = [0, 4, 9, 3, 7]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 7],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "muted" },
              caption: "active = improved · muted = kept",
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "True", "False", "False", "False"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "|5−2|", op: "+", right: "|2−2|", result: "3" },
          ],
        },
        {
          title: "Pick u = 3 (dist 3)",
          body:
            "The smallest unvisited dist is 3 at point 3 - the best edge into the tree right now. `total = 4 + 3 = 7`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 7],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited" },
              pointers: [{ name: "u", index: 3 }],
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "True", "False", "True", "False"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
          ],
        },
        {
          title: "Relax from 3: 7 → 4",
          body:
            "Point 2: `|3-5| + |10-2| = 2 + 8 = 10 > 9` - keep 9. Point 4: `|7-5| + |0-2| = 2 + 2 = 4 < 7` - replace.\n\n`dist = [0, 4, 9, 3, 4]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 2: "muted", 4: "active" },
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "dist[4] becomes 4",
            },
          ],
        },
        {
          title: "Pick u = 4 (dist 4)",
          body:
            "Smallest unvisited dist: 4 at point 4. `total = 7 + 4 = 11`.\n\nOnly point 2 is left.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "u", index: 4 }],
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "True", "False", "True", "True"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "7", op: "+", right: "4", result: "11" },
          ],
        },
        {
          title: "Relax from 4: nothing improves",
          body:
            "Only point 2 is outside: `|3-7| + |10-0| = 4 + 10 = 14`, and 14 is not smaller than the 9 already stored.\n\n`dist[2]` stays 9.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "visited", 4: "visited" },
            },
            {
              kind: "calc",
              left: "14",
              op: ">",
              right: "9",
              result: "True",
              verdict: "too-big",
              verdictText: "keep dist[2] = 9",
            },
          ],
        },
        {
          title: "Pick u = 2 (dist 9)",
          body:
            "Last point: `u = 2` with dist 9. `total = 11 + 9 = 20`.\n\nAll five points are in the tree, so the loop ends and the result is 20.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 4, 9, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "u", index: 2 }],
            },
            {
              kind: "array",
              label: "in_tree",
              values: ["True", "True", "True", "True", "True"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "11", op: "+", right: "9", result: "20" },
          ],
        },
        {
          title: "Return 20",
          body:
            "The tree grew through edges 0-1 (4), 1-3 (3), 3-4 (4), 1-2 (9): `4 + 3 + 4 + 9 = 20`.\n\nEach of the n rounds scans n points - O(n²) time with only O(n) extra space. For a complete graph that beats sorting all O(n²) edges.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(2,2)", "(3,10)", "(5,2)", "(7,0)"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "20", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
