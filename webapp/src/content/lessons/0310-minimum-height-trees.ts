import type { Lesson } from "../../lib/types";

export const minimumHeightTrees: Lesson = {
  question: 310,
  statement:
    "A tree is an undirected graph where any two nodes are connected by exactly one path. Given `n` nodes labeled `0` to `n - 1` and a list of `edges`, return the labels of all Minimum Height Trees (MHTs) - every root that makes the rooted tree as short as possible. The height of a rooted tree is the number of edges on the longest path from the root down to a leaf, and you may return the answer in any order.",
  example: {
    input: "n = 6, edges = [[3,0],[3,1],[3,2],[3,4],[5,4]]",
    output: "[3, 4]",
    explanation:
      "Rooted at 3 the height is 2: 0, 1, 2 are one edge away and 5 is two edges away. Rooted at 4 it is also 2. Every other root has height 3.",
  },
  tags: ["Graph", "Tree", "Breadth-First Search", "Topological Sort"],
  approaches: [
    {
      id: "try-every-root",
      name: "Try every root",
      tagline: "Run a BFS from each node, measure the height, and keep only the smallest.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency list of the tree",
        "def height(root):",
        "    BFS from root, record dist[]",
        "    return max(dist)",
        "best, answer = n, []",
        "for root in 0..n-1:",
        "    h = height(root)",
        "    if h < best: best, answer = h, [root]",
        "    elif h == best: answer.append(root)",
        "return answer",
      ],
      code: `from collections import deque


def find_min_height_trees(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    def height(root):
        dist = [-1] * n
        dist[root] = 0
        queue = deque([root])
        while queue:
            node = queue.popleft()
            for nei in graph[node]:
                if dist[nei] == -1:
                    dist[nei] = dist[node] + 1
                    queue.append(nei)
        return max(dist)

    best, answer = n, []
    for root in range(n):
        h = height(root)
        if h < best:
            best, answer = h, [root]
        elif h == best:
            answer.append(root)
    return answer`,
      steps: [
        {
          title: "Build the tree",
          body:
            "`n = 6` nodes and `n - 1 = 5` edges - connected with no cycles, so it really is a tree. Store every edge in both directions.\n\nNode 3 is the hub (neighbors 0, 1, 2, 4) and node 5 hangs off node 4.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "0, 1, 2, 4" },
                { key: "4", value: "3, 5" },
                { key: "5", value: "4" },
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
          title: "Root 0: BFS distances",
          body:
            "The height of a rooted tree is the largest BFS distance from the root. Starting at 0: it is at distance 0, node 3 at 1, then 1, 2, 4 at 2, and 5 at 3.\n\nSo `height(0) = max(dist) = 3`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "hash",
              label: "dist from 0",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "3", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "height(0)", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 < 6 → new best",
          body:
            "`best` starts at `n = 6`, a placeholder that is larger than any real height. Since `3 < 6`, root 0 becomes the champion: `best = 3` and `answer = [0]`.\n\nEvery later root now has to beat 3.",
          pseudoLine: 8,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "first candidate → best = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "answer", value: "[0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root 3: BFS distances",
          body:
            "Now root at the hub. 0, 1, 2 and 4 are all one edge away; 5 is two edges away through 4.\n\nThe maximum distance is 2 - already smaller than the current best.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "root", index: 3 }],
            },
            {
              kind: "hash",
              label: "dist from 3",
              entries: [
                { key: "3", value: "0", state: "active" },
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "height(3)", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 < 3 → replace best",
          body:
            "`2 < 3`, so root 3 beats root 0. `best` drops to 2 and `answer` is **reset** to `[3]` - the old candidate is discarded.",
          pseudoLine: 8,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 3: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "shorter → replace best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "found" },
                { name: "answer", value: "[3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root 4: BFS distances",
          body:
            "Root at 4: 3 and 5 are one edge away, and 0, 1, 2 are two edges away through 3.\n\nThe maximum is 2 again.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 4: "active" },
              pointers: [{ name: "root", index: 4 }],
            },
            {
              kind: "hash",
              label: "dist from 4",
              entries: [
                { key: "4", value: "0", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
                { key: "0", value: "2" },
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "height(4)", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 == 2 → keep both",
          body:
            "The height ties the best, so the `elif` branch appends 4 without resetting anything: `answer = [3, 4]`.\n\nA tree has at most two MHT roots - the middle one or two nodes of its longest path.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "tie → append 4",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "answer", value: "[3, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root 5: BFS distances",
          body:
            "Last root. Node 5 sits at the end of the long branch, so the far side (0, 1, 2) is three edges away.\n\n`height(5) = 3`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
              pointers: [{ name: "root", index: 5 }],
            },
            {
              kind: "hash",
              label: "dist from 5",
              entries: [
                { key: "5", value: "0", state: "active" },
                { key: "4", value: "1" },
                { key: "3", value: "2" },
                { key: "0", value: "3", state: "found" },
                { key: "1", value: "3", state: "found" },
                { key: "2", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "height(5)", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 is not < 2 → discard",
          body:
            "Neither branch fires: 3 is bigger than `best = 2` and not equal to it, so root 5 is thrown away.",
          pseudoLine: 8,
          codeLine: 25,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "taller than best 2 → discard 5",
            },
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 5: "out", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "Every root was tried and the best height is 2, reached by 3 and 4. Correct - but it ran a full BFS `n` times.",
          pseudoLine: 10,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 5: "out", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "height 2 · O(n²) time",
            },
          ],
        },
      ],
    },
    {
      id: "diameter-center",
      name: "Center of the diameter",
      tagline: "The best root sits in the middle of the longest path. Find both ends with two BFS runs, then take the middle.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency list",
        "a = farthest node from 0",
        "b, parent = farthest node from a",
        "path = b → a by following parent",
        "mid = len(path) // 2",
        "return the middle one or two nodes of path",
      ],
      code: `from collections import deque


def find_min_height_trees(n, edges):
    if n == 1:
        return [0]
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    def farthest(start):
        dist = [-1] * n
        parent = [-1] * n
        dist[start] = 0
        queue = deque([start])
        far = start
        while queue:
            node = queue.popleft()
            if dist[node] > dist[far]:
                far = node
            for nei in graph[node]:
                if dist[nei] == -1:
                    dist[nei] = dist[node] + 1
                    parent[nei] = node
                    queue.append(nei)
        return far, parent

    a, _ = farthest(0)
    b, parent = farthest(a)
    path = []
    node = b
    while node != -1:
        path.append(node)
        node = parent[node]
    mid = len(path) // 2
    return path[len(path) - 1 - mid : mid + 1]`,
      steps: [
        {
          title: "The middle of the longest path",
          body:
            "The height of a tree rooted at `x` is its distance to the farthest node. In a tree, the farthest node from any `x` is always one end of a **diameter** - a longest path.\n\nSo every root's height is `max(dist(x, a), dist(x, b))` for the two diameter ends `a` and `b`. That is minimized exactly in the middle of the diameter.",
          pseudoLine: 1,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why the middle wins",
            text: "Move one edge away from the middle and one of the two ends gets farther. The middle balances both sides.",
          },
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "0, 1, 2, 4" },
                { key: "4", value: "3, 5" },
                { key: "5", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "longest path", value: "0 - 3 - 4 - 5" },
                { name: "length", value: "3 edges" },
              ],
            },
          ],
        },
        {
          title: "BFS from 0 → a = 5",
          body:
            "A BFS from **any** node finds one end of a diameter: the farthest node from 0 is 5, at distance 3 (path 0-3-4-5).\n\nSo `a = 5`. Distances: 3 at 1, then 1, 2, 4 at 2, and 5 at 3.",
          pseudoLine: 2,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 5: "found" },
              pointers: [
                { name: "start", index: 0 },
                { name: "far", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "dist from 0",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "3", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "5", state: "found" }] },
          ],
        },
        {
          title: "BFS from 5 → b = 0",
          body:
            "Now BFS from `a = 5`. Nodes 0, 1 and 2 all sit at distance 3, so any of them is a valid other end - the center set comes out the same. The code keeps the first one it sees, 0.\n\nThe diameter is 0 ↔ 5, with 3 edges.",
          pseudoLine: 3,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 5: "active", 0: "found", 1: "compare", 2: "compare" },
              pointers: [
                { name: "start", index: 5 },
                { name: "far", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "dist from 5",
              entries: [
                { key: "5", value: "0", state: "active" },
                { key: "4", value: "1" },
                { key: "3", value: "2" },
                { key: "0", value: "3", state: "found" },
                { key: "1", value: "3", state: "muted" },
                { key: "2", value: "3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "b", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Walk parents from 0 back to 5",
          body:
            "During the BFS every node remembers where it came from. Following `parent` from `b = 0` gives 0 → 3 → 4 → 5 - the diameter path, reversed.\n\n`len(path) = 4` nodes.",
          pseudoLine: 4,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 3, 4, 5],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "3" },
                { key: "3", value: "4" },
                { key: "4", value: "5" },
                { key: "5", value: "-1 (start)" },
              ],
            },
            { kind: "vars", items: [{ name: "len(path)", value: "4" }] },
          ],
        },
        {
          title: "mid = 4 // 2 = 2",
          body:
            "For an even number of nodes the middle is a pair, for an odd number it is a single node. `mid = 4 // 2 = 2`.\n\nThe kept slice is `path[4-1-2 : 2+1] = path[1:3]` - indexes 1 and 2.",
          pseudoLine: 5,
          codeLine: 36,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 3, 4, 5],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "The center of the diameter is a minimum height root: it is at most half the diameter from both ends, and any node off-center is farther from one of them.\n\nHere the path has 4 nodes, so there are two centers.",
          pseudoLine: 6,
          codeLine: 37,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 3, 4, 5],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "peel-leaves",
      name: "Peel leaves layer by layer",
      tagline: "Leaves can never be MHT roots. Remove them, recompute degrees, and repeat until one or two nodes remain.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if n == 1: return [0]",
        "graph = adjacency sets",
        "leaves = all nodes with degree 1",
        "remaining = n",
        "while remaining > 2:",
        "    remaining -= len(leaves)",
        "    next_leaves = []",
        "    for leaf in leaves:",
        "        for nei in graph[leaf]:",
        "            graph[nei].remove(leaf)",
        "            if degree(nei) == 1: next_leaves.append(nei)",
        "    leaves = next_leaves",
        "return leaves",
      ],
      code: `def find_min_height_trees(n, edges):
    if n == 1:
        return [0]
    graph = [set() for _ in range(n)]
    for u, v in edges:
        graph[u].add(v)
        graph[v].add(u)
    leaves = [i for i in range(n) if len(graph[i]) == 1]
    remaining = n
    while remaining > 2:
        remaining -= len(leaves)
        next_leaves = []
        for leaf in leaves:
            for nei in graph[leaf]:
                graph[nei].remove(leaf)
                if len(graph[nei]) == 1:
                    next_leaves.append(nei)
        leaves = next_leaves
    return leaves`,
      steps: [
        {
          title: "Degrees and the first leaves",
          body:
            "The height of a root is limited by the deepest branch. A leaf is the end of a branch, so rooting at a leaf is always worse than rooting one step inward - leaves can be removed.\n\nInitially the leaves are the nodes with degree 1: `[0, 1, 2, 5]`. Node 3 has degree 4, node 4 has degree 2.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "{3}" },
                { key: "1", value: "{3}" },
                { key: "2", value: "{3}" },
                { key: "3", value: "{0, 1, 2, 4}" },
                { key: "4", value: "{3, 5}" },
                { key: "5", value: "{4}" },
              ],
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1", state: "active" },
                { key: "3", value: "4" },
                { key: "4", value: "2" },
                { key: "5", value: "1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 5: "active" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "6" }, { name: "leaves", value: "[0, 1, 2, 5]" }] },
          ],
        },
        {
          title: "6 > 2 → peel a layer",
          body:
            "The loop keeps going while more than two nodes remain - one or two nodes are exactly the possible MHT centers.\n\n`6 > 2` is true, so the 4 leaves are about to go: `remaining = 6 - 4 = 2`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "6", op: ">", right: "2", result: "True", verdict: "match", verdictText: "keep peeling" },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "remaining", value: "2", state: "active" }, { name: "next_leaves", value: "[]" }] },
          ],
        },
        {
          title: "Leaf 0: degree(3) 4 → 3",
          body:
            "Peel leaf 0. Its only neighbor is 3, so 0 is removed from 3's set: `4 - 1 = 3`.\n\n3 is not degree 1, so it is not queued yet.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active", 2: "active", 5: "active", 3: "visited" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "3", state: "active" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "enqueue 3?", value: "no (3 ≠ 1)" }] },
          ],
        },
        {
          title: "Leaf 1: degree(3) 3 → 2",
          body: "Remove leaf 1 from 3's set: `3 - 1 = 2`. Still not a leaf, so nothing is queued.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active", 5: "active", 3: "visited" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "active" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "enqueue 3?", value: "no (2 ≠ 1)" }] },
          ],
        },
        {
          title: "Leaf 2: degree(3) 2 → 1 → enqueue",
          body:
            "Remove leaf 2 from 3's set: `2 - 1 = 1`. Now 3 has exactly one neighbor left, so it becomes a leaf of the next layer and is queued.\n\nDegree is computed **first**, then the enqueue decision.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 5: "active" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "degree 1 → enqueue" },
            { kind: "array", label: "next_leaves", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "Leaf 5: degree(4) 2 → 1 → enqueue",
          body:
            "Remove leaf 5 from 4's set: `2 - 1 = 1`. Node 4 is now a leaf too and joins the queue: `next_leaves = [3, 4]`.\n\nThe first layer is fully peeled.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "out" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "degree 1 → enqueue" },
            { kind: "array", label: "next_leaves", values: [3, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "2 > 2 is false → loop ends",
          body:
            "`remaining = 2`, so the loop condition fails: only two nodes are left. The while loop exits without peeling them.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "2", result: "False", verdictText: "one or two centers left" },
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "out" },
            },
          ],
        },
        {
          title: "Return the last two nodes",
          body:
            "Both survivors are valid MHT roots. Each node and edge is removed once, so the whole peeling is `O(n)` - much better than a BFS per root.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
