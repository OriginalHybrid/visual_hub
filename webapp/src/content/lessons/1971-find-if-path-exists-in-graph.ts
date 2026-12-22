import type { Lesson } from "../../lib/types";

export const findIfPathExistsInGraph: Lesson = {
  question: 1971,
  statement:
    "There is a bi-directional graph with `n` vertices labeled `0` to `n - 1`. Each `edges[i] = [u, v]` is an undirected edge between `u` and `v` (no self-loops, at most one edge per pair). Given `source` and `destination`, return `true` if a valid path exists between them, or `false` otherwise.",
  example: {
    input: "n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2",
    output: "true",
    explanation: "Two paths connect 0 and 2: 0 → 1 → 2 and the direct edge 0 → 2.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Union Find", "Graph"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "DFS (recursive)",
      tagline:
        "Walk as deep as possible, marking vertices, and return as soon as the destination appears.",
      time: "O(n + |E|)",
      space: "O(n + |E|)",
      pseudocode: [
        "adj = one list per vertex",
        "for (u, v) in edges:",
        "    adj[u].append(v);  adj[v].append(u)",
        "seen = {}",
        "dfs(node):",
        "    if node == destination: return True",
        "    seen.add(node)",
        "    for nei in adj[node]:",
        "        if nei not in seen and dfs(nei): return True",
        "    return False",
        "return dfs(source)",
      ],
      code: `def valid_path(n, edges, source, destination):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    seen = set()

    def dfs(node):
        if node == destination:
            return True
        seen.add(node)
        for nei in adj[node]:
            if nei not in seen and dfs(nei):
                return True
        return False

    return dfs(source)`,
      steps: [
        {
          title: "Build the adjacency lists",
          body:
            "A graph is easiest to walk as adjacency lists: for every edge, append the other endpoint on both sides. Vertex 0 ends up connected to 1 and 2, and so on.\n\n`source = 0` and `destination = 2` for this example.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              pointers: [
                { name: "source", index: 0 },
                { name: "destination", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2]" },
                { key: "2", value: "[1, 0]" },
              ],
            },
          ],
        },
        {
          title: "dfs(0): 0 is not the target",
          body:
            "The destination test runs before anything else: `0 == 2`? No. So mark 0 as seen and loop over its neighbours, starting with 1.\n\nA recursive call is made for 1 - the current frame stays on the stack, waiting for it to return.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "node = 0", state: "active" }],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "destination", index: 2, tone: "mint" }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
          ],
        },
        {
          title: "Descend into dfs(1)",
          body:
            "Inside `dfs(1)`: 1 is not 2 either, so mark it and scan its neighbours. 0 is already in `seen`, so it is skipped; 2 is not, so recurse again.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1", state: "active" },
                { name: "dfs(0)", args: "waiting for dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "seen" },
                { key: "1", value: "seen", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(2) hits the destination",
          body:
            "`node == destination` - 2 equals 2 - so the call returns True immediately, without marking anything or exploring further.\n\nThat True now travels back through the waiting frames.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "node = 2 = destination", state: "returning" },
                { name: "dfs(1)", args: "waiting on dfs(2)", state: "waiting" },
                { name: "dfs(0)", args: "waiting on dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "Return true",
          body:
            "`dfs(1)` received True from its recursive call, so it returns True as well; `dfs(0)` does the same. The answer is `true`.\n\nNotice the early exit: vertex 2's other neighbour was never explored.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "0 → 1 → 2 reaches the destination",
            },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS",
      tagline:
        "Expand level by level from the source; the destination is found at the shortest edge distance.",
      time: "O(n + |E|)",
      space: "O(n + |E|)",
      pseudocode: [
        "adj = one list per vertex",
        "for (u, v) in edges: adj[u].append(v); adj[v].append(u)",
        "q = [source];  seen = {source}",
        "while q:",
        "    node = q.pop left",
        "    if node == destination: return True",
        "    for nei in adj[node]:",
        "        if nei not in seen:",
        "            seen.add(nei); q.append(nei)",
        "return False",
      ],
      code: `from collections import deque

def valid_path(n, edges, source, destination):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    q = deque([source])
    seen = {source}
    while q:
        node = q.popleft()
        if node == destination:
            return True
        for nei in adj[node]:
            if nei not in seen:
                seen.add(nei)
                q.append(nei)
    return False`,
      steps: [
        {
          title: "Queue starts with the source",
          body:
            "BFS keeps a FIFO queue and a `seen` set. Seed both with the source: `q = [0]`, `seen = {0}`.\n\nPopping from the left means vertices are processed in the order they were discovered.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[0]" },
                { name: "seen", value: "{0}" },
              ],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "source", index: 0 },
                { name: "destination", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Pop 0, enqueue 1 and 2",
          body:
            "`0` is not the destination. Its neighbours 1 and 2 are both unseen, so each is marked and appended: `q = [1, 2]`.\n\nVertex 0 is finished - it will never be queued again because `seen` blocks it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[1, 2]" },
                { name: "seen", value: "{0, 1, 2}" },
              ],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Pop 1: neighbours already seen",
          body:
            "`1` is not the destination. Its neighbours are 0 and 2 - both already in `seen`, so nothing is enqueued. `q = [2]`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[2]" },
                { name: "seen", value: "{0, 1, 2}" },
              ],
            },
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Pop 2: destination found",
          body:
            "`2 == destination` → return True. BFS also guarantees this is the shortest path in edges (here 0 → 2, a single edge).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "found after 3 pops",
            },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline:
        "Merge every edge into components, then check whether source and destination share a root.",
      time: "O((n + |E|)·α)",
      space: "O(n)",
      pseudocode: [
        "parent = [0, 1, ..., n-1]",
        "find(x): follow parent to the root",
        "for (u, v) in edges:",
        "    parent[find(u)] = find(v)",
        "return find(source) == find(destination)",
      ],
      code: `def valid_path(n, edges, source, destination):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        parent[find(u)] = find(v)

    return find(source) == find(destination)`,
      steps: [
        {
          title: "Every vertex starts alone",
          body:
            "`parent[x]` is the representative of x's component; initially every vertex is its own parent, so every vertex is its own component.\n\n`find` follows the chain until the root, so all members of a component eventually report the same root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              indexLabels: [0, 1, 2],
              caption: "parent[x] for each vertex x",
            },
          ],
        },
        {
          title: "Edge (0,1): attach root 0 under 1",
          body:
            "For each edge, union the roots: `find(0) = 0` and `find(1) = 1`. They differ, so point `parent[0]` at 1.\n\nThe array becomes `[1, 1, 2]`: 0 and 1 now share the root 1.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2],
              states: { 0: "found" },
              connectors: [{ from: 0, to: 1, label: "0 → 1" }],
            },
          ],
        },
        {
          title: "Edge (1,2): attach root 1 under 2",
          body:
            "`find(1) = 1`, `find(2) = 2` - different roots again, so `parent[1] = 2`. Now the array is `[1, 2, 2]` and the whole component {0, 1, 2} has root 2.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2],
              states: { 1: "found" },
              connectors: [
                { from: 0, to: 1, label: "0 → 1" },
                { from: 1, to: 2, label: "1 → 2" },
              ],
            },
          ],
        },
        {
          title: "Edge (2,0): already together",
          body:
            "`find(2) = 2`. For 0 the chain is 0 → 1 → 2, so `find(0) = 2` as well - the same root. Nothing to do: this edge only closes a cycle.\n\nPath halving rewrites `parent[0] = parent[1] = 2` on the way, flattening the chain to `[2, 2, 2]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2],
              states: { 0: "compare", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "0 → 2" }],
            },
          ],
        },
        {
          title: "find(0) == find(2) → true",
          body:
            "Finally the query: both endpoints resolve to root 2, so they lie in the same component and a path exists. Return `true`.\n\nWith path halving each operation is nearly constant - ideal when many connectivity queries follow.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "same root: 2",
            },
          ],
        },
      ],
    },
  ],
};
