import type { Lesson } from "../../lib/types";

export const numberOfRestrictedPathsFromFirstToLastNode: Lesson = {
  question: 1786,
  statement:
    "An undirected weighted connected graph has `n` nodes labeled `1` to `n` and edges `[u, v, w]`. Let `distanceToLastNode(x)` be the shortest distance from `x` to node `n`. A path from `1` to `n` is **restricted** if each step moves to a node strictly closer to `n`. Return the number of restricted paths from `1` to `n`, modulo `10^9 + 7`.",
  example: {
    input: "n = 5, edges = [[1,2,3],[1,3,3],[2,3,1],[1,4,2],[5,2,2],[3,5,1],[5,4,10]]",
    output: "3",
    explanation:
      "Distances to node 5 are [4, 2, 1, 6, 0] for nodes 1..5. The restricted paths are 1→2→5, 1→2→3→5 and 1→3→5.",
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)", "Memoization", "Dynamic Programming", "Depth-First Search"],
  approaches: [
    {
      id: "enumerate-paths",
      name: "Enumerate every path",
      tagline: "Get the distances by relaxation, then walk every path from 1 and keep the ones that always move closer to n.",
      time: "O(n·E + number of paths)",
      space: "O(V + E)",
      pseudocode: [
        "build adj from edges",
        "dist[n] = 0, others ∞",
        "relax every edge n-1 times",
        "def dfs(u):",
        "    if u == n: return 1",
        "    total = 0",
        "    for v, w in adj[u]:",
        "        if dist[u] > dist[v]:",
        "            total += dfs(v)",
        "    return total",
        "return dfs(1) % MOD",
      ],
      code: `def count_restricted(n, edges):
    adj = defaultdict(list)
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist = [float("inf")] * (n + 1)
    dist[n] = 0
    for _ in range(n - 1):                # Bellman-Ford
        for u in range(1, n + 1):
            for v, w in adj[u]:
                dist[v] = min(dist[v], dist[u] + w)
    def dfs(u):
        if u == n:
            return 1
        return sum(dfs(v) for v, _ in adj[u] if dist[u] > dist[v])
    return dfs(1) % (10**9 + 7)`,
      steps: [
        {
          title: "Edges → adjacency list",
          body:
            "Every edge `[u, v, w]` is undirected and weighted, so it is stored twice: `adj[u]` gets `(v, w)` and `adj[v]` gets `(u, w)`.\n\nNode 1, for example, connects to 2 (weight 3), 3 (weight 3) and 4 (weight 2).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2, 3],
                [1, 3, 3],
                [2, 3, 1],
                [1, 4, 2],
                [5, 2, 2],
                [3, 5, 1],
                [5, 4, 10],
              ],
              caption: "each row is [u, v, w]",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2(3) 3(3) 4(2)" },
                { key: "2", value: "1(3) 3(1) 5(2)" },
                { key: "3", value: "1(3) 2(1) 5(1)" },
                { key: "4", value: "1(2) 5(10)" },
                { key: "5", value: "2(2) 3(1) 4(10)" },
              ],
            },
          ],
        },
        {
          title: "Distances: 0 at node 5, ∞ elsewhere",
          body:
            "`distanceToLastNode` is measured **to** node `n = 5`, so the source of the search is 5: `dist[5] = 0`. Every other node is unknown for now, `∞`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["∞", "∞", "∞", "∞", 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 4: "found" },
              pointers: [{ name: "source", index: 4, tone: "mint" }],
            },
          ],
        },
        {
          title: "Relax every edge until nothing changes",
          body:
            "One pass over all edges lets a distance travel at most one edge further, so `n - 1 = 4` passes are enough for any shortest path.\n\nThe settled values for nodes 1..5 are `[4, 2, 1, 6, 0]` - note that node 4 prefers the route through 1: 10 drops to 6.",
          pseudoLine: 3,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why n-1 passes",
            text: "A shortest path never repeats a node, so it has at most n-1 edges - one pass per edge length.",
          },
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "cost", value: "O(n·E)", state: "muted" }] },
          ],
        },
        {
          title: "dfs(1) → dfs(2): 4 > 2",
          body:
            "Now walk every path from 1, keeping only steps that go strictly closer to 5. The first neighbor of 1 is 2: `dist[1] = 4` and `dist[2] = 2`, so 1 → 2 moves closer and we recurse.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 1, tone: "mint" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=1", state: "active" }] },
          ],
        },
        {
          title: "dfs(2) → dfs(5) hits the base case",
          body:
            "Inside `dfs(2)` the first neighbor is 5: `dist[2] = 2 > dist[5] = 0`. The call `dfs(5)` finds the destination and returns 1 immediately.\n\nThat 1 is one complete restricted path: `1 → 2 → 5`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active", 4: "found" },
              pointers: [{ name: "u", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "u=5 → return 1", state: "returning" },
                { name: "dfs", args: "u=2", state: "waiting" },
                { name: "dfs", args: "u=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): neighbor 3 also descends",
          body:
            "Back in `dfs(2)`, the next neighbor is 3: `2 > 1`. From 3 the only closer node is 5 (`1 > 0`), so `dfs(3)` returns 1 as well.\n\nTherefore `dfs(2) = 1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active", 2: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "u=3 → return 1", state: "returning" },
                { name: "dfs", args: "u=2", state: "active" },
                { name: "dfs", args: "u=1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "dfs(2)", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "dfs(1): neighbor 3 is recomputed",
          body:
            "Back at the top, the next neighbor of 1 is 3 and `4 > 1`, so `dfs(3)` runs **again** - nothing was remembered. It returns 1 once more.\n\nNeighbor 4 fails the test (`4 > 6` is false) and is skipped.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "active", 1: "found", 2: "active", 3: "muted" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=1", state: "active" }] },
            { kind: "calc", label: "running total", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "All paths are explored: `1 → 2 → 5`, `1 → 2 → 3 → 5` and `1 → 3 → 5`. The count is 3 modulo 10⁹ + 7.\n\nWithout memoization, shared subgraphs are recomputed - the diamond through 2 and 3 already ran `dfs(3)` twice.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "restricted paths",
              values: ["1→2→5", "1→2→3→5", "1→3→5"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "counted by exhaustive DFS" },
          ],
        },
      ],
    },
    {
      id: "dijkstra-memo",
      name: "Dijkstra + memoized DFS",
      tagline: "Find the distances with a heap, then count paths with a cached DFS so each node is solved once.",
      time: "O(E log V)",
      space: "O(V + E)",
      pseudocode: [
        "build adj from edges",
        "dist[n] = 0, heap = [(0, n)]",
        "while heap:",
        "    d, u = heappop(heap); skip if d > dist[u]",
        "    for v, w in adj[u]:",
        "        if d + w < dist[v]: dist[v] = d + w; push",
        "@cache  paths(u):",
        "    if u == n: return 1",
        "    return sum(paths(v) for closer neighbors) % MOD",
        "return paths(1)",
      ],
      code: `def count_restricted(n, edges):
    adj = defaultdict(list)
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist = [float("inf")] * (n + 1)
    dist[n] = 0
    heap = [(0, n)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    @cache
    def paths(u):
        if u == n:
            return 1
        return sum(paths(v) for v, _ in adj[u] if dist[v] < dist[u]) % (10**9 + 7)
    return paths(1)`,
      steps: [
        {
          title: "Dijkstra starts at node 5",
          body:
            "The heap holds `(distance, node)` pairs with the smallest distance first. Seed it with the destination: `dist[5] = 0`, heap `[(0, 5)]`.\n\nUnlike Bellman-Ford, each node is finalized once.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["∞", "∞", "∞", "∞", 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 4: "found" },
              pointers: [{ name: "source", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "heap", value: "(0, 5)", state: "new" }] },
          ],
        },
        {
          title: "Pop 5 · relax its three edges",
          body:
            "`0 + 1 = 1` for node 3, `0 + 2 = 2` for node 2 and `0 + 10 = 10` for node 4 - all were `∞`, so all three improve and get pushed.\n\nThe heap becomes `(1,3) (2,2) (10,4)`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["∞", 2, 1, 10, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "u", index: 4 }],
            },
            { kind: "calc", label: "node 3", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "heap", value: "(1,3) (2,2) (10,4)" }] },
          ],
        },
        {
          title: "Pop 3 · node 1 becomes 4",
          body:
            "Smallest entry is `(1, 3)`. Neighbor 1: `1 + 3 = 4 < ∞` → `dist[1] = 4`, push `(4, 1)`.\n\nNeighbor 2: `1 + 1 = 2`, but 2 is already 2 - no improvement. Neighbor 5: `1 + 1 = 2 > 0`, also no change.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 10, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 2: "active" },
              pointers: [{ name: "u", index: 2 }],
            },
            { kind: "calc", label: "node 1", left: "1", op: "+", right: "3", result: "4", verdict: "too-small", verdictText: "4 < ∞ → update" },
          ],
        },
        {
          title: "Pop 2 · nothing improves",
          body:
            "`(2, 2)` is next. 2 → 1: `2 + 3 = 5`, worse than 4. 2 → 3: `2 + 1 = 3`, worse than 1. 2 → 5: `2 + 2 = 4`, worse than 0.\n\nWhen every neighbor already has a better distance, the pop changes nothing.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 10, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active" },
              pointers: [{ name: "u", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2→1", value: "5 > 4", state: "muted" },
                { name: "2→3", value: "3 > 1", state: "muted" },
                { name: "2→5", value: "4 > 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 · node 4 drops to 6",
          body:
            "`(4, 1)` is next. Neighbor 4: `4 + 2 = 6 < 10` → `dist[4] = 6`, push `(6, 4)`.\n\nNeighbors 2 and 3 don't improve (`4 + 3 = 7`).",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "active", 3: "found" },
              pointers: [{ name: "u", index: 0 }],
            },
            { kind: "calc", label: "node 4", left: "4", op: "+", right: "2", result: "6", verdict: "too-small", verdictText: "6 < 10 → update" },
          ],
        },
        {
          title: "Heap drained · distances final",
          body:
            "`(6, 4)` is popped and changes nothing, and the stale `(10, 4)` is skipped because `10 > dist[4] = 6`.\n\nFinal distances for nodes 1..5: `[4, 2, 1, 6, 0]` - the same values the brute force relaxed to, in `O(E log V)`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "heap", value: "empty", state: "muted" }] },
          ],
        },
        {
          title: "paths(2) = 1 + 1",
          body:
            "The DFS has the same rules, but `@cache` remembers each answer. From node 2, both 5 and 3 are closer: `paths(5) = 1` (base case) and `paths(3) = 1` (only 5 is closer from 3).\n\nSo `paths(2) = 2`, cached for node 2.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active", 2: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "paths", args: "u=2", state: "active" },
                { name: "paths", args: "u=1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "paths(2)", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "paths(1) = 2 + 1 = 3",
          body:
            "Back in `paths(1)`: neighbor 2 contributes the cached 2, neighbor 3 the cached 1 (computed during `paths(2)`), and neighbor 4 is skipped (`6 < 4` is false).\n\nTotal 3 - and node 3 was never recomputed.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "paths", args: "u=1", state: "active" }] },
            { kind: "calc", label: "paths(1)", left: "2", op: "+", right: "1", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(E log V) time · O(V + E) space" },
          ],
        },
      ],
    },
    {
      id: "dijkstra-dp",
      name: "Dijkstra + DP in distance order",
      tagline: "Process nodes from farthest-near to closest: every restricted path arrives from an already-solved closer node.",
      time: "O(E log V)",
      space: "O(V + E)",
      pseudocode: [
        "build adj from edges",
        "Dijkstra from n → dist",
        "dp[n] = 1, others 0",
        "for u in nodes sorted by dist ascending:",
        "    for v in adj[u]:",
        "        if dist[v] < dist[u]:",
        "            dp[u] += dp[v]",
        "return dp[1]",
      ],
      code: `def count_restricted(n, edges):
    adj = defaultdict(list)
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist = [float("inf")] * (n + 1)
    dist[n] = 0
    heap = [(0, n)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    dp = [0] * (n + 1)
    dp[n] = 1
    for u in sorted(range(1, n + 1), key=dist.__getitem__):
        for v, _ in adj[u]:
            if dist[v] < dist[u]:
                dp[u] = (dp[u] + dp[v]) % (10**9 + 7)
    return dp[1]`,
      steps: [
        {
          title: "Dijkstra fills dist",
          body:
            "Run the same heap-based shortest-path search from node 5. The result for nodes 1..5 is `[4, 2, 1, 6, 0]`.\n\nEverything after this only reads `dist` - no more graph searching.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Sort nodes by distance",
          body:
            "A restricted path always steps to a **smaller** distance. So if nodes are processed in ascending distance order, every possible successor is already solved when their predecessor is handled.\n\nThe order is 5 (0), 3 (1), 2 (2), 1 (4), 4 (6).",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "processing order",
              values: [5, 3, 2, 1, 4],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "found" },
              caption: "sorted by dist ascending · 0, 1, 2, 4, 6",
            },
            { kind: "vars", items: [{ name: "dp", value: "[0, 0, 0, 0, 0]", state: "muted" }] },
          ],
        },
        {
          title: "dp[5] = 1",
          body:
            "`dp[u]` counts restricted paths from `u` to 5. At the destination the empty path counts once: `dp[5] = 1`.\n\nEvery other entry starts at 0.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 4: "found" },
              pointers: [{ name: "base", index: 4, tone: "mint" }],
            },
          ],
        },
        {
          title: "Process 3: dp[3] = dp[5] = 1",
          body:
            "Node 3 has distance 1. Its neighbors are 1 (4), 2 (2) and 5 (0); only 5 is closer, so `dp[3] += dp[5]` → 1.\n\nNodes with a larger distance are ignored - from 3 they would move away from 5.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 2: "active", 4: "found" },
              pointers: [{ name: "u", index: 2 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 1, 0, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 2: "active", 4: "found" },
            },
          ],
        },
        {
          title: "Process 2: dp[2] = 1 + 1 = 2",
          body:
            "Distance 2. Neighbors 1 (4), 3 (1), 5 (0): both 3 and 5 are closer, so `dp[2] = dp[3] + dp[5] = 1 + 1 = 2`.\n\nBoth contributions were final because their distances are smaller.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active", 2: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 1, 0, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "active", 2: "found", 4: "found" },
            },
            { kind: "calc", label: "dp[2]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Process 1: dp[1] = 2 + 1 = 3",
          body:
            "Distance 4. Closer neighbors are 2 (distance 2) and 3 (distance 1): `dp[1] = dp[2] + dp[3] = 2 + 1 = 3`.\n\nNode 4 is farther (6), so the edge 1 → 4 is skipped - it moves away from 5.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [4, 2, 1, 6, 0],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "active", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "array",
              label: "dp",
              values: [3, 2, 1, 0, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 4: "found" },
            },
            { kind: "calc", label: "dp[1]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Process 4: dp[4] = 4",
          body:
            "Last is node 4 (distance 6). Both 1 (4) and 5 (0) are closer: `dp[4] = dp[1] + dp[5] = 3 + 1 = 4`.\n\nIt doesn't change the answer, but it keeps the table complete.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [3, 2, 1, 4, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "found" },
            },
            { kind: "calc", label: "dp[4]", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return dp[1] = 3",
          body:
            "Every node was processed once and each edge was examined from both ends: `O(E log V)` for Dijkstra, `O(V log V + E)` for the DP. No recursion, no recomputation.\n\nAnswer: 3 restricted paths.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "restricted paths",
              values: ["1→2→5", "1→2→3→5", "1→3→5"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "dp[1] · modulo 10⁹ + 7" },
          ],
        },
      ],
    },
  ],
};
