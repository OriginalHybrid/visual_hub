import type { Lesson } from "../../lib/types";

export const redundantConnection: Lesson = {
  question: 684,
  statement:
    "A graph started as a tree with `n` nodes and then one extra edge was added, so it has exactly one cycle. `edges[i] = [u, v]` lists the edges in input order. Return the edge that can be removed to get a tree again - if several work, return the one that occurs last in the input.",
  example: {
    input: "edges = [[1,2],[1,3],[2,3]]",
    output: "[2,3]",
    explanation: "The three edges form a triangle, so any one of them could be removed - the last in the input is [2,3].",
  },
  tags: ["Graph", "Union Find", "Depth-First Search"],
  approaches: [
    {
      id: "remove-and-check",
      name: "Remove each edge and check",
      tagline: "Drop one edge, see if the rest still connects every node. Scan from the last edge so the first hit is the answer.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for skip from n-1 down to 0:              # last edge first",
        "    build a graph from every edge except edges[skip]",
        "    seen = nodes reachable from node 1 (DFS)",
        "    if len(seen) == n:                     # still connected",
        "        return edges[skip]",
        "return []",
      ],
      code: `def find_redundant_connection(edges):
    n = len(edges)
    for skip in range(n - 1, -1, -1):
        graph = [[] for _ in range(n + 1)]
        for i, (u, v) in enumerate(edges):
            if i != skip:
                graph[u].append(v)
                graph[v].append(u)
        seen, stack = set(), [1]
        while stack:
            u = stack.pop()
            if u in seen:
                continue
            seen.add(u)
            stack.extend(graph[u])
        if len(seen) == n:
            return edges[skip]
    return []`,
      steps: [
        {
          title: "Tree + one edge = one cycle",
          body:
            "A tree on n nodes has exactly n - 1 edges, and this input has n: one extra edge, one cycle. Removing an edge of that cycle keeps the graph connected; removing any other edge disconnects it.\n\nSo the answer is the **last** edge whose removal still leaves every node reachable. Scan from the last edge backwards and return the first one that passes.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              caption: "row = edge [u, v], in input order",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "edges", value: "3" },
                { name: "a tree needs", value: "n − 1 = 2" },
              ],
            },
          ],
        },
        {
          title: "Try the last edge first",
          body:
            "`skip = 2`, so `edges[2] = [2, 3]` is the edge we pretend to remove. Build the graph from `[1, 2]` and `[1, 3]` only.\n\nAdjacency: 1 is linked to 2 and 3; 2 and 3 are linked back to 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "2,0": "out", "2,1": "out" },
              caption: "row 2 is the edge being removed",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "skip", value: "2", state: "active" }] },
          ],
        },
        {
          title: "DFS setup from node 1",
          body:
            "Connectivity test: walk the graph from node 1. `seen` is empty and `stack = [1]` - node 1 is the only node we know about so far.\n\nIf the walk reaches all n nodes, removing the edge was safe.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [],
              emptyHint: "nobody visited yet",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 1 → push 2 and 3",
          body:
            "Pop 1, mark it seen, and push its neighbours. The stack becomes `[2, 3]` (3 on top) and `seen = {1}`.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "✓", state: "new" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 3 and 2 → all seen",
          body:
            "Pop 3: its only neighbour 1 is already seen, so nothing new is pushed. Same for 2. Both join `seen` and the stack drains: `seen = {1, 2, 3}` - every node was reached.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "3 reached == n → connected",
          body:
            "Compare the number of reached nodes with n: `3 == 3` is true. Removing `[2, 3]` left the graph connected, so that edge was not needed - it is the extra one.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "every node still reachable",
            },
            { kind: "vars", items: [{ name: "len(seen)", value: "3" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "Return `edges[2] = [2, 3]`.\n\nIf the graph had been disconnected the loop would have continued with `skip = 1`, then 0. Rebuilding the graph each time is what makes this O(n²).",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "the last removable edge" },
          ],
        },
      ],
    },
    {
      id: "incremental-dfs",
      name: "Add edges until a cycle",
      tagline: "Grow the graph edge by edge; the first edge whose ends are already connected is the extra one.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency of the edges added so far",
        "for u, v in edges:",
        "    if a path u → v already exists:",
        "        return [u, v]        # this edge closes a cycle",
        "    add u-v to graph",
        "return []",
      ],
      code: `def find_redundant_connection(edges):
    n = len(edges)
    graph = [[] for _ in range(n + 1)]
    def connected(u, v, seen):
        if u == v:
            return True
        seen.add(u)
        return any(connected(w, v, seen) for w in graph[u] if w not in seen)
    for u, v in edges:
        if connected(u, v, set()):
            return [u, v]
        graph[u].append(v)
        graph[v].append(u)
    return []`,
      steps: [
        {
          title: "Grow the graph edge by edge",
          body:
            "Instead of removing edges, add them in input order. Before adding `[u, v]`, ask: is there already a path from u to v? If yes, this edge closes a cycle - it is the extra edge. If no, add it and continue.\n\nThe first such edge is exactly the last edge of the cycle in input order, which is what the problem asks for.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              caption: "processed top to bottom",
            },
            { kind: "hash", label: "graph", entries: [], emptyHint: "no edges added yet" },
          ],
        },
        {
          title: "Edge [1, 2]: path 1 → 2?",
          body:
            "Run a DFS from 1 to look for 2. The graph is still empty, so only 1 itself is reachable - `1 == 2` is false, no path.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "graph", entries: [], emptyHint: "no edges added yet" },
            { kind: "vars", items: [{ name: "path 1 → 2", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "No path → add [1, 2]",
          body:
            "The edge is safe, so record it in both directions: `graph[1].append(2)` and `graph[2].append(1)`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[2]", state: "new" },
                { key: "2", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Edge [1, 3]: path 1 → 3?",
          body:
            "DFS from 1 reaches 2, and from 2 only 1 again - node 3 is never reached. `connected(1, 3)` is false.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[2]" },
                { key: "2", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "path 1 → 3", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "No path → add [1, 3]",
          body:
            "Add the second edge. Node 1 now has two neighbours and node 3 enters the graph.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[2, 3]", state: "new" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Edge [2, 3]: DFS finds 2 → 1 → 3",
          body:
            "DFS from 2: visit 2, move to its neighbour 1, then to 1's neighbour 3 - the target. `connected(2, 3)` returns True.\n\nAdding `[2, 3]` would close the triangle 1-2-3-1.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "array",
              label: "DFS path",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "found" },
              connectors: [
                { from: 1, to: 0, label: "2 → 1", tone: "amber" },
                { from: 0, to: 2, label: "1 → 3", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "connected(2, 3)", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Path exists → return [2, 3]",
          body:
            "The endpoints are already connected, so this edge is the redundant one: return `[2, 3]`.\n\nEvery earlier edge connected two previously separate nodes; this is the first edge that did not.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "DFS path",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 1, to: 0, label: "2 → 1", tone: "mint" },
                { from: 0, to: 2, label: "1 → 3", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "adding it would close the cycle 1-2-3-1" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Each node starts in its own set. The first edge whose ends already share a root is the extra one.",
      time: "O(n · α(n)) ≈ O(n)",
      space: "O(n)",
      pseudocode: [
        "parent = [0, 1, 2, ..., n]      # every node starts as its own root",
        "find(x):                      # root of x, with path compression",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]",
        "        x = parent[x]",
        "    return x",
        "for u, v in edges:",
        "    ru, rv = find(u), find(v)",
        "    if ru == rv:",
        "        return [u, v]          # already connected → extra edge",
        "    parent[ru] = rv            # merge the two sets",
        "return []",
      ],
      code: `def find_redundant_connection(edges):
    parent = list(range(len(edges) + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return [u, v]
        parent[ru] = rv
    return []`,
      steps: [
        {
          title: "Every node its own set",
          body:
            "Union-Find keeps a forest: `parent[x]` points toward x's representative (its root), and a root points at itself. Every node starts alone: `parent = [0, 1, 2, 3]` (index 0 is padding - nodes are numbered 1..n).\n\nFor an edge `[u, v]` the question is always: do u and v already share a root? If yes, the edge closes a cycle.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active" },
              caption: "index = node · value = its parent (a root points at itself)",
            },
          ],
        },
        {
          title: "Edge [1, 2]: compute both roots",
          body:
            "Before any merging, look up both ends: `find(1) = 1` and `find(2) = 2` - neither node has been merged yet, so each is its own root.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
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
          title: "Roots differ → merge",
          body:
            "`1 != 2`, so the ends live in different sets and the edge joins them: `parent[1] = 2`. Node 1's root is now 2.\n\nNo cycle yet - the edge was necessary.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≠",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "different sets → merge",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 2, 2, 3],
              states: { 1: "found", 2: "found" },
              caption: "1 now points at root 2",
            },
          ],
        },
        {
          title: "Edge [1, 3]: follow 1 to its root",
          body:
            "`find(1)` walks 1 → 2, and 2 points at itself, so `find(1) = 2`. The other end is untouched: `find(3) = 3`.\n\nRoots 2 and 3 are still different.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 2, 2, 3],
              states: { 1: "compare", 2: "found" },
              pointers: [
                { name: "u = 1", index: 1 },
                { name: "v = 3", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 → 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(1)", value: "2" },
                { name: "rv = find(3)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Merge again: parent[2] = 3",
          body:
            "`2 != 3`, so attach root 2 under root 3. The parent list becomes `[0, 2, 3, 3]` and nodes 1, 2, 3 are one set.\n\nThree nodes only ever need two merges to become one set - the third edge cannot merge anything, which is exactly the cycle.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "≠",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "different sets → merge",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 2, 3, 3],
              states: { 2: "found", 3: "found" },
              caption: "2 now points at root 3",
            },
          ],
        },
        {
          title: "Edge [2, 3]: compute both roots",
          body:
            "`find(2)` walks 2 → 3, so `find(2) = 3`. And `find(3) = 3` - node 3 is a root pointing at itself.\n\nBoth ends now resolve to the same root.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 2, 3, 3],
              states: { 2: "compare", 3: "found" },
              pointers: [
                { name: "u = 2", index: 2 },
                { name: "v = 3", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 → 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(2)", value: "3" },
                { name: "rv = find(3)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Same root → cycle detected",
          body:
            "Compare: `3 == 3` is true. Nodes 2 and 3 are already connected through 1, so adding `[2, 3]` would close a cycle - it is the redundant edge.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "already connected → cycle",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 2, 3, 3],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "u = 2", index: 2 },
                { name: "v = 3", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "Return the edge that failed the union: `[2, 3]`.\n\nWith path compression each `find` is nearly constant time, so the whole pass is O(n · α(n)) - effectively linear.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [1, 3],
                [2, 3],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n·α(n)) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
