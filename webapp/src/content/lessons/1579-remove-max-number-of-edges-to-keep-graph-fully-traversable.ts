import type { Lesson } from "../../lib/types";

export const removeMaxNumberOfEdgesToKeepGraphFullyTraversable: Lesson = {
  question: 1579,
  statement:
    "You are given a graph with `n` nodes and `edges[i] = [type, u, v]`. Type 1 edges can be traveled by Alice only, type 2 by Bob only, and type 3 by both. Return the maximum number of edges you can remove so that Alice and Bob can each still travel the whole graph - or `-1` if that is impossible.",
  example: {
    input: "n = 4, edges = [[3,1,2],[3,2,3],[1,1,3],[1,2,4],[1,1,2],[2,3,4]]",
    output: "2",
    explanation: "Removing the two Alice-only edges [1,1,3] and [1,1,2] leaves both graphs connected.",
  },
  tags: ["Graph", "Union Find", "Greedy"],
  approaches: [
    {
      id: "dfs-greedy",
      name: "Greedy with DFS checks",
      tagline: "Keep an edge only when its endpoints are not yet connected - shared edges first.",
      time: "O(E · (V + E))",
      space: "O(V + E)",
      pseudocode: [
        "adj = (Alice graph, Bob graph) - adjacency lists",
        "connected(g, src, dst): DFS from src, does it reach dst?",
        "sort edges so type 3 (shared) comes first",
        "removed = 0",
        "for (t, u, v) in edges:",
        "    users = both people if t == 3 else the one person",
        "    if u and v are already connected for every user:",
        "        removed += 1                # edge is redundant",
        "    else:",
        "        add u-v to each user's graph",
        "if either graph is not fully connected: return -1",
        "return removed",
      ],
      code: `from collections import defaultdict

def max_edges_to_remove(n, edges):
    adj = (defaultdict(list), defaultdict(list))          # Alice, Bob

    def connected(g, src, dst):
        seen, stack = {src}, [src]
        while stack:
            x = stack.pop()
            if x == dst:
                return True
            for y in g[x]:
                if y not in seen:
                    seen.add(y)
                    stack.append(y)
        return False

    removed = 0
    for t, u, v in sorted(edges, key=lambda e: -e[0]):
        users = (0, 1) if t == 3 else (t - 1,)
        if all(connected(adj[p], u, v) for p in users):
            removed += 1
        else:
            for p in users:
                adj[p][u].append(v)
                adj[p][v].append(u)
    ok = all(connected(adj[p], 1, x) for p in (0, 1) for x in range(2, n + 1))
    return removed if ok else -1`,
      steps: [
        {
          title: "Two graphs, shared edges first",
          body:
            "Alice can only use type 1 and 3 edges, Bob only type 2 and 3. Type 3 helps both, so it is the most valuable kind - process it first.\n\nAn edge is removable exactly when its endpoints are **already connected** for everyone who can use it. We check that with a plain DFS.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              caption: "n = 4 nodes",
            },
            { kind: "hash", label: "adj_a (Alice)", entries: [], emptyHint: "no edges yet" },
            { kind: "hash", label: "adj_b (Bob)", entries: [], emptyHint: "no edges yet" },
            { kind: "vars", items: [{ name: "removed", value: "0" }] },
          ],
        },
        {
          title: "e0 (3,1,2): check 1 → 2",
          body:
            "Edge 0 is shared, so both people must be checked. Alice's graph is empty: DFS starts a stack `[1]`, pops 1, finds no neighbours and stops.\n\n1 cannot reach 2 - the edge is useful.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "src", value: "1" },
                { name: "dst", value: "2" },
                { name: "reached", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not connected → keep e0",
          body:
            "Because the endpoints are disconnected, add `1-2` to both adjacency lists. Nothing is removed.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "hash",
              label: "adj_a (Alice)",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "adj_b (Bob)",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e1 (3,2,3): 2 cannot reach 3",
          body:
            "Both graphs only contain `1-2`. DFS from 2 visits `{2, 1}` and never touches 3, so the shared edge is needed again - add it to both.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "visited from 2", value: "{2, 1}" },
                { name: "dst", value: "3" },
                { name: "reached", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Keep e1: both graphs get 2-3",
          body:
            "Add `2-3` for both people. Each graph is now the chain `1-2-3`.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "hash",
              label: "adj_a (Alice)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1, 3", state: "new" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "adj_b (Bob)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1, 3", state: "new" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e2 (1,1,3): Alice already connected",
          body:
            "This edge is Alice-only. DFS from 1 walks `1 → 2 → 3` and finds the target, so the edge would only create a cycle.\n\nIt is redundant: `removed = 1`.",
          pseudoLine: 8,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why the order matters",
            text: "If this type-1 edge were processed before the shared ones, it might be kept while a shared edge later became redundant - wasting an edge that could serve both people.",
          },
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "2,0": "out", "2,1": "out", "2,2": "out" },
            },
            {
              kind: "stack",
              label: "DFS stack for Alice",
              items: [{ value: "3", state: "found" }],
              topLabel: "pop 3 = target",
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "1 → 2 → 3" },
                { name: "removed", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e3 (1,2,4): 4 is isolated",
          body:
            "Alice-only again. Node 4 has no edges, so 2 cannot reach it - keep `2-4` for Alice.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found" },
            },
            {
              kind: "hash",
              label: "adj_a (Alice)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1, 3, 4", state: "new" },
                { key: "3", value: "2" },
                { key: "4", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "1" }] },
          ],
        },
        {
          title: "e4 (1,1,2): redundant again",
          body:
            "1 and 2 are already in the same component of Alice's graph, so this edge adds nothing: `removed = 2`.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "4,0": "out", "4,1": "out", "4,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "find_a(1)", value: "1" },
                { name: "find_a(2)", value: "1" },
                { name: "removed", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e5 (2,3,4): keep for Bob",
          body:
            "Bob-only edge. Bob's graph is `1-2-3`, so 3 cannot reach 4 yet - add `3-4` to Bob's adjacency list.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "5,0": "found", "5,1": "found", "5,2": "found" },
            },
            {
              kind: "hash",
              label: "adj_b (Bob)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1, 3" },
                { key: "3", value: "2, 4", state: "new" },
                { key: "4", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "2" }] },
          ],
        },
        {
          title: "Both connected → return 2",
          body:
            "Final check: for both people, 1 reaches every other node. Both graphs are connected, so `removed = 2` is the maximum.",
          pseudoLine: 12,
          codeLine: 28,
          visual: [
            {
              kind: "hash",
              label: "adj_a (Alice)",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1, 3, 4", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "adj_b (Bob)",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1, 3", state: "found" },
                { key: "3", value: "2, 4", state: "found" },
                { key: "4", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "removed edges: e2 and e4" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Two disjoint-set forests, one per person: an edge is removable when its union fails for both.",
      time: "O(n + m · α(n))",
      space: "O(n)",
      pseudocode: [
        "find(p, x): climb to the root, compress the path",
        "union(p, x, y): merge the roots; False if already joined",
        "pa = pb = [0, 1, ..., n]          # one DSU per person",
        "removed = 0",
        "for (t, u, v) in edges:           # pass 1: shared edges",
        "    if t == 3:",
        "        ga = union(pa, u, v)",
        "        gb = union(pb, u, v)",
        "        if not ga and not gb: removed += 1",
        "for (t, u, v) in edges:          # pass 2: personal edges",
        "    t == 1: if not union(pa, u, v): removed += 1",
        "    t == 2: if not union(pb, u, v): removed += 1",
        "if pa or pb still has 2+ roots: return -1",
        "return removed",
      ],
      code: `def max_edges_to_remove(n, edges):
    pa, pb = list(range(n + 1)), list(range(n + 1))

    def find(p, x):
        if p[x] != x:
            p[x] = find(p, p[x])            # path compression
        return p[x]

    def union(p, x, y):
        rx, ry = find(p, x), find(p, y)
        if rx == ry:
            return False
        p[ry] = rx
        return True

    removed = 0
    for t, u, v in edges:                   # 1) shared edges first
        if t == 3:
            ga = union(pa, u, v)
            gb = union(pb, u, v)            # both must run - no short-circuit
            if not ga and not gb:
                removed += 1
    for t, u, v in edges:                   # 2) personal edges
        if t == 1 and not union(pa, u, v):
            removed += 1
        elif t == 2 and not union(pb, u, v):
            removed += 1
    for p in (pa, pb):                     # 3) both must be fully connected
        if len({find(p, x) for x in range(1, n + 1)}) > 1:
            return -1
    return removed`,
      steps: [
        {
          title: "One DSU per person",
          body:
            "A DSU stores, for every node, a parent that eventually leads to a component root. `union` merges two components and returns `False` when they were already merged.\n\nShared edges are processed first, so an edge that serves both people is kept as long as **either** DSU needs it.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              caption: "process type 3 first, then type 1 for Alice and type 2 for Bob",
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 2, 3, 4],
              indexLabels: ["1", "2", "3", "4"],
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 2, 3, 4],
              indexLabels: ["1", "2", "3", "4"],
            },
            { kind: "vars", items: [{ name: "removed", value: "0" }] },
          ],
        },
        {
          title: "e0 (3,1,2): merge in both",
          body:
            "`find(1) = 1` and `find(2) = 2` - different roots, so the union succeeds in both DSUs and node 2 points to 1.\n\nBoth unions must run: a short-circuit would leave Bob's forest without this edge.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 3, 4],
              indexLabels: ["1", "2", "3", "4"],
              states: { 1: "active" },
              pointers: [{ name: "2 → 1", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 1, 3, 4],
              indexLabels: ["1", "2", "3", "4"],
              states: { 1: "active" },
              pointers: [{ name: "2 → 1", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ga", value: "true" },
                { name: "gb", value: "true" },
                { name: "removed", value: "0" },
              ],
            },
          ],
        },
        {
          title: "e1 (3,2,3): merge in both",
          body:
            "`find(2) = 1` (2 points to 1) and `find(3) = 3`. Different roots again, so 3 points to 1 in both forests.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 1, 4],
              indexLabels: ["1", "2", "3", "4"],
              states: { 2: "active" },
              pointers: [{ name: "3 → 1", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 1, 1, 4],
              indexLabels: ["1", "2", "3", "4"],
              states: { 2: "active" },
              pointers: [{ name: "3 → 1", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "find(2)", value: "1" },
                { name: "find(3)", value: "3" },
                { name: "removed", value: "0" },
              ],
            },
          ],
        },
        {
          title: "e2 (1,1,3): same root → drop",
          body:
            "For Alice: `find(1) = 1` and `find(3) = 1` - they already share a root, so `union` returns `False`. The edge adds nothing and `removed` becomes 1.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "2,0": "out", "2,1": "out", "2,2": "out" },
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 1, 4],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "1", index: 0 },
                { name: "3", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1" },
                { name: "find(3)", value: "1" },
                { name: "removed", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e3 (1,2,4): merge for Alice",
          body:
            "Alice-only edge: `find(2) = 1`, `find(4) = 4` - different, so 4 points to 1 in `parent_a`. Bob's forest is untouched.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 1, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 3: "active" },
              pointers: [{ name: "4 → 1", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 1, 1, 4],
              indexLabels: ["1", "2", "3", "4"],
            },
            { kind: "vars", items: [{ name: "removed", value: "1" }] },
          ],
        },
        {
          title: "e4 (1,1,2): same root again",
          body:
            "`find(1) = find(2) = 1` for Alice, so this edge is redundant too: `removed = 2`.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "4,0": "out", "4,1": "out", "4,2": "out" },
            },
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 1, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1" },
                { name: "find(2)", value: "1" },
                { name: "removed", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "e5 (2,3,4): merge for Bob",
          body:
            "Bob-only edge: in `parent_b`, `find(3) = 1` but `find(4) = 4`, so 4 points to 1.",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "edges (type, u, v)",
              rows: [
                [3, 1, 2],
                [3, 2, 3],
                [1, 1, 3],
                [1, 2, 4],
                [1, 1, 2],
                [2, 3, 4],
              ],
              states: { "5,0": "active", "5,1": "active", "5,2": "active" },
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 1, 1, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 3: "active" },
              pointers: [{ name: "4 → 1", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "removed", value: "2" }] },
          ],
        },
        {
          title: "Both forests have one root → 2",
          body:
            "Every node in `parent_a` and `parent_b` resolves to root 1, so both graphs are fully traversable. If even one forest had two roots we would return `-1`.",
          pseudoLine: 14,
          codeLine: 31,
          visual: [
            {
              kind: "array",
              label: "parent_a (Alice)",
              values: [1, 1, 1, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "parent_b (Bob)",
              values: [1, 1, 1, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + m · α(n)) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
