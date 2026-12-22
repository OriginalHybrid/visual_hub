import type { Lesson } from "../../lib/types";

export const checkingExistenceOfEdgeLengthLimitedPaths: Lesson = {
  question: 1697,
  statement:
    "An undirected graph with `n` nodes is described by `edgeList`, where `edgeList[i] = [u, v, dis]` is an edge between `u` and `v` of length `dis`. For each query `[p, q, limit]`, decide whether `p` and `q` are connected by a path whose every edge is **strictly shorter than** `limit`.",
  example: {
    input: "n = 3, edgeList = [[0,1,2],[1,2,4],[2,0,8],[1,0,16]], queries = [[0,1,2],[0,2,5]]",
    output: "[false, true]",
    explanation:
      "limit 2: no edge is shorter than 2. limit 5: edges 0-1 (2) and 1-2 (4) give the path 0 → 1 → 2.",
  },
  tags: ["Union Find", "Graph", "Sorting", "Array"],
  approaches: [
    {
      id: "bfs-per-query",
      name: "BFS per query",
      tagline: "For each query, walk only the edges shorter than the limit.",
      time: "O(q · (n + m))",
      space: "O(n + m)",
      pseudocode: [
        "graph = adjacency list of (neighbor, weight)",
        "for p, q, limit in queries:",
        "    seen = {p}",
        "    stack = [p]",
        "    while stack:",
        "        node = stack.pop()",
        "        for nxt, w in graph[node]:",
        "            if w < limit and nxt not in seen:",
        "                seen.add(nxt)",
        "                stack.append(nxt)",
        "    answer.append(q in seen)",
        "return answer",
      ],
      code: `def distance_limited_paths_exist(n, edgeList, queries):
    graph = [[] for _ in range(n)]
    for u, v, w in edgeList:
        graph[u].append((v, w))
        graph[v].append((u, w))
    answer = []
    for p, q, limit in queries:
        seen, stack = {p}, [p]
        while stack:
            node = stack.pop()
            for nxt, w in graph[node]:
                if w < limit and nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
        answer.append(q in seen)
    return answer`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "Each edge `[u, v, w]` is stored twice - once under `u`, once under `v` - so a traversal can walk in either direction.\n\nFor our graph: `graph[0] = [(1, 2), (2, 8)]`, `graph[1] = [(0, 2), (2, 4)]`, `graph[2] = [(1, 4), (0, 8)]`. Note 0-1 appears twice with weights 2 and 16.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              caption: "each row = [u, v, weight]",
            },
            {
              kind: "hash",
              label: "graph (node → neighbors)",
              entries: [
                { key: "0", value: "(1, w2), (2, w8)" },
                { key: "1", value: "(0, w2), (2, w4)" },
                { key: "2", value: "(1, w4), (0, w8)" },
              ],
            },
          ],
        },
        {
          title: "Query 0: start at 0, limit 2",
          body:
            "The first query is `[0, 1, 2]`: can we get from 0 to 1 using only edges with weight `< 2`?\n\nStart the DFS with `seen = {0}` and `stack = [0]`. Every visited node is remembered so no node is processed twice.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1, 2],
                [0, 2, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "found" },
              caption: "row = [p, q, limit]",
            },
            {
              kind: "array",
              label: "seen",
              values: [0],
              states: { 0: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "0" },
                { name: "q", value: "1" },
                { name: "limit", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 0 · edge 0-1 has weight 2",
          body:
            "Pop 0 and look at its first neighbor, 1, across the edge of weight 2.\n\nThe traversal only follows an edge when its weight is **strictly** less than the limit: `2 < 2` is false, so this edge is skipped.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "seen",
              values: [0],
              states: { 0: "visited" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "node", value: "0 (just popped)" }] },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not strictly shorter → skip edge" },
          ],
        },
        {
          title: "Edge 0-2 has weight 8",
          body:
            "The next neighbor is 2, across the edge of weight 8. Check `8 < 2`: false again, so 2 is not visited either.\n\n0 has no other edges - the stack is empty and the DFS is over.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "visited", "0,1": "visited", "2,0": "active", "2,1": "active", "2,2": "compare" },
            },
            {
              kind: "array",
              label: "seen",
              values: [0],
              states: { 0: "visited" },
            },
            { kind: "calc", left: "8", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not strictly shorter → skip edge" },
          ],
        },
        {
          title: "Query 0 answer: false",
          body:
            "`seen` is still `{0}` - node 1 was never reached. Record `false` for query 0.\n\nThe limit was too tight: weight 2 is not allowed under limit 2.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: [0],
              states: { 0: "visited" },
              caption: "1 was never reached",
            },
            {
              kind: "vars",
              items: [
                { name: "1 in seen", value: "false", state: "muted" },
                { name: "answer[0]", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query 1: start at 0, limit 5",
          body:
            "Second query: `[0, 2, 5]` - get from 0 to 2 with every edge `< 5`. Reset the search: `seen = {0}`, `stack = [0]`.\n\nNothing is reused from query 0; each query starts from scratch.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1, 2],
                [0, 2, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "found" },
              caption: "row = [p, q, limit]",
            },
            {
              kind: "array",
              label: "seen",
              values: [0],
              states: { 0: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Edge 0-1: 2 < 5 → visit 1",
          body:
            "Pop 0 and test the edge to 1: `2 < 5` is true. Add 1 to `seen` and push it on the stack.\n\nThis is the only difference from query 0 - the same walk, a looser limit.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "seen",
              values: [0, 1],
              states: { 0: "visited", 1: "found" },
              caption: "1 was added through the weight-2 edge",
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shorter than limit → follow" },
          ],
        },
        {
          title: "Pop 1 · edge 1-2: 4 < 5 → visit 2",
          body:
            "Pop 1. Its edge to 2 has weight 4, and `4 < 5` is true, so 2 joins `seen` and the stack.\n\nThe edge back to 0 is ignored - 0 is already in `seen`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "seen",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shorter than limit → follow" },
          ],
        },
        {
          title: "Query 1 answer: true",
          body:
            "From 2 there is nothing new to reach, the stack empties, and `2` is already in `seen`. Record `true`.\n\nWith q queries each walking the graph, the cost is O(q · (n + m)) - correct, but it redoes the same work every time.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "q", index: 2, tone: "mint" }],
              caption: "q = 2 is in seen",
            },
            {
              kind: "vars",
              items: [
                { name: "answer[0]", value: "false", state: "muted" },
                { name: "answer[1]", value: "true", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[false, true]", sub: "one BFS per query" },
          ],
        },
      ],
    },
    {
      id: "floyd-minimax",
      name: "Floyd-Warshall minimax",
      tagline: "Precompute the smallest possible worst edge between every pair, then answer each query in O(1).",
      time: "O(n³ + q)",
      space: "O(n²)",
      pseudocode: [
        "dist = [[inf] * n for _ in range(n)]",
        "for i in range(n): dist[i][i] = 0",
        "for u, v, w in edgeList:",
        "    dist[u][v] = dist[v][u] = min(dist[u][v], w)",
        "for k in range(n):",
        "    for i in range(n):",
        "        for j in range(n):",
        "            dist[i][j] = min(dist[i][j], max(dist[i][k], dist[k][j]))",
        "return [dist[p][q] < limit for p, q, limit in queries]",
      ],
      code: `def distance_limited_paths_exist(n, edgeList, queries):
    INF = float("inf")
    dist = [[INF] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for u, v, w in edgeList:
        dist[u][v] = min(dist[u][v], w)
        dist[v][u] = min(dist[v][u], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], max(dist[i][k], dist[k][j]))
    return [dist[p][q] < limit for p, q, limit in queries]`,
      steps: [
        {
          title: "Start from the direct edges",
          body:
            "`dist[i][j]` will mean: the smallest possible value of the *worst edge* on any path from i to j. Initially only direct edges are known, and `dist[i][i] = 0`.\n\nBetween 0 and 1 keep the better of the two parallel edges: `min(2, 16) = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 8],
                [2, 0, 4],
                [8, 4, 0],
              ],
              states: { "0,0": "visited", "1,1": "visited", "2,2": "visited" },
              caption: "dist[i][j] = best worst-edge seen so far",
            },
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
            },
          ],
        },
        {
          title: "k = 0 · route 1 → 2 through 0?",
          body:
            "Allow 0 as an intermediate: the candidate path is `1 → 0 → 2`, whose worst edge is `max(2, 8) = 8`.\n\nThe table already says 4 for `dist[1][2]`, and `min(4, 8) = 4` - no improvement, keep 4. The symmetric pair (2, 1) gives the same numbers.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 8],
                [2, 0, 4],
                [8, 4, 0],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,2": "compare", "1,2": "active" },
              caption: "via k = 0: rows/cols 0 are the waypoints",
            },
            {
              kind: "vars",
              items: [
                { name: "max(2, 8)", value: "8" },
                { name: "min(4, 8)", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 1 · route 0 → 2 through 1",
          body:
            "Now allow 1 as an intermediate: `0 → 1 → 2` has worst edge `max(dist[0][1], dist[1][2]) = max(2, 4) = 4`.\n\nThat beats the direct edge 8: `min(8, 4) = 4` → write `dist[0][2] = 4`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 8],
                [2, 0, 4],
                [8, 4, 0],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,2": "compare", "0,2": "found" },
              caption: "via k = 1: 0 → 1 → 2 costs max(2, 4) = 4",
            },
            { kind: "calc", left: "4", op: "<", right: "8", result: "True", verdict: "match", verdictText: "improvement → write 4" },
          ],
        },
        {
          title: "Mirror cell: dist[2][0] = 4",
          body:
            "The graph is undirected, so the table is symmetric. The path `2 → 1 → 0` costs `max(4, 2) = 4` as well, replacing the direct 8.\n\nAfter this, the table is `[[0, 2, 4], [2, 0, 4], [4, 4, 0]]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 4],
                [2, 0, 4],
                [4, 4, 0],
              ],
              states: { "2,0": "found", "0,2": "found" },
              caption: "symmetric update",
            },
          ],
        },
        {
          title: "k = 2 · route 0 → 1 through 2",
          body:
            "Last waypoint, 2: `max(dist[0][2], dist[2][1]) = max(4, 4) = 4`, and `min(2, 4) = 2` - no improvement.\n\nEvery pair has now been relaxed through every waypoint, so the table holds the true minimax distance.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 4],
                [2, 0, 4],
                [4, 4, 0],
              ],
              states: { "2,2": "active", "0,2": "compare", "2,1": "compare", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "max(4, 4)", value: "4" },
                { name: "min(2, 4)", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query 0: dist[0][1] = 2 < 2?",
          body:
            "Query `[0, 1, 2]` asks for a path with every edge `< 2`. The best worst edge from 0 to 1 is 2.\n\n`2 < 2` is false → answer false. Each query is now one table lookup.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 4],
                [2, 0, 4],
                [4, 4, 0],
              ],
              states: { "0,1": "active", "1,0": "active" },
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not strictly shorter → false" },
          ],
        },
        {
          title: "Query 1: dist[0][2] = 4 < 5?",
          body:
            "Query `[0, 2, 5]`: the best worst edge from 0 to 2 is 4, and `4 < 5` is true → answer true.\n\nWe paid O(n³) once and every query after that is O(1).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 2, 4],
                [2, 0, 4],
                [4, 4, 0],
              ],
              states: { "0,2": "found", "2,0": "found" },
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shorter than limit → true" },
            { kind: "answer", label: "return", value: "[false, true]", sub: "O(n³) preprocessing, O(1) per query" },
          ],
        },
      ],
    },
    {
      id: "offline-union-find",
      name: "Offline sort + union-find",
      tagline: "Sort edges and queries by weight, then sweep: union every edge that becomes short enough and connectivity answers itself.",
      time: "O(m log m + q log q)",
      space: "O(n + q)",
      pseudocode: [
        "parent = list(range(n))",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]   # path halving",
        "        x = parent[x]",
        "    return x",
        "sort edgeList by weight",
        "order = queries sorted by limit",
        "j = 0",
        "for i in order:",
        "    p, q, limit = queries[i]",
        "    while j < len(edgeList) and edgeList[j][2] < limit:",
        "        parent[find(u)] = find(v)       # union",
        "        j += 1",
        "    answer[i] = find(p) == find(q)",
        "return answer",
      ],
      code: `def distance_limited_paths_exist(n, edgeList, queries):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    edgeList.sort(key=lambda e: e[2])
    order = sorted(range(len(queries)), key=lambda i: queries[i][2])
    answer = [False] * len(queries)
    j = 0
    for i in order:
        p, q, limit = queries[i]
        while j < len(edgeList) and edgeList[j][2] < limit:
            parent[find(edgeList[j][0])] = find(edgeList[j][1])
            j += 1
        answer[i] = find(p) == find(q)
    return answer`,
      steps: [
        {
          title: "Every node starts as its own root",
          body:
            "Union-find keeps a forest in one array: `parent[x]` points toward x's representative, and a root points at itself. All nodes start alone: `parent = [0, 1, 2]`.\n\n`find` follows the chain to the root and halves the path on the way, so repeated lookups get cheaper.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "index = node · value = its parent (a root points at itself)",
            },
          ],
        },
        {
          title: "Sort the edges by weight",
          body:
            "Once edges are sorted, a limit becomes a **prefix**: all edges shorter than the limit sit at the front.\n\nSorted: `(0,1,2), (1,2,4), (2,0,8), (1,0,16)` - and the pointer `j` will only ever move forward.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "edgeList (sorted)",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found", "3,2": "found" },
              caption: "third column now increases top to bottom",
            },
          ],
        },
        {
          title: "Sort the queries by limit",
          body:
            "Process queries from the tightest limit to the loosest. Then edges are only ever **added** to the union-find - never removed.\n\nQuery 0 (limit 2) goes first, query 1 (limit 5) second. Keep their original indices to write answers back in order.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "queries (sorted by limit)",
              rows: [
                [0, 1, 2],
                [0, 2, 5],
              ],
              states: { "0,2": "found", "1,2": "found" },
              caption: "row = [p, q, limit]",
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0, 1]" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Query 0 · next edge weight 2 < 2?",
          body:
            "The tightest limit is 2, and the shortest edge has weight 2. Check `2 < 2`: false.\n\nSo **no** edge may be unioned for this query - the graph is still three isolated nodes.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "compare" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              caption: "nothing merged yet",
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not strictly shorter → stop adding" },
          ],
        },
        {
          title: "Query 0 · find(0) vs find(1)",
          body:
            "Both nodes are their own roots: `find(0) = 0` and `find(1) = 1`. Different roots mean no path exists within limit 2 → `answer[0] = false`.\n\nNote the direct edge 0-1 is exactly 2, and the query demands strictly less.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              pointers: [
                { name: "p = 0", index: 0 },
                { name: "q = 1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(1)", value: "1" },
                { name: "answer[0]", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query 1 · edge 0-1: 2 < 5 → union",
          body:
            "Next query has limit 5. The shortest edge weights 2, and `2 < 5` is true, so it may be used.\n\nUnion: `find(0) = 0`, `find(1) = 1` → `parent[0] = 1`. Nodes 0 and 1 are now one set.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "u = 0", index: 0 },
                { name: "v = 1", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "0 → 1", tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shorter than limit → union" },
          ],
        },
        {
          title: "Edge 1-2: 4 < 5 → union",
          body:
            "The next edge weights 4, still `< 5`. `find(1) = 1` and `find(2) = 2` → `parent[1] = 2`.\n\nNow 0, 1 and 2 all belong to one set with root 2.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "u = 1", index: 1 },
                { name: "v = 2", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 → 2", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shorter than limit → union" },
          ],
        },
        {
          title: "Edge 2-0: 8 < 5? → stop",
          body:
            "The next edge weights 8. `8 < 5` is false, so the sweep stops for this query - the remaining edges are all too long.\n\n`j` stays pointing at weight 8 for any later query.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "edgeList",
              rows: [
                [0, 1, 2],
                [1, 2, 4],
                [2, 0, 8],
                [1, 0, 16],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "compare" },
            },
            { kind: "calc", left: "8", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "stop adding edges" },
          ],
        },
        {
          title: "Query 1 · find(0) = find(2) → true",
          body:
            "`find(0)` walks `0 → 1 → 2` and compresses `parent[0]` straight to 2. `find(2) = 2` - same root → `answer[1] = true`.\n\nNo graph traversal happened at all: the unions answered the query.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2],
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [
                { name: "p = 0", index: 0 },
                { name: "q = 2", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "compressed", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "2" },
                { name: "find(2)", value: "2" },
                { name: "answer[1]", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [false, true]",
          body:
            "Each edge is unioned once and each query is one find pair - O(m log m + q log q) for the sorts and near-linear afterwards. Return `[false, true]`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[false, true]", sub: "O(m log m + q log q) · offline sweep" },
          ],
        },
      ],
    },
  ],
};
