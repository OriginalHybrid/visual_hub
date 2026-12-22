import type { CellState, Lesson } from "../../lib/types";

type CellStates = Record<number, CellState>;

/** Build list-cell states from index ranges: spans([0, 0, "visited"], [1, 10, "active"]). */
const spans = (...ranges: [number, number, CellState][]): CellStates => {
  const states: CellStates = {};
  for (const [from, to, state] of ranges)
    for (let i = from; i <= to; i++) states[i] = state;
  return states;
};

const chain01: (string | number)[] = ["0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "1"];
const chain02: (string | number)[] = ["0", "z1", "2"];
const chain12: (string | number)[] = ["1", "y1", "y2", "2"];
const edgeSummary: (string | number)[] = ["0-1 · cnt 10", "0-2 · cnt 1", "1-2 · cnt 2"];

export const reachableNodesInSubdividedGraph: Lesson = {
  question: 882,
  statement:
    "You are given an undirected graph with `n` nodes labeled `0` to `n - 1` and a list `edges`, where `edges[i] = [u, v, cnt]` means the edge between `u` and `v` is subdivided into `cnt` new nodes in a line. Starting from node `0` with at most `maxMoves` moves (each move crosses one edge), return how many nodes you can reach - original nodes and subdivision nodes alike.",
  example: {
    input: "edges = [[0,1,10],[0,2,1],[1,2,2]], maxMoves = 6, n = 3",
    output: "13",
    explanation: "All 3 original nodes are reachable, and the edges add 7 + 1 + 2 = 10 reachable hidden nodes.",
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "expand-and-bfs",
      name: "Expand the graph, then BFS",
      tagline: "Materialise every hidden node, then let breadth-first search walk maxMoves layers.",
      time: "O(n + Σcnt)",
      space: "O(n + Σcnt)",
      pseudocode: [
        "graph = adjacency lists for the n original nodes",
        "new_id = n                         # next free node id",
        "for each edge (u, v, cnt):",
        "    prev = u",
        "    repeat cnt times:",
        "        connect prev to new_id",
        "        prev, new_id = new_id, new_id + 1",
        "    connect prev to v",
        "seen, layer = {0}, [0]",
        "repeat max_moves times:",
        "    next_layer = []",
        "    for each u in layer:",
        "        for each neighbour w not in seen:",
        "            seen.add(w); next_layer.append(w)",
        "    layer = next_layer",
        "return len(seen)",
      ],
      code: `def reachable_nodes(edges, max_moves, n):
    graph = [[] for _ in range(n)]
    for u, v, cnt in edges:
        prev = u
        for _ in range(cnt):
            new_id = len(graph)
            graph.append([prev])
            graph[prev].append(new_id)
            prev = new_id
        graph[prev].append(v)
        graph[v].append(prev)

    seen, layer = {0}, [0]
    for _ in range(max_moves):
        nxt = []
        for u in layer:
            for w in graph[u]:
                if w not in seen:
                    seen.add(w)
                    nxt.append(w)
        layer = nxt
    return len(seen)`,
      steps: [
        {
          title: "Expand edge 0↔1 into a chain",
          body:
            "An edge `[u, v, cnt]` hides `cnt` nodes in a line, so the most direct solution simply builds them.\n\nEdge `0-1` has `cnt = 10`: ten fresh ids are appended to the graph and linked into `0 - a1 - ... - a10 - 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: edgeSummary,
              states: { 0: "active" },
            },
            {
              kind: "list",
              label: "edge 0-1, expanded",
              nodes: chain01,
              states: spans([0, 0, "visited"], [1, 10, "active"], [11, 11, "muted"]),
              pointers: [{ name: "prev", index: 10 }],
            },
            {
              kind: "vars",
              items: [
                { name: "new_id", value: "13" },
                { name: "nodes added", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Expand the other two edges",
          body:
            "Edge `0-2` adds one node (`z1`) and edge `1-2` adds two (`y1`, `y2`): `10 + 1 + 2 = 13` hidden nodes in total.\n\nWith the 3 original nodes the expanded graph has 16 nodes - and from here it is an ordinary unweighted graph, so plain BFS works.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "edge 0-2, expanded",
              nodes: chain02,
              states: spans([1, 1, "active"]),
            },
            {
              kind: "list",
              label: "edge 1-2, expanded",
              nodes: chain12,
              states: spans([1, 2, "active"]),
            },
            {
              kind: "vars",
              items: [
                { name: "hidden nodes", value: "10 + 1 + 2 = 13" },
                { name: "graph size", value: "3 + 13 = 16" },
              ],
            },
          ],
        },
        {
          title: "BFS move 1: a1 and z1",
          body:
            "`seen = {0}` and `layer = [0]`. One move from node 0 reaches its two expanded neighbours: `a1` toward 1 and `z1` toward 2.\n\nEach newly seen node is marked and queued for the next layer - 3 nodes seen so far.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "edge 0-1",
              nodes: chain01,
              states: spans([0, 1, "visited"], [2, 11, "muted"]),
            },
            {
              kind: "list",
              label: "edge 0-2",
              nodes: chain02,
              states: spans([0, 1, "visited"], [2, 2, "muted"]),
            },
            {
              kind: "vars",
              items: [
                { name: "moves used", value: "1" },
                { name: "seen", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Move 2: node 2 is reached",
          body:
            "`a1` only leads deeper into its chain, but `z1` is adjacent to original node `2`: 1 move to `z1` plus 1 move to `2`.\n\nAfter two moves 5 nodes are seen - node 2 is already reached, while node 1 is still far away.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "distance to node 2",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "list",
              label: "edge 0-2",
              nodes: chain02,
              states: spans([0, 1, "visited"], [2, 2, "found"]),
            },
            {
              kind: "vars",
              items: [
                { name: "moves used", value: "2" },
                { name: "seen", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Move 5: node 1 appears",
          body:
            "Node 2 is 2 moves away, the chain to 1 costs 2 more nodes, and entering 1 costs one final move: `2 + 2 + 1 = 5`.\n\nSo node 1 joins the BFS at move 5, with 11 nodes seen.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "distance to node 1",
              left: "2 + 2",
              op: "+",
              right: "1",
              result: "5",
            },
            {
              kind: "list",
              label: "edge 0-1",
              nodes: chain01,
              states: spans([0, 5, "visited"], [6, 10, "muted"], [11, 11, "found"]),
            },
            {
              kind: "vars",
              items: [
                { name: "moves used", value: "5" },
                { name: "seen", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Move 6: a6 and a10",
          body:
            "The last layer has two sources: `a5` extends to `a6` from 0's side, while node 1 extends to `a10` from the other side.\n\n`a7`, `a8` and `a9` never become reachable - the two fronts stop before they meet.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "edge 0-1",
              nodes: chain01,
              states: spans([0, 6, "visited"], [7, 9, "muted"], [10, 11, "visited"]),
            },
            {
              kind: "vars",
              items: [
                { name: "moves used", value: "6" },
                { name: "seen", value: "13" },
              ],
            },
          ],
        },
        {
          title: "Return 13 - and why it does not scale",
          body:
            "After 6 moves `seen` holds 13 nodes, so the BFS returns 13.\n\nBut the expanded graph had 16 nodes here, while `cnt` can be 10⁴ with 10⁴ edges - up to 10⁸ nodes to build and walk. The next approach keeps the graph compressed.",
          pseudoLine: 16,
          codeLine: 22,
          note: {
            kind: "warn",
            title: "The cost of being literal",
            text: "Expansion multiplies every edge by its cnt. Both memory and time grow with the number of hidden nodes, not with the n original ones.",
          },
          visual: [
            {
              kind: "list",
              label: "edge 0-1, final",
              nodes: chain01,
              states: spans([0, 6, "visited"], [7, 9, "muted"], [10, 11, "visited"]),
            },
            {
              kind: "answer",
              label: "return",
              value: "13",
              sub: "6 moves · 16-node expanded graph",
            },
          ],
        },
      ],
    },
    {
      id: "dijkstra-edge-splitting",
      name: "Dijkstra + edge splitting",
      tagline: "Run Dijkstra on the n original nodes, then split each edge's cnt nodes between its two ends.",
      time: "O((n + E) log n)",
      space: "O(n + E)",
      pseudocode: [
        "adj = adjacency list of (neighbour, cnt)",
        "dist[0] = 0, others = ∞; heap = [(0, 0)]",
        "while heap is not empty:",
        "    pop the closest node u with distance d",
        "    if d > dist[u]: skip (stale entry)",
        "    for each (v, cnt) next to u:",
        "        candidate = d + cnt + 1     # cnt hidden nodes, then enter v",
        "        if candidate < dist[v]: relax and push",
        "total = number of original nodes with dist ≤ maxMoves",
        "for each edge (u, v, cnt):",
        "    left = max(0, maxMoves - dist[u])",
        "    right = max(0, maxMoves - dist[v])",
        "    total += min(cnt, left + right)",
        "return total",
      ],
      code: `import heapq

def reachable_nodes(edges, max_moves, n):
    adj = [[] for _ in range(n)]
    for u, v, cnt in edges:
        adj[u].append((v, cnt))
        adj[v].append((u, cnt))
    dist = [float("inf")] * n
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, cnt in adj[u]:
            if d + cnt + 1 < dist[v]:
                dist[v] = d + cnt + 1
                heapq.heappush(heap, (dist[v], v))
    total = sum(1 for d in dist if d <= max_moves)
    for u, v, cnt in edges:
        left = max(0, max_moves - dist[u])
        right = max(0, max_moves - dist[v])
        total += min(cnt, left + right)
    return total`,
      steps: [
        {
          title: "Shortest distance first",
          body:
            "Keep the graph compressed and run Dijkstra on the `n` original nodes. Crossing edge `(u, v, cnt)` costs `cnt + 1` moves: `cnt` hidden nodes, then `v` itself.\n\nStart with `dist[0] = 0`, every other distance `∞`, and a heap holding `(0, 0)`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: edgeSummary,
              caption: "each entry hides cnt nodes",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "d[0]", value: "0", state: "active" },
                { key: "d[1]", value: "∞" },
                { key: "d[2]", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Pop 0, relax edge 0↔1",
          body:
            "The heap returns the closest node: `0` with `d = 0`. For each neighbour the candidate distance is `d + cnt + 1` - cross the hidden nodes, then step onto the neighbour.\n\nEdge `0-1`: `0 + 10 + 1 = 11`, so `dist[1]` becomes 11.",
          pseudoLine: 7,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Do not prune on 11",
            text: "11 is already past maxMoves = 6, but it is only the first route found. Dijkstra keeps relaxing, and a shorter route through node 2 is about to appear.",
          },
          visual: [
            {
              kind: "array",
              label: "edges",
              values: edgeSummary,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "candidate for node 1",
              left: "0 + 10",
              op: "+",
              right: "1",
              result: "11",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "d[0]", value: "0" },
                { key: "d[1]", value: "11", state: "new" },
                { key: "d[2]", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Relax edge 0↔2",
          body:
            "Same node 0, next edge: `0 + 1 + 1 = 2`, so `dist[2] = 2`.\n\nNode 2 now looks much closer than node 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: edgeSummary,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "candidate for node 2",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "d[0]", value: "0" },
                { key: "d[1]", value: "11" },
                { key: "d[2]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2, find a shortcut to 1",
          body:
            "The closest unsettled node is `2` with `d = 2`. Its edge to 1 costs `2 + 2 + 1 = 5`.\n\n`5 < 11`, so `dist[1]` improves to 5 - the first guess was not the shortest path.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: edgeSummary,
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "candidate for node 1",
              left: "2 + 2",
              op: "+",
              right: "1",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < 11 → improve dist[1]",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "d[0]", value: "0" },
                { key: "d[1]", value: "5", state: "found" },
                { key: "d[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Reverse edges change nothing",
          body:
            "From node 2, edge `2-0` costs `2 + 1 + 1 = 4`, but `dist[0]` is already 0 - the `if` fails and nothing is updated.\n\nNode 1 pops next: `5 + 10 + 1 = 16 > 0` and `5 + 2 + 1 = 8 > 2`, so both are skipped as well. The heap empties with `dist = [0, 5, 2]`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "candidate for node 0",
              left: "2 + 1",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > dist[0] = 0 → skip",
            },
            {
              kind: "hash",
              label: "dist (settled)",
              entries: [
                { key: "d[0]", value: "0" },
                { key: "d[1]", value: "5" },
                { key: "d[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Count original nodes: 3 fit",
          body:
            "`maxMoves = 6` and `dist = [0, 5, 2]`: every original node is within reach, so the count starts at 3.\n\nHidden nodes are counted per edge instead - each endpoint can spend whatever moves it has left walking into that edge.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "d[0]", value: "0", state: "found" },
                { key: "d[1]", value: "5", state: "found" },
                { key: "d[2]", value: "2", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "maxMoves", value: "6" },
                { name: "original nodes", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Edge 0↔1: moves left at each end",
          body:
            "From node 0: `6 − 0 = 6` moves left. From node 1: `6 − 5 = 1` move left.\n\nEach leftover move can enter one hidden node, so 0's side covers `a1`..`a6` and 1's side covers `a10`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "6 − 0 = 6" },
                { name: "right", value: "6 − 5 = 1" },
              ],
            },
            {
              kind: "list",
              label: "edge 0-1",
              nodes: chain01,
              states: spans([0, 6, "visited"], [7, 9, "muted"], [10, 11, "visited"]),
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 10, tone: "mint" }],
            },
          ],
        },
        {
          title: "Edge 0↔1 adds 7",
          body:
            "Both sides together: `6 + 1 = 7`. The edge holds 10 nodes, so the count is `min(10, 7) = 7`.\n\nThe `min` is what prevents double counting when the two ends overlap in the middle.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              label: "both sides",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
            },
            {
              kind: "vars",
              items: [{ name: "edge 0↔1", value: "min(10, 7) = 7", state: "found" }],
            },
          ],
        },
        {
          title: "Edge 0↔2 adds 1",
          body:
            "`left = 6 − 0 = 6` and `right = 6 − 2 = 4`, so both ends would walk 10 positions - but the edge has only 1 hidden node.\n\n`min(1, 10) = 1`.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              label: "both sides",
              left: "6",
              op: "+",
              right: "4",
              result: "10",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6 − 0 = 6" },
                { name: "right", value: "6 − 2 = 4" },
                { name: "edge 0↔2", value: "min(1, 10) = 1", state: "found" },
              ],
            },
            {
              kind: "list",
              label: "edge 0-2",
              nodes: chain02,
              states: spans([1, 1, "found"]),
            },
          ],
        },
        {
          title: "Edge 1↔2 adds 2",
          body:
            "`left = 6 − 5 = 1` and `right = 6 − 2 = 4`: `1 + 4 = 5`, capped at the edge's 2 nodes.\n\n`min(2, 5) = 2`.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              label: "both sides",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6 − 5 = 1" },
                { name: "right", value: "6 − 2 = 4" },
                { name: "edge 1↔2", value: "min(2, 5) = 2", state: "found" },
              ],
            },
            {
              kind: "list",
              label: "edge 1-2",
              nodes: chain12,
              states: spans([1, 2, "visited"]),
            },
          ],
        },
        {
          title: "Total: 3 + 10 = 13",
          body:
            "Original nodes: 3. Hidden nodes: `7 + 1 + 2 = 10`. Total `3 + 10 = 13`.\n\nDijkstra is the only real work: `O((n + E) log n)` instead of touching 10⁸ expanded nodes.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "original", value: "3" },
                { name: "edge 0↔1", value: "7" },
                { name: "edge 0↔2", value: "1" },
                { name: "edge 1↔2", value: "2" },
                { name: "hidden total", value: "7 + 1 + 2 = 10" },
              ],
            },
            {
              kind: "calc",
              label: "grand total",
              left: "3",
              op: "+",
              right: "10",
              result: "13",
              verdict: "match",
              verdictText: "originals + hidden nodes",
            },
            { kind: "answer", label: "return", value: "13", sub: "O((n + E) log n) time · O(n + E) space" },
          ],
        },
      ],
    },
  ],
};
