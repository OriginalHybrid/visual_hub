import type { Lesson } from "../../lib/types";

export const isGraphBipartite: Lesson = {
  question: 785,
  statement:
    "Given an undirected graph as an adjacency list `graph`, where `graph[u]` lists every node adjacent to `u`, return `true` if the graph is **bipartite**. A graph is bipartite when its nodes can be split into two sets so that every edge crosses between the sets - equivalently, when it contains no odd-length cycle.",
  example: {
    input: "graph = [[1,2,3],[0,2],[0,1,3],[0,2]]",
    output: "false",
    explanation:
      "Nodes 0, 1 and 2 form a triangle. With only two colors, two adjacent nodes of the triangle must end up sharing a color.",
  },
  tags: ["Graph", "Breadth-First Search", "Depth-First Search", "Coloring"],
  approaches: [
    {
      id: "try-every-coloring",
      name: "Try every 2-coloring",
      tagline: "Enumerate all 2^n color assignments and keep the first one where every edge crosses colors.",
      time: "O(2^n · (V + E))",
      space: "O(n)",
      pseudocode: [
        "for mask in 0 .. 2^n - 1:",
        "    color[v] = bit v of mask",
        "    ok = True",
        "    for each edge (u, v), u < v:",
        "        if color[u] == color[v]:",
        "            ok = False; break",
        "    if ok: return True",
        "return False",
      ],
      code: `def is_bipartite(graph):
    n = len(graph)
    for mask in range(1 << n):
        color = [(mask >> v) & 1 for v in range(n)]
        ok = True
        for u in range(n):
            for v in graph[u]:
                if u < v and color[u] == color[v]:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "16 colorings to try",
          body:
            "A 2-coloring is one bit per node, so every assignment is a mask from `0` to `2^n − 1 = 15`. Mask 14 is `1110`: node 0 gets color 0, nodes 1, 2 and 3 get color 1.\n\nA mask is accepted only if **every** edge connects two different colors. The literal solution tries them all.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              caption: "row i lists the neighbors of node i (· = no more)",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "2^4 = 16" },
              ],
            },
          ],
        },
        {
          title: "mask = 0: every color is 0",
          body:
            "Mask 0 paints all nodes with color 0. The very first edge `(0, 1)` already has equal endpoints: `0 == 0` is True, so `ok` flips to False and this mask is thrown away.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "compare" },
              caption: "checking edge 0-1",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "0", state: "active" },
                { key: "2", value: "0" },
                { key: "3", value: "0" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdictText: "same color → reject mask 0",
            },
          ],
        },
        {
          title: "mask = 14: colors 0,1,1,1",
          body:
            "Mask 14 is `1110` in binary. Read bit by bit: node 0 → color 0, node 1 → 1, node 2 → 1, node 3 → 1.\n\nNode 0 is the only different one - as good as a mask can get for the edges leaving node 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              caption: "row i lists the neighbors of node i",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Edge 0-1: 0 == 1 → pass",
          body:
            "Check the first edge: `color[0] = 0` and `color[1] = 1`. The comparison `0 == 1` is False, so the edge is fine and the scan continues.\n\nEdges 0-2 and 0-3 behave the same - every neighbor of 0 has color 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "edges 0-1, 0-2, 0-3 all pass",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "1",
              result: "False",
              verdictText: "different → keep checking",
            },
          ],
        },
        {
          title: "Edge 1-2: 1 == 1 → reject",
          body:
            "Now nodes 1 and 2. Both have color 1, so `1 == 1` is True: two adjacent nodes share a color and mask 14 is rejected.\n\nThis is the triangle 0-1-2: whatever color 0 takes, nodes 1 and 2 are both forced to the opposite one.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,1": "compare" },
              caption: "checking edge 1-2",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdictText: "same color → reject mask 14",
            },
          ],
        },
        {
          title: "All 16 masks fail → False",
          body:
            "Masks 0 and 14 are representative, not special: in any 2-coloring of a triangle two of its three nodes share a color. Every mask hits such a conflict, so the loop ends and returns False.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "A graph that is bipartite",
            text:
              "For graph = [[1,3],[0,2],[1,3],[0,2]] (a 4-cycle) mask 10 = 1010 colors nodes 0,1,0,1 and every edge crosses - the same loop would return True on mask 10.",
          },
          visual: [
            {
              kind: "array",
              label: "odd cycle",
              values: [0, 1, 2, 0],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "0-1-2-0: 3 edges, impossible to 2-color",
            },
            { kind: "answer", label: "return", value: "False", sub: "no valid 2-coloring exists" },
          ],
        },
      ],
    },
    {
      id: "bfs-coloring",
      name: "BFS coloring",
      tagline: "Grow one color layer at a time; every neighbor of the current layer must take the opposite color.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "color = {}",
        "for start in 0 .. n-1:",
        "    if start in color: continue",
        "    color[start] = 0; queue = [start]",
        "    while queue:",
        "        curr = queue.popleft()",
        "        for neighbor in graph[curr]:",
        "            if neighbor not in color:",
        "                color[neighbor] = color[curr] ^ 1",
        "                queue.append(neighbor)",
        "            elif color[neighbor] == color[curr]:",
        "                return False",
        "return True",
      ],
      code: `from collections import deque
def is_bipartite(graph):
    color = {}
    for start in range(len(graph)):
        if start in color:
            continue
        color[start] = 0
        queue = deque([start])
        while queue:
            curr = queue.popleft()
            for neighbor in graph[curr]:
                if neighbor not in color:
                    color[neighbor] = color[curr] ^ 1
                    queue.append(neighbor)
                elif color[neighbor] == color[curr]:
                    return False
    return True`,
      steps: [
        {
          title: "Start at node 0 → color 0",
          body:
            "`color` is empty, so node 0 opens a new connected component: give it color 0 and put it alone in the queue.\n\nEvery node reachable from it will be colored relative to this seed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              caption: "row i lists the neighbors of node i",
            },
            {
              kind: "hash",
              label: "color",
              entries: [{ key: "0", value: "0", state: "new" }],
            },
            {
              kind: "array",
              label: "queue",
              values: ["0"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Flip 0 → 1 before coloring",
          body:
            "Pop node 0. Every neighbor must get the **opposite** color, so compute `color[0] ^ 1 = 0 ^ 1 = 1` first.\n\nCompute, then assign - never the other way around. The queue is empty again until neighbors are added.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "all neighbors of 0 are about to be checked",
            },
            {
              kind: "calc",
              label: "neighbor color = color[0] ^ 1",
              left: "0",
              op: "XOR",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "color",
              entries: [{ key: "0", value: "0", state: "active" }],
            },
          ],
        },
        {
          title: "Neighbor 1 is uncolored → color 1",
          body:
            "Look at `graph[0] = [1, 2, 3]`. Node 1 has no color yet, so write `color[1] = 1` and enqueue it.\n\nThe uncolored branch always assigns the flipped color and schedules the node for later.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "active" },
              caption: "edge 0-1",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["1"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Neighbors 2 and 3 → also color 1",
          body:
            "The same branch handles 2 and 3: both are uncolored, both get color 1, both join the queue. Now `queue = [1, 2, 3]` and every neighbor of 0 is colored.\n\nOne BFS layer is complete.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "row 0 fully processed",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["1", "2", "3"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 1 · edge 1-0: 1 == 0?",
          body:
            "Next in the queue is node 1, with neighbors `[0, 2]`. Check 0 first: `color[1] = 1` and `color[0] = 0`, so `1 == 0` is False - no conflict.\n\nThe `elif` only runs for neighbors that already have a color, so this comparison is exactly the check we need.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare" },
              caption: "edge 1-0",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["2", "3"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "0",
              result: "False",
              verdictText: "different colors → continue",
            },
          ],
        },
        {
          title: "Edge 1-2: 1 == 1 → return False",
          body:
            "Now neighbor 2. It was colored 1 in the first layer, and node 1 is also 1: `1 == 1` is True.\n\nTwo adjacent nodes share a color, so the graph is not bipartite - return False immediately.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "compare" },
              caption: "edge 1-2",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdictText: "same color → not bipartite",
            },
            { kind: "answer", label: "return", value: "False", sub: "nodes 1 and 2 both ended up color 1" },
          ],
        },
      ],
    },
    {
      id: "dfs-coloring",
      name: "DFS coloring (stack)",
      tagline: "Same coloring rule, but dive depth-first with an explicit stack - the shape of the reference solution.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "color = {}",
        "for start in 0 .. n-1:",
        "    if start in color: continue",
        "    stack = [start]; color[start] = 0",
        "    while stack:",
        "        curr = stack.pop()",
        "        for neighbor in graph[curr]:",
        "            if neighbor not in color:",
        "                stack.append(neighbor)",
        "                color[neighbor] = color[curr] ^ 1",
        "            elif color[neighbor] == color[curr]:",
        "                return False",
        "return True",
      ],
      code: `def is_bipartite(graph):
    color = {}
    for start in range(len(graph)):
        if start in color:
            continue
        stack = [start]
        color[start] = 0
        while stack:
            curr = stack.pop()
            for neighbor in graph[curr]:
                if neighbor not in color:
                    stack.append(neighbor)
                    color[neighbor] = color[curr] ^ 1
                elif color[neighbor] == color[curr]:
                    return False
    return True`,
      steps: [
        {
          title: "Seed node 0: color 0, push it",
          body:
            "Same start as BFS, but the container is a **stack**: the last node pushed is the first one explored, so the walk dives deep instead of going level by level.\n\nNode 0 gets color 0 and is the only item on the stack.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              caption: "row i lists the neighbors of node i",
            },
            {
              kind: "hash",
              label: "color",
              entries: [{ key: "0", value: "0", state: "new" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 0 · flip 0 → 1",
          body:
            "`stack.pop()` removes 0, leaving the stack empty. Its neighbors must take the opposite color: `0 ^ 1 = 1`.\n\nLike BFS, the computation comes before any assignment.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "neighbors of 0",
            },
            {
              kind: "calc",
              label: "neighbor color = color[0] ^ 1",
              left: "0",
              op: "XOR",
              right: "1",
              result: "1",
            },
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Neighbor 1: push and color 1",
          body:
            "Node 1 is uncolored, so it is pushed and painted 1. Note the order in the code: append to the stack, then write the color.\n\nThe stack now holds `[1]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "active" },
              caption: "edge 0-1",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Neighbors 2 and 3: push both",
          body:
            "Same rule for 2 and 3: push, then color 1. Because it is a stack, node 3 - the last pushed - sits on top and will be explored next, not node 2.\n\nThat is the whole difference from BFS: only the exploration order changes.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "row 0 fully processed",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 3 · edge 3-0: 1 == 0?",
          body:
            "Node 3 comes off the stack, leaving `[1, 2]`. Its first neighbor is 0: `color[3] = 1` against `color[0] = 0`, so `1 == 0` is False - no conflict.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "3,0": "compare" },
              caption: "edge 3-0",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "0",
              result: "False",
              verdictText: "different colors → continue",
            },
          ],
        },
        {
          title: "Edge 3-2: 1 == 1 → return False",
          body:
            "Next neighbor of 3 is 2. Both are color 1: `1 == 1` is True, so return False.\n\nNode 2 was still waiting on the stack - the conflict is found before it is ever popped.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 2, 3],
                [0, 2, "·"],
                [0, 1, 3],
                [0, 2, "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "3,0": "visited", "3,1": "compare" },
              caption: "edge 3-2",
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdictText: "same color → not bipartite",
            },
            { kind: "answer", label: "return", value: "False", sub: "edge 3-2 joins two color-1 nodes" },
          ],
        },
      ],
    },
  ],
};
