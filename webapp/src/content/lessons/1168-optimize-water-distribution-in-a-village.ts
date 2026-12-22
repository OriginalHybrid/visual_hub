import type { Lesson } from "../../lib/types";

export const optimizeWaterDistribution: Lesson = {
  question: 1168,
  statement:
    "There are `n` houses in a village. You can either dig a well in house `i` at cost `wells[i]`, or connect two houses with a pipe at the given cost. Return the minimum total cost to supply water to every house.",
  example: {
    input: "n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]",
    output: "3",
    explanation: "Dig a well at house 1 (cost 1), then lay pipes 1-2 (cost 1) and 2-3 (cost 1): 1 + 1 + 1 = 3.",
  },
  tags: ["Graph", "Minimum Spanning Tree", "Union Find", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "bitmask-search",
      name: "Try every watering order",
      tagline: "Grow the watered set one house at a time - by a well or by a pipe - and memoize the cheapest total per set.",
      time: "O(2ⁿ · (n + m))",
      space: "O(2ⁿ)",
      pseudocode: [
        "solve(mask):                    # mask = houses already watered",
        "    if mask == all houses:",
        "        return 0",
        "    best = infinity",
        "    for each unwatered house i:",
        "        ways = [wells[i]] + pipe costs from watered houses",
        "        best = min(best, min(ways) + solve(mask + i))",
        "    return best",
        "return solve(0)",
      ],
      code: `from functools import lru_cache

def min_cost(n, wells, pipes):
    adj = [[] for _ in range(n)]
    for u, v, w in pipes:
        adj[u - 1].append((v - 1, w))
        adj[v - 1].append((u - 1, w))

    @lru_cache(maxsize=None)
    def solve(mask):
        if mask == (1 << n) - 1:
            return 0
        best = float("inf")
        for i in range(n):
            if not mask >> i & 1:
                ways = [wells[i]] + [w for j, w in adj[i] if mask >> j & 1]
                best = min(best, min(ways) + solve(mask | 1 << i))
        return best

    return solve(0)`,
      steps: [
        {
          title: "solve(000): no house is watered",
          body:
            "The state is the set of watered houses, one bit per house. With `mask = 000` nothing is watered, so house 1 has no neighbour to pipe from - its only way in is a well: `ways = [1]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "active" },
              caption: "one well option per house",
            },
            { kind: "vars", items: [{ name: "mask", value: "000" }, { name: "ways for house 1", value: "[well 1]" }] },
          ],
        },
        {
          title: "solve(001): house 2 - well 2 or pipe 1",
          body:
            "House 1 is watered now. For house 2 the options are the well (2) or the pipe from 1 (1). Compare before choosing: `2 > 1`, so the pipe is the cheapest way to add house 2.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "pipes",
              rows: [
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row = [house a, house b, cost]",
            },
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "pipe 1 wins → cost 1",
            },
          ],
        },
        {
          title: "solve(011): house 3 - well 2 or pipe 1",
          body:
            "For house 3 the options are the well (2) or the pipe from house 2 (1): again `2 > 1`. All houses are watered now, so this plan is complete: `1 + 1 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "pipes",
              rows: [
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", label: "plan total", left: "1 + 1", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Backtrack: try house 3 first",
          body:
            "The search must explore every order. Back in solve(001), the loop also tries house 3 before house 2: no pipe links houses 1 and 3, so it costs the well (2). Spent so far: `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "visited", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "spent", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "mask", value: "101" }] },
          ],
        },
        {
          title: "solve(101): house 2 via the pipe",
          body:
            "From house 1, house 2 costs `min(well 2, pipe 1) = 1`. Plan total: `3 + 1 = 4`.\n\nCompare with the best plan: `4 > 3`, so it is discarded.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "plan total", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "worse → keep 3",
            },
          ],
        },
        {
          title: "Start at house 2 instead",
          body:
            "solve(000) also tries house 2 first: dig its well (2), then both other houses join by pipes of 1: `2 + 1 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            { kind: "calc", label: "after first pipe", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "plan total", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Start at house 3: also 4",
          body:
            "House 3's well costs 2, and houses 1 and 2 join by pipes of 1 each: `2 + 1 + 1 = 4`.\n\nEvery order has been tried - the minimum is 3.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "after first pipe", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "plan total", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Answer: 3",
          body:
            "All 2³ = 8 masks are explored - many of them repeatedly (memoization helps, but 2ⁿ states remain).\n\nThe cheapest plan is a well at house 1 plus the two pipes.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "pipes (all used)",
              rows: [
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "array",
              label: "wells",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "exponential search - the next approaches do better" },
          ],
        },
      ],
    },
    {
      id: "prim-expand",
      name: "Grow one region (Prim)",
      tagline: "Start from the cheapest well, then keep adding the house that can be reached most cheaply - by a new well or a pipe.",
      time: "O(n² + m)",
      space: "O(n + m)",
      pseudocode: [
        "dist[i] = wells[i]        # cheapest known way to reach each house",
        "total = 0",
        "repeat n times:",
        "    i = unvisited house with smallest dist",
        "    visit i; total += dist[i]",
        "    for each pipe (i, j, w):",
        "        dist[j] = min(dist[j], w)",
        "return total",
      ],
      code: `def min_cost(n, wells, pipes):
    adj = [[] for _ in range(n)]
    for u, v, w in pipes:
        adj[u - 1].append((v - 1, w))
        adj[v - 1].append((u - 1, w))
    dist = wells[:]
    used = [False] * n
    total = 0
    for _ in range(n):
        i = min((k for k in range(n) if not used[k]), key=lambda k: dist[k])
        used[i] = True
        total += dist[i]
        for j, w in adj[i]:
            if not used[j]:
                dist[j] = min(dist[j], w)
    return total`,
      steps: [
        {
          title: "dist starts as the well costs",
          body:
            "Think of a water source that can reach every house by digging its well. `dist[i]` is the cheapest known way to connect house i: initially just `wells[i]`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              caption: "dist[house] = cheapest known way in",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "visited", value: "none" }] },
          ],
        },
        {
          title: "Cheapest: house 1 at 1",
          body: "Scan the unvisited houses: `1 < 2` and `1 < 2`, so house 1 wins.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 2, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "Visit house 1: total = 0 + 1 = 1",
          body: "Pay house 1's connection cost and mark it done.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "active" }, { name: "visited", value: "1" }] },
          ],
        },
        {
          title: "Pipe 1-2 offers 1: min(2, 1) = 1",
          body:
            "House 1's pipe to house 2 costs 1, which beats the well cost 2. Compare first: `1 < 2` is true, so update `dist[2] = 1`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "pipes",
              rows: [
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "pipe cheaper → dist[2] = 1",
            },
            {
              kind: "array",
              label: "dist after relax",
              values: [1, 1, 2],
              indexLabels: ["1", "2", "3"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Cheapest now: house 2 at 1",
          body: "Unvisited: house 2 (1) and house 3 (2). House 2 wins.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 1, 2],
              indexLabels: ["1", "2", "3"],
              states: { 0: "visited", 1: "active", 2: "compare" },
            },
          ],
        },
        {
          title: "Visit house 2: total = 1 + 1 = 2",
          body: "Add its connection cost - this one arrives by pipe, not by a well.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }, { name: "visited", value: "1, 2" }] },
          ],
        },
        {
          title: "Pipe 2-3 offers 1: min(2, 1) = 1",
          body: "House 3's well would cost 2, but house 2's pipe costs 1: `1 < 2`, so `dist[3] = 1`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "pipes",
              rows: [
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "pipe cheaper → dist[3] = 1",
            },
            {
              kind: "array",
              label: "dist after relax",
              values: [1, 1, 1],
              indexLabels: ["1", "2", "3"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Visit house 3: total = 2 + 1 = 3",
          body:
            "The last house is reached by the cheapest remaining edge. Every house now has water:\n\n`total = 1 + 1 + 1 = 3`. This greedy expansion is Prim's algorithm on the graph that includes the virtual well node.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "total", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "dist",
              values: [1, 1, 1],
              indexLabels: ["1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n² + m) time · O(n + m) space" },
          ],
        },
      ],
    },
    {
      id: "virtual-node-kruskal",
      name: "Virtual node + Kruskal",
      tagline: "Turn every well into a pipe from a virtual node 0, then take the cheapest edges that connect everything - a plain MST.",
      time: "O((n + m) log(n + m))",
      space: "O(n + m)",
      pseudocode: [
        "edges = [(wells[i], 0, i+1) for each house]",
        "edges += [(cost, u, v) for each pipe]",
        "sort edges by cost",
        "parent = [0, 1, ..., n]",
        "total = 0",
        "for cost, u, v in edges:",
        "    ru, rv = find(u), find(v)",
        "    if ru != rv:",
        "        merge them; total += cost",
        "return total",
      ],
      code: `def min_cost(n, wells, pipes):
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    edges = sorted([(w, 0, i + 1) for i, w in enumerate(wells)]
                   + [(w, u, v) for u, v, w in pipes])
    total = 0
    for w, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
    return total`,
      steps: [
        {
          title: "Wells become edges from node 0",
          body:
            "Imagine a virtual node 0 meaning “the water source”. Digging a well at house i is then exactly a pipe 0-i with cost `wells[i]`.\n\nNow every plan is just a set of edges that must connect all n+1 nodes.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges (u, v, cost)",
              rows: [
                [0, 1, 1],
                [0, 2, 2],
                [0, 3, 2],
                [1, 2, 1],
                [2, 3, 1],
              ],
              caption: "first 3 rows = wells · last 2 = pipes",
            },
          ],
        },
        {
          title: "Sort all edges by cost",
          body: "Kruskal always looks at the cheapest edge first, so sort the five edges by cost.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges sorted",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 1],
                [0, 2, 2],
                [0, 3, 2],
              ],
            },
          ],
        },
        {
          title: "parent: every node its own root",
          body:
            "Union-Find keeps a forest: `parent[x]` points toward x's root, and a root points at itself. Node 0 is the virtual source, nodes 1..3 are houses.",
          pseudoLine: 4,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              caption: "index = node · value = parent",
            },
          ],
        },
        {
          title: "Edge 0-1 (cost 1): compute roots",
          body:
            "Take the cheapest edge. Before touching `parent`, look up both ends: `find(0) = 0` and `find(1) = 1`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "edges sorted",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 1],
                [0, 2, 2],
                [0, 3, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              pointers: [
                { name: "u = 0", index: 0 },
                { name: "v = 1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(0)", value: "0" },
                { name: "rv = find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Different roots → union, total = 1",
          body: "`0 ≠ 1`, so the edge joins two components: `parent[0] = 1`. Then add its cost: `total = 0 + 1 = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "0", op: "≠", right: "1", result: "True", verdict: "match", verdictText: "different sets → merge" },
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              caption: "0 now points at 1",
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Edge 1-2 (cost 1): compute roots",
          body: "Next cheapest edge. `find(1) = 1` and `find(2) = 2` - still different sets.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "edges sorted",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 1],
                [0, 2, 2],
                [0, 3, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2, 3],
              pointers: [
                { name: "u = 1", index: 1 },
                { name: "v = 2", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(1)", value: "1" },
                { name: "rv = find(2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Union again, total = 2",
          body: "`1 ≠ 2` → merge: `parent[1] = 2`. `total = 1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "≠", right: "2", result: "True", verdict: "match", verdictText: "different sets → merge" },
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2, 3],
              states: { 1: "found", 2: "found" },
              caption: "1 now points at 2",
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Edge 2-3 (cost 1): compute roots",
          body: "`find(2) = 2` and `find(3) = 3` - different again.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "edges sorted",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 1],
                [0, 2, 2],
                [0, 3, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2, 3],
              pointers: [
                { name: "u = 2", index: 2 },
                { name: "v = 3", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(2)", value: "2" },
                { name: "rv = find(3)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Union → total = 3, all connected",
          body:
            "`2 ≠ 3` → merge: `parent[2] = 3`. `total = 2 + 1 = 3`.\n\nFour nodes and three successful unions: everything is in one component, so any further edge is pure waste.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "2", op: "≠", right: "3", result: "True", verdict: "match", verdictText: "different sets → merge" },
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 3, 3],
              states: { 2: "found", 3: "found" },
              caption: "2 now points at 3",
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Edge 0-2 (cost 2): same root → skip",
          body:
            "`find(0)` walks 0 → 1 → 2 → 3 and returns 3; `find(2)` is also 3. Same root means houses 0 and 2 are already connected - adding this edge would only create a cycle.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 3, 3],
              pointers: [
                { name: "u = 0", index: 0 },
                { name: "v = 2", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, label: "0 → 1", tone: "amber" },
                { from: 1, to: 2, label: "1 → 2", tone: "amber" },
                { from: 2, to: 3, label: "2 → 3", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "same root → cycle → skip",
            },
          ],
        },
        {
          title: "Edge 0-3 (cost 2): skip again",
          body: "`find(0) = 3` and `find(3) = 3` - the last edge is also redundant. Every cheap edge has been considered.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 3, 3],
              pointers: [
                { name: "u = 0", index: 0 },
                { name: "v = 3", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "True" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Kruskal kept exactly the edges `0-1`, `1-2`, `2-3` - in house terms, a well at house 1 and two pipes. Sorting dominates: O((n + m) log(n + m)).",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "chosen edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "well at 1, pipe 1-2, pipe 2-3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O((n+m) log(n+m)) time · O(n+m) space" },
          ],
        },
      ],
    },
  ],
};
