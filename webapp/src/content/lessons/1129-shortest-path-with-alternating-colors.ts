import type { Lesson } from "../../lib/types";

export const shortestPathWithAlternatingColors: Lesson = {
  question: 1129,
  statement:
    "You are given a directed graph with `n` nodes numbered `0` to `n - 1`, plus two lists of directed edges: `redEdges` and `blueEdges`. Return an array `answer` where `answer[x]` is the length of the shortest path from node `0` to node `x` whose edge colors alternate, or `-1` if no such path exists. `answer[0]` is always `0`.",
  example: {
    input: "n = 3, redEdges = [[0,1],[1,2]], blueEdges = []",
    output: "[0, 1, -1]",
    explanation:
      "Node 1 is one red edge away. Node 2 would need red then blue - and there is no blue edge - so it is unreachable.",
  },
  tags: ["Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "relaxation",
      name: "Repeated relaxation",
      tagline: "Keep a best distance per (node, last color) and sweep every edge until a full pass changes nothing.",
      time: "O(n · e)",
      space: "O(n)",
      pseudocode: [
        "dist[0] = [0, 0] · every other state = ∞",
        "edges = red edges (color 0) + blue edges (color 1)",
        "repeat up to 2n passes:",
        "    changed = False",
        "    for (u, v, c) in edges:",
        "        candidate = dist[u][1-c] + 1",
        "        if candidate < dist[v][c]:",
        "            dist[v][c] = candidate",
        "            changed = True",
        "    if not changed: stop",
        "answer[v] = min(dist[v]) · ∞ becomes -1",
      ],
      code: `def shortest_alternating_paths(n, red_edges, blue_edges):
    INF = float("inf")
    # dist[v][c]: shortest path to v whose last edge has color c
    dist = [[INF, INF] for _ in range(n)]
    dist[0] = [0, 0]
    edges = [(u, v, 0) for u, v in red_edges] + [(u, v, 1) for u, v in blue_edges]
    for _ in range(2 * n):
        changed = False
        for u, v, c in edges:
            if dist[u][1 - c] + 1 < dist[v][c]:
                dist[v][c] = dist[u][1 - c] + 1
                changed = True
        if not changed:
            break
    return [min(r, b) if min(r, b) < INF else -1 for r, b in dist]`,
      steps: [
        {
          title: "Distances start at node 0",
          body:
            "`dist[v][c]` is the best length of an alternating path from 0 to `v` whose **last** edge has color `c` (0 = red, 1 = blue).\n\nNode 0 is the source: no edge has been used, so neither color is required - both entries start at 0. Every other state starts at ∞, and the edges are kept as one flat list.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found" },
              caption: "rows = node 0..2 · columns = last edge red / blue",
            },
            {
              kind: "hash",
              label: "red edges",
              entries: [
                { key: "0 → 1", value: "red" },
                { key: "1 → 2", value: "red" },
              ],
            },
            { kind: "hash", label: "blue edges", entries: [], emptyHint: "none in this example" },
            { kind: "vars", items: [{ name: "pass", value: "1" }] },
          ],
        },
        {
          title: "Relax 0 → 1: 0 + 1 = 1",
          body:
            "Take the red edge 0 → 1. Its color is red, so the path arriving at 0 must end with blue: read `dist[0][blue] = 0`.\n\nThe candidate is `0 + 1 = 1`. Compare it with the stored `dist[1][red] = ∞` - 1 is smaller, so this edge can improve it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "active", "1,0": "compare" },
            },
            {
              kind: "calc",
              label: "candidate = dist[0][blue] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < ∞ → improve",
            },
            {
              kind: "vars",
              items: [
                { name: "edge", value: "0 → 1 · red" },
                { name: "dist[1][red]", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Write dist[1][red] = 1",
          body:
            "The candidate wins, so store it and set `changed = True`. Node 1 is now reachable in 1 step - but only with red as the last color; its blue entry is still ∞.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dist[1]", value: "red 1 · blue ∞" },
                { name: "changed", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Relax 1 → 2: ∞ + 1 is no better",
          body:
            "Next red edge: 1 → 2. We would need `dist[1][blue]`, but nothing has ever reached 1 with a blue edge - it is still ∞.\n\n`∞ + 1` is still ∞, which is not smaller than `dist[2][red] = ∞`, so nothing changes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "1,0": "found", "1,1": "active", "2,0": "compare" },
            },
            {
              kind: "calc",
              label: "candidate = dist[1][blue] + 1",
              left: "∞",
              op: "+",
              right: "1",
              result: "∞",
              verdict: "too-big",
              verdictText: "not < ∞ → skip",
            },
          ],
        },
        {
          title: "Pass 2: nothing changes → stop",
          body:
            "Sweep again: 0 → 1 now gives candidate 1, which is not < 1; 1 → 2 still starts from ∞. `changed` stays False, so the loop breaks early.\n\nAt most `2n` passes are needed: a shortest alternating path never repeats a (node, color) state, so it has fewer than `2n` edges.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pass", value: "2" },
                { name: "changed", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Read the answers",
          body:
            "For each node take the better of its two colors and turn ∞ into -1: node 0 → 0, node 1 → `min(1, ∞) = 1`, node 2 → -1.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "out", "2,1": "out" },
            },
            { kind: "answer", label: "return", value: "[0, 1, -1]", sub: "min over colors · ∞ → -1" },
          ],
        },
      ],
    },
    {
      id: "bfs-state",
      name: "BFS on (node, color)",
      tagline: "Search a graph with two states per node - (v, red) and (v, blue) - so every state is settled once, in O(n + e).",
      time: "O(n + e)",
      space: "O(n + e)",
      pseudocode: [
        "graph[u][color] = colored outgoing neighbors",
        "dist[0] = [0, 0] · others ∞",
        "q = deque([(0, red), (0, blue)])",
        "while q:",
        "    u, c = q.popleft()",
        "    for v in graph[u][1-c]:",
        "        if dist[v][1-c] == ∞:",
        "            dist[v][1-c] = dist[u][c] + 1",
        "            q.append((v, 1-c))",
        "answer[v] = min(dist[v]) · ∞ → -1",
      ],
      code: `from collections import deque
def shortest_alternating_paths(n, red_edges, blue_edges):
    INF = float("inf")
    graph = [[set(), set()] for _ in range(n)]   # [red, blue]
    for u, v in red_edges:
        graph[u][0].add(v)
    for u, v in blue_edges:
        graph[u][1].add(v)
    dist = [[INF, INF] for _ in range(n)]        # by last color
    dist[0] = [0, 0]
    q = deque([(0, 0), (0, 1)])
    while q:
        u, c = q.popleft()
        for v in graph[u][1 - c]:                # must flip
            if dist[v][1 - c] == INF:
                dist[v][1 - c] = dist[u][c] + 1
                q.append((v, 1 - c))
    return [min(row) if min(row) < INF else -1 for row in dist]`,
      steps: [
        {
          title: "A state is (node, last color)",
          body:
            "One distance per node is not enough: arriving at a node by red and arriving by blue allow different next moves. So we search a graph with **two states per node** - `(v, red)` and `(v, blue)`.\n\nAll six states start at ∞; node 0 gets 0 in both because no edge has been used yet.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found" },
              caption: "rows = node · columns = last color red / blue",
            },
            {
              kind: "hash",
              label: "red edges",
              entries: [
                { key: "0 → 1", value: "red" },
                { key: "1 → 2", value: "red" },
              ],
            },
            { kind: "hash", label: "blue edges", entries: [], emptyHint: "none in this example" },
          ],
        },
        {
          title: "Seed the queue with node 0 twice",
          body:
            "Both starting states enter the queue, so the first edge may be red or blue.\n\nFrom here it is plain BFS: pop a state, follow edges of the *other* color, and enqueue each state the first time it is reached.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(0, red)", "(0, blue)"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
          ],
        },
        {
          title: "Pop (0, red): next must be blue",
          body:
            "We reached node 0 with a red edge (vacuously), so the next edge must be blue: look at `graph[0][blue]`.\n\nThere are no blue edges out of 0, so this state expands to nothing. Each state is popped at most once.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(0, blue)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "blue edges from 0", entries: [], emptyHint: "none" },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "visited", "0,1": "found" },
            },
          ],
        },
        {
          title: "Pop (0, blue): red neighbors = {1}",
          body:
            "Now the last color is blue, so red edges are allowed: `graph[0][red] = {1}`.\n\nEach neighbor `v` gives the state `(v, red)` - the color of the edge we just used.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            {
              kind: "hash",
              label: "red edges from 0",
              entries: [{ key: "0 → 1", value: "red", state: "found" }],
            },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "0,1": "visited", "1,0": "compare" },
            },
          ],
        },
        {
          title: "Candidate: 0 + 1 = 1, unseen",
          body:
            "`dist[1][red]` is still ∞, so this state has never been reached: its distance is `dist[0][blue] + 1 = 0 + 1 = 1`.\n\nBFS order guarantees this first visit is the shortest way to reach the state.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "dist[1][red] = dist[0][blue] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < ∞ → first visit",
            },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                ["∞", "∞"],
                ["∞", "∞"],
              ],
              states: { "1,0": "compare" },
            },
          ],
        },
        {
          title: "Record dist[1][red] = 1",
          body:
            "Write the distance into the state table. From now on `(1, red)` counts as seen - any later arrival by a red edge is at least as long.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "1,0": "found" },
            },
          ],
        },
        {
          title: "Enqueue (1, red)",
          body:
            "The state joins the back of the queue so its outgoing edges are explored later. After node 0 is finished, it is the only entry left.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(1, red)"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop (1, red): no blue edges",
          body:
            "Last color red → only blue edges are allowed. `graph[1][blue]` is empty, so node 2 is never reached, and the queue empties right after this pop.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty again" },
            { kind: "hash", label: "blue edges from 1", entries: [], emptyHint: "none" },
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "1,0": "visited" },
            },
          ],
        },
        {
          title: "Return [0, 1, -1]",
          body:
            "Every state was visited at most once, so the BFS runs in `O(n + e)`. Node 2 kept ∞ for both colors → -1.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0],
                [1, "∞"],
                ["∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "out", "2,1": "out" },
            },
            { kind: "answer", label: "return", value: "[0, 1, -1]", sub: "O(n + e) time · O(n + e) space" },
          ],
        },
      ],
    },
  ],
};
