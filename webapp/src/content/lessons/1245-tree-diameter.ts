import type { Lesson } from "../../lib/types";

export const treeDiameter: Lesson = {
  question: 1245,
  statement:
    "There is an undirected tree of `n` nodes labeled from `0` to `n - 1`, given as `edges` where `edges[i] = [a, b]` is an edge between `a` and `b` (so `n = edges.length + 1`). Return the diameter of the tree - the number of edges on the longest path between any two nodes.",
  example: {
    input: "edges = [[0,1],[1,2],[2,3],[1,4],[4,5]]",
    output: "4",
    explanation: "The longest path is 3 - 2 - 1 - 4 - 5, which has 4 edges.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "every-start",
      name: "Every start (brute force)",
      tagline: "Measure the farthest node from each of the n nodes and keep the largest distance.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "adj = adjacency list of the tree",
        "def farthest(start):",
        "    explore from start: dist[v] = dist[u] + 1",
        "    return max(dist.values())",
        "best = 0",
        "for start in range(n):",
        "    best = max(best, farthest(start))",
        "return best",
      ],
      code: `def tree_diameter(edges):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    def farthest(start):
        dist = {start: 0}
        stack = [start]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    stack.append(v)
        return max(dist.values())

    best = 0
    for start in range(n):
        best = max(best, farthest(start))
    return best`,
      steps: [
        {
          title: "Every node as a starting point",
          body:
            "The diameter is the largest distance between any two nodes, so the most literal attack is: for every node, measure how far the tree stretches from it, then keep the maximum.\n\n`farthest(start)` walks the whole tree once, recording `dist[v] = dist[u] + 1` for each new node. With 6 nodes that is 6 walks - simple, but each walk costs O(n).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              caption: "edges 0-1, 1-2, 2-3, 1-4, 4-5 · n = 6",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 2, 4]" },
                { key: "2", value: "[1, 3]" },
                { key: "3", value: "[2]" },
                { key: "4", value: "[1, 5]" },
                { key: "5", value: "[4]" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "walks", value: "6" }] },
          ],
        },
        {
          title: "start = 0: distances ripple out",
          body:
            "From node 0 the only way in is through 1. The walk records 1 at distance 1, then 2 and 4 at distance 2, then 3 and 5 at distance 3.\n\nEach distance is one more than its parent's - a tree has no shortcuts, so the first time a node is reached is its shortest distance.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "hash",
              label: "dist from 0",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "5", value: "3" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "node 3 (and 5) sit 3 edges out" },
          ],
        },
        {
          title: "farthest(0) = 3 → best = 3",
          body:
            "The largest distance from 0 is 3 - both node 3 and node 5 tie for it. So `best = max(0, 3) = 3`.\n\nNow repeat for every other start. Only a start whose farthest distance beats 3 can change the answer.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "found" },
              pointers: [{ name: "start", index: 0, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "farthest(0)", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "start = 1: farthest is only 2",
          body:
            "From 1 everything is close: 0, 2 and 4 at distance 1, then 3 and 5 at distance 2. `farthest(1) = 2`.\n\n`max(3, 2) = 3`, so `best` does not change - most starts are wasted work.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "hash",
              label: "dist from 1",
              entries: [
                { key: "1", value: "0" },
                { key: "0", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "2" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-small", verdictText: "2 < best 3 → keep 3" },
          ],
        },
        {
          title: "start = 3: the long way round",
          body:
            "From 3 the tree unrolls the other way: 2 at 1, 1 at 2, then 0 and 4 at 3, and finally 5 at 4 - the last hop is `3 + 1 = 4`.\n\n`farthest(3) = 4`, so `best = max(3, 4) = 4`. This is the path 3 - 2 - 1 - 4 - 5.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited", 5: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "hash",
              label: "dist from 3",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "2" },
                { key: "0", value: "3" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "new best 4" },
          ],
        },
        {
          title: "Remaining starts cannot beat 4",
          body:
            "Starts 2, 4 and 5 give farthest distances 3, 3 and 4 - nothing beats 4. The full table is 3, 2, 3, 4, 3, 4.\n\nSix walks of O(n) each make O(n²) time. Correct - but the next approach finds the same answer with only two walks.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "found" },
              caption: "farthest per start: 3 · 2 · 3 · 4 · 3 · 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "path 3 - 2 - 1 - 4 - 5 · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "two-sweeps",
      name: "Two BFS sweeps",
      tagline: "From any node, the farthest node is an endpoint of a diameter - sweep twice to find both ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "adj = adjacency list of the tree",
        "def farthest(start):",
        "    BFS from start: dist[v] = dist[u] + 1",
        "    return the node with max dist, and that dist",
        "a, _ = farthest(0)        # a is one end of a diameter",
        "_, d = farthest(a)        # d is the diameter",
        "return d",
      ],
      code: `from collections import deque
def tree_diameter(edges):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    def farthest(start):
        dist = {start: 0}
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    q.append(v)
        node = max(dist, key=dist.get)
        return node, dist[node]

    a, _ = farthest(0)
    return farthest(a)[1]`,
      steps: [
        {
          title: "Two sweeps are enough",
          body:
            "A classic tree fact: from any node, a farthest node is an endpoint of some diameter. So walk once from node 0 to find such an endpoint `a`, then walk from `a` - the farthest node from it is the other endpoint, and that distance is the diameter.\n\nThe intuition: the farthest node from anywhere must sit at a far end of the tree. Each walk is a BFS, so the whole thing is O(n) instead of n walks.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              caption: "edges 0-1, 1-2, 2-3, 1-4, 4-5",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 2, 4]" },
                { key: "2", value: "[1, 3]" },
                { key: "3", value: "[2]" },
                { key: "4", value: "[1, 5]" },
                { key: "5", value: "[4]" },
              ],
            },
            { kind: "vars", items: [{ name: "sweeps", value: "2" }] },
          ],
        },
        {
          title: "Sweep 1 from 0: rings at 1, 2, 3",
          body:
            "BFS expands one ring at a time: node 1 at distance 1, nodes 2 and 4 at distance 2, nodes 3 and 5 at distance 3. Each ring is one more than the previous: `dist[v] = dist[u] + 1`.\n\nThe last ring is how far the tree reaches from 0.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "hash",
              label: "dist from 0",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "5", value: "3" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "last ring at distance 3" },
          ],
        },
        {
          title: "a = 3 - one end of a diameter",
          body:
            "The maximum distance is 3, reached by both node 3 and node 5. `max(dist, key=dist.get)` returns the first one, 3 - and either choice is valid, because both are ends of a longest path.\n\nThe first sweep is done: `a = 3`.",
          pseudoLine: 5,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "found" },
              pointers: [{ name: "a", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "a", value: "3", state: "found" }, { name: "first sweep", value: "3" }] },
          ],
        },
        {
          title: "Sweep 2 from 3: distances grow",
          body:
            "Restart BFS with `a = 3`: node 2 at 1, node 1 at 2, nodes 0 and 4 at 3, node 5 at 4. The last hop is `dist[5] = dist[4] + 1 = 3 + 1 = 4`.\n\nEvery node is still visited once per sweep, so two sweeps are still O(n).",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited", 5: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "hash",
              label: "dist from 3",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "2" },
                { key: "0", value: "3" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "farthest distance 4" },
          ],
        },
        {
          title: "The second farthest distance is the diameter",
          body:
            "The second sweep returns node 5 at distance 4 - the path 3 - 2 - 1 - 4 - 5. That length is the diameter.\n\nNo third sweep is needed: the theorem guarantees this farthest distance is optimal, not just a local best.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "b", index: 5, tone: "mint" }],
              caption: "3 - 2 - 1 - 4 - 5",
            },
            { kind: "vars", items: [{ name: "b", value: "5" }, { name: "d", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Two O(n) BFS walks and one distance table: O(n) time, O(n) space.\n\nThe next approach earns the same O(n) with a single post-order DFS - one pass instead of two.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "two BFS sweeps · O(n) time" }],
        },
      ],
    },
    {
      id: "dfs-heights",
      name: "DFS heights",
      tagline: "One post-order pass: every path bends at some node, so combine the two longest arms there.",
      time: "O(n)",
      space: "O(n) stack",
      pseudocode: [
        "adj = adjacency list of the tree",
        "best = 0",
        "def dfs(u, parent):",
        "    height = 0                 # longest arm below u",
        "    for each child v of u (skip parent):",
        "        arm = dfs(v, u) + 1",
        "        best = max(best, height + arm)   # path bending at u",
        "        height = max(height, arm)",
        "    return height",
        "dfs(0, -1)",
        "return best",
      ],
      code: `def tree_diameter(edges):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    best = 0

    def dfs(u, parent):
        nonlocal best
        height = 0
        for v in adj[u]:
            if v == parent:
                continue
            arm = dfs(v, u) + 1
            best = max(best, height + arm)
            height = max(height, arm)
        return height

    dfs(0, -1)
    return best`,
      steps: [
        {
          title: "Every path bends at one node",
          body:
            "Any path in a tree has a highest node when the tree is rooted. At that node the path uses two downward arms - so for each node we combine its two longest arms and keep the best.\n\n`dfs(u, parent)` returns the longest arm below `u` (its height) and updates `best` with `height + arm` as each child is processed.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "rooted at 0: 0 → 1; 1 → 2, 4; 2 → 3; 4 → 5",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=0 · parent=-1", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Descend: 0 → 1 → 2 → 3",
          body:
            "`dfs(0)` loops over its only child 1, which loops over 2 and 4, and 2 loops over 3. Nothing has returned yet - every frame is waiting for its child.\n\nNode 3 is a leaf: its only neighbor is its parent, so the loop body never runs.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "parent=2", state: "active" },
                { name: "dfs(2)", args: "parent=1", state: "waiting" },
                { name: "dfs(1)", args: "parent=0", state: "waiting" },
                { name: "dfs(0)", args: "parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At leaf 3: return 0, so arm at 2 is 1",
          body:
            "`dfs(3, 2)` has no children and returns `height = 0`. Back in `dfs(2, 1)`: `arm = 0 + 1 = 1`.\n\nThe path bending at 2 is `height + arm = 0 + 1 = 1`, so `best` becomes 1, and `height` becomes 1.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 2: "active", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "parent=1", state: "active" },
                { name: "dfs(1)", args: "parent=0", state: "waiting" },
                { name: "dfs(0)", args: "parent=-1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "best = 1 · height = 1" },
          ],
        },
        {
          title: "Back at 1: the first arm is 2",
          body:
            "`dfs(2)` returned height 1, so at node 1 the first arm is `1 + 1 = 2`.\n\nCandidate: `height(0) + arm(2) = 2`, so `best = 2` and `height = 2`. This is the partial path 3 - 2 - 1.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "visited", 3: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "parent=0", state: "active" },
                { name: "dfs(0)", args: "parent=-1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdictText: "best = 2 · height = 2" },
          ],
        },
        {
          title: "Branch 4 → 5: arm 1, no change",
          body:
            "The next child of 1 is 4. `dfs(4)` visits 5, which returns 0, so `arm = 1` at node 4: candidate `0 + 1 = 1` loses to the current best 2. Node 4 returns height 1.\n\nNothing here beats the path we already found.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 4: "active", 5: "found", 3: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "parent=1", state: "active" },
                { name: "dfs(1)", args: "parent=0", state: "waiting" },
                { name: "dfs(0)", args: "parent=-1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "too-small", verdictText: "1 < best 2 → keep 2" },
          ],
        },
        {
          title: "At 1 again: 2 + 2 = 4 - the diameter",
          body:
            "The second arm at node 1 is `dfs(4) + 1 = 1 + 1 = 2`. Combine it with the stored first arm: `height + arm = 2 + 2 = 4`.\n\nThat is the path 3 - 2 - 1 - 4 - 5, and `best` becomes 4. Each node has now been visited exactly once.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 2, to: 1, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "parent=0", state: "active" },
                { name: "dfs(0)", args: "parent=-1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "new best 4" },
          ],
        },
        {
          title: "Root 0: 0 + 3 = 3 - no change",
          body:
            "`dfs(1)` returns height 2, so the root's only arm is `2 + 1 = 3`. The candidate path bending at 0 is `height + arm = 0 + 3 = 3`.\n\n`max(4, 3) = 4` - the root cannot beat the path found deeper down.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "root", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "too-small", verdictText: "3 < best 4 → keep 4" },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Every node reported its height upward and checked the paths that bend at it, so `best = 4` is the true diameter: 3 - 2 - 1 - 4 - 5.\n\nOne post-order pass over every edge: O(n) time, O(n) stack space in the worst case.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 3, to: 2, tone: "mint" },
                { from: 2, to: 1, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 4, to: 5, tone: "mint" },
              ],
              caption: "the winning path: 3 - 2 - 1 - 4 - 5",
            },
            { kind: "answer", label: "return", value: "4", sub: "DFS heights · O(n) time" },
          ],
        },
      ],
    },
  ],
};
