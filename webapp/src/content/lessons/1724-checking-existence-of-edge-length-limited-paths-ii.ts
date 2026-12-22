import type { Lesson } from "../../lib/types";

export const checkingExistenceOfEdgeLengthLimitedPathsII: Lesson = {
  question: 1724,
  statement:
    "An undirected graph of `n` nodes is defined by `edgeList`, where `edgeList[i] = [u, v, dis]` is an edge between `u` and `v` of distance `dis`. Implement `DistanceLimitedPathsExist`: the constructor receives `(n, edgeList)`, and `query(p, q, limit)` returns `true` if some path from `p` to `q` has **every** edge strictly shorter than `limit`.",
  example: {
    input:
      "n = 6, edgeList = [[0,2,4],[0,3,2],[1,2,3],[2,3,1],[4,5,5]], queries = [[2,3,2],[1,3,3],[2,0,3],[0,5,6]]",
    output: "[true, false, true, false]",
    explanation:
      "limit 2: edge 2-3 (1) connects 2 and 3. limit 3: node 1 is isolated - its only edge has length 3, not strictly less. limit 3: 2 → 3 → 0 uses edges of length 1 and 2. limit 6: 0 and 5 are in different components.",
  },
  tags: ["Union Find", "Graph", "Minimum Spanning Tree", "Sorting"],
  approaches: [
    {
      id: "dsu-per-query",
      name: "Union-find per query",
      tagline: "For each query, union every edge shorter than the limit from scratch and compare the two roots.",
      time: "O(q · m α(n)) after one sort",
      space: "O(n + m)",
      pseudocode: [
        "__init__(n, edgeList):",
        "    edges = edgeList sorted by weight",
        "find(x): walk parent pointers to the root, halving the path",
        "query(p, q, limit):",
        "    parent = list(range(n))          # fresh forest",
        "    for u, v, w in edges:",
        "        if w >= limit: break         # sorted: all later edges are longer",
        "        union(u, v)",
        "    return find(p) == find(q)",
      ],
      code: `class DistanceLimitedPathsExist:
    def __init__(self, n, edgeList):
        self.n = n
        self.edges = sorted(edgeList, key=lambda e: e[2])

    def find(self, parent, x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]      # path halving
            x = parent[x]
        return x

    def query(self, p, q, limit):
        parent = list(range(self.n))              # fresh forest
        for u, v, w in self.edges:
            if w >= limit:
                break                             # sorted: all later edges are longer
            parent[self.find(parent, u)] = self.find(parent, v)
        return self.find(parent, p) == self.find(parent, q)`,
      steps: [
        {
          title: "Sort the edges once",
          body:
            "Sorting by weight turns a limit into a **prefix**: every edge shorter than the limit comes first. The sort happens once, in the constructor.\n\nThe queries then just walk this list until the weights get too big.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found", "3,2": "found", "4,2": "found" },
              caption: "row = [u, v, weight] · the weight column now increases",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "queries", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Query 1: a fresh forest",
          body:
            "Query `(2, 3, 2)` asks: are 2 and 3 connected using only edges `< 2`?\n\nStart from scratch - every node is its own root, `parent = [0, 1, 2, 3, 4, 5]` - and only edges with `w < 2` may be unioned. Here that is just one edge.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [2, 3, 2],
                [1, 3, 3],
                [2, 0, 3],
                [0, 5, 6],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row = [p, q, limit]",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "index = node · value = its parent (a root points at itself)",
            },
          ],
        },
        {
          title: "Union the edge 2-3 (weight 1)",
          body:
            "The first edge is `[2, 3, 1]` and `1 < 2`, so it may be used: `parent[find(2)] = find(3)` → `parent[2] = 3`.\n\nThe next edge has weight 2, and `2 < 2` is false - the loop stops right there.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "found", "1,2": "out", "2,2": "out", "3,2": "out", "4,2": "out" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 3, 3, 4, 5],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "2", index: 2 },
                { name: "3", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "union", tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "edge allowed under limit 2" },
          ],
        },
        {
          title: "find(2) = 3 = find(3) → true",
          body:
            "Both nodes lead to root 3, so they are connected within the limit. Record `true`.\n\nNote the check is `find(p) == find(q)`, not `p == q` - the path may run through any number of nodes.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 3, 3, 4, 5],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "p = 2", index: 2 },
                { name: "q = 3", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "answers",
              items: [{ name: "query 1", value: "true", state: "found" }],
            },
          ],
        },
        {
          title: "Query 2: limit 3, stop at weight 3",
          body:
            "Query `(1, 3, 3)`. Union every edge with `w < 3`: first `2-3` (weight 1), then `0-3` (weight 2) → `parent[0] = 3`, so `parent = [3, 1, 3, 3, 4, 5]`.\n\nThe edge `1-2` has weight 3 and `3 < 3` is false, so it is **not** used - even though it touches node 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "found", "2,2": "out", "3,2": "out", "4,2": "out" },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 1, 3, 3, 4, 5],
              states: { 0: "visited", 2: "visited", 3: "visited" },
              caption: "0 and 2 both hang off 3",
            },
          ],
        },
        {
          title: "find(1) = 1, find(3) = 3 → false",
          body:
            "Node 1 is still its own root while 3 belongs to the set with root 3 - different roots, so no path exists under limit 3. Record `false`.\n\nThis is exactly why the strict inequality matters: the direct edge has length 3, and limit 3 demands strictly less.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [3, 1, 3, 3, 4, 5],
              pointers: [
                { name: "p = 1", index: 1 },
                { name: "q = 3", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "answers",
              items: [
                { name: "query 1", value: "true", state: "muted" },
                { name: "query 2", value: "false", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query 3: same edges, roots meet",
          body:
            "Query `(2, 0, 3)` uses the same prefix of edges, so the forest is identical: `parent = [3, 1, 3, 3, 4, 5]`.\n\nThis time `find(2) = 3` and `find(0) = 3` - same root → `true`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [3, 1, 3, 3, 4, 5],
              states: { 0: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "p = 2", index: 2 },
                { name: "q = 0", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "answers",
              items: [
                { name: "query 1", value: "true", state: "muted" },
                { name: "query 2", value: "false", state: "muted" },
                { name: "query 3", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query 4: limit 6 adds everything",
          body:
            "Query `(0, 5, 6)`: now every edge has `w < 6`. Union `1-2` → `parent[1] = 3`, `0-2` (already same root, no change), `4-5` → `parent[4] = 5`.\n\nFinal forest: `parent = [3, 3, 3, 3, 5, 5]` - two separate components.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "visited", "4,0": "active", "4,1": "active", "4,2": "visited" },
            },
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 3, 3, 5, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "{0,1,2,3} and {4,5}",
            },
          ],
        },
        {
          title: "find(0) = 3 ≠ find(5) = 5 → false",
          body:
            "Different roots → no path at all, let alone one under the limit. Record `false`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [3, 3, 3, 3, 5, 5],
              pointers: [
                { name: "p = 0", index: 0 },
                { name: "q = 5", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "answers",
              items: [
                { name: "query 1", value: "true", state: "muted" },
                { name: "query 2", value: "false", state: "muted" },
                { name: "query 3", value: "true", state: "muted" },
                { name: "query 4", value: "false", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the four answers",
          body:
            "Correct and simple - but each query rebuilds a forest over up to `m` edges, so q queries cost `O(q · m α(n))`. The next approaches do the expensive part only once.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "[true, false, true, false]", sub: "one union-find rebuild per query" },
          ],
        },
      ],
    },
    {
      id: "mst-path-max",
      name: "MST + path maximum",
      tagline: "Keep only the Kruskal minimum spanning forest - a query is then the heaviest edge on the unique tree path.",
      time: "O(m log m + q · n)",
      space: "O(n + m)",
      pseudocode: [
        "dsu = list(range(n))",
        "tree = [[] for _ in range(n)]",
        "for u, v, w in edges sorted by weight:",
        "    if find(u) != find(v):          # Kruskal keeps this edge",
        "        dsu[find(u)] = find(v)",
        "        tree[u].append((v, w)); tree[v].append((u, w))",
        "answers = []",
        "for p, q, limit in queries:",
        "    stack, seen, ok = [(p, 0)], {p}, False",
        "    while stack:",
        "        u, worst = stack.pop()",
        "        if u == q: ok = worst < limit; break",
        "        for v, w in tree[u]:",
        "            if v not in seen:",
        "                seen.add(v); stack.append((v, max(worst, w)))",
        "    answers.append(ok)",
        "return answers",
      ],
      code: `def solve(n, edgeList, queries):
    dsu = list(range(n))
    def find(x):
        while dsu[x] != x:
            dsu[x] = dsu[dsu[x]]
            x = dsu[x]
        return x
    tree = [[] for _ in range(n)]
    for u, v, w in sorted(edgeList, key=lambda e: e[2]):
        if find(u) != find(v):
            dsu[find(u)] = find(v)
            tree[u].append((v, w))
            tree[v].append((u, w))
    answers = []
    for p, q, limit in queries:
        stack, seen, ok = [(p, 0)], {p}, False
        while stack:
            u, worst = stack.pop()
            if u == q:
                ok = worst < limit
                break
            for v, w in tree[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append((v, max(worst, w)))
        answers.append(ok)
    return answers`,
      steps: [
        {
          title: "Kruskal: sort the edges",
          body:
            "The key fact: for any two nodes, the path between them in a **minimum spanning tree** minimizes the heaviest edge. So all the connectivity information a query needs already lives in the MST.\n\nBuild it with Kruskal: sort the edges by weight and keep an edge if it joins two different components.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              caption: "row = [u, v, weight]",
            },
            {
              kind: "array",
              label: "dsu",
              values: [0, 1, 2, 3, 4, 5],
              caption: "every node is its own component",
            },
          ],
        },
        {
          title: "Keep 2-3 (weight 1)",
          body:
            "`find(2) = 2` and `find(3) = 3` differ, so the edge is useful: union them and add it to the tree.\n\nOnly kept edges become tree edges - everything else is either a cycle or connects nothing new.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "found" },
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "3 (w1)", state: "new" },
                { key: "3", value: "2 (w1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep 0-3 (weight 2)",
          body:
            "0 and 3 are in different components, so the edge `0-3` is kept too: the tree now links 0 - 3 - 2.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "found" },
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "0", value: "3 (w2)", state: "new" },
                { key: "2", value: "3 (w1)" },
                { key: "3", value: "2 (w1), 0 (w2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep 1-2 (weight 3)",
          body: "1 joins the big component through 2. Now {0, 1, 2, 3} are all connected in the tree.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "0", value: "3 (w2)" },
                { key: "1", value: "2 (w3)", state: "new" },
                { key: "2", value: "3 (w1), 1 (w3)", state: "new" },
                { key: "3", value: "2 (w1), 0 (w2)" },
              ],
            },
          ],
        },
        {
          title: "Skip 0-2 (weight 4): a cycle",
          body:
            "`find(0)` and `find(2)` are already the same root - adding 0-2 would close a loop, and a loop never helps connectivity.\n\nKruskal drops it. This is why the tree keeps only `n - 1` edges per component.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "visited", "1,2": "visited", "2,2": "visited", "3,0": "active", "3,1": "active", "3,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "3" },
                { name: "find(2)", value: "3" },
                { name: "edge 0-2", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Keep 4-5 (weight 5): forest done",
          body:
            "The last edge joins 4 and 5. The minimum spanning forest is complete: a chain 1 - 2 - 3 - 0 plus the pair 4 - 5.\n\nAny query is now a question about this tree only.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted)",
              rows: [
                [2, 3, 1],
                [0, 3, 2],
                [1, 2, 3],
                [0, 2, 4],
                [4, 5, 5],
              ],
              states: { "0,2": "visited", "1,2": "visited", "2,2": "visited", "3,2": "out", "4,0": "active", "4,1": "active", "4,2": "found" },
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "0", value: "3 (w2)" },
                { key: "1", value: "2 (w3)" },
                { key: "2", value: "3 (w1), 1 (w3)" },
                { key: "3", value: "2 (w1), 0 (w2)" },
                { key: "4", value: "5 (w5)", state: "new" },
                { key: "5", value: "4 (w5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query (2, 3, 2): worst edge 1",
          body:
            "Walk the tree from 2 to 3, tracking the heaviest edge seen. The only edge on this path is 2-3 with weight 1.\n\n`1 < 2` → `true`.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "path 2 → 3",
              values: [2, 3],
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "w1", tone: "mint" }],
            },
            { kind: "calc", label: "heaviest edge", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "true" },
          ],
        },
        {
          title: "Query (1, 3, 3): worst edge 3",
          body:
            "The path is 1 - 2 - 3 with edge weights 3 and 1, so the heaviest is `max(3, 1) = 3`.\n\n`3 < 3` is false → `false`. The direct tree edge is exactly at the limit, and the query is strict.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "path 1 → 3",
              values: [1, 2, 3],
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, label: "w3", tone: "amber" },
                { from: 1, to: 2, label: "w1", tone: "mint" },
              ],
            },
            { kind: "calc", label: "heaviest edge", left: "max(3, 1)", op: "<", right: "3", result: "False", verdict: "too-big", verdictText: "not strictly shorter → false" },
          ],
        },
        {
          title: "Query (2, 0, 3): worst edge 2",
          body:
            "The path 2 - 3 - 0 has weights 1 and 2, heaviest 2, and `2 < 3` → `true`.\n\nNotice the limit never had to be pushed into the tree itself: the path maximum summarizes every edge on the way.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "path 2 → 0",
              values: [2, 3, 0],
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, label: "w1", tone: "mint" },
                { from: 1, to: 2, label: "w2", tone: "mint" },
              ],
            },
            { kind: "calc", label: "heaviest edge", left: "max(1, 2)", op: "<", right: "3", result: "True", verdict: "match", verdictText: "true" },
          ],
        },
        {
          title: "Query (0, 5, 6): different trees",
          body:
            "5 is in the other component, so the walk from 0 exhausts its tree without reaching q. `ok` stays `False`.\n\nA disconnected pair can never be connected under any limit.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "0", value: "3 (w2)", state: "active" },
                { key: "5", value: "4 (w5)", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p = 0", value: "component {0,1,2,3}" },
                { name: "q = 5", value: "component {4,5}", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [true, false, true, false]",
          body:
            "The MST is built once, then each query walks a tree path - O(n) per query here. Binary lifting on the tree would make the walk O(log n); the next approach reaches logarithmic queries with a different structure.",
          pseudoLine: 17,
          codeLine: 27,
          visual: [
            { kind: "answer", label: "return", value: "[true, false, true, false]", sub: "Kruskal MST + one tree walk per query" },
          ],
        },
      ],
    },
    {
      id: "versioned-union-find",
      name: "Versioned union-find",
      tagline: "Union edges by weight and timestamp every link - a query then walks up only through edges lighter than the limit.",
      time: "O(m log m) build · O(log n) per query",
      space: "O(n + m)",
      pseudocode: [
        "__init__(n, edgeList):",
        "    parent = list(range(n))",
        "    time = [inf] * n                 # weight that attached x to parent[x]",
        "    rank = [0] * n",
        "    for u, v, w in edges sorted by weight:",
        "        ru, rv = find(u), find(v)     # current roots",
        "        if ru == rv: continue",
        "        if rank[ru] < rank[rv]: swap",
        "        parent[rv], time[rv] = ru, w",
        "        rank[ru] += rank[ru] == rank[rv]",
        "find(x, limit=inf):",
        "    while time[x] < limit: x = parent[x]",
        "    return x",
        "query(p, q, limit):",
        "    return find(p, limit) == find(q, limit)",
      ],
      code: `class DistanceLimitedPathsExist:
    def __init__(self, n, edgeList):
        self.parent = list(range(n))
        self.time = [float("inf")] * n        # weight that attached x to parent[x]
        rank = [0] * n
        for u, v, w in sorted(edgeList, key=lambda e: e[2]):
            ru, rv = self.find(u), self.find(v)
            if ru == rv:
                continue
            if rank[ru] < rank[rv]:
                ru, rv = rv, ru
            self.parent[rv], self.time[rv] = ru, w
            rank[ru] += rank[ru] == rank[rv]

    def find(self, x, limit=float("inf")):
        while self.time[x] < limit:              # follow only edges < limit
            x = self.parent[x]
        return x

    def query(self, p, q, limit):
        return self.find(p, limit) == self.find(q, limit)`,
      steps: [
        {
          title: "A union-find that remembers when",
          body:
            "Process the edges by increasing weight, exactly like Kruskal. When a root is attached under another, stamp it with the weight that did it: `time[x]` = weight of the edge that linked `x` to `parent[x]`. A root keeps `time = ∞`.\n\nThen `find(x, limit)` walks up **while** `time[x] < limit` - so it sees exactly the forest as it was after all edges lighter than the limit were unioned.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why this answers each query alone",
            text: "The forest is never rebuilt: a limit is just a cut-off on the walk. Union by rank keeps every chain at most log n long, so each walk is O(log n).",
          },
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5],
              caption: "index = node · value = its parent",
            },
            {
              kind: "array",
              label: "time",
              values: ["∞", "∞", "∞", "∞", "∞", "∞"],
              caption: "weight that attached each node - ∞ for roots",
            },
            {
              kind: "vars",
              label: "rank",
              items: [
                { name: "0..5", value: "0" },
                { name: "current edge", value: "none yet", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Edge 2-3 (weight 1): attach 3",
          body:
            "`find(2) = 2` and `find(3) = 3` - different roots, equal rank. Attach 3 under 2 and stamp it: `parent[3] = 2`, `time[3] = 1`, and `rank[2]` becomes 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 2, 4, 5],
              states: { 3: "found" },
              pointers: [{ name: "3", index: 3 }],
              connectors: [{ from: 3, to: 2, label: "attach at w1", tone: "mint" }],
            },
            {
              kind: "array",
              label: "time",
              values: ["∞", "∞", "∞", 1, "∞", "∞"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Edge 0-3 (weight 2): find(3) climbs",
          body:
            "Before attaching, each endpoint is resolved in the current forest. For node 3: `time[3] = 1 < ∞`, so the weight-1 link is followed → `x = 2`; `time[2] = ∞` stops the walk. `find(3) = 2`.\n\nAnd `find(0) = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 2, 4, 5],
              pointers: [
                { name: "0", index: 0 },
                { name: "3", index: 3, tone: "mint" },
                { name: "2", index: 2, tone: "accent" },
              ],
              connectors: [{ from: 3, to: 2, label: "followed (1 < ∞)", tone: "mint" }],
            },
            {
              kind: "array",
              label: "time",
              values: ["∞", "∞", "∞", 1, "∞", "∞"],
              states: { 3: "compare", 2: "active" },
            },
            { kind: "calc", label: "at node 3", left: "1", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "climb to 2" },
          ],
        },
        {
          title: "Attach 0 under 2",
          body:
            "Rank 1 (node 2) beats rank 0 (node 0), so 0 goes under 2: `parent[0] = 2`, `time[0] = 2`.\n\nFrom now on `find(0, limit)` reaches node 2 only when `limit > 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 1, 2, 2, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "0", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "attach at w2", tone: "mint" }],
            },
            {
              kind: "array",
              label: "time",
              values: [2, "∞", "∞", 1, "∞", "∞"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Edge 1-2 (weight 3): attach 1",
          body:
            "`find(1) = 1`, `find(2) = 2` - attach 1 under 2 with `time[1] = 3`.\n\nThe chain 1 → 2 is a single link - union by rank keeps these chains short.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2, 2, 4, 5],
              states: { 1: "found" },
              pointers: [{ name: "1", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "attach at w3", tone: "mint" }],
            },
            {
              kind: "array",
              label: "time",
              values: [2, 3, "∞", 1, "∞", "∞"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Edge 0-2 (weight 4): same root, skip",
          body:
            "`find(0)`: `time[0] = 2 < ∞` → climb to 2; `time[2] = ∞` → stop. `find(2) = 2` - same root, so this edge would only create a cycle and is skipped, exactly like Kruskal.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2, 2, 4, 5],
              states: { 0: "visited", 2: "active" },
              pointers: [
                { name: "0", index: 0 },
                { name: "2", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(0, 4)", value: "2" },
                { name: "find(2, 4)", value: "2" },
                { name: "edge 0-2", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Edge 4-5 (weight 5): attach 5",
          body:
            "The last edge links the pair 4-5: `parent[5] = 4`, `time[5] = 5`.\n\nFinal structure: `parent = [2, 2, 2, 2, 4, 4]`, `time = [2, 3, ∞, 1, ∞, 5]`. Every query is now a walk in this forest.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2, 2, 4, 4],
              states: { 5: "found" },
              pointers: [{ name: "5", index: 5 }],
              connectors: [{ from: 5, to: 4, label: "attach at w5", tone: "mint" }],
            },
            {
              kind: "array",
              label: "time",
              values: [2, 3, "∞", 1, "∞", 5],
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Query (2, 3, 2): cross the weight-1 link",
          body:
            "`find(2, 2)`: `time[2] = ∞` → stays 2. `find(3, 2)`: `time[3] = 1 < 2` → climbs to 2; `time[2] = ∞` stops.\n\nBoth end at 2 → `true`. The weight-1 link is followed; a link of weight 2 would not be - the limit is strict.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [2, 3, "∞", 1, "∞", 5],
              states: { 3: "active", 2: "found" },
              pointers: [
                { name: "3", index: 3 },
                { name: "2", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "at node 3", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "cross to 2 · then stop" },
          ],
        },
        {
          title: "Query (1, 3, 3): weight 3 is not < 3",
          body:
            "`find(1, 3)`: `time[1] = 3`, and `3 < 3` is false → it stays at 1. `find(3, 3)` climbs to 2.\n\n1 ≠ 2 → `false`. The edge of weight 3 exists, but the limit is strict and it is exactly 3.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [2, 3, "∞", 1, "∞", 5],
              states: { 1: "compare", 3: "active" },
              pointers: [
                { name: "1", index: 1 },
                { name: "3", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "at node 1", left: "3", op: "<", right: "3", result: "False", verdict: "too-big", verdictText: "stop at 1 → false" },
          ],
        },
        {
          title: "Query (2, 0, 3): both reach 2",
          body:
            "`find(2, 3) = 2`. `find(0, 3)`: `time[0] = 2 < 3` → climbs to 2; `∞` stops. Same root → `true`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [2, 3, "∞", 1, "∞", 5],
              states: { 0: "active", 2: "found" },
              pointers: [
                { name: "0", index: 0 },
                { name: "2", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 < 3 → climb", tone: "mint" }],
            },
          ],
        },
        {
          title: "Query (0, 5, 6): roots 2 vs 4",
          body:
            "`find(0, 6)`: `2 < 6` → 2. `find(5, 6)`: `5 < 6` → 4. Different roots → `false` - no path, whatever the limit.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2, 2, 4, 4],
              pointers: [
                { name: "0", index: 0 },
                { name: "5", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(0, 6)", value: "2" },
                { name: "find(5, 6)", value: "4" },
                { name: "query", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [true, false, true, false]",
          body:
            "One Kruskal-style build with timestamps, then each query is two bounded walks - O(log n) thanks to union by rank. Return the four answers.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "[true, false, true, false]", sub: "O(m log m) build · O(log n) per query" },
          ],
        },
      ],
    },
  ],
};
