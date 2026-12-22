import type { Lesson } from "../../lib/types";

export const sumOfDistancesInTree: Lesson = {
  question: 834,
  statement:
    "Given an undirected tree with `n` nodes labeled `0 … n-1` and `n - 1` edges, return an array `answer` where `answer[i]` is the sum of distances from node `i` to every other node. A distance is the number of edges on the unique path between two nodes.",
  example: {
    input: "n = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]",
    output: "[8, 12, 6, 10, 10, 10]",
    explanation:
      "From node 0 the distances are 1, 1, 2, 2, 2 (sum 8); node 1 is farther out (1 + 2 + 3 + 3 + 3 = 12); node 2 sits in the middle (sum 6).",
  },
  tags: ["Tree", "Depth-First Search", "Dynamic Programming", "Graph"],
  approaches: [
    {
      id: "traverse-from-every-node",
      name: "Traverse from every node",
      tagline:
        "The literal reading: for each start node, walk the tree and add up all distances.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists",
        "for start in range(n):",
        "    dist = [-1]*n; dist[start] = 0; stack = [start]",
        "    while stack:",
        "        node = stack.pop()",
        "        for nei in graph[node]:",
        "            if dist[nei] == -1:",
        "                dist[nei] = dist[node] + 1",
        "                stack.append(nei)",
        "    answer.append(sum(dist))",
        "return answer",
      ],
      code: `def sum_of_distances(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    answer = []
    for start in range(n):
        dist = [-1] * n
        dist[start] = 0
        stack = [start]
        while stack:
            node = stack.pop()
            for nei in graph[node]:
                if dist[nei] == -1:
                    dist[nei] = dist[node] + 1
                    stack.append(nei)
        answer.append(sum(dist))
    return answer`,
      steps: [
        {
          title: "Store the tree both ways",
          body:
            "A tree with `n` nodes has `n - 1` edges, and the unique path between two nodes is their shortest path - so a plain traversal from a start gives every distance.\n\nEach edge goes into two adjacency lists, so the graph can be walked in both directions.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0]" },
                { key: "2", value: "[0, 3, 4, 5]" },
                { key: "3", value: "[2]" },
                { key: "4", value: "[2]" },
                { key: "5", value: "[2]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "start = 0: set up",
          body:
            "For `start = 0`, `dist` is `-1` everywhere (unvisited) except `dist[0] = 0`, and the stack holds just `0`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, -1, -1, -1, -1, -1],
              states: { 0: "active" },
              caption: "index = node · value = distance",
            },
            { kind: "stack", label: "stack", items: [{ value: "0" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "start", value: "0" }] },
          ],
        },
        {
          title: "Pop 0 → neighbors at distance 1",
          body:
            "Pop `0`. Its neighbors 1 and 2 are still `-1`, so each gets `dist[0] + 1 = 1` and is pushed.\n\nThe stack is now `[1, 2]`, with 2 on top.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 1, 1, -1, -1, -1],
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 2 → neighbors at distance 2",
          body:
            "Pop `2`. Neighbor 0 is already set (`dist[0] = 0`, not `-1`), so it is skipped. Neighbors 3, 4 and 5 are unvisited and get `dist[2] + 1 = 2`.\n\nEvery node now has a distance; popping 5, 4, 3, 1 changes nothing.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 1, 1, 2, 2, 2],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "found",
                4: "found",
                5: "found",
              },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1" },
                { value: "3" },
                { value: "4" },
                { value: "5" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Row 0 sums to 8",
          body:
            "When the stack empties, `sum(dist)` is the answer for start 0: `0 + 1 + 1 + 2 + 2 + 2 = 8`.\n\nAppend it: `answer = [8]`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "answer",
              values: [8],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "sum(dist)", value: "8" }] },
          ],
        },
        {
          title: "start = 1 → sum 12",
          body:
            "Repeat from node 1: the distances are `1, 0, 2, 3, 3, 3` (3, 4 and 5 are three edges away), summing to `12`.\n\nEvery start costs one full traversal.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 0, 2, 3, 3, 3],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "array",
              label: "answer",
              values: [8, 12],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "All six rows → O(n²)",
          body:
            "One traversal per node fills a row of the distance matrix, and each row sums to that node's answer.\n\n`n` traversals of O(n) each is O(n²): fine for small trees, wasteful for large ones because every path is recomputed from scratch.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [0, 1, 1, 2, 2, 2],
                [1, 0, 2, 3, 3, 3],
                [1, 2, 0, 1, 1, 1],
                [2, 3, 1, 0, 2, 2],
                [2, 3, 1, 2, 0, 2],
                [2, 3, 1, 2, 2, 0],
              ],
              caption: "row = start node, column = target · each row sums to answer[row]",
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 12, 6, 10, 10, 10]",
              sub: "six independent traversals",
            },
          ],
        },
      ],
    },
    {
      id: "sizes-per-root",
      name: "Subtree sizes per root",
      tagline:
        "For each root, the sum of distances equals the sum of its subtree sizes - no distances needed.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists",
        "for root in range(n):",
        "    size, order, parent = [1]*n, [root], [-1]*n",
        "    for node in order:",
        "        for nei in graph[node]:",
        "            if nei != parent[node]:",
        "                parent[nei] = node",
        "                order.append(nei)",
        "    for node in reversed(order[1:]):",
        "        size[parent[node]] += size[node]",
        "    answer.append(sum(size) - n)",
        "return answer",
      ],
      code: `def sum_of_distances(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    answer = []
    for root in range(n):
        size = [1] * n
        order = [root]
        parent = [-1] * n
        for node in order:
            for nei in graph[node]:
                if nei != parent[node]:
                    parent[nei] = node
                    order.append(nei)
        for node in reversed(order[1:]):
            size[parent[node]] += size[node]
        answer.append(sum(size) - n)
    return answer`,
      steps: [
        {
          title: "Root at 0",
          body:
            "Rooting a tree assigns every node a parent and a subtree `size` (everyone starts at 1). Walking `order` from the root discovers children; `parent` stops us from walking back.\n\nFor `root = 0`: `order = [0]`, all parents `-1`, all sizes 1.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "array", label: "size", values: [1, 1, 1, 1, 1, 1] },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0]" },
                { name: "parent", value: "[-1, -1, -1, -1, -1, -1]" },
              ],
            },
          ],
        },
        {
          title: "Grow the order",
          body:
            "Node 0 sees 1 and 2 - neither is its parent - so they become its children and join `order`. Node 2 then adds 3, 4, 5 (0 is skipped as parent).\n\nFinal order: `[0, 1, 2, 3, 4, 5]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "order", values: [0, 1, 2, 3, 4, 5] },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "0" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Fold the sizes back",
          body:
            "Process `order` in reverse, skipping the root. Each finished node adds its size to its parent: leaves 5, 4, 3 each give 1 to node 2 → `size[2] = 1 + 3 = 4`.\n\nThen node 2 gives 4 and node 1 gives 1 to the root: `size[0] = 1 + 4 + 1 = 6`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [6, 1, 4, 1, 1, 1],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "size[0]",
              left: "1 + 4",
              op: "+",
              right: "1",
              result: "6",
            },
          ],
        },
        {
          title: "Sum of sizes − n = 8",
          body:
            "Why does this give distances? Node `v` is counted in `size[u]` for every ancestor `u`, i.e. exactly `depth(v)` times. So `sum(size) - n` = sum of depths = sum of distances from the root.\n\n`14 - 6 = 8`, matching the traversal row for node 0.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [6, 1, 4, 1, 1, 1],
            },
            {
              kind: "calc",
              label: "sum(size) - n",
              left: "14",
              op: "−",
              right: "6",
              result: "8",
              verdict: "match",
              verdictText: "sum of distances from 0",
            },
          ],
        },
        {
          title: "Root at 1 → 12",
          body:
            "Re-root at 1: `order = [1, 0, 2, 3, 4, 5]` and the folded sizes are `[5, 6, 4, 1, 1, 1]`.\n\nSum `18 - 6 = 12` - the same answer as the traversal from 1.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [5, 6, 4, 1, 1, 1],
              states: { 0: "active", 1: "found", 2: "active" },
            },
            {
              kind: "calc",
              left: "18",
              op: "−",
              right: "6",
              result: "12",
            },
          ],
        },
        {
          title: "Every root costs O(n)",
          body:
            "All six roots give `[8, 12, 6, 10, 10, 10]`, but each root rebuilds order, parents and sizes from scratch: O(n) per root, O(n²) overall.\n\nThe last approach reuses one rooting for every answer.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[8, 12, 6, 10, 10, 10]",
              sub: "re-rooted from scratch, six times",
            },
          ],
        },
      ],
    },
    {
      id: "two-pass-reroot",
      name: "Two-pass rerooting",
      tagline:
        "Root once: a bottom-up pass computes sizes and the root answer, a top-down pass shifts the answer across each edge.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists",
        "size = [1]*n; answer = [0]*n",
        "def post(node, parent):            # bottom-up",
        "    for nei in graph[node] where nei != parent:",
        "        post(nei, node)",
        "        size[node] += size[nei]",
        "        answer[node] += answer[nei] + size[nei]",
        "def pre(node, parent):             # top-down reroot",
        "    for nei in graph[node] where nei != parent:",
        "        answer[nei] = answer[node] + n - 2 * size[nei]",
        "        pre(nei, node)",
        "post(0, -1)",
        "pre(0, -1)",
        "return answer",
      ],
      code: `def sum_of_distances(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    size, answer = [1] * n, [0] * n
    def post(node, parent):
        for nei in graph[node]:
            if nei != parent:
                post(nei, node)
                size[node] += size[nei]
                answer[node] += answer[nei] + size[nei]
    def pre(node, parent):
        for nei in graph[node]:
            if nei != parent:
                answer[nei] = answer[node] + n - 2 * size[nei]
                pre(nei, node)
    post(0, -1)
    pre(0, -1)
    return answer`,
      steps: [
        {
          title: "Root once at 0",
          body:
            "Two passes share a single rooting. `post` goes bottom-up: it returns subtree sizes and, for each node, `answer[node]` = the sum of distances from `node` to nodes inside its own subtree.\n\nStart: `size` all 1, `answer` all 0, then call `post(0, -1)`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0]" },
                { key: "2", value: "[0, 3, 4, 5]" },
                { key: "3", value: "[2]" },
                { key: "4", value: "[2]" },
                { key: "5", value: "[2]" },
              ],
            },
            { kind: "array", label: "size", values: [1, 1, 1, 1, 1, 1] },
            { kind: "array", label: "answer", values: [0, 0, 0, 0, 0, 0] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "post", args: "node=0, parent=-1", state: "active" }],
            },
          ],
        },
        {
          title: "Neighbor 1 returns first",
          body:
            "`graph[0] = [1, 2]`, so child 1 is processed first. It is a leaf - the call returns without recursing - so back in `post(0)` we fold it in: `size[0] = 1 + 1 = 2`, and `answer[0] += answer[1] + size[1] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [2, 1, 1, 1, 1, 1],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "answer",
              values: [1, 0, 0, 0, 0, 0],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post", args: "node=1, parent=0", state: "returning" },
                { name: "post", args: "node=0, parent=-1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Descend into 2 → leaf 3",
          body:
            "The second neighbor of 0 is 2, so `post(2, 0)` is called. Its own first child is 3, and `post(3, 2)` runs before 2 touches any value.\n\nNode 3 is a leaf, so that frame returns immediately.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post", args: "node=3, parent=2", state: "returning" },
                { name: "post", args: "node=2, parent=0", state: "active" },
                { name: "post", args: "node=0, parent=-1", state: "waiting" },
              ],
            },
            { kind: "array", label: "size", values: [2, 1, 1, 1, 1, 1] },
            { kind: "array", label: "answer", values: [1, 0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "Fold 3 into 2",
          body:
            "Back in `post(2)`: `size[2] = 1 + 1 = 2` and `answer[2] += answer[3] + size[3] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [2, 1, 2, 1, 1, 1],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "answer",
              values: [1, 0, 1, 0, 0, 0],
              states: { 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post", args: "node=2, parent=0", state: "active" },
                { name: "post", args: "node=0, parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaves 4 and 5 too",
          body:
            "Children 4 and 5 return the same way: each adds 1 to `size[2]` and 1 to `answer[2]`.\n\n`size[2] = 2 + 2 = 4` and `answer[2] = 1 + 2 = 3` - the sum of distances from 2 to its subtree `{2, 3, 4, 5}`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [2, 1, 4, 1, 1, 1],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "answer",
              values: [1, 0, 3, 0, 0, 0],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              label: "answer[2]",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "2 returns to 0 → answer[0] = 8",
          body:
            "Now `post(2)` returns to 0 and its whole result is folded in: `answer[0] = 1 + (3 + 4) = 8` and `size[0] = 2 + 4 = 6`.\n\n`answer[0] = 8` is exactly the sum of distances from 0: `1 + 1 + 2 + 2 + 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [6, 1, 4, 1, 1, 1],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "answer",
              values: [8, 0, 3, 0, 0, 0],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              label: "answer[0]",
              left: "1 + 3",
              op: "+",
              right: "4",
              result: "8",
              verdict: "match",
              verdictText: "sum of distances from 0",
            },
          ],
        },
        {
          title: "Reroot 0 → 1: delta = 6 − 2·1",
          body:
            "`pre(0, -1)` now pushes answers down. Move the root across edge 0-1: the `size[1] = 1` node in 1's subtree gets **1 closer**, the other `n - size[1] = 5` nodes get **1 farther**.\n\nNet change: `n - 2·size[1] = 6 - 2 = 4`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "size",
              values: [6, 1, 4, 1, 1, 1],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "net change",
              left: "6",
              op: "−",
              right: "2 × 1",
              result: "4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "pre", args: "node=1, parent=0", state: "active" },
                { name: "pre", args: "node=0, parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "answer[1] = 8 + 4 = 12",
          body:
            "`answer[1] = answer[0] + 4 = 8 + 4 = 12` - matching the traversal row `1 + 0 + 2 + 3 + 3 + 3 = 12`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [8, 12, 3, 0, 0, 0],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "4",
              result: "12",
              verdict: "match",
              verdictText: "1 + 2 + 3 + 3 + 3 = 12",
            },
          ],
        },
        {
          title: "Reroot 0 → 2: 8 + 6 − 8",
          body:
            "For child 2 the subtree is larger: `size[2] = 4`, so `n - 2·size[2] = 6 - 8 = -2`. More than half of the nodes get closer, so the sum actually **drops**: `answer[2] = 8 - 2 = 6`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [8, 12, 6, 0, 0, 0],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              left: "8 + 6",
              op: "−",
              right: "8",
              result: "6",
            },
          ],
        },
        {
          title: "Reroot 2 → 3, 4, 5",
          body:
            "From 2 each leaf child has `size = 1`: `6 + 6 - 2 = 10` for 3, 4 and 5.\n\nEvery node is visited a constant number of times across the two passes - O(n).",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "6 + 6",
              op: "−",
              right: "2",
              result: "10",
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 12, 6, 10, 10, 10]",
              sub: "two-pass rerooting · O(n)",
            },
          ],
        },
      ],
    },
  ],
};
