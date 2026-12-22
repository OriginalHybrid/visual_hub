import type { Lesson } from "../../lib/types";

export const connectingCitiesWithMinimumCost: Lesson = {
  question: 1135,
  statement:
    "You are given `n` cities numbered `1` to `n` and a list `connections` where `connections[i] = [u, v, cost]` is the price to connect cities `u` and `v`. Return the minimum cost to connect all cities, or `-1` if that is impossible.",
  example: {
    input: "n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]",
    output: "6",
    explanation: "Connect 1-2 (cost 5) and 2-3 (cost 1): every city is reachable and the total is 6. The edge 1-3 at cost 6 would be redundant.",
  },
  tags: ["Graph", "Union Find", "Minimum Spanning Tree", "Sorting"],
  approaches: [
    {
      id: "try-all-subsets",
      name: "Try every subset of edges",
      tagline: "Enumerate all 2^m edge subsets, keep the cheapest one that connects every city.",
      time: "O(2^m · (m + n))",
      space: "O(m)",
      pseudocode: [
        "best = -1",
        "for mask in 0 .. 2^m - 1:",
        "    subset = edges whose bit is set in mask",
        "    if len(subset) < n - 1: continue",
        "    seen, stack = {1}, [1]",
        "    while stack:",
        "        u = stack.pop()",
        "        for a, b, w in subset:",
        "            if u in (a, b): push the other endpoint",
        "    if len(seen) == n:",
        "        cost = sum of w in subset",
        "        best = min(best, cost)",
        "return best",
      ],
      code: `def minimum_cost(n, connections):
    best = -1
    for mask in range(1 << len(connections)):
        subset = [e for i, e in enumerate(connections) if mask >> i & 1]
        if len(subset) < n - 1:
            continue
        seen, stack = {1}, [1]
        while stack:
            u = stack.pop()
            for a, b, _ in subset:
                if u in (a, b):
                    v = b if u == a else a
                    if v not in seen:
                        seen.add(v)
                        stack.append(v)
        if len(seen) == n:
            cost = sum(w for _, _, w in subset)
            best = cost if best == -1 else min(best, cost)
    return best`,
      steps: [
        {
          title: "Enumerate every edge subset",
          body:
            "The most literal solution: a spanning connection is just some subset of the edges, so try all of them. With `m = 3` edges there are `2³ = 8` masks.\n\nA subset can only work if it has at least `n - 1 = 2` edges - fewer cannot connect 3 cities.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              caption: "row = [city a, city b, cost]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "2³ = 8" },
                { name: "min edges", value: "n - 1 = 2" },
                { name: "best", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mask 011: edges 1-2 and 1-3",
          body:
            "Bits 0 and 1 are set, so the subset is `(1,2,5)` and `(1,3,6)`. A DFS from city 1 walks 1 → 2 and 1 → 3: all three cities are reached.\n\nNow add the costs: `5 + 6 = 11`. Since `best` is still -1, it simply becomes 11.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "hash",
              label: "seen (DFS from 1)",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "6", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "active" }] },
          ],
        },
        {
          title: "Mask 101: edges 1-2 and 2-3",
          body:
            "Now bits 0 and 2: `(1,2,5)` and `(2,3,1)`. The DFS goes 1 → 2 → 3, again reaching everything.\n\nCost `5 + 1 = 6`. Compare with the champion: `6 < 11` is true, so `best` drops to 6.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "hash",
              label: "seen (DFS from 1)",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "calc",
              label: "better than best?",
              left: "6",
              op: "<",
              right: "11",
              result: "True",
              verdict: "match",
              verdictText: "cheaper → best = 6",
            },
          ],
        },
        {
          title: "Mask 110: edges 1-3 and 2-3",
          body:
            "Bits 1 and 2: `(1,3,6)` and `(2,3,1)`. Still connected. Cost `6 + 1 = 7`.\n\nCompare: `7 < 6` is false - this spanning tree is more expensive, so `best` stays 6.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "cost", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "calc",
              label: "better than best?",
              left: "7",
              op: "<",
              right: "6",
              result: "False",
              verdict: "too-big",
              verdictText: "not cheaper → keep best = 6",
            },
          ],
        },
        {
          title: "Mask 111: all three edges",
          body:
            "The last valid mask uses every edge: cost `5 + 6 + 1 = 12`.\n\nIt connects everything, but `12 < 6` is false. Adding edges never lowers the cost - the extra edge is pure waste.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "cost", left: "5 + 6", op: "+", right: "1", result: "12" },
            {
              kind: "calc",
              label: "better than best?",
              left: "12",
              op: "<",
              right: "6",
              result: "False",
              verdict: "too-big",
              verdictText: "not cheaper → keep best = 6",
            },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "All 8 masks are checked and the cheapest connected subset cost 6: edges `(1,2,5)` and `(2,3,1)`.\n\nCorrect but exponential - with 10,000 connections there would be 2^10000 masks.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "5 + 1 using edges 1-2 and 2-3" },
          ],
        },
      ],
    },
    {
      id: "kruskal",
      name: "Kruskal: sort + Union-Find",
      tagline: "Take edges cheapest first and keep one whenever it joins two different components.",
      time: "O(E log E)",
      space: "O(V)",
      pseudocode: [
        "parent = [0, 1, ..., n]",
        "edges = sorted(connections, by cost)",
        "total, used = 0, 0",
        "for u, v, w in edges:",
        "    ru, rv = find(u), find(v)",
        "    if ru == rv: continue",
        "    parent[ru] = rv",
        "    total += w",
        "    used += 1",
        "return total if used == n - 1 else -1",
      ],
      code: `def minimum_cost(n, connections):
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total, used = 0, 0
    for u, v, w in sorted(connections, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        parent[ru] = rv
        total += w
        used += 1
    return total if used == n - 1 else -1`,
      steps: [
        {
          title: "Three cities, three edges",
          body:
            "Union-Find keeps one `parent` entry per city: a city whose parent is itself is the **root** of its component. Initially every city is its own root.\n\nWe need `n - 1 = 2` edges to connect 3 cities - the result must be a tree.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              caption: "row = [city a, city b, cost]",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              caption: "index = city (0 unused) · value = parent",
            },
            { kind: "vars", items: [{ name: "edges needed", value: "n - 1 = 2" }] },
          ],
        },
        {
          title: "Sort edges by cost",
          body:
            "Kruskal's insight: the cheapest edge is always safe to consider first. Sorting puts `(2,3,1)` at the top, then `(1,2,5)`, then `(1,3,6)`.\n\nEverything below walks this sorted list once.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "connections (sorted)",
              rows: [
                [2, 3, 1],
                [1, 2, 5],
                [1, 3, 6],
              ],
              caption: "cheapest edge first",
            },
          ],
        },
        {
          title: "Cheapest edge: 2-3 costs 1",
          body:
            "Take the first edge. `find(2) = 2` and `find(3) = 3` - both are roots.\n\nCompare them: `2 ≠ 3`, so the edge joins two different components. Compute the roots first; only then decide to union.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "connections (sorted)",
              rows: [
                [2, 3, 1],
                [1, 2, 5],
                [1, 3, 6],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 2 }, { name: "v", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ru", value: "2" },
                { name: "rv", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "≠",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "different components → union",
            },
          ],
        },
        {
          title: "Union 2 and 3 → total 1",
          body:
            "Point one root at the other: `parent[2] = 3`. Cities 2 and 3 now share a root and form one component.\n\nAdd the edge's cost: `total = 0 + 1 = 1`, and `used = 1`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 3, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 2, to: 3, label: "2 → 3", tone: "mint" }],
              caption: "after the union: 2 points at 3",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "active" },
                { name: "used", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next edge: 1-2 costs 5",
          body:
            "`find(1) = 1`, but `find(2)` follows 2 → 3, so it returns 3.\n\n`1 ≠ 3` - the edge touches a city outside 1's component, so it is useful.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "connections (sorted)",
              rows: [
                [2, 3, 1],
                [1, 2, 5],
                [1, 3, 6],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 3, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare" },
              pointers: [{ name: "u", index: 1 }, { name: "v", index: 2, tone: "mint" }],
              connectors: [{ from: 2, to: 3, label: "find(2) = 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ru", value: "1" },
                { name: "rv", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≠",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "different components → union",
            },
          ],
        },
        {
          title: "Union 1 into 3 → total 6",
          body:
            "`parent[1] = 3`, so all three cities now hang off root 3. `total = 1 + 5 = 6` and `used = 2`.\n\nWe already have `n - 1` edges - a spanning tree exists.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 3, 3, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found", 3: "found" },
              connectors: [{ from: 1, to: 3, label: "1 → 3", tone: "mint" }],
              caption: "one component left: every city reaches root 3",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6", state: "active" },
                { name: "used", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last edge: 1-3 costs 6",
          body:
            "`find(1)` walks 1 → 3 and `find(3) = 3`: both roots are 3.\n\n`3 == 3` - the cities are already connected through cheaper edges, so this edge would only create a cycle.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "connections (sorted)",
              rows: [
                [2, 3, 1],
                [1, 2, 5],
                [1, 3, 6],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 3, 3, 3],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 1 }, { name: "v", index: 3, tone: "mint" }],
              connectors: [{ from: 1, to: 3, label: "find(1) = 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ru", value: "3" },
                { name: "rv", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "same component → skip",
            },
          ],
        },
        {
          title: "Skip it - total stays 6",
          body:
            "`continue` throws the edge away: no union, no cost. The row is dimmed - it was examined and rejected.\n\nThis is why Kruskal never builds a cycle: an edge is kept only when its endpoints have different roots.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "connections (sorted)",
              rows: [
                [2, 3, 1],
                [1, 2, 5],
                [1, 3, 6],
              ],
              states: { "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "used", value: "2" },
                { name: "skipped", value: "1 edge", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "used == n - 1 → return 6",
          body:
            "`used = 2` equals `n - 1 = 2`, so every city is connected and the answer is `total = 6`.\n\nIf `used` were smaller at the end, some city would be isolated and the code would return -1 instead.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "2 edges connect 3 cities → return total",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(E log E) time · O(V) space" },
          ],
        },
      ],
    },
    {
      id: "prim",
      name: "Prim: grow from city 1",
      tagline: "Keep a tree and a heap of its frontier edges; always absorb the cheapest new city.",
      time: "O(E log E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = adjacency lists of (cost, city)",
        "seen = {1}",
        "heap = every edge leaving city 1",
        "total = 0",
        "while heap and len(seen) < n:",
        "    w, v = pop the cheapest edge",
        "    if v in seen: skip it",
        "    seen.add(v)",
        "    total += w",
        "    push all edges from v to unseen cities",
        "return total if len(seen) == n else -1",
      ],
      code: `import heapq

def minimum_cost(n, connections):
    graph = {c: [] for c in range(1, n + 1)}
    for u, v, w in connections:
        graph[u].append((w, v))
        graph[v].append((w, u))
    seen, total = {1}, 0
    heap = graph[1][:]
    heapq.heapify(heap)
    while heap and len(seen) < n:
        w, v = heapq.heappop(heap)
        if v in seen:
            continue
        seen.add(v)
        total += w
        for w2, v2 in graph[v]:
            if v2 not in seen:
                heapq.heappush(heap, (w2, v2))
    return total if len(seen) == n else -1`,
      steps: [
        {
          title: "Build the adjacency graph",
          body:
            "Prim's algorithm needs to answer one question fast: *which edges leave the current tree?* Store, for each city, its list of `(cost, neighbour)` pairs.\n\nCity 1 has the edges to 2 (cost 5) and 3 (cost 6), and so on.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "(5 → 2), (6 → 3)", state: "active" },
                { key: "2", value: "(5 → 1), (1 → 3)" },
                { key: "3", value: "(6 → 1), (1 → 2)" },
              ],
            },
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [1, 2, 5],
                [1, 3, 6],
                [2, 3, 1],
              ],
              caption: "each row adds both directions to the graph",
            },
          ],
        },
        {
          title: "Start at city 1",
          body:
            "The tree begins as `seen = {1}`. Its frontier is every edge leaving city 1, put in a min-heap so the cheapest is always on top: `(5, 2)` and `(6, 3)`.\n\n`total` starts at 0.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "heap (min on top)",
              entries: [
                { key: "(5, 2)", value: "from 1", state: "active" },
                { key: "(6, 3)", value: "from 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{1}" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop the cheapest edge: (5, 2)",
          body:
            "The heap gives back `(5, 2)` - cost 5, city 2. Before using it, check the city: is 2 already in the tree?\n\n`2 ∈ seen` is false, so this edge reaches something new.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop",
              entries: [{ key: "(6, 3)", value: "from 1" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "∈",
              right: "seen",
              result: "False",
              verdictText: "new city → keep the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: "5" },
                { name: "v", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Absorb city 2 → total 5",
          body:
            "Add the city and pay the edge: `seen = {1, 2}` and `total = 0 + 5 = 5`.\n\nThe tree now has two cities and one edge.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{1, 2}", state: "active" },
                { name: "total", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Push 2's edges: (1, 3) enters",
          body:
            "Scan `graph[2] = [(5, 1), (1, 3)]`. The edge `(5, 1)` points back at a city already in the tree - skip it. The edge `(1, 3)` reaches a new city - push it.\n\nThe heap is now `(1, 3), (6, 3)` - the cheapest option changed completely.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "graph[2]",
              entries: [{ key: "2", value: "(5 → 1), (1 → 3)", state: "active" }],
            },
            {
              kind: "hash",
              label: "heap after push",
              entries: [
                { key: "(1, 3)", value: "from 2", state: "new" },
                { key: "(6, 3)", value: "from 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "skipped", value: "(5, 1)", state: "muted" },
                { name: "pushed", value: "(1, 3)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pop the cheapest edge: (1, 3)",
          body:
            "Pop `(1, 3)`. City 3 is not in the tree (`3 ∈ seen` is false), so this edge will be used.\n\nNotice the cost dropped from 6 to 1 simply because city 2 opened a cheaper route.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop",
              entries: [{ key: "(6, 3)", value: "from 1" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "∈",
              right: "seen",
              result: "False",
              verdictText: "new city → keep the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: "1" },
                { name: "v", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Absorb city 3 → total 6",
          body:
            "`seen = {1, 2, 3}` and `total = 5 + 1 = 6`.\n\nNow every city is in the tree, which is the same answer the sorted-edge approach found.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{1, 2, 3}", state: "found" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3's edges all lead back → push nothing",
          body:
            "Scan `graph[3] = [(6, 1), (1, 2)]`: both cities are already in the tree, so the `if` rejects each one and nothing is pushed.\n\nThe heap still holds the stale `(6, 3)` - but that edge will never be popped, because the loop condition is checked first.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "graph[3]",
              entries: [{ key: "3", value: "(6 → 1), (1 → 2)", state: "active" }],
            },
            {
              kind: "hash",
              label: "heap (unchanged)",
              entries: [{ key: "(6, 3)", value: "stale - never popped", state: "muted" }],
            },
          ],
        },
        {
          title: "All cities reached → return 6",
          body:
            "`len(seen) = 3` is not less than `n = 3`, so the loop stops - the leftover `(6, 3)` is never even looked at - and the function returns `total = 6`.\n\nIf the heap had emptied with fewer than n cities, the graph would be disconnected and the answer would be -1.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              left: "len(seen)",
              op: "==",
              right: "n",
              result: "True",
              verdict: "match",
              verdictText: "3 == 3 → every city in the tree",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(E log E) time · O(V + E) space" },
          ],
        },
      ],
    },
  ],
};
