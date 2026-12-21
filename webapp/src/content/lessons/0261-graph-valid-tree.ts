import type { Lesson } from "../../lib/types";

export const graphValidTree: Lesson = {
  question: 261,
  statement:
    "You are given `n` nodes labeled `0` to `n - 1` and a list of undirected `edges`, where `edges[i] = [u, v]` connects nodes `u` and `v`. Return `true` if these edges form a valid tree - the graph is connected and contains no cycle.",
  example: {
    input: "n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",
    output: "true",
    explanation: "All 5 nodes are reachable from 0 and no edge closes a cycle.",
  },
  tags: ["Graph", "Union Find", "DFS", "BFS"],
  approaches: [
    {
      id: "bfs-edge-count",
      name: "BFS + edge count",
      tagline: "A tree has exactly n - 1 edges. Check that first, then BFS from 0 and confirm every node was reached.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "if len(edges) != n - 1: return False",
        "graph = defaultdict(list)",
        "for u, v in edges:",
        "    graph[u].append(v); graph[v].append(u)",
        "queue, visited = deque([0]), {0}",
        "while queue:",
        "    node = queue.popleft()",
        "    for nei in graph[node]:",
        "        if nei not in visited:",
        "            visited.add(nei); queue.append(nei)",
        "return len(visited) == n",
      ],
      code: `def valid_tree(n, edges):
    if len(edges) != n - 1:
        return False
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    queue, visited = deque([0]), {0}
    while queue:
        node = queue.popleft()
        for nei in graph[node]:
            if nei not in visited:
                visited.add(nei)
                queue.append(nei)
    return len(visited) == n`,
      steps: [
        {
          title: "Count edges first",
          body:
            "A tree on `n` nodes has exactly `n - 1` edges: every node except the root hangs off exactly one edge to its parent, and a cycle would need one more.\n\nSo compute `n - 1 = 5 - 1 = 4` and compare it with `len(edges) = 4`. They are equal, so we continue. With 5 edges - as in `[[0,1],[1,2],[2,3],[1,3],[1,4]]` - we could answer `False` right here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[0,1]", "[0,2]", "[0,3]", "[1,4]"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "4 undirected edges",
            },
            {
              kind: "calc",
              label: "n − 1",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "= len(edges) → the count is possible",
            },
            { kind: "vars", items: [{ name: "len(edges)", value: "4" }] },
          ],
        },
        {
          title: "Build adjacency both ways",
          body:
            "Edges arrive as pairs, so turn them into neighbor lists: for each `u, v` append `v` to `graph[u]` **and** `u` to `graph[v]` - the graph is undirected, so each edge appears twice.\n\nNode 0 ends up with three neighbors; node 4 with one.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[0,1]", "[0,2]", "[0,3]", "[1,4]"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2, 3]", state: "new" },
                { key: "1", value: "[0, 4]", state: "new" },
                { key: "2", value: "[0]", state: "new" },
                { key: "3", value: "[0]", state: "new" },
                { key: "4", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Start BFS at node 0",
          body:
            "`queue` holds nodes discovered but not yet expanded; `visited` holds every node ever reached. Seed both with node 0.\n\nA valid tree must reach every node from 0, so one traversal from 0 is enough to test connectivity.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "start", state: "found" }] },
            { kind: "array", label: "queue", values: [0], states: { 0: "active" }, caption: "front is the left cell" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Pop 0: is neighbor 1 visited?",
          body:
            "`queue.popleft()` returns 0, and `graph[0]` is `[1, 2, 3]`. Take the first neighbor, `nei = 1`, and test `1 not in visited` against the current set `{0}`.\n\nThe answer is no - 1 is new. Nothing has been added yet; this step only computes the lookup.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[1, 2, 3]", state: "active" }] },
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "reached" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "nei", value: "1" },
                { name: "1 in visited?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add 1, 2, 3 to visited",
          body:
            "The test passed, so 1 is marked visited and pushed onto the queue. Neighbors 2 and 3 are checked the same way - neither is in `{0, 1}` - so all three join.\n\n`visited` now holds 4 nodes and the queue is `[1, 2, 3]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "reached" },
                { key: "1", value: "reached", state: "new" },
                { key: "2", value: "reached", state: "new" },
                { key: "3", value: "reached", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [1, 2, 3], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "Pop 1: skip 0, add 4",
          body:
            "Next out of the queue is 1, with neighbors `[0, 4]`. Check 0: already in `visited` → skip it. Check 4: not in `{0, 1, 2, 3}` → add it to both structures.\n\nBoth membership tests happen before the queue changes: `[2, 3]` plus the new `4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0, 4]", state: "active" }] },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "reached" },
                { key: "1", value: "reached" },
                { key: "2", value: "reached" },
                { key: "3", value: "reached" },
                { key: "4", value: "reached", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [2, 3, 4], states: { 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "0 in visited?", value: "yes → skip", state: "muted" },
                { name: "4 in visited?", value: "no → add", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 2, 3, 4: nothing new",
          body:
            "The rest of the queue points only at nodes we already have: 2 and 3 see 0, and 4 sees 1. Every membership test fails, so no node is added again and the queue drains to empty.\n\nThe next `while queue` check is false, so the loop ends.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "[0]", state: "muted" },
                { key: "3", value: "[0]", state: "muted" },
                { key: "4", value: "[1]", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "reached" },
                { key: "1", value: "reached" },
                { key: "2", value: "reached" },
                { key: "3", value: "reached" },
                { key: "4", value: "reached" },
              ],
            },
            { kind: "array", label: "queue", values: [], caption: "empty → loop ends" },
          ],
        },
        {
          title: "Return 5 == 5 → true",
          body:
            "Every node was reached, so the graph is connected; together with `len(edges) == n - 1` that also rules out cycles. Return `true`.\n\nThe edge-count check is not optional: with `n = 5` and `[[0,1],[1,2],[2,0],[3,4]]` there are still 4 edges, but BFS from 0 visits only 3 nodes and the answer is `False`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "visited == n → connected",
            },
            { kind: "answer", label: "return", value: "true", sub: "connected · n − 1 edges" },
          ],
        },
      ],
    },
    {
      id: "dfs-parent",
      name: "DFS with parent tracking",
      tagline: "Walk depth-first and remember who you came from. Seeing an already-visited node that is not your parent means a cycle.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for u, v in edges:",
        "    graph[u].append(v); graph[v].append(u)",
        "visited = set()",
        "def dfs(node, parent):",
        "    visited.add(node)",
        "    for nei in graph[node]:",
        "        if nei == parent: continue",
        "        if nei in visited: return False",
        "        if not dfs(nei, node): return False",
        "    return True",
        "return dfs(0, -1) and len(visited) == n",
      ],
      code: `def valid_tree(n, edges):
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    visited = set()
    def dfs(node, parent):
        visited.add(node)
        for nei in graph[node]:
            if nei == parent:
                continue
            if nei in visited:
                return False
            if not dfs(nei, node):
                return False
        return True
    return dfs(0, -1) and len(visited) == n`,
      steps: [
        {
          title: "Same adjacency, no edge count",
          body:
            "This version does not use the `n - 1` shortcut. It detects a cycle directly, so the adjacency lists are all it needs to start.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2, 3]" },
                { key: "1", value: "[0, 4]" },
                { key: "2", value: "[0]" },
                { key: "3", value: "[0]" },
                { key: "4", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "visited", value: "{}" }] },
          ],
        },
        {
          title: "dfs(0, −1): mark 0 visited",
          body:
            "The search starts at 0 with a fake parent `-1` - the root has no parent. The first action is always `visited.add(node)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=0 · parent=-1", state: "active" }],
            },
          ],
        },
        {
          title: "Neighbor 1: is it the parent?",
          body:
            "Look at the first neighbor, `nei = 1`, and compare it with `parent = -1`.\n\nThey differ, so this is not the edge we arrived through and it must be examined - nothing is skipped yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[1, 2, 3]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "nei", value: "1" },
                { name: "parent", value: "-1" },
                { name: "nei == parent?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Is 1 already visited?",
          body:
            "Second guard: `1 in visited`? The set is `{0}`, so no. An already-visited neighbor that is not the parent would mean a cycle - here 1 is genuinely new.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "nei", value: "1" },
                { name: "1 in visited?", value: "no", state: "found" },
                { name: "cycle?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recurse: dfs(1, 0)",
          body:
            "Both guards passed, so descend: `dfs(1, 0)`. Node 1 becomes the child and 0 is now its parent. A second frame lands on the call stack.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1 · parent=0", state: "active" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "In dfs(1, 0): neighbor 0 is the parent",
          body:
            "Inside the new frame, `graph[1] = [0, 4]` and `parent = 0`. First neighbor is 0: `0 == parent` → `continue`.\n\nWithout the parent check, this walk would immediately see 0 as 'visited' and wrongly report a cycle on every tree edge.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0, 4]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "nei", value: "0" },
                { name: "parent", value: "0" },
                { name: "nei == parent?", value: "yes → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbor 4: new → dfs(4, 1)",
          body:
            "Next neighbor is 4. Parent check: `4 == 0`? No. Visited check: `4 in {0, 1}`? No. So recurse again - the stack is now three frames deep.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "4", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=4 · parent=1", state: "active" },
                { name: "dfs", args: "node=1 · parent=0", state: "waiting" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4, 1): 1 is parent → return True",
          body:
            "Inside `dfs(4, 1)` the only neighbor is 1, which equals the parent → skipped. The `for` loop ends, so the frame returns True and pops.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=4 → True (pop)", state: "returning" },
                { name: "dfs", args: "node=1 · parent=0", state: "active" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "True" }] },
          ],
        },
        {
          title: "Unwind, then 2 and 3 from dfs(0)",
          body:
            "`dfs(1)` gets True back, its loop ends too, and it returns True. Back in `dfs(0)`, the remaining neighbors 2 and 3 are each unvisited - both recurse, skip parent 0, and return True.\n\nEvery node is now in `visited`: `{0, 1, 2, 3, 4}`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "visited (final)",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
                { key: "4", value: "✓" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 → True (pop)", state: "returning" },
                { name: "dfs", args: "node=0 · parent=-1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "True and 5 == 5 → true",
          body:
            "`dfs(0, -1)` returned True - no cycle - and `len(visited) == n` proves the graph is connected. Both conditions hold, so the answer is `true`.\n\nOn `[[0,1],[1,2],[2,3],[1,3],[1,4]]` the walk goes 0 → 1 → 2 → 3, then 3's neighbor 1 is already visited and is not 3's parent (2) → `return False` at the visited check.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "dfs said True and visited == n",
            },
            { kind: "answer", label: "return", value: "true", sub: "no cycle · connected" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Grow a forest from the edges. An edge whose endpoints already share a root closes a cycle - reject it immediately.",
      time: "O(E · α(V)) ≈ O(E)",
      space: "O(V)",
      pseudocode: [
        "parent = list(range(n)); size = [1] * n",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]",
        "        x = parent[x]",
        "    return x",
        "for u, v in edges:",
        "    ru, rv = find(u), find(v)",
        "    if ru == rv: return False",
        "    if size[ru] < size[rv]: ru, rv = rv, ru",
        "    parent[rv] = ru; size[ru] += size[rv]",
        "return len(edges) == n - 1",
      ],
      code: `def valid_tree(n, edges):
    parent = list(range(n))
    size = [1] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return False
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        size[ru] += size[rv]
    return len(edges) == n - 1`,
      steps: [
        {
          title: "Every node is its own root",
          body:
            "`parent[x]` points at `x`'s parent; a node that points at itself is the root of its component. At the start each of the 5 nodes is a lone component of size 1.\n\nEach edge will try to merge two components.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "1 (root)", state: "found" },
                { key: "2", value: "2 (root)", state: "found" },
                { key: "3", value: "3 (root)", state: "found" },
                { key: "4", value: "4 (root)", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "[1, 1, 1, 1, 1]" }, { name: "components", value: "5" }] },
          ],
        },
        {
          title: "Edge [0,1]: find both roots",
          body:
            "For edge `[0, 1]`, `find` walks each node up to its root: `find(0) = 0` and `find(1) = 1`.\n\nCompare them: `0 != 1`, so the endpoints are in different components and this edge does not create a cycle.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[0,1]", "[0,2]", "[0,3]", "[1,4]"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(1)", value: "1" },
                { name: "same root?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge: parent[1] = 0",
          body:
            "Since the roots differ, merge the two components. Both have size 1, so the tie goes to `ru = 0`: point `parent[1]` at 0 and add the sizes, `1 + 1 = 2`.\n\nNow 1's root is 0.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "→ 0", state: "new" },
                { key: "2", value: "2 (root)" },
                { key: "3", value: "3 (root)" },
                { key: "4", value: "4 (root)" },
              ],
            },
            {
              kind: "calc",
              label: "size[0] += size[1]",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "components", value: "4" }] },
          ],
        },
        {
          title: "Edge [0,2]: roots 0 and 2 → merge",
          body:
            "`find(0) = 0`, `find(2) = 2`. Different roots, so no cycle: attach 2 under 0 and grow the component to `2 + 1 = 3`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0", state: "new" },
                { key: "3", value: "3 (root)" },
                { key: "4", value: "4 (root)" },
              ],
            },
            {
              kind: "calc",
              label: "size[0] += size[2]",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "find(0) = find(2)", value: "0 vs 2 → different" },
                { name: "components", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Edge [0,3]: roots 0 and 3 → merge",
          body:
            "`find(0) = 0`, `find(3) = 3`. Again different, so merge: `parent[3] = 0`, component size `3 + 1 = 4`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0" },
                { key: "3", value: "→ 0", state: "new" },
                { key: "4", value: "4 (root)" },
              ],
            },
            {
              kind: "calc",
              label: "size[0] += size[3]",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
            },
            { kind: "vars", items: [{ name: "components", value: "2" }] },
          ],
        },
        {
          title: "Edge [1,4]: find(1) climbs to 0",
          body:
            "`find(1)` is now a walk: `parent[1] = 0`, and `parent[0] = 0`, so the root is 0. `find(4) = 4`.\n\nRoots 0 and 4 differ → merge: `parent[4] = 0`, size `4 + 1 = 5`. One component remains.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 0", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1 → 0" },
                { name: "find(4)", value: "4" },
                { name: "same root?", value: "no" },
                { name: "size[0]", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A cycle would be rejected here",
          body:
            "Take the other example, `[[0,1],[1,2],[2,3],[1,3],[1,4]]`. After merging `[0,1]`, `[1,2]`, `[2,3]` all of 1, 2 and 3 hang under root 0.\n\nNow edge `[1,3]`: `find(1) = 0` and `find(3) = 0` - the roots are equal. This edge would close a cycle, so the function returns `False` on the spot, before ever looking at `[1,4]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "edges (other example)",
              values: ["[0,1]", "[1,2]", "[2,3]", "[1,3]", "[1,4]"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "muted" },
              caption: "the 4th edge closes a cycle",
            },
            {
              kind: "hash",
              label: "parent (before [1,3])",
              entries: [
                { key: "0", value: "0 (root)", state: "found" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "4 (root)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "0" },
                { name: "find(3)", value: "0" },
                { name: "same root?", value: "yes → cycle", state: "found" },
              ],
            },
          ],
        },
        {
          title: "4 edges, one component → true",
          body:
            "Back to the valid example: all 4 edges merged cleanly into a single component of size 5, so there is no cycle. With `len(edges) = 4 = n - 1` the graph is exactly a tree - return `true`.\n\nIf the edges left two components, the count check would fail: a forest of `k` components over `n` nodes has only `n - k` edges.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "len(edges) == n − 1",
            },
            { kind: "answer", label: "return", value: "true", sub: "no cycle · one component" },
          ],
        },
      ],
    },
  ],
};
